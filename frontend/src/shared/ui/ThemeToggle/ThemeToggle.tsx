import { Moon, Sun } from "lucide-react";

import { cn } from "@shared/lib/cn";
import { usePreferenceStore } from "@shared/stores/preferenceStore";

export interface ThemeToggleProps {
  className?: string;
}

export function ThemeToggle({ className }: ThemeToggleProps) {
  const resolvedTheme = usePreferenceStore((state) => state.resolvedTheme);
  const preference = usePreferenceStore((state) => state.preference);
  const setPreference = usePreferenceStore((state) => state.setPreference);

  const currentTheme = preference === "system" ? resolvedTheme : preference;
  const isDark = currentTheme === "dark";

  const handleToggle = () => {
    const nextTheme = isDark ? "light" : "dark";
    setPreference(nextTheme);
  };

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label="Giao diện tối"
      title={
        isDark ? "Chuyển sang giao diện sáng" : "Chuyển sang giao diện tối"
      }
      onClick={handleToggle}
      className={cn(
        "relative inline-flex h-hit-area w-hit-area shrink-0 cursor-pointer items-center justify-center rounded-md text-secondary transition-colors hover:bg-surface-hover hover:text-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-surface active:bg-surface-hover motion-reduce:transition-none",
        "sm:w-[76px] sm:justify-between sm:rounded-full sm:border sm:border-subtle sm:bg-canvas sm:px-2 sm:hover:border-strong sm:hover:bg-canvas",
        className,
      )}
    >
      {/* Compact single-icon presentation below sm (< 640px) */}
      <span aria-hidden="true" className="inline-flex sm:hidden">
        {isDark ? <Sun size={20} /> : <Moon size={20} />}
      </span>

      {/* Pill switch presentation from sm (>= 640px) */}
      <span
        aria-hidden="true"
        className={cn(
          "relative z-[1] hidden h-8 w-8 items-center justify-center rounded-full transition-colors motion-reduce:transition-none sm:inline-flex",
          !isDark
            ? "bg-surface text-header-brand shadow-level-1"
            : "text-secondary",
        )}
      >
        <Sun size={16} />
      </span>
      <span
        aria-hidden="true"
        className={cn(
          "relative z-[1] hidden h-8 w-8 items-center justify-center rounded-full transition-colors motion-reduce:transition-none sm:inline-flex",
          isDark
            ? "bg-surface-raised text-header-brand shadow-level-1"
            : "text-secondary",
        )}
      >
        <Moon size={16} />
      </span>
    </button>
  );
}
