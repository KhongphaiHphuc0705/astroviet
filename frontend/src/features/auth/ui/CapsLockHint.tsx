import { ArrowBigUpDash } from "lucide-react";

interface CapsLockHintProps {
  active: boolean;
}

export function CapsLockHint({ active }: CapsLockHintProps) {
  if (!active) {
    return null;
  }

  return (
    <p
      aria-live="polite"
      className="auth-feedback-enter mt-1.5 flex items-center gap-1.5 text-body-sm font-medium text-accent-action"
    >
      <ArrowBigUpDash size={15} aria-hidden="true" className="shrink-0" />
      <span>Caps Lock đang bật</span>
    </p>
  );
}
