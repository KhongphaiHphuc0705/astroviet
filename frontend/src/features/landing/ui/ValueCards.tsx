import { BookOpen, Compass, Orbit } from "lucide-react";

import { Card } from "@shared/ui/Card";

import { LANDING_CONTENT } from "../model/content";

const VALUE_CARD_ICONS = {
  ephemeris: Compass,
  wheel: Orbit,
  interpretation: BookOpen,
} as const;

type ValueCardId = keyof typeof VALUE_CARD_ICONS;

export function ValueCards() {
  const { values } = LANDING_CONTENT;

  return (
    <section aria-labelledby="landing-values-heading" className="space-y-6">
      <h2
        id="landing-values-heading"
        className="font-display text-heading-md font-semibold text-primary sm:text-heading-lg"
      >
        {values.title}
      </h2>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {values.items.map((item) => {
          const Icon = VALUE_CARD_ICONS[item.id as ValueCardId] ?? Compass;
          return (
            <Card
              key={item.id}
              variant="default"
              padding="md"
              className="flex flex-col gap-3"
            >
              <div className="flex items-center justify-between gap-3">
                <span
                  aria-hidden="true"
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-subtle bg-canvas text-accent-action"
                >
                  <Icon size={20} strokeWidth={1.75} />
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
