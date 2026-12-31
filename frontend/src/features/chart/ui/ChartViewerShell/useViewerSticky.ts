import { useEffect, useState, type RefObject } from "react";

export const VIEWER_TWO_COLUMN_MIN_WIDTH = 1010;
export const VIEWER_STICKY_TOP_OFFSET = 88;
export const VIEWER_STICKY_BOTTOM_CLEARANCE = 24;
export const VIEWER_STICKY_RESERVED_HEIGHT =
  VIEWER_STICKY_TOP_OFFSET + VIEWER_STICKY_BOTTOM_CLEARANCE;

export interface ViewerStickyState {
  isTwoColumn: boolean;
  canSticky: boolean;
}

export function evaluateViewerSticky(
  containerWidth: number,
  leftContentHeight: number,
  viewportHeight: number,
): ViewerStickyState {
  const isTwoColumn = containerWidth >= VIEWER_TWO_COLUMN_MIN_WIDTH;
  const canSticky =
    isTwoColumn &&
    leftContentHeight > 0 &&
    viewportHeight > 0 &&
    leftContentHeight <= viewportHeight - VIEWER_STICKY_RESERVED_HEIGHT;

  return { isTwoColumn, canSticky };
}

/**
 * Measures the actual Viewer container width and natural left-column height
 * to enable sticky positioning only when two-column layout is active AND
 * the entire left column fits inside `viewportHeight - 88px - 24px` (G1 Amendment W09 §A).
 *
 * Re-evaluates on container resize (including sidebar toggle), left-column content resize
 * (aspect switch, legend wrap, zoom, selection detail), viewport resize, and font load.
 */
export function useViewerSticky(
  containerRef: RefObject<HTMLElement | null>,
  leftContentRef: RefObject<HTMLElement | null>,
): ViewerStickyState {
  const [state, setState] = useState<ViewerStickyState>({
    isTwoColumn: false,
    canSticky: false,
  });

  useEffect(() => {
    const container = containerRef.current;
    const leftContent = leftContentRef.current;
    if (!container || !leftContent) return;

    let frameId: number | null = null;
    let disposed = false;

    const measure = () => {
      if (disposed) return;
      const containerWidth = container.getBoundingClientRect().width;
      const leftHeight = leftContent.getBoundingClientRect().height;
      const viewportHeight =
        typeof window !== "undefined" ? window.innerHeight : 0;

      const next = evaluateViewerSticky(
        containerWidth,
        leftHeight,
        viewportHeight,
      );

      setState((prev) =>
        prev.isTwoColumn === next.isTwoColumn &&
        prev.canSticky === next.canSticky
          ? prev
          : next,
      );
    };

    const scheduleMeasure = () => {
      if (disposed) return;
      if (
        typeof window !== "undefined" &&
        typeof window.requestAnimationFrame === "function"
      ) {
        if (frameId !== null) {
          window.cancelAnimationFrame(frameId);
        }
        frameId = window.requestAnimationFrame(() => {
          frameId = null;
          measure();
        });
      } else {
        measure();
      }
    };

    // Initial synchronous measurement
    measure();

    let resizeObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver !== "undefined") {
      resizeObserver = new ResizeObserver(scheduleMeasure);
      resizeObserver.observe(container);
      resizeObserver.observe(leftContent);
    }

    window.addEventListener("resize", scheduleMeasure);

    const fonts =
      typeof document !== "undefined"
        ? (document as Document & { fonts?: { ready?: Promise<unknown> } })
            .fonts
        : undefined;
    if (fonts?.ready && typeof fonts.ready.then === "function") {
      void fonts.ready.then(scheduleMeasure);
    }

    return () => {
      disposed = true;
      if (frameId !== null && typeof window !== "undefined") {
        window.cancelAnimationFrame(frameId);
      }
      resizeObserver?.disconnect();
      window.removeEventListener("resize", scheduleMeasure);
    };
  }, [containerRef, leftContentRef]);

  return state;
}
