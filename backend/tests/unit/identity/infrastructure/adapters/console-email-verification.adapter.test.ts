import { describe, it, expect, vi, beforeEach } from 'vitest';

import { User } from '../../../../../src/modules/identity/domain/entities/user.entity.js';
import { ConsoleEmailVerificationAdapter } from '../../../../../src/modules/identity/infrastructure/adapters/console-email-verification.adapter.js';
import { ILogger } from '../../../../../src/shared/logger/logger.interface.js';

describe('ConsoleEmailVerificationAdapter', () => {
  let mockLogger: {
    info: ReturnType<typeof vi.fn>;
    warn: ReturnType<typeof vi.fn>;
    error: ReturnType<typeof vi.fn>;
    debug: ReturnType<typeof vi.fn>;
  };
  let adapter: ConsoleEmailVerificationAdapter;

  beforeEach(() => {
    mockLogger = {
      info: vi.fn(),
      warn: vi.fn(),
      error: vi.fn(),
      debug: vi.fn(),
    };
    adapter = new ConsoleEmailVerificationAdapter(mockLogger as unknown as ILogger);
  });

  it('should log only the placeholder event and user ID', async () => {
    const mockUser: User = {
      id: 'test-user-id',
      email: 'test@example.com',
      passwordHash: 'hash',
      displayName: 'Test',
      role: 'user',
      emailVerifiedAt: null,
      createdAt: new Date(),
      updatedAt: new Date(),
      deletedAt: null,
      version: 1,
    };

    await adapter.sendVerification(mockUser);

    expect(mockLogger.info).toHaveBeenCalledTimes(1);
    expect(mockLogger.info).toHaveBeenCalledWith('Email verification placeholder invoked', {
      module: 'identity',
      action: 'email_verification_placeholder',
      userId: 'test-user-id',
    });
  });
});
