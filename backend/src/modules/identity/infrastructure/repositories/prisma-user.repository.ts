import {
  UniqueConstraintError,
  InfrastructureError,
  OptimisticLockError,
} from '../../../../shared/errors/app-error.js';
import { PrismaClient } from '../../../../shared/prisma/generated/client.js';
import { User } from '../../domain/entities/user.entity.js';
import {
  IUserRepository,
  RegistrationConsent,
  isValidRegistrationConsent,
} from '../../domain/ports/user-repository.port.js';
import { PrismaUserMapper } from '../mappers/prisma-user.mapper.js';

export class PrismaUserRepository implements IUserRepository {
  constructor(private readonly prisma: PrismaClient) {}

  async create(user: User, consents?: RegistrationConsent[]): Promise<void> {
    if (consents && !consents.every((consent) => isValidRegistrationConsent(consent))) {
      throw new InfrastructureError('Invalid consent event payload');
    }
    try {
      await this.prisma.user.create({
        data: {
          ...PrismaUserMapper.toPersistence(user),
          ...(consents?.length && { consents: { create: consents } }),
        },
      });
    } catch (error: unknown) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      if ((error as any).code === 'P2002') {
        throw new UniqueConstraintError('Email already exists', undefined, error);
      }
      throw new InfrastructureError('Failed to create user', undefined, error);
    }
  }

  async findById(id: string): Promise<User | null> {
    try {
      const prismaUser = await this.prisma.user.findUnique({
        where: { id },
      });
      if (prismaUser && prismaUser.deleted_at !== null) {
        return null;
      }
      return prismaUser ? PrismaUserMapper.toDomain(prismaUser) : null;
    } catch (error) {
      throw new InfrastructureError('Failed to find user by id', undefined, error);
    }
  }

  async findByEmail(email: string): Promise<User | null> {
    try {
      const prismaUser = await this.prisma.user.findUnique({
        where: { email },
      });
      // The DB schema uses a partial index (WHERE deleted_at IS NULL).
      // Since Prisma does not model partial indexes in schema.prisma, findUnique
      // doesn't inherently know about the 'deleted_at IS NULL' rule. We must manually
      // filter out soft-deleted users here to match the DB semantics.
      if (prismaUser && prismaUser.deleted_at !== null) {
        return null;
      }
      return prismaUser ? PrismaUserMapper.toDomain(prismaUser) : null;
    } catch (error) {
      throw new InfrastructureError('Failed to find user by email', undefined, error);
    }
  }

  async existsByEmail(email: string): Promise<boolean> {
    try {
      const count = await this.prisma.user.count({
        where: {
          email,
          deleted_at: null,
        },
      });
      return count > 0;
    } catch (error) {
      throw new InfrastructureError('Failed to check user existence', undefined, error);
    }
  }

  async existsActiveById(id: string): Promise<boolean> {
    try {
      return (await this.prisma.user.count({ where: { id, deleted_at: null } })) > 0;
    } catch (error: unknown) {
      throw new InfrastructureError('Failed to check active user', undefined, error);
    }
  }

  async deleteById(id: string, passwordHash: string): Promise<boolean> {
    try {
      const result = await this.prisma.user.deleteMany({
        where: { id, deleted_at: null, password_hash: passwordHash },
      });
      return result.count === 1;
    } catch (error: unknown) {
      throw new InfrastructureError('Failed to delete account', undefined, error);
    }
  }

  async update(user: User): Promise<void> {
    try {
      const data = PrismaUserMapper.toUpdatePersistence(user);

      // Optimistic locking: update where id and current version match
      const result = await this.prisma.user.updateMany({
        where: {
          id: user.id,
          version: user.version,
        },
        data: {
          ...data,
          version: { increment: 1 },
        },
      });

      if (result.count === 0) {
        throw new OptimisticLockError('User not found or version mismatch during update');
      }
    } catch (error: unknown) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      if ((error as any).code === 'P2002') {
        throw new UniqueConstraintError('Email already exists', undefined, error);
      }
      if (error instanceof InfrastructureError) {
        throw error;
      }
      throw new InfrastructureError('Failed to update user', undefined, error);
    }
  }
}
