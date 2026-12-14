import { describe, expect, it } from 'vitest';

import { PinoLogger } from '../../../src/shared/logger/pino.logger.js';

describe('Pino log redaction', () => {
  it('drops unstructured error details and preserves safe context', () => {
    const chunks: string[] = [];
    const logger = new PinoLogger('redaction-test', { write: (line) => chunks.push(line) });
    logger.getPinoLogger().level = 'info';

    const error = new Error('private message', { cause: new Error('private cause') });
    logger.error('Database request failed', { requestId: 'request-test' }, error);
    logger.warn('Lookup rejected', { err: error, password: 'private password' });

    const output = chunks.join('');
    expect(output).toContain('"requestId":"request-test"');
    expect(output).toContain('"err":{"type":"Error"}');
    expect(output).not.toContain('private');
  });
});
