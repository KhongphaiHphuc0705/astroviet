import { pino, Logger, DestinationStream, LoggerOptions } from 'pino';

import { env, Environment } from '../../config/env.config.js';

import { ILogger } from './logger.interface.js';

export const REDACT_PATHS = [
  'password',
  '*.password',
  '*.*.password',
  'passwordHash',
  '*.passwordHash',
  '*.*.passwordHash',
  'token',
  '*.token',
  '*.*.token',
  'tokenHash',
  '*.tokenHash',
  '*.*.tokenHash',
  'accessToken',
  '*.accessToken',
  '*.*.accessToken',
  'refreshToken',
  '*.refreshToken',
  '*.*.refreshToken',
  'rawToken',
  '*.rawToken',
  '*.*.rawToken',
  'req.headers.authorization',
  'req.headers.cookie',
  'res.headers["set-cookie"]',
];

const SAFE_NAME_PATTERN = /^[A-Za-z][A-Za-z0-9_]{0,63}$/;
const SAFE_CODE_PATTERN = /^[A-Za-z0-9_-]{1,64}$/;
const MAX_STACK_FRAMES = 10;

export interface SafeLogError {
  type: string;
  name?: string;
  code?: string;
  errorCode?: string;
  stackFrames?: string[];
}

function readSafeToken(value: unknown, pattern: RegExp): string | undefined {
  if (typeof value !== 'string') return undefined;
  const trimmed = value.trim();
  return pattern.test(trimmed) ? trimmed : undefined;
}

function extractStackFrames(stack?: string): string[] | undefined {
  if (!stack) return undefined;
  const frames = stack
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line.startsWith('at '))
    .slice(0, MAX_STACK_FRAMES);
  return frames.length > 0 ? frames : undefined;
}

// Preserve error name, safe technical codes and stack frames (omitting raw messages and SQL params)
// so production 5xx failures remain diagnosable without leaking PII or request inputs.
export function summarizeLogError(error: unknown): SafeLogError | undefined {
  if (error === undefined) return undefined;
  if (!(error instanceof Error)) {
    return { type: 'UnknownError' };
  }

  const record = error as unknown as Record<string, unknown>;
  const causeRecord =
    error.cause && typeof error.cause === 'object'
      ? (error.cause as Record<string, unknown>)
      : undefined;

  const name = readSafeToken(error.name, SAFE_NAME_PATTERN) ?? 'Error';
  const code =
    readSafeToken(record.code, SAFE_CODE_PATTERN) ??
    readSafeToken(causeRecord?.code, SAFE_CODE_PATTERN);
  const errorCode = readSafeToken(record.errorCode, SAFE_CODE_PATTERN);
  const stackFrames = extractStackFrames(error.stack);

  return {
    type: 'Error',
    name,
    ...(code ? { code } : {}),
    ...(errorCode ? { errorCode } : {}),
    ...(stackFrames ? { stackFrames } : {}),
  };
}

export class PinoLogger implements ILogger {
  private logger: Logger;

  constructor(name?: string, customStream?: DestinationStream) {
    const isProd = env.NODE_ENV === Environment.PRODUCTION;
    const options: LoggerOptions = {
      name,
      level: env.LOG_LEVEL,
      redact: REDACT_PATHS,
      serializers: { err: summarizeLogError },
      transport:
        isProd || customStream
          ? undefined
          : {
              target: 'pino-pretty',
              options: {
                colorize: true,
                translateTime: 'SYS:standard',
                ignore: 'pid,hostname',
              },
            },
    };

    if (customStream) {
      this.logger = pino(options, customStream);
    } else {
      this.logger = pino(options);
    }
  }

  getPinoLogger(): Logger {
    return this.logger;
  }

  info(message: string, context?: Record<string, unknown>): void {
    this.logger.info(context || {}, message);
  }

  warn(message: string, context?: Record<string, unknown>): void {
    this.logger.warn(context || {}, message);
  }

  error(message: string, context?: Record<string, unknown>, err?: Error): void {
    this.logger.error({ ...context, err }, message);
  }

  debug(message: string, context?: Record<string, unknown>): void {
    this.logger.debug(context || {}, message);
  }
}

// Application-wide default instance, can be injected where DI is not available
export const defaultLogger = new PinoLogger('AstroViet');
