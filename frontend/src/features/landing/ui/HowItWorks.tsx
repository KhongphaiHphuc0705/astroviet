import { Link } from "react-router-dom";

import { Card } from "@shared/ui/Card";

import { LANDING_CONTENT } from "../model/content";

export function HowItWorks() {
  const { howItWorks } = LANDING_CONTENT;

  return (
    <section aria-labelledby="landing-steps-heading" className="space-y-6">
      <h2
        id="landing-steps-heading"
        className="font-display text-heading-md font-semibold text-primary sm:text-heading-lg"
      >
        {howItWorks.title}
      </h2>

      <div className="relative">
        {/* Delicate horizontal connecting hairline across the 4 step cards on desktop */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-[44px] right-8 left-8 z-0 hidden h-[1px] bg-subtle lg:block"
        />

        <ol className="relative z-[1] grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {howItWorks.steps.map((step) => (
            <li key={step.number} className="flex">
              <Card
                variant="default"
                padding="md"
                className="flex w-full flex-col gap-4 rounded-lg"
              >
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-subtle bg-canvas font-data text-data-sm font-semibold text-accent-action tabular-nums">
                  {step.number}
                </span>
                <div className="space-y-2">
                  <h3 className="font-display text-[17px] leading-[1.35] font-semibold whitespace-nowrap text-primary lg:text-[15px] xl:text-[17px]">
                    {step.title}
                  </h3>
                  <p className="text-body-sm leading-relaxed text-secondary">
                    {step.description}
                  </p>
                </div>
              </Card>
            </li>
          ))}
        </ol>
      </div>

      <div
        aria-label="Thông tin tài khoản và quyền riêng tư"
        className="flex flex-wrap items-center gap-x-5 gap-y-2 rounded-md border border-subtle bg-surface px-4 py-3 text-body-sm text-secondary"
      >
        {howItWorks.trustHighlights.map((highlight) => (
          <span key={highlight} className="inline-flex items-center gap-2">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-accent-primary"
            />
            <span>{highlight}</span>
          </span>
        ))}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
          {howItWorks.legalLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="marketing-link inline-flex min-h-hit-area items-center text-body-sm font-medium"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
