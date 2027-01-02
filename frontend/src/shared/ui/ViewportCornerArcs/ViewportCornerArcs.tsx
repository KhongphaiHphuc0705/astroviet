import { useEffect, useRef, type JSX } from "react";

import { cn } from "@shared/lib/cn";

export interface ViewportCornerArcsProps {
  /**
   * When true, runs a one-shot 320ms scale(0.96 -> 1) + fade entrance from each corner
   * on client mount or when `animationKey` changes. Always static under
   * `prefers-reduced-motion: reduce`, with JS disabled, or on initial SSR hydration.
   */
  readonly animated?: boolean;
  /**
   * Offset the top-right corner arcs below the sticky 64px header (W12/W14/W15).
   * Set false for standalone screens without a header (W16).
   */
  readonly belowHeader?: boolean;
  /**
   * Identifies the current content view (e.g. article slug) so the one-shot animation
   * replays only on route/slug change and never on theme switch, scroll, resize, or re-render.
   */
  readonly animationKey?: string;
  readonly className?: string;
}

function prefersReducedMotion(): boolean {
  if (
    typeof window === "undefined" ||
    typeof window.matchMedia !== "function"
  ) {
    return false;
  }
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Decorative fixed viewport corner arcs shared by reading & system screens
 * (G1 Amendment W12/W14/W15/W16).
 *
 * - Top-right: 2 concentric 1px solid arcs (outer subtle border, inner brass 35% opacity).
 * - Bottom-left: 1 large 1px solid arc (subtle border).
 * - Hidden below 1024px (375/320/768px) and sized to preserve >=32px clearance
 *   around centered <=720px reading columns (120px at 1024..1279px, 160px at >=1280px).
 * - aria-hidden, pointer-events-none, clipped to viewport, rendered behind content.
 */
export function ViewportCornerArcs({
  animated = false,
  belowHeader = true,
  animationKey = "default",
  className,
}: ViewportCornerArcsProps): JSX.Element {
  const topRightRef = useRef<SVGSVGElement>(null);
  const bottomLeftRef = useRef<SVGSVGElement>(null);
  const lastAnimatedKeyRef = useRef<string | null>(null);
  const skippedInitialHydrationRef = useRef(false);

  useEffect(() => {
    if (!animated) {
      return;
    }

    // Never replay the entrance animation on initial hydration of a prerendered HTML document.
    if (
      !skippedInitialHydrationRef.current &&
      typeof document !== "undefined" &&
      document.documentElement.dataset.prerendered === "1"
    ) {
      skippedInitialHydrationRef.current = true;
      lastAnimatedKeyRef.current = animationKey;
      return;
    }
    skippedInitialHydrationRef.current = true;

    if (lastAnimatedKeyRef.current === animationKey) {
      return;
    }
    lastAnimatedKeyRef.current = animationKey;

    if (prefersReducedMotion()) {
      return;
    }

    const targets = [topRightRef.current, bottomLeftRef.current].filter(
      (node): node is SVGSVGElement =>
        Boolean(node && typeof node.animate === "function"),
    );

    const animations = targets.map((node) =>
      node.animate(
        [
          { opacity: 0, transform: "scale(0.96)" },
          { opacity: 1, transform: "scale(1)" },
        ],
        {
          duration: 320,
          easing: "cubic-bezier(0, 0, 0.2, 1)",
          fill: "none",
        },
      ),
    );

    return () => {
      for (const anim of animations) {
        anim.cancel();
      }
    };
  }, [animated, animationKey]);

  return (
    <div
      aria-hidden="true"
      data-testid="viewport-corner-arcs"
      data-animated={animated ? "true" : "false"}
      data-animation-key={animationKey}
      className={cn(
        "pointer-events-none fixed inset-0 z-0 hidden overflow-hidden select-none lg:block",
        className,
      )}
    >
      {/* Top-right: two concentric 1px solid arcs clipped at viewport edge */}
      <svg
        ref={topRightRef}
        aria-hidden="true"
        focusable="false"
        viewBox="0 0 160 160"
        fill="none"
        className={cn(
          "absolute right-0 h-[120px] w-[120px] origin-top-right xl:h-[160px] xl:w-[160px]",
          belowHeader ? "top-[64px]" : "top-0",
        )}
      >
        <circle
          cx="160"
          cy="0"
          r="152"
          stroke="var(--color-border-subtle)"
          strokeWidth="1"
        />
        <circle
          cx="160"
          cy="0"
          r="104"
          stroke="var(--color-accent-primary)"
          strokeOpacity="0.35"
          strokeWidth="1"
        />
      </svg>

      {/* Bottom-left: single large 1px solid arc clipped at viewport edge */}
      <svg
        ref={bottomLeftRef}
        aria-hidden="true"
        focusable="false"
        viewBox="0 0 160 160"
        fill="none"
        className="absolute bottom-0 left-0 h-[120px] w-[120px] origin-bottom-left xl:h-[160px] xl:w-[160px]"
      >
        <circle
          cx="0"
          cy="160"
          r="152"
          stroke="var(--color-border-subtle)"
          strokeWidth="1"
        />
      </svg>
    </div>
  );
}
