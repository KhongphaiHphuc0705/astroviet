import type { ReactNode } from "react";

import {
  GEONAMES_URL,
  PRIVACY_PATH,
  SOURCE_REPO_URL,
  TERMS_PATH,
} from "@shared/config/constants";
import { cn } from "@shared/lib/cn";
import { Stack } from "@shared/ui/Stack";

export interface SiteFooterProps {
  /** Optional internal link rendered before external legal links (e.g., "Kiến thức" in MarketingLayout). */
  leadingNavLink?: ReactNode;
  /** Visual variant: "default" on standard canvas, "overlay" over dark translucent auth backdrop. */
  variant?: "default" | "overlay";
  className?: string;
}

export function SiteFooter({
  leadingNavLink,
  variant = "default",
  className,
}: SiteFooterProps) {
  const isOverlay = variant === "overlay";

  const linkClass = cn(
    "rounded-sm text-body-sm underline-offset-4 transition-colors hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary focus-visible:ring-offset-2",
    isOverlay
      ? "text-white/90 hover:text-white"
      : "text-secondary hover:text-primary auth:text-accent-action auth:hover:text-auth-action-hover auth:active:text-auth-action-pressed auth:focus-visible:ring-focus auth:focus-visible:ring-offset-canvas",
  );

  const metaClass = cn(
    "text-center text-body-sm",
    isOverlay ? "text-white/80" : "text-secondary",
  );

  return (
    <Stack
      as="footer"
      className={cn(
        "mt-auto px-4 py-6 md:px-8",
        isOverlay ? "border-white/15 border-t" : "border-t border-subtle",
        className,
      )}
      align="center"
      gap="2"
    >
      <nav
        aria-label="Chân trang"
        className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2"
      >
        {leadingNavLink}
        <a href={PRIVACY_PATH} className={linkClass}>
          Chính sách riêng tư
        </a>
        <a href={TERMS_PATH} className={linkClass}>
          Điều khoản sử dụng
        </a>
        <a
          href={SOURCE_REPO_URL}
          target="_blank"
          rel="noopener noreferrer"
          className={linkClass}
        >
          Mã nguồn
        </a>
      </nav>

      <p className={metaClass}>
        Dữ liệu địa danh từ{" "}
        <a
          href={GEONAMES_URL}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(linkClass, "underline")}
        >
          GeoNames
        </a>{" "}
        (CC-BY 4.0) · © 2026 AstroViet (AGPL-3.0)
      </p>
    </Stack>
  );
}
