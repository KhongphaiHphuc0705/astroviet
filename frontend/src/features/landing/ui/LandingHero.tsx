import { Link } from "react-router-dom";

import type { AuthState } from "@shared/stores/authStore";
import { Button } from "@shared/ui/Button";

import { LANDING_CONTENT } from "../model/content";

import { AstroIllustration } from "./AstroIllustration";

export interface LandingHeroProps {
  authStatus: AuthState["status"];
}

export function LandingHero({ authStatus }: LandingHeroProps) {
  const { hero } = LANDING_CONTENT;
  const primaryCta =
    authStatus === "authenticated"
      ? hero.primaryAuthenticated
      : hero.primaryAnonymous;

  return (
    <section
      aria-labelledby="landing-hero-heading"
      className="grid grid-cols-1 items-center gap-8 pt-2 pb-4 lg:grid-cols-12 lg:gap-12 lg:py-8"
    >
      <div className="space-y-6 lg:col-span-7">
        <p className="inline-flex items-center gap-2 rounded-full border border-subtle bg-surface px-3 py-1 font-data text-label tracking-[0.06em] text-secondary uppercase">
          <span
            aria-hidden="true"
            className="h-2 w-2 rounded-full bg-accent-primary"
          />
          {hero.eyebrow}
        </p>

        <h1
          id="landing-hero-heading"
          className="font-display text-heading-lg font-bold tracking-tight text-primary sm:text-display-lg lg:text-display-xl"
        >
          {hero.title}
        </h1>

        <p className="max-w-2xl text-body-md leading-relaxed text-secondary sm:text-body-lg">
          {hero.subheadline}
        </p>

        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
          <Button
            as={Link}
            to={primaryCta.to}
            variant="primary"
            size="md"
            className="w-full sm:w-auto"
          >
            {primaryCta.label}
          </Button>
          <Button
            as={Link}
            to={hero.secondaryKnowledge.to}
            variant="secondary"
            size="md"
            className="w-full sm:w-auto"
          >
            {hero.secondaryKnowledge.label}
          </Button>
        </div>

        <p className="text-body-sm text-secondary">{hero.shortDisclaimer}</p>
      </div>

      <div className="lg:col-span-5">
        <AstroIllustration />
      </div>
    </section>
  );
}
