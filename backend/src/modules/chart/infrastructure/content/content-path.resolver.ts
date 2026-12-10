import * as path from 'path';

export const DEFAULT_CONTENT_DIR = 'prisma/content';
export const DEFAULT_INTERPRETATION_FILENAME = 'interpretations.vi.json';

export interface ResolveInterpretationContentPathOptions {
  cliFile?: string;
  contentDir?: string;
  filename?: string;
  cwd?: string;
}

/**
 * Resolves the interpretation seed JSON file path using the following precedence:
 * 1. Explicit CLI `--file` path (resolved relative to `cwd` if not absolute)
 * 2. Configured `CONTENT_DIR` directory + filename (resolved relative to `cwd` if not absolute)
 * 3. Default `prisma/content/interpretations.vi.json` relative to `cwd`
 *
 * Externalizing the directory via `CONTENT_DIR` allows splitting editorial content
 * into a separate repository or mounted volume without changing seed or backend architecture.
 */
export function resolveInterpretationContentPath(
  options: ResolveInterpretationContentPathOptions = {},
): string {
  const cwd = options.cwd ?? process.cwd();
  const trimmedCliFile = options.cliFile?.trim();

  if (trimmedCliFile && trimmedCliFile.length > 0) {
    return path.resolve(cwd, trimmedCliFile);
  }

  const trimmedContentDir = options.contentDir?.trim();
  const effectiveDir =
    trimmedContentDir && trimmedContentDir.length > 0 ? trimmedContentDir : DEFAULT_CONTENT_DIR;
  const filename = options.filename?.trim() || DEFAULT_INTERPRETATION_FILENAME;

  return path.resolve(cwd, effectiveDir, filename);
}
