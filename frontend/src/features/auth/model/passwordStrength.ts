export type PasswordStrengthTier = "weak" | "medium" | "good" | "strong";

export interface PasswordStrengthResult {
  readonly score: 1 | 2 | 3 | 4;
  readonly tier: PasswordStrengthTier;
  readonly label: "Yếu" | "Trung bình" | "Tốt" | "Mạnh";
  readonly meetsMinLength: boolean;
  readonly hasDigit: boolean;
  readonly hasMixedCase: boolean;
  readonly hasSpecialOrLong: boolean;
  readonly meetsRequired: boolean;
}

/**
 * Evaluates password strength aligned with `registerSchema` rules
 * (minimum 8 characters + at least 1 digit). Purely advisory UI feedback;
 * backend and Zod validation contracts remain unchanged.
 */
export function evaluatePasswordStrength(
  password: string,
): PasswordStrengthResult {
  const meetsMinLength = password.length >= 8;
  const hasDigit = /\d/.test(password);
  const hasMixedCase = /[a-z]/.test(password) && /[A-Z]/.test(password);
  const hasSpecialOrLong =
    /[^A-Za-z0-9]/.test(password) || password.length >= 12;
  const meetsRequired = meetsMinLength && hasDigit;

  if (!meetsRequired) {
    return {
      score: 1,
      tier: "weak",
      label: "Yếu",
      meetsMinLength,
      hasDigit,
      hasMixedCase,
      hasSpecialOrLong,
      meetsRequired,
    };
  }

  let extra = 0;
  if (hasMixedCase) extra += 1;
  if (hasSpecialOrLong) extra += 1;

  if (extra === 0) {
    return {
      score: 2,
      tier: "medium",
      label: "Trung bình",
      meetsMinLength,
      hasDigit,
      hasMixedCase,
      hasSpecialOrLong,
      meetsRequired,
    };
  }

  if (extra === 1) {
    return {
      score: 3,
      tier: "good",
      label: "Tốt",
      meetsMinLength,
      hasDigit,
      hasMixedCase,
      hasSpecialOrLong,
      meetsRequired,
    };
  }

  return {
    score: 4,
    tier: "strong",
    label: "Mạnh",
    meetsMinLength,
    hasDigit,
    hasMixedCase,
    hasSpecialOrLong,
    meetsRequired,
  };
}
