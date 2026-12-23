import { Contrast } from "lucide-react";
import {
  type MouseEvent,
  type ReactNode,
  useCallback,
  useMemo,
  useRef,
} from "react";
import { Link, useLocation } from "react-router-dom";

import { usePreferenceStore } from "@shared/stores/preferenceStore";
import { SiteFooter } from "@shared/ui/SiteFooter";
import { SkipLink } from "@shared/ui/SkipLink";

import { AuthOrbit } from "./AuthOrbit";
import { AuthStarfield } from "./AuthStarfield";

/** Computes the astronomical Julian Date (JD) for a given Date instant. */
export function computeJulianDate(date: Date): string {
  const jd = date.getTime() / 86_400_000 + 2_440_587.5;
  return jd.toFixed(1);
}

export function AuthLayout({ children }: { children: ReactNode }) {
  const resolvedTheme = usePreferenceStore((state) => state.resolvedTheme);
  const preference = usePreferenceStore((state) => state.preference);
  const setPreference = usePreferenceStore((state) => state.setPreference);
  const { pathname } = useLocation();
  const orbitPaneRef = useRef<HTMLDivElement | null>(null);

  const currentTheme = preference === "system" ? resolvedTheme : preference;
  const isDark = currentTheme === "dark";

  const julianDate = useMemo(() => computeJulianDate(new Date()), []);

  const handleToggleTheme = () => {
    setPreference(isDark ? "light" : "dark");
  };

  const handleOrbitMouseMove = useCallback(
    (event: MouseEvent<HTMLDivElement>) => {
      const container = orbitPaneRef.current;
      if (!container) return;
      const rect = container.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const nx = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
      container.style.setProperty("--auth-px", nx.toFixed(3));
      container.style.setProperty("--auth-py", ny.toFixed(3));
    },
    [],
  );

  const handleOrbitMouseLeave = useCallback(() => {
    const container = orbitPaneRef.current;
    if (!container) return;
    container.style.setProperty("--auth-px", "0");
    container.style.setProperty("--auth-py", "0");
  }, []);

  return (
    <div
      data-auth-layout=""
      className="relative flex min-h-screen flex-col overflow-x-clip bg-canvas text-primary transition-colors duration-200 motion-reduce:transition-none lg:grid lg:grid-cols-2 lg:grid-rows-[auto_1fr_auto]"
    >
      <SkipLink />

      {/* Theme-aware atmospheric gradient backdrop (pure CSS, replaces KG-S6-09 asset) */}
      <div
        aria-hidden="true"
        className="auth-backdrop pointer-events-none absolute inset-0 z-[0]"
      />

      {/* Ambient twinkling starfield spanning both Orbit and Auth form backdrop */}
      <AuthStarfield />

      {/* Top bar: single brand link + theme toggle in DOM across desktop and mobile */}
      <header className="relative z-[1] grid grid-cols-[1fr_auto] items-center gap-3 border-b border-subtle px-4 py-3 lg:col-span-2 lg:row-start-1 lg:grid-cols-2 lg:gap-0 lg:border-b-0 lg:p-0">
        <div className="flex flex-col items-start lg:flex-row lg:items-baseline lg:justify-between lg:border-r lg:border-subtle lg:px-8 lg:pt-8 lg:pb-4">
          <Link
            to="/"
            className="inline-flex min-h-hit-area items-center rounded-sm font-display text-[28px] leading-[1.2] font-bold text-primary transition-colors hover:text-accent-action focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-canvas focus-visible:outline-none motion-reduce:transition-none lg:text-display-lg"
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

        <div className="flex items-center justify-end lg:px-8 lg:pt-6 lg:pb-2">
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
            className="inline-flex h-hit-area w-hit-area shrink-0 items-center justify-center rounded-md border border-input-boundary bg-surface text-primary transition-colors hover:bg-surface-hover focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-canvas focus-visible:outline-none motion-reduce:transition-none"
          >
            <Contrast size={18} aria-hidden="true" />
          </button>
        </div>
      </header>

      {/* Desktop decorative Orbit column (left) with subtle hover micro-parallax */}
      <div
        ref={orbitPaneRef}
        aria-hidden="true"
        onMouseMove={handleOrbitMouseMove}
        onMouseLeave={handleOrbitMouseLeave}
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
        <div
          key={pathname}
          className="auth-card-enter w-full max-w-md rounded-lg border border-subtle bg-surface p-5 shadow-level-4 transition-colors duration-200 motion-reduce:transition-none sm:p-8"
        >
          {children}
        </div>
      </main>

      {/* Desktop decorative ephemeris footer strip (left) */}
      <div
        aria-hidden="true"
        className="relative z-[1] hidden items-center justify-between gap-4 border-t border-r border-subtle bg-canvas px-8 py-6 transition-colors duration-200 motion-reduce:transition-none lg:col-start-1 lg:row-start-3 lg:flex"
      >
        <span className="text-body-sm text-secondary">
          Công cụ tính toán lịch thiên văn &amp; bản đồ sao phương Tây
        </span>
        <span className="shrink-0 font-data text-data-sm text-secondary">
          UTC+07:00 · JD {julianDate}
        </span>
      </div>

      {/* Shared legal footer */}
      <SiteFooter className="relative z-[1] mt-auto w-full bg-canvas transition-colors duration-200 motion-reduce:transition-none lg:col-start-2 lg:row-start-3 lg:mt-0" />
    </div>
  );
}
