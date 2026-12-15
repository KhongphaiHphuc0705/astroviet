import crypto from 'node:crypto';

import {
  BadRequestError,
  ConflictError,
  ServiceUnavailableError,
  UniqueConstraintError,
  ValidationError,
} from '../../../../shared/errors/app-error.js';
import { ErrorCode } from '../../../../shared/errors/error-codes.js';
import { ILogger } from '../../../../shared/logger/logger.interface.js';
import { User } from '../../domain/entities/user.entity.js';
import { IEmailVerificationService } from '../../domain/ports/email-verification.port.js';
import { IPasswordHasher } from '../../domain/ports/password-hasher.port.js';
import { IUserRepository, RegistrationConsent } from '../../domain/ports/user-repository.port.js';

export interface RegisterCommand {
  email: string;
  password: string;
  displayName?: string;
  termsAccepted?: boolean;
  termsVersion?: string;
  birthDataConsent?: boolean;
  privacyVersion?: string;
}

export const REGISTRATION_PREVIEW_VERSION = '2026-12-14-draft';

export interface RegisterUserOutput {
  user: User;
}

export class RegisterUserUseCase {
  constructor(
    private readonly userRepo: IUserRepository,
    private readonly passwordHasher: IPasswordHasher,
    private readonly emailVerificationService: IEmailVerificationService,
    private readonly logger: ILogger,
    private readonly requirePreviewConsent = false,
  ) {}

  async execute(command: RegisterCommand): Promise<RegisterUserOutput> {
    if (!this.requirePreviewConsent && (command.termsVersion || command.privacyVersion)) {
      throw new ServiceUnavailableError(
        ErrorCode.REGISTRATION_CONSENT_PREVIEW_UNAVAILABLE,
        'Registration consent preview is disabled on the server',
      );
    }
    const consents = this.requirePreviewConsent ? this.validatePreviewConsent(command) : undefined;
    const isDuplicate = await this.userRepo.existsByEmail(command.email);
    if (isDuplicate) {
      throw new ConflictError(ErrorCode.EMAIL_ALREADY_EXISTS, 'Email đã được sử dụng');
    }

    const passwordHash = await this.passwordHasher.hash(command.password);

    const user: User = {
      id: crypto.randomUUID(),
      email: command.email,
      passwordHash,
      displayName: command.displayName ?? null,
      role: 'user',
      emailVerifiedAt: null,
      createdAt: new Date(),
      updatedAt: new Date(),
      deletedAt: null,
      version: 1,
    };

    try {
      if (consents) await this.userRepo.create(user, consents);
      else await this.userRepo.create(user);
    } catch (error) {
      if (error instanceof UniqueConstraintError) {
        throw new ConflictError(ErrorCode.EMAIL_ALREADY_EXISTS, 'Email đã được sử dụng');
      }
      throw error;
    }

    try {
      await this.emailVerificationService.sendVerification(user);
    } catch {
      this.logger.warn('Failed to send email verification placeholder', {
        userId: user.id,
      });
    }

    return { user };
  }

  private validatePreviewConsent(command: RegisterCommand): RegistrationConsent[] {
    const fieldErrors: Record<string, string[]> = {};
    if (command.termsAccepted !== true) fieldErrors.termsAccepted = ['Cần chấp nhận Điều khoản.'];
    if (command.birthDataConsent !== true)
      fieldErrors.birthDataConsent = ['Cần xác nhận lựa chọn xử lý dữ liệu sinh.'];
    if (!command.termsVersion) fieldErrors.termsVersion = ['Thiếu phiên bản Điều khoản.'];
    if (!command.privacyVersion)
      fieldErrors.privacyVersion = ['Thiếu phiên bản Chính sách riêng tư.'];
    if (Object.keys(fieldErrors).length) {
      throw new BadRequestError(ErrorCode.MALFORMED_REQUEST, 'Missing consent fields', {
        fieldErrors,
      });
    }
    if (
      command.termsVersion !== REGISTRATION_PREVIEW_VERSION ||
      command.privacyVersion !== REGISTRATION_PREVIEW_VERSION
    ) {
      throw new ValidationError(
        ErrorCode.POLICY_VERSION_MISMATCH,
        'Registration policy version changed',
      );
    }
    return [
      { purpose: 'terms', action: 'accepted', policy_version: REGISTRATION_PREVIEW_VERSION },
      { purpose: 'birth_data', action: 'granted', policy_version: REGISTRATION_PREVIEW_VERSION },
    ];
  }
}
