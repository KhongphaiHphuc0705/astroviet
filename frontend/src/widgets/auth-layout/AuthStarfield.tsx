import type { CSSProperties } from "react";

interface BackdropStar {
  readonly x: number;
  readonly y: number;
  readonly r: number;
  readonly durationSec: number;
  readonly delaySec: number;
  readonly accent?: boolean;
  readonly sparkle?: boolean;
}

/**
 * Subtle ambient starfield distributed behind both the desktop Orbit column
 * and the Login/Register form backdrop (visible on mobile & desktop).
 * Purely decorative (`aria-hidden="true"`, `pointer-events-none`) with low
 * visual weight so Brand, Footer, and form card contrast remain unaffected.
 */
const BACKDROP_STARS: readonly BackdropStar[] = [
  // Left hemisphere (orbit side on desktop)
  { x: 6, y: 18, r: 1.2, durationSec: 4.8, delaySec: -0.7 },
  { x: 14, y: 31, r: 1.5, durationSec: 5.6, delaySec: -2.2, accent: true },
  { x: 22, y: 14, r: 1.1, durationSec: 6.2, delaySec: -3.4 },
  { x: 39, y: 21, r: 1.4, durationSec: 4.5, delaySec: -1.1, sparkle: true },
  { x: 9, y: 69, r: 1.3, durationSec: 5.4, delaySec: -2.9, accent: true },
  { x: 18, y: 82, r: 1.2, durationSec: 6.0, delaySec: -0.4 },
  { x: 35, y: 78, r: 1.4, durationSec: 4.9, delaySec: -3.7 },
  { x: 45, y: 48, r: 1.1, durationSec: 5.8, delaySec: -1.9 },

  // Right hemisphere (around Login / Register card on desktop & full width on mobile)
  { x: 56, y: 16, r: 1.3, durationSec: 5.1, delaySec: -1.3, accent: true },
  { x: 63, y: 26, r: 1.1, durationSec: 4.4, delaySec: -2.8 },
  { x: 74, y: 13, r: 1.5, durationSec: 5.9, delaySec: -0.8, sparkle: true },
  { x: 86, y: 20, r: 1.2, durationSec: 4.6, delaySec: -3.1 },
  { x: 93, y: 33, r: 1.4, durationSec: 6.3, delaySec: -1.6, accent: true },
  { x: 54, y: 42, r: 1.1, durationSec: 5.5, delaySec: -4.0 },
  { x: 91, y: 54, r: 1.3, durationSec: 4.7, delaySec: -2.3 },
  { x: 57, y: 74, r: 1.4, durationSec: 5.3, delaySec: -0.5, sparkle: true },
  { x: 65, y: 84, r: 1.2, durationSec: 6.1, delaySec: -3.5 },
  { x: 82, y: 79, r: 1.3, durationSec: 4.9, delaySec: -1.8, accent: true },
  { x: 94, y: 72, r: 1.1, durationSec: 5.7, delaySec: -2.6 },
  { x: 78, y: 88, r: 1.1, durationSec: 6.5, delaySec: -0.9 },
];

export function AuthStarfield() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[0] overflow-hidden select-none"
    >
      <svg
        focusable="false"
        viewBox="0 0 1000 1000"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full"
        fill="none"
      >
        {BACKDROP_STARS.map((star, idx) => {
          const cx = star.x * 10;
          const cy = star.y * 10;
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
                d={`M ${cx} ${cy - 5} Q ${cx} ${cy} ${cx + 5} ${cy} Q ${cx} ${cy} ${cx} ${cy + 5} Q ${cx} ${cy} ${cx - 5} ${cy} Q ${cx} ${cy} ${cx} ${cy - 5} Z`}
                fill={fill}
                className="auth-star"
                style={style}
              />
            );
          }
          return (
            <circle
              key={idx}
              cx={cx}
              cy={cy}
              r={star.r * 1.15}
              fill={fill}
              className="auth-star"
              style={style}
            />
          );
        })}
      </svg>
    </div>
  );
}
