import { useEffect, useRef, useState, type RefObject } from "react";

export type RevealState = "idle" | "pending" | "pending-top" | "visible";

export interface UseScrollRevealOptions {
  /** Target fraction of the element visible before revealing (default: 0.12 = 12%). */
  threshold?: number;
  /** Optional IntersectionObserver rootMargin (default: "0px 0px -4% 0px"). */
  rootMargin?: string;
  /** When true, only reveals once and unobserves. Default false so scrolling back up re-reveals. */
  once?: boolean;
}

export interface UseScrollRevealResult<T extends HTMLElement> {
  ref: RefObject<T | null>;
  revealState: RevealState;
  isRevealed: boolean;
}

/**
 * Progressive scroll reveal backed by native IntersectionObserver.
 *
 * - SSR / no-JS / hydration safe: initial state is "idle" (visible, opacity 1),
 *   so server HTML and initial client render match identically and content is never
 *   hidden when JS or IntersectionObserver is unavailable.
 * - Uses two-threshold hysteresis ([0, effectiveThreshold]):
 *   - Reveals ("visible") when ~10-15% of the section (capped for tall mobile sections)
 *     enters the viewport.
 *   - When once=false (default), resets off-screen only after leaving the viewport
 *     completely (intersectionRatio === 0), choosing "pending" (from below) or
 *     "pending-top" (from above) so scrolling down and scrolling back up both animate
 *     smoothly without vanishing while still on screen.
 * - Disabled completely under prefers-reduced-motion: reduce.
 */
export function useScrollReveal<T extends HTMLElement = HTMLElement>(
  options: UseScrollRevealOptions = {},
): UseScrollRevealResult<T> {
  const {
    threshold = 0.12,
    rootMargin = "0px 0px -4% 0px",
    once = false,
  } = options;
  const ref = useRef<T | null>(null);
  const hasRevealedOnceRef = useRef(false);
  const [revealState, setRevealState] = useState<RevealState>("idle");

  useEffect(() => {
    const element = ref.current;
    if (!element) {
      return;
    }

    if (
      typeof window === "undefined" ||
      typeof IntersectionObserver === "undefined"
    ) {
      return;
    }

    const prefersReducedMotion =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) {
      return;
    }

    const viewportHeight =
      window.innerHeight || document.documentElement.clientHeight || 800;
    const rect = element.getBoundingClientRect();

    // Account for tall mobile sections: trigger at ~12% of the element, or ~12% of the viewport
    // height when the section is taller than the screen.
    const effectiveThreshold =
      rect.height > 0
        ? Math.max(
            0.03,
            Math.min(threshold, (viewportHeight * threshold) / rect.height),
          )
        : threshold;

    const isInitiallyOffscreenBelow =
      rect.height > 0 && rect.top >= viewportHeight * 0.92;
    const isInitiallyOffscreenAbove = rect.height > 0 && rect.bottom <= 0;

    if (isInitiallyOffscreenBelow) {
      setRevealState("pending");
    } else if (isInitiallyOffscreenAbove) {
      setRevealState("pending-top");
    } else if (once) {
      hasRevealedOnceRef.current = true;
      return;
    }

    const observerThresholds = once
      ? effectiveThreshold
      : [0, effectiveThreshold];

    const observer = new IntersectionObserver(
      (entries) => {
        const currentViewportH =
          window.innerHeight || document.documentElement.clientHeight || 800;

        for (const entry of entries) {
          if (once && hasRevealedOnceRef.current) {
            return;
          }

          if (
            entry.isIntersecting &&
            entry.intersectionRatio >=
              Math.max(0.01, effectiveThreshold - 0.005)
          ) {
            hasRevealedOnceRef.current = true;
            setRevealState("visible");
            if (once) {
              observer.unobserve(element);
              observer.disconnect();
            }
            break;
          }

          if (!once && !entry.isIntersecting && entry.intersectionRatio === 0) {
            // Only re-arm once completely off-screen so visible sections never flash out.
            if (entry.boundingClientRect.bottom <= 0) {
              setRevealState("pending-top");
            } else if (entry.boundingClientRect.top >= currentViewportH * 0.9) {
              setRevealState("pending");
            }
            break;
          }
        }
      },
      {
        threshold: observerThresholds,
        rootMargin,
      },
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, [threshold, rootMargin, once]);

  return {
    ref,
    revealState,
    isRevealed: revealState === "idle" || revealState === "visible",
  };
}
