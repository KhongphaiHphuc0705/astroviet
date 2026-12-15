import { User } from '../entities/user.entity.js';

export const USER_CONSENT_PURPOSES = ['terms', 'birth_data'] as const;
export type UserConsentPurpose = (typeof USER_CONSENT_PURPOSES)[number];

export const USER_CONSENT_ACTIONS = ['accepted', 'granted', 'withdrawn'] as const;
export type UserConsentAction = (typeof USER_CONSENT_ACTIONS)[number];

export type RegistrationConsent =
  | {
      purpose: 'terms';
      action: 'accepted' | 'withdrawn';
      policy_version: string;
    }
  | {
      purpose: 'birth_data';
      action: 'granted' | 'withdrawn';
      policy_version: string;
    };

export function isValidRegistrationConsent(value: unknown): value is RegistrationConsent {
  if (!value || typeof value !== 'object') return false;
  const candidate = value as Record<string, unknown>;
  if (
    typeof candidate.policy_version !== 'string' ||
    candidate.policy_version.trim().length === 0
  ) {
    return false;
  }
  if (candidate.purpose === 'terms') {
    return candidate.action === 'accepted' || candidate.action === 'withdrawn';
  }
  if (candidate.purpose === 'birth_data') {
    return candidate.action === 'granted' || candidate.action === 'withdrawn';
  }
  return false;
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
