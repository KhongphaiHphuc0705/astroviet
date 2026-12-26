import { LANDING_CONTENT } from "../model/content";

export function LandingDisclaimer() {
  const { disclaimer } = LANDING_CONTENT;

  return (
    <section
      aria-labelledby="landing-disclaimer-heading"
      role="note"
      className="rounded-md border border-subtle bg-surface px-5 py-4"
    >
      <h2
        id="landing-disclaimer-heading"
        className="text-body-sm font-semibold text-primary"
      >
        {disclaimer.title}
      </h2>
      <p className="mt-1.5 text-body-sm leading-relaxed text-secondary">
        {disclaimer.body}
      </p>
    </section>
  );
}
