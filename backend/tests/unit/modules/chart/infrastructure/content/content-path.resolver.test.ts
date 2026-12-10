import * as path from 'path';

import { describe, expect, it } from 'vitest';

import {
  DEFAULT_CONTENT_DIR,
  DEFAULT_INTERPRETATION_FILENAME,
  resolveInterpretationContentPath,
} from '../../../../../../src/modules/chart/infrastructure/content/content-path.resolver.js';

describe('resolveInterpretationContentPath', () => {
  const cwd = path.resolve('/workspace/astroviet/backend');

  it('defaults to prisma/content/interpretations.vi.json when neither cliFile nor contentDir is set', () => {
    const resolved = resolveInterpretationContentPath({ cwd });
    expect(resolved).toBe(path.resolve(cwd, DEFAULT_CONTENT_DIR, DEFAULT_INTERPRETATION_FILENAME));
  });

  it('uses relative CONTENT_DIR when provided', () => {
    const resolved = resolveInterpretationContentPath({
      cwd,
      contentDir: '../external-content/interpretations',
    });
    expect(resolved).toBe(
      path.resolve(cwd, '../external-content/interpretations', DEFAULT_INTERPRETATION_FILENAME),
    );
  });

  it('uses absolute CONTENT_DIR when provided', () => {
    const absDir = path.resolve('/opt/astroviet-content');
    const resolved = resolveInterpretationContentPath({
      cwd,
      contentDir: absDir,
    });
    expect(resolved).toBe(path.resolve(absDir, DEFAULT_INTERPRETATION_FILENAME));
  });

  it('falls back to default directory when CONTENT_DIR is blank or whitespace', () => {
    const resolved = resolveInterpretationContentPath({
      cwd,
      contentDir: '   ',
    });
    expect(resolved).toBe(path.resolve(cwd, DEFAULT_CONTENT_DIR, DEFAULT_INTERPRETATION_FILENAME));
  });

  it('gives explicit --file precedence over CONTENT_DIR', () => {
    const resolved = resolveInterpretationContentPath({
      cwd,
      contentDir: '/opt/astroviet-content',
      cliFile: './custom/draft.vi.json',
    });
    expect(resolved).toBe(path.resolve(cwd, './custom/draft.vi.json'));
  });

  it('supports custom filename alongside CONTENT_DIR', () => {
    const resolved = resolveInterpretationContentPath({
      cwd,
      contentDir: 'custom-content',
      filename: 'interpretations.en.json',
    });
    expect(resolved).toBe(path.resolve(cwd, 'custom-content', 'interpretations.en.json'));
  });
});
