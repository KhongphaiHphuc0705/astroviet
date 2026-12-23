import type { CSSProperties } from "react";

interface OrbitPlanet {
  readonly id: string;
  readonly rx: number;
  readonly ry: number;
  readonly tiltDeg: number;
  readonly durationSec: number;
  readonly delaySec: number;
  readonly restingDistance: string;
  readonly kind: "moon" | "brass-sm" | "indigo-ring" | "brass-halo" | "saturn";
}

const ORBIT_PLANETS: readonly OrbitPlanet[] = [
  {
    id: "inner-moon",
    rx: 68,
    ry: 28,
    tiltDeg: 4,
    durationSec: 42,
    delaySec: -8,
    restingDistance: "12%",
    kind: "moon",
  },
  {
    id: "brass-inner",
    rx: 108,
    ry: 44,
    tiltDeg: -12,
    durationSec: 64,
    delaySec: -18,
    restingDistance: "26%",
    kind: "brass-sm",
  },
  {
    id: "indigo-mid",
    rx: 144,
    ry: 58,
    tiltDeg: 6,
    durationSec: 88,
    delaySec: -32,
    restingDistance: "8%",
    kind: "indigo-ring",
  },
  {
    id: "brass-outer",
    rx: 144,
    ry: 58,
    tiltDeg: 6,
    durationSec: 88,
    delaySec: -74,
    restingDistance: "44%",
    kind: "brass-halo",
  },
  {
    id: "saturn-outer",
    rx: 168,
    ry: 74,
    tiltDeg: -8,
    durationSec: 124,
    delaySec: -102,
    restingDistance: "90%",
    kind: "saturn",
  },
];

interface OrbitStar {
  readonly cx: number;
  readonly cy: number;
  readonly r: number;
  readonly durationSec: number;
  readonly delaySec: number;
  readonly accent?: boolean;
  readonly sparkle?: boolean;
}

const ORBIT_STARS: readonly OrbitStar[] = [
  { cx: 52, cy: 76, r: 1.4, durationSec: 4.4, delaySec: -0.6 },
  { cx: 92, cy: 48, r: 1.1, durationSec: 5.2, delaySec: -2.1, accent: true },
  { cx: 344, cy: 64, r: 1.5, durationSec: 4.8, delaySec: -1.4, sparkle: true },
  { cx: 378, cy: 118, r: 1.2, durationSec: 6.1, delaySec: -3.2 },
  { cx: 386, cy: 292, r: 1.3, durationSec: 4.6, delaySec: -0.9, accent: true },
  { cx: 336, cy: 356, r: 1.2, durationSec: 5.6, delaySec: -2.8 },
  { cx: 88, cy: 348, r: 1.5, durationSec: 5.0, delaySec: -1.7, sparkle: true },
  { cx: 42, cy: 286, r: 1.1, durationSec: 6.4, delaySec: -4.1 },
  { cx: 38, cy: 152, r: 1.2, durationSec: 4.2, delaySec: -2.4, accent: true },
  { cx: 148, cy: 382, r: 1.1, durationSec: 5.8, delaySec: -1.1 },
  { cx: 286, cy: 42, r: 1.2, durationSec: 4.9, delaySec: -3.5 },
  { cx: 268, cy: 378, r: 1.1, durationSec: 5.4, delaySec: -0.4, accent: true },
];

function ellipseOffsetPath(rx: number, ry: number): string {
  return `path("M ${rx} 0 A ${rx} ${ry} 0 1 0 ${-rx} 0 A ${rx} ${ry} 0 1 0 ${rx} 0")`;
}

function renderPlanetBody(kind: OrbitPlanet["kind"]) {
  switch (kind) {
    case "moon":
      return <circle cx="0" cy="0" r="3" fill="var(--color-text-secondary)" />;
    case "brass-sm":
      return <circle cx="0" cy="0" r="4" fill="var(--color-accent-action)" />;
    case "indigo-ring":
      return (
        <>
          <circle
            cx="0"
            cy="0"
            r="8.5"
            stroke="var(--color-accent-secondary)"
            strokeWidth="1"
            opacity="0.7"
          />
          <circle cx="0" cy="0" r="4.5" fill="var(--color-accent-secondary)" />
        </>
      );
    case "brass-halo":
      return (
        <>
          <circle
            cx="0"
            cy="0"
            r="9"
            stroke="var(--color-accent-action)"
            strokeWidth="1"
            opacity="0.55"
          />
          <circle cx="0" cy="0" r="5" fill="var(--color-accent-action)" />
        </>
      );
    case "saturn":
      return (
        <g transform="rotate(-24)">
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
      );
  }
}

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
      className="h-auto w-full max-w-[380px] overflow-visible select-none"
      fill="none"
    >
      <defs>
        <radialGradient id="auth-sun-corona" cx="50%" cy="50%" r="50%">
          <stop
            offset="0%"
            stopColor="var(--color-accent-action)"
            stopOpacity="0.46"
          />
          <stop
            offset="42%"
            stopColor="var(--color-accent-action)"
            stopOpacity="0.18"
          />
          <stop
            offset="78%"
            stopColor="var(--color-accent-action)"
            stopOpacity="0.04"
          />
          <stop
            offset="100%"
            stopColor="var(--color-accent-action)"
            stopOpacity="0"
          />
        </radialGradient>
        <radialGradient id="auth-sun-core" cx="42%" cy="38%" r="60%">
          <stop
            offset="0%"
            stopColor="var(--color-surface)"
            stopOpacity="0.45"
          />
          <stop
            offset="45%"
            stopColor="var(--color-accent-action)"
            stopOpacity="1"
          />
          <stop
            offset="100%"
            stopColor="var(--color-accent-action)"
            stopOpacity="0.92"
          />
        </radialGradient>
      </defs>

      {/* Outer parallax layer: subtle surrounding stars + rotating celestial sphere */}
      <g className="auth-parallax-outer">
        {ORBIT_STARS.map((star, idx) => {
          const fill = star.accent
            ? "var(--color-accent-action)"
            : "var(--color-auth-orbit-line)";
          const style: CSSProperties = {
            animationDuration: `${star.durationSec}s`,
            animationDelay: `${star.delaySec}s`,
          };
          if (star.sparkle) {
            return (
              <path
                key={idx}
                d={`M ${star.cx} ${star.cy - 4.5} Q ${star.cx} ${star.cy} ${star.cx + 4.5} ${star.cy} Q ${star.cx} ${star.cy} ${star.cx} ${star.cy + 4.5} Q ${star.cx} ${star.cy} ${star.cx - 4.5} ${star.cy} Q ${star.cx} ${star.cy} ${star.cx} ${star.cy - 4.5} Z`}
                fill={fill}
                className="auth-star"
                style={style}
              />
            );
          }
          return (
            <circle
              key={idx}
              cx={star.cx}
              cy={star.cy}
              r={star.r}
              fill={fill}
              className="auth-star"
              style={style}
            />
          );
        })}

        {/* Outer dashed celestial sphere with cardinal astrolabe ticks */}
        <g className="auth-orbit-sphere">
          <circle
            cx="210"
            cy="210"
            r="176"
            stroke="var(--color-auth-orbit-line)"
            strokeWidth="1"
            strokeDasharray="2 5"
            opacity="0.72"
          />
          <line
            x1="210"
            y1="30"
            x2="210"
            y2="38"
            stroke="var(--color-auth-orbit-line)"
            strokeWidth="1.2"
            opacity="0.7"
          />
          <line
            x1="210"
            y1="382"
            x2="210"
            y2="390"
            stroke="var(--color-auth-orbit-line)"
            strokeWidth="1.2"
            opacity="0.7"
          />
          <line
            x1="30"
            y1="210"
            x2="38"
            y2="210"
            stroke="var(--color-auth-orbit-line)"
            strokeWidth="1.2"
            opacity="0.7"
          />
          <line
            x1="382"
            y1="210"
            x2="390"
            y2="210"
            stroke="var(--color-auth-orbit-line)"
            strokeWidth="1.2"
            opacity="0.7"
          />
        </g>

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
      </g>

      {/* Inner parallax layer: tilted orbital paths, glowing sun, and gliding planets */}
      <g className="auth-parallax-inner">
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

        {/* Central sun body + layered luminous glow */}
        <circle
          cx="210"
          cy="210"
          r="46"
          fill="url(#auth-sun-corona)"
          className="auth-sun-glow"
        />
        <circle
          cx="210"
          cy="210"
          r="17"
          fill="var(--color-accent-action)"
          opacity="0.18"
          className="auth-sun-glow"
        />
        <circle
          cx="210"
          cy="210"
          r="11.5"
          stroke="var(--color-accent-action)"
          strokeWidth="1"
          opacity="0.6"
        />
        <circle cx="210" cy="210" r="7.5" fill="url(#auth-sun-core)" />

        {/* Gliding planets riding their exact tilted orbital ellipses */}
        {ORBIT_PLANETS.map((planet) => {
          const planetStyle: CSSProperties = {
            offsetPath: ellipseOffsetPath(planet.rx, planet.ry),
            offsetDistance: planet.restingDistance,
            animationDuration: `${planet.durationSec}s`,
            animationDelay: `${planet.delaySec}s`,
          };
          return (
            <g
              key={planet.id}
              transform={`translate(210 210) rotate(${planet.tiltDeg})`}
            >
              <g className="auth-orbit-planet" style={planetStyle}>
                {renderPlanetBody(planet.kind)}
              </g>
            </g>
          );
        })}
      </g>
    </svg>
  );
}
