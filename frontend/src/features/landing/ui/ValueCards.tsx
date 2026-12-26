import { BookOpen, Compass, Orbit } from "lucide-react";
import type { CSSProperties } from "react";

import { Card } from "@shared/ui/Card";

import { LANDING_CONTENT } from "../model/content";
import { useScrollReveal } from "../model/useScrollReveal";

const VALUE_CARD_ICONS = {
  ephemeris: { Icon: Compass, hoverClass: "landing-icon-compass" },
  wheel: { Icon: Orbit, hoverClass: "landing-icon-orbit" },
  interpretation: { Icon: BookOpen, hoverClass: "landing-icon-book" },
} as const;

type ValueCardId = keyof typeof VALUE_CARD_ICONS;

export function ValueCards() {
  const { values } = LANDING_CONTENT;
  const { ref, revealState } = useScrollReveal<HTMLElement>();

  return (
    <section
      ref={ref}
      data-reveal={revealState}
      aria-labelledby="landing-values-heading"
      className="space-y-6"
    >
      <h2
        id="landing-values-heading"
        className="landing-reveal-item font-display text-heading-md font-semibold text-primary sm:text-heading-lg"
      >
        {values.title}
      </h2>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {values.items.map((item, index) => {
          const { Icon, hoverClass } =
            VALUE_CARD_ICONS[item.id as ValueCardId] ??
            VALUE_CARD_ICONS.ephemeris;
          return (
            <Card
              key={item.id}
              variant="default"
              padding="md"
              className="landing-reveal-item landing-value-card flex flex-col gap-3"
              style={
                { "--reveal-delay": `${60 + index * 50}ms` } as CSSProperties
              }
            >
              <div className="flex items-center justify-between gap-3">
                <span
                  aria-hidden="true"
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-subtle bg-canvas text-accent-action"
                >
                  <Icon size={20} strokeWidth={1.75} className={hoverClass} />
                </span>
                <span
                  aria-hidden="true"
                  className="font-data text-data-sm font-medium text-secondary tabular-nums"
                >
                  {item.index}
                </span>
              </div>

              <h3 className="font-display text-heading-sm font-semibold text-primary">
                {item.title}
              </h3>

              <p className="text-body-md leading-relaxed text-secondary">
                {item.description}
              </p>
            </Card>
          );
        })}
      </div>
    </section>
  );
}
