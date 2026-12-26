const DEGREE_TICKS = Array.from({ length: 36 }, (_, i) => {
  const angle = i * 10;
  const isMajor = angle % 30 === 0;
  const rad = (angle * Math.PI) / 180;
  const rOuter = 166;
  const rInner = isMajor ? 150 : 158;
  return {
    angle,
    isMajor,
    x1: Number((180 + rInner * Math.cos(rad)).toFixed(2)),
    y1: Number((180 + rInner * Math.sin(rad)).toFixed(2)),
    x2: Number((180 + rOuter * Math.cos(rad)).toFixed(2)),
    y2: Number((180 + rOuter * Math.sin(rad)).toFixed(2)),
  };
});

/**
 * Static astronomical-instrument illustration (S6.4.2d / O-M4-12).
 * Purely decorative: aria-hidden, fixed viewBox (no CLS),
 * hidden on narrow mobile viewports so H1 and primary CTAs stay above the fold.
 */
export function AstroIllustration() {
  return (
    <div
      aria-hidden="true"
      className="hidden items-center justify-center select-none lg:flex"
    >
      <svg
        focusable="false"
        viewBox="0 0 360 360"
        width={360}
        height={360}
        fill="none"
        className="h-auto w-full max-w-[340px]"
      >
        {/* Outer instrument rings */}
        <circle
          cx="180"
          cy="180"
          r="166"
          stroke="var(--color-marketing-instrument-line)"
          strokeWidth="1.25"
        />
        <circle
          cx="180"
          cy="180"
          r="146"
          stroke="var(--color-accent-primary)"
          strokeOpacity="0.48"
          strokeWidth="1"
        />
        <circle
          cx="180"
          cy="180"
          r="108"
          stroke="var(--color-marketing-instrument-line)"
          strokeWidth="1"
          strokeDasharray="3 5"
        />
        <circle
          cx="180"
          cy="180"
          r="66"
          stroke="var(--color-accent-primary)"
          strokeOpacity="0.4"
          strokeWidth="1"
        />

        {/* Degree & zodiac division ticks */}
        {DEGREE_TICKS.map((tick) => (
          <line
            key={tick.angle}
            x1={tick.x1}
            y1={tick.y1}
            x2={tick.x2}
            y2={tick.y2}
            stroke={
              tick.isMajor
                ? "var(--color-accent-primary)"
                : "var(--color-marketing-instrument-line)"
            }
            strokeOpacity={tick.isMajor ? "0.7" : "0.8"}
            strokeWidth={tick.isMajor ? "1.4" : "1"}
          />
        ))}

        {/* Cardinal horizon & meridian axes */}
        <line
          x1="28"
          y1="180"
          x2="332"
          y2="180"
          stroke="var(--color-marketing-instrument-line)"
          strokeWidth="1"
        />
        <line
          x1="180"
          y1="28"
          x2="180"
          y2="332"
          stroke="var(--color-marketing-instrument-line)"
          strokeWidth="1"
        />

        {/* Subtle geometric aspect chord */}
        <polygon
          points="180,72 273.5,234 86.5,234"
          stroke="var(--color-accent-primary)"
          strokeOpacity="0.35"
          strokeWidth="1"
        />

        {/* Static brass markers on instrument circles */}
        <circle cx="180" cy="72" r="4" fill="var(--color-accent-primary)" />
        <circle
          cx="273.5"
          cy="234"
          r="3.5"
          fill="var(--color-accent-primary)"
        />
        <circle cx="86.5" cy="234" r="3.5" fill="var(--color-accent-primary)" />
        <circle
          cx="288"
          cy="180"
          r="3"
          fill="var(--color-marketing-instrument-line)"
        />
        <circle
          cx="72"
          cy="180"
          r="3"
          fill="var(--color-marketing-instrument-line)"
        />

        {/* Central astrolabe reticle */}
        <circle
          cx="180"
          cy="180"
          r="14"
          stroke="var(--color-accent-primary)"
          strokeOpacity="0.65"
          strokeWidth="1.25"
        />
        <circle cx="180" cy="180" r="4.5" fill="var(--color-accent-primary)" />
      </svg>
    </div>
  );
}
