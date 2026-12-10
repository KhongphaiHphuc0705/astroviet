import React from "react";

import { Container } from "@shared/ui/Container";
import { SiteFooter } from "@shared/ui/SiteFooter";
import { Stack } from "@shared/ui/Stack";

export function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <Stack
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
          <h1 className="text-white font-display text-display-lg font-bold drop-shadow-[0_4px_12px_rgba(0,0,0,0.6)]">
            AstroViet
          </h1>

          {/* Form Content */}
          <div className="rounded-xl border-white/10 bg-white/50 dark:border-white/10 dark:bg-black/60 w-full max-w-md border p-8 shadow-level-4 backdrop-blur-xl">
            {children}
          </div>
        </Stack>
      </Container>

      <SiteFooter variant="overlay" className="z-10 relative w-full" />
    </Stack>
  );
}
