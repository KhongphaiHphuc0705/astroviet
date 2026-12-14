/* eslint-disable no-console */
import 'dotenv/config';
import * as fs from 'fs';
import { parseArgs } from 'util';

import { resolveInterpretationContentPath } from '../src/modules/chart/infrastructure/content/content-path.resolver.js';
import { seedInterpretationContent } from '../src/modules/chart/infrastructure/content/interpretation-content.seeder.js';
import { validateInterpretationContentText } from '../src/modules/chart/infrastructure/content/interpretation-content.validator.js';
import { createPrismaClient } from '../src/shared/prisma/create-prisma-client.js';

async function main() {
  const { values } = parseArgs({
    options: {
      file: {
        type: 'string',
      },
      'validate-only': {
        type: 'boolean',
        default: false,
      },
    },
  });

  const filePath = resolveInterpretationContentPath({
    cliFile: values.file,
    contentDir: process.env.CONTENT_DIR,
    cwd: process.cwd(),
  });

  if (!fs.existsSync(filePath)) {
    console.error(`Error: File not found at ${filePath}`);
    console.error(
      'Make sure the interpretations file exists before running the seed (configure CONTENT_DIR or pass --file).',
    );
    process.exit(1);
  }

  console.log(`Reading content from: ${filePath}`);
  const text = fs.readFileSync(filePath, 'utf8');

  console.log('Validating content...');
  const validationResult = validateInterpretationContentText(text);

  if (!validationResult.ok) {
    console.error('Validation failed!');
    console.error(
      `Coverage: ${validationResult.coverage?.present || 0}/${validationResult.coverage?.expected || 252} present.`,
    );

    if (validationResult.coverage?.missing?.length) {
      const missingKeys = validationResult.coverage.missing.map(
        (m) => `${m.subjectType}:${m.subjectKey}`,
      );
      console.error(`Missing keys (${missingKeys.length}):`);
      console.error(missingKeys.join(', '));
    }

    const placeholderCount = validationResult.file
      ? validationResult.file.items.filter((i) => i.bodyText.includes('[OWNER_CONTENT_REQUIRED]'))
          .length
      : (text.match(/\[OWNER_CONTENT_REQUIRED\]/g) || []).length;
    console.error(`Placeholder count: ${placeholderCount}`);

    // Group issues by code
    const issueMap = new Map<string, number>();
    validationResult.issues.forEach((i) => {
      issueMap.set(i.code, (issueMap.get(i.code) || 0) + 1);
    });

    console.error('Issue Summary:');
    issueMap.forEach((count, code) => {
      console.error(`- ${code}: ${count} occurrences`);
    });

    console.error('\nTop 5 specific issues:');
    validationResult.issues.slice(0, 5).forEach((i) => {
      console.error(`- [${i.code}] ${i.path ? `at ${i.path}: ` : ''}${i.message}`);
    });

    if (validationResult.issues.length > 5) {
      console.error(`...and ${validationResult.issues.length - 5} more issues.`);
    }

    process.exit(1);
  }

  console.log('Validation passed!');
  console.log(
    `Coverage: ${validationResult.coverage!.present}/${validationResult.coverage!.expected}`,
  );
  if (validationResult.coverage?.missing?.length) {
    const missingKeys = validationResult.coverage.missing.map(
      (m) => `${m.subjectType}:${m.subjectKey}`,
    );
    console.log(`Missing keys (${missingKeys.length}): ${missingKeys.join(', ')}`);
  }
  const placeholderCount = validationResult.file
    ? validationResult.file.items.filter((i) => i.bodyText.includes('[OWNER_CONTENT_REQUIRED]'))
        .length
    : (text.match(/\[OWNER_CONTENT_REQUIRED\]/g) || []).length;
  console.log(`Placeholder count: ${placeholderCount}`);

  if (values['validate-only']) {
    console.log('Validate-only mode active. Skipping database seed.');
    process.exit(0);
  }

  console.log('Connecting to database...');
  const prisma = createPrismaClient();

  try {
    await prisma.$connect();
    console.log('Seeding content to database...');
    const seedResult = await seedInterpretationContent(prisma, validationResult.file!);

    console.log(`Seed successful! Outcome: ${seedResult.outcome}, Count: ${seedResult.count}`);
  } catch (error: unknown) {
    console.error('Error seeding content:');
    if (
      error instanceof Error &&
      (error.name === 'ContentSeedPrerequisiteError' || error.name === 'ContentSeedConflictError')
    ) {
      console.error(`[${error.name}] ${error.message}`);
    } else {
      console.error(error);
    }
    process.exit(1);
  } finally {
    await prisma.$disconnect();
  }
}

main().catch((error) => {
  console.error('Unhandled execution error:', error);
  process.exit(1);
});
