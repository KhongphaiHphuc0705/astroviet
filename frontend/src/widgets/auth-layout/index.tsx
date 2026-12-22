import React from "react";

import { Container } from "@shared/ui/Container";
import { SiteFooter } from "@shared/ui/SiteFooter";
import { Stack } from "@shared/ui/Stack";

export function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <Stack
      data-auth-layout=""
      className="relative min-h-screen overflow-hidden bg-[#0b1021] text-primary"
      align="center"
      justify="between"
    >
      {/* Original pure-CSS celestial backdrop (replaces removed third-party raster asset — KG-S6-09) */}
      <div
        aria-hidden="true"
        className="z-0 pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 80% 55% at 50% 0%, rgba(99, 102, 241, 0.28), transparent 70%), radial-gradient(circle at 85% 85%, rgba(212, 168, 83, 0.16), transparent 45%), radial-gradient(circle at 15% 75%, rgba(56, 189, 248, 0.14), transparent 50%), linear-gradient(180deg, #0b1021 0%, #111834 55%, #090d1a 100%)",
        }}
      />

      <Container
        size="narrow"
        className="z-10 relative flex flex-1 items-center justify-center py-12"
      >
        <Stack align="center" gap="8" className="w-full">
          {/* Logo */}
          <h1 className="font-display text-display-lg font-bold text-[color:var(--color-white)] drop-shadow-[0_4px_12px_rgba(0,0,0,0.6)]">
            AstroViet
          </h1>

          {/* Form Content */}
          <div className="w-full max-w-md rounded-lg border border-subtle bg-surface p-8 shadow-level-4">
            {children}
          </div>
        </Stack>
      </Container>

      <SiteFooter className="z-10 relative w-full bg-canvas" />
    </Stack>
  );
}
