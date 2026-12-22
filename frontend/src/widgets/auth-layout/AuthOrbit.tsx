/**
 * Decorative celestial orbit diagram for the desktop AuthLayout left column.
 * Completely independent of ChartWheel geometry; hidden from assistive technology.
 */
export function AuthOrbit() {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 420 420"
      className="h-auto w-full max-w-[380px] select-none"
      fill="none"
    >
      {/* Outer dashed celestial sphere */}
      <circle
        cx="210"
        cy="210"
        r="176"
        stroke="var(--color-auth-orbit-line)"
        strokeWidth="1"
        strokeDasharray="2 5"
        opacity="0.7"
      />

      {/* Meridian & celestial equator hairlines */}
      <line
        x1="210"
        y1="28"
        x2="210"
        y2="392"
        stroke="var(--color-auth-orbit-line)"
        strokeWidth="1"
        opacity="0.55"
      />
      <line
        x1="28"
        y1="210"
        x2="392"
        y2="210"
        stroke="var(--color-auth-orbit-line)"
        strokeWidth="1"
        opacity="0.55"
      />

      {/* Vertical polar ellipse */}
      <ellipse
        cx="210"
        cy="210"
        rx="62"
        ry="176"
        stroke="var(--color-auth-orbit-line)"
        strokeWidth="1"
        opacity="0.45"
      />

      {/* Tilted planetary orbital paths */}
      <ellipse
        cx="210"
        cy="210"
        rx="168"
        ry="74"
        transform="rotate(-8 210 210)"
        stroke="var(--color-auth-orbit-line)"
        strokeWidth="1"
        strokeDasharray="3 4"
        opacity="0.65"
      />
      <ellipse
        cx="210"
        cy="210"
        rx="144"
        ry="58"
        transform="rotate(6 210 210)"
        stroke="var(--color-auth-orbit-line)"
        strokeWidth="1"
        opacity="0.85"
      />
      <ellipse
        cx="210"
        cy="210"
        rx="108"
        ry="44"
        transform="rotate(-12 210 210)"
        stroke="var(--color-auth-orbit-line)"
        strokeWidth="1"
        opacity="0.9"
      />
      <ellipse
        cx="210"
        cy="210"
        rx="68"
        ry="28"
        transform="rotate(4 210 210)"
        stroke="var(--color-auth-orbit-line)"
        strokeWidth="1"
        opacity="0.95"
      />

      {/* Central sun body + subtle halo */}
      <circle
        cx="210"
        cy="210"
        r="16"
        fill="var(--color-accent-action)"
        opacity="0.16"
      />
      <circle
        cx="210"
        cy="210"
        r="11"
        stroke="var(--color-accent-action)"
        strokeWidth="1"
        opacity="0.55"
      />
      <circle cx="210" cy="210" r="7.5" fill="var(--color-accent-action)" />

      {/* Inner & outer planetary markers */}
      <circle cx="256" cy="193" r="3" fill="var(--color-text-secondary)" />
      <circle cx="283" cy="228" r="4" fill="var(--color-accent-action)" />

      {/* Indigo planet with delicate ring */}
      <circle
        cx="314"
        cy="195"
        r="8.5"
        stroke="var(--color-accent-secondary)"
        strokeWidth="1"
        opacity="0.7"
      />
      <circle cx="314" cy="195" r="4.5" fill="var(--color-accent-secondary)" />

      {/* Brass outer planet with halo */}
      <circle
        cx="332"
        cy="261"
        r="9"
        stroke="var(--color-accent-action)"
        strokeWidth="1"
        opacity="0.55"
      />
      <circle cx="332" cy="261" r="5" fill="var(--color-accent-action)" />

      {/* Ringed Saturn-like planet on outer orbit */}
      <g transform="translate(362 166) rotate(-24)">
        <ellipse
          cx="0"
          cy="0"
          rx="11"
          ry="4.2"
          stroke="var(--color-text-primary)"
          strokeWidth="1.25"
        />
        <circle cx="0" cy="0" r="4" fill="var(--color-text-primary)" />
      </g>
    </svg>
  );
}
