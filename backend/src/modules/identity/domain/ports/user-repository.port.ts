import { User } from '../entities/user.entity.js';

export interface RegistrationConsent {
  purpose: 'terms' | 'birth_data';
  action: 'accepted' | 'granted';
  policy_version: string;
}

export interface IUserRepository {
  create(user: User, consents?: RegistrationConsent[]): Promise<void>;
  findById(id: string): Promise<User | null>;
  findByEmail(email: string): Promise<User | null>;
  existsByEmail(email: string): Promise<boolean>;
  existsActiveById(id: string): Promise<boolean>;
  deleteById(id: string, passwordHash: string): Promise<boolean>;
  update(user: User): Promise<void>;
}
