import { ILogger } from '../../../../shared/logger/logger.interface.js';
import { User } from '../../domain/entities/user.entity.js';
import { IEmailVerificationService } from '../../domain/ports/email-verification.port.js';

export class ConsoleEmailVerificationAdapter implements IEmailVerificationService {
  constructor(private readonly logger: ILogger) {}

  async sendVerification(user: User): Promise<void> {
    this.logger.info('Email verification placeholder invoked', {
      module: 'identity',
      action: 'email_verification_placeholder',
      userId: user.id,
    });
  }
}
