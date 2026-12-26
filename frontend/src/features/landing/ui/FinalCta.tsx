import { Link } from "react-router-dom";

import type { AuthState } from "@shared/stores/authStore";
import { Button } from "@shared/ui/Button";
import { Card } from "@shared/ui/Card";

import { LANDING_CONTENT } from "../model/content";

export interface FinalCtaProps {
  authStatus: AuthState["status"];
}

export function FinalCta({ authStatus }: FinalCtaProps) {
  const { finalCta } = LANDING_CONTENT;
  const isAuthenticated = authStatus === "authenticated";
  const primary = isAuthenticated
    ? finalCta.authenticatedPrimary
    : finalCta.anonymousPrimary;
  const secondary = isAuthenticated
    ? finalCta.authenticatedSecondary
    : finalCta.anonymousSecondary;

  return (
    <section aria-labelledby="landing-final-cta-heading">
      <Card variant="default" padding="lg" className="relative overflow-hidden">
        {/* Decorative astronomical corner arcs */}
        <svg
          aria-hidden="true"
          viewBox="0 0 160 160"
          fill="none"
          className="pointer-events-none absolute -top-12 -right-12 h-[160px] w-[160px] text-subtle opacity-75 select-none"
        >
          <circle
            cx="80"
            cy="80"
            r="64"
            stroke="currentColor"
            strokeDasharray="6 6"
            strokeWidth="1"
          />
          <circle
            cx="80"
            cy="16"
            r="2.5"
            fill="var(--color-accent-primary)"
            fillOpacity="0.55"
          />
          <circle
            cx="80"
            cy="80"
            r="42"
            stroke="var(--color-accent-primary)"
            strokeDasharray="4 6"
            strokeOpacity="0.4"
            strokeWidth="1"
          />
          <circle
            cx="38"
            cy="80"
            r="2"
            fill="var(--color-accent-primary)"
            fillOpacity="0.5"
          />
        </svg>
        <svg
          aria-hidden="true"
          viewBox="0 0 160 160"
          fill="none"
          className="pointer-events-none absolute -bottom-12 -left-12 h-[160px] w-[160px] text-subtle opacity-75 select-none"
        >
          <circle
            cx="80"
            cy="80"
            r="64"
            stroke="currentColor"
            strokeDasharray="6 6"
            strokeWidth="1"
          />
          <circle
            cx="144"
            cy="80"
            r="2.25"
            fill="var(--color-accent-primary)"
            fillOpacity="0.5"
          />
          <circle
            cx="80"
            cy="80"
            r="40"
            stroke="var(--color-accent-primary)"
            strokeOpacity="0.22"
            strokeWidth="1"
          />
        </svg>

        <div className="relative z-[1] flex flex-col items-start gap-5 sm:items-center sm:text-center">
          <span
            aria-hidden="true"
            className="h-[2px] w-10 rounded-full bg-accent-primary"
          />

          <div className="max-w-2xl space-y-2">
            <h2
              id="landing-final-cta-heading"
              className="font-display text-heading-md font-semibold text-primary sm:text-heading-lg"
            >
              {finalCta.title}
            </h2>
            <p className="text-body-md leading-relaxed text-secondary">
              {finalCta.description}
            </p>
          </div>

          <div className="flex w-full flex-col items-stretch gap-3 pt-1 sm:w-auto sm:flex-row sm:items-center">
            <Button
              as={Link}
              to={primary.to}
              variant="primary"
              size="md"
              className="w-full sm:w-auto"
            >
              {primary.label}
            </Button>
            <Link
              to={secondary.to}
              className="marketing-link inline-flex min-h-hit-area items-center justify-center px-3 text-body-md font-medium"
            >
              {secondary.label}
            </Link>
          </div>
        </div>
      </Card>
    </section>
  );
}
