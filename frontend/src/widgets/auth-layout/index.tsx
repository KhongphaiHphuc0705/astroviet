import { Contrast } from "lucide-react";
import type { ReactNode } from "react";
import { Link } from "react-router-dom";

import { usePreferenceStore } from "@shared/stores/preferenceStore";
import { SiteFooter } from "@shared/ui/SiteFooter";
import { SkipLink } from "@shared/ui/SkipLink";

import { AuthOrbit } from "./AuthOrbit";

export function AuthLayout({ children }: { children: ReactNode }) {
  const resolvedTheme = usePreferenceStore((state) => state.resolvedTheme);
  const preference = usePreferenceStore((state) => state.preference);
  const setPreference = usePreferenceStore((state) => state.setPreference);

  const currentTheme = preference === "system" ? resolvedTheme : preference;
  const isDark = currentTheme === "dark";

  const handleToggleTheme = () => {
    setPreference(isDark ? "light" : "dark");
  };

  return (
    <div
      data-auth-layout=""
      className="relative flex min-h-screen flex-col overflow-x-clip bg-canvas text-primary lg:grid lg:grid-cols-2 lg:grid-rows-[auto_1fr_auto]"
    >
      <SkipLink />

      {/* Theme-aware atmospheric gradient backdrop (pure CSS, replaces KG-S6-09 asset) */}
      <div
        aria-hidden="true"
        className="auth-backdrop pointer-events-none absolute inset-0 z-[0]"
      />

      {/* Top bar: single brand link + theme toggle in DOM across desktop and mobile */}
      <header className="relative z-[1] grid grid-cols-[1fr_auto] items-center gap-3 border-b border-subtle px-4 py-3 lg:col-span-2 lg:row-start-1 lg:grid-cols-2 lg:gap-0 lg:border-b-0 lg:p-0">
        <div className="flex flex-col items-start lg:flex-row lg:items-baseline lg:justify-between lg:border-r lg:border-subtle lg:px-8 lg:pb-4 lg:pt-8">
          <Link
            to="/"
            className="inline-flex min-h-hit-area items-center rounded-sm font-display text-[28px] font-bold leading-[1.2] text-primary transition-colors hover:text-accent-action focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-canvas motion-reduce:transition-none lg:text-display-lg"
          >
            AstroViet
          </Link>
          <span
            aria-hidden="true"
            className="font-data text-data-sm text-secondary"
          >
            10°46&apos;N · 106°42&apos;E
            <span className="lg:hidden"> · UTC+07:00</span>
          </span>
        </div>

        <div className="flex items-center justify-end lg:px-8 lg:pb-2 lg:pt-6">
          <button
            type="button"
            role="switch"
            aria-checked={isDark}
            aria-label="Giao diện tối"
            title={
              isDark
                ? "Chuyển sang giao diện sáng"
                : "Chuyển sang giao diện tối"
            }
            onClick={handleToggleTheme}
            className="inline-flex h-hit-area w-hit-area shrink-0 items-center justify-center rounded-md border border-input-boundary bg-surface text-primary transition-colors hover:bg-surface-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-canvas motion-reduce:transition-none"
          >
            <Contrast size={18} aria-hidden="true" />
          </button>
        </div>
      </header>

      {/* Desktop decorative Orbit column (left) */}
      <div
        aria-hidden="true"
        className="relative z-[1] hidden items-center justify-center border-r border-subtle px-10 py-8 lg:col-start-1 lg:row-start-2 lg:flex"
      >
        <AuthOrbit />
      </div>

      {/* Main form content (right column on desktop, centered single column on mobile) */}
      <main
        id="main-content"
        tabIndex={-1}
        className="relative z-[1] flex flex-1 items-center justify-center px-4 py-8 focus:outline-none sm:py-10 lg:col-start-2 lg:row-start-2 lg:px-8 lg:py-12"
      >
        <div className="w-full max-w-md rounded-lg border border-subtle bg-surface p-5 shadow-level-4 sm:p-8">
          {children}
        </div>
      </main>

      {/* Desktop decorative ephemeris footer strip (left) */}
      <div
        aria-hidden="true"
        className="relative z-[1] hidden items-center justify-between gap-4 border-r border-t border-subtle bg-canvas px-8 py-6 lg:col-start-1 lg:row-start-3 lg:flex"
      >
        <span className="text-body-sm text-secondary">
          Công cụ tính toán lịch thiên văn &amp; bản đồ sao phương Tây
        </span>
        <span className="shrink-0 font-data text-data-sm text-secondary">
          UTC+07:00 · JD 2461029.5
        </span>
      </div>

      {/* Shared legal footer */}
      <SiteFooter className="relative z-[1] mt-auto w-full bg-canvas lg:col-start-2 lg:row-start-3 lg:mt-0" />
    </div>
  );
}
