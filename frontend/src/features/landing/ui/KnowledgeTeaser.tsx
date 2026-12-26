import { BookOpen } from "lucide-react";
import type { CSSProperties } from "react";
import { Link } from "react-router-dom";

import { Button } from "@shared/ui/Button";
import { Card } from "@shared/ui/Card";

import { LANDING_CONTENT } from "../model/content";
import { useScrollReveal } from "../model/useScrollReveal";

export function KnowledgeTeaser() {
  const { knowledge } = LANDING_CONTENT;
  const { ref, revealState } = useScrollReveal<HTMLElement>();

  return (
    <section
      ref={ref}
      data-reveal={revealState}
      aria-labelledby="landing-knowledge-heading"
    >
      <Card
        variant="default"
        padding="lg"
        className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12"
      >
        <div className="landing-reveal-item space-y-4 lg:col-span-7">
          <div className="inline-flex items-center gap-2 font-data text-label text-secondary">
            <BookOpen
              size={16}
              aria-hidden="true"
              className="text-accent-primary"
            />
            <span>Kiến thức công khai · Không cần đăng nhập</span>
          </div>

          <h2
            id="landing-knowledge-heading"
            className="font-display text-heading-md font-semibold text-primary sm:text-heading-lg"
          >
            {knowledge.title}
          </h2>

          <p className="text-body-md leading-relaxed text-secondary">
            {knowledge.description}
          </p>

          <div className="pt-1">
            <Button
              as={Link}
              to={knowledge.cta.to}
              variant="secondary"
              size="md"
              className="landing-btn-lift w-full sm:w-auto"
            >
              {knowledge.cta.label}
            </Button>
          </div>
        </div>

        <div
          className="landing-reveal-item rounded-md border border-subtle bg-canvas p-5 lg:col-span-5"
          style={{ "--reveal-delay": "80ms" } as CSSProperties}
        >
          <p className="mb-3 text-body-sm font-semibold text-primary">
            {knowledge.topicsHeading}
          </p>
          <ol className="space-y-2">
            {knowledge.topics.map((topic, index) => (
              <li
                key={topic}
                className="landing-reveal-item flex items-center gap-3 rounded-md border border-subtle bg-surface px-3 py-2.5 text-body-sm font-medium text-primary"
                style={
                  { "--reveal-delay": `${100 + index * 45}ms` } as CSSProperties
                }
              >
                <span
                  aria-hidden="true"
                  className="font-data text-data-sm font-medium text-accent-action tabular-nums"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span>{topic}</span>
              </li>
            ))}
          </ol>
        </div>
      </Card>
    </section>
  );
}
