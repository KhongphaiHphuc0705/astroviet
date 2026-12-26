import type { CSSProperties } from "react";

import { LANDING_CONTENT } from "../model/content";
import { useScrollReveal } from "../model/useScrollReveal";

export function ChartPreview() {
  const { preview } = LANDING_CONTENT;
  const { ref, revealState } = useScrollReveal<HTMLElement>();

  return (
    <section
      ref={ref}
      data-reveal={revealState}
      aria-labelledby="landing-preview-heading"
      className="space-y-6"
    >
      <div className="landing-reveal-item max-w-3xl space-y-2">
        <h2
          id="landing-preview-heading"
          className="font-display text-heading-md font-semibold text-primary sm:text-heading-lg"
        >
          {preview.title}
        </h2>
        <p className="text-body-md leading-relaxed text-secondary">
          {preview.description}
        </p>
      </div>

      {/* Only the outer figure container reveals; preview images stay strictly static */}
      <figure
        className="landing-reveal-item overflow-hidden rounded-lg border border-subtle bg-surface shadow-level-2"
        style={{ "--reveal-delay": "60ms" } as CSSProperties}
      >
        <div className="bg-canvas p-2 sm:p-4">
          <img
            src={preview.images.light}
            alt={preview.alt}
            width={preview.images.width}
            height={preview.images.height}
            loading="lazy"
            decoding="async"
            className="landing-preview-light h-auto w-full rounded-md border border-subtle"
          />
          <img
            src={preview.images.dark}
            alt={preview.alt}
            width={preview.images.width}
            height={preview.images.height}
            loading="lazy"
            decoding="async"
            className="landing-preview-dark h-auto w-full rounded-md border border-subtle"
          />
        </div>
        <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t border-subtle bg-surface px-4 py-3 text-body-sm text-secondary">
          <span className="font-medium text-primary">{preview.caption}</span>
          <span className="font-data text-data-sm text-secondary">
            Placidus · 10 hành tinh · 12 nhà
          </span>
        </figcaption>
      </figure>
    </section>
  );
}
