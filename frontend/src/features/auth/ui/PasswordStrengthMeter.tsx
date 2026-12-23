import { cn } from "@shared/lib/cn";

import {
  evaluatePasswordStrength,
  type PasswordStrengthTier,
} from "../model/passwordStrength";

const TIER_BAR_CLASS: Record<PasswordStrengthTier, string> = {
  weak: "bg-danger",
  medium: "bg-accent-action",
  good: "bg-accent-secondary",
  strong: "bg-success",
};

const TIER_TEXT_CLASS: Record<PasswordStrengthTier, string> = {
  weak: "text-danger",
  medium: "text-accent-action",
  good: "text-accent-secondary",
  strong: "text-success",
};

interface PasswordStrengthMeterProps {
  password: string;
}

export function PasswordStrengthMeter({
  password,
}: PasswordStrengthMeterProps) {
  if (!password) {
    return null;
  }

  const strength = evaluatePasswordStrength(password);

  return (
    <div
      className="auth-feedback-enter mt-2 flex flex-col gap-1.5"
      aria-live="polite"
    >
      <div className="flex gap-1.5" aria-hidden="true">
        {([1, 2, 3, 4] as const).map((step) => (
          <span
            key={step}
            className={cn(
              "h-1.5 flex-1 rounded-full transition-colors duration-200 motion-reduce:transition-none",
              step <= strength.score
                ? TIER_BAR_CLASS[strength.tier]
                : "bg-border-subtle",
            )}
          />
        ))}
      </div>

      <div className="gap-y-0.5 flex flex-wrap items-center justify-between gap-x-2 text-body-sm">
        <span className="text-secondary">
          Độ mạnh mật khẩu:{" "}
          <strong className={cn("font-medium", TIER_TEXT_CLASS[strength.tier])}>
            {strength.label}
          </strong>
        </span>
        {!strength.meetsRequired && (
          <span className="text-secondary">Ít nhất 8 ký tự và 1 chữ số</span>
        )}
      </div>
    </div>
  );
}
