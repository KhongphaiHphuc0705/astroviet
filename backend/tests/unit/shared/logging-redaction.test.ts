import { describe, expect, it } from 'vitest';

import { PinoLogger } from '../../../src/shared/logger/pino.logger.js';

describe('Pino log redaction', () => {
  it('omits raw error messages while preserving name, safe code, stack frames and safe context', () => {
    const chunks: string[] = [];
    const logger = new PinoLogger('redaction-test', { write: (line) => chunks.push(line) });
    logger.getPinoLogger().level = 'info';

    const cause = Object.assign(new Error('private cause'), { code: 'P2002' });
    const error = new TypeError('private message', { cause });
    logger.error('Database request failed', { requestId: 'request-test' }, error);
    logger.warn('Lookup rejected', { err: error, password: 'private password' });

    const output = chunks.join('');
    expect(output).toContain('"requestId":"request-test"');
    expect(output).not.toContain('private');

    const firstRecord = JSON.parse(chunks[0]!) as {
      err?: { type: string; name?: string; code?: string; stackFrames?: string[] };
    };
    expect(firstRecord.err?.type).toBe('Error');
    expect(firstRecord.err?.name).toBe('TypeError');
    expect(firstRecord.err?.code).toBe('P2002');
    expect(Array.isArray(firstRecord.err?.stackFrames)).toBe(true);
    expect(firstRecord.err?.stackFrames?.[0]).toMatch(/^at /);
  });

  it('sanitizes unsafe error names and codes so raw input cannot sneak into log fields', () => {
    const chunks: string[] = [];
    const logger = new PinoLogger('redaction-test', { write: (line) => chunks.push(line) });
    logger.getPinoLogger().level = 'info';

    const sneaky = Object.assign(new Error('secret payload'), {
      name: 'secret@example.test',
      code: 'SQL detail: secret@example.test',
    });
    logger.error('Sneaky error', {}, sneaky);

    const output = chunks.join('');
    expect(output).not.toContain('secret');
    const record = JSON.parse(chunks[0]!) as { err?: { name?: string; code?: string } };
    expect(record.err?.name).toBe('Error');
    expect(record.err?.code).toBeUndefined();
  });
});
