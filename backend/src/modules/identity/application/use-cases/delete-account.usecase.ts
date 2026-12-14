import { AuthenticationError, AuthorizationError } from '../../../../shared/errors/app-error.js';
import { ErrorCode } from '../../../../shared/errors/error-codes.js';
import { IPasswordHasher } from '../../domain/ports/password-hasher.port.js';
import { IUserRepository } from '../../domain/ports/user-repository.port.js';

export class DeleteAccountUseCase {
  constructor(
    private readonly userRepository: Pick<IUserRepository, 'findById' | 'deleteById'>,
    private readonly passwordHasher: Pick<IPasswordHasher, 'verify'>,
  ) {}

  async execute(userId: string, password: string): Promise<void> {
    const user = await this.userRepository.findById(userId);
    if (!user) {
      throw new AuthenticationError(ErrorCode.UNAUTHORIZED, 'Account is no longer active');
    }
    if (!(await this.passwordHasher.verify(password, user.passwordHash))) {
      throw new AuthorizationError(
        ErrorCode.PASSWORD_CONFIRMATION_FAILED,
        'Password confirmation failed',
      );
    }
    // The conditional delete also handles concurrent removal or credential changes.
    if (!(await this.userRepository.deleteById(userId, user.passwordHash))) {
      throw new AuthenticationError(
        ErrorCode.UNAUTHORIZED,
        'Account confirmation is no longer valid',
      );
    }
  }
}
