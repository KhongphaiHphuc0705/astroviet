import { act, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import {
  useScrollReveal,
  type UseScrollRevealOptions,
} from "./useScrollReveal";

interface MockObserverInstance {
  callback: IntersectionObserverCallback;
  options?: IntersectionObserverInit;
  observe: ReturnType<typeof vi.fn>;
  unobserve: ReturnType<typeof vi.fn>;
  disconnect: ReturnType<typeof vi.fn>;
}

function TestSection({ options }: { options?: UseScrollRevealOptions }) {
  const { ref, revealState, isRevealed } =
    useScrollReveal<HTMLElement>(options);

  return (
    <section
      ref={ref}
      data-testid="reveal-section"
      data-reveal={revealState}
      data-is-revealed={String(isRevealed)}
    >
      Section Content
    </section>
  );
}

function mockElementRect(top: number, height: number) {
  return vi
    .spyOn(HTMLElement.prototype, "getBoundingClientRect")
    .mockReturnValue({
      top,
      bottom: top + height,
      height,
      left: 0,
      right: 375,
      width: 375,
      x: 0,
      y: top,
      toJSON: () => ({}),
    } as DOMRect);
}

describe("useScrollReveal", () => {
  const originalIO = globalThis.IntersectionObserver;
  const originalMatchMedia = window.matchMedia;
  const originalInnerHeight = window.innerHeight;
  let instances: MockObserverInstance[];

  beforeEach(() => {
    instances = [];
    Object.defineProperty(window, "innerHeight", {
      configurable: true,
      writable: true,
      value: 800,
    });
    Object.defineProperty(window, "matchMedia", {
      configurable: true,
      writable: true,
      value: vi.fn().mockImplementation((query: string) => ({
        matches: false,
        media: query,
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
      })),
    });

    class MockIntersectionObserver {
      callback: IntersectionObserverCallback;
      options?: IntersectionObserverInit;
      observe = vi.fn();
      unobserve = vi.fn();
      disconnect = vi.fn();

      constructor(
        callback: IntersectionObserverCallback,
        options?: IntersectionObserverInit,
      ) {
        this.callback = callback;
        this.options = options;
        instances.push(this);
      }
    }

    globalThis.IntersectionObserver =
      MockIntersectionObserver as unknown as typeof IntersectionObserver;
  });

  afterEach(() => {
    vi.restoreAllMocks();
    globalThis.IntersectionObserver = originalIO;
    Object.defineProperty(window, "matchMedia", {
      configurable: true,
      writable: true,
      value: originalMatchMedia,
    });
    Object.defineProperty(window, "innerHeight", {
      configurable: true,
      writable: true,
      value: originalInnerHeight,
    });
  });

  it("keeps content immediately visible (idle) when IntersectionObserver is unavailable", () => {
    // @ts-expect-error simulating environment without IntersectionObserver
    globalThis.IntersectionObserver = undefined;
    mockElementRect(1400, 400);

    render(<TestSection />);
    const el = screen.getByTestId("reveal-section");

    expect(el).toHaveAttribute("data-reveal", "idle");
    expect(el).toHaveAttribute("data-is-revealed", "true");
  });

  it("disables scroll reveal under prefers-reduced-motion: reduce", () => {
    mockElementRect(1400, 400);
    Object.defineProperty(window, "matchMedia", {
      configurable: true,
      writable: true,
      value: vi.fn().mockImplementation((query: string) => ({
        matches: query === "(prefers-reduced-motion: reduce)",
        media: query,
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
      })),
    });

    render(<TestSection />);
    const el = screen.getByTestId("reveal-section");

    expect(el).toHaveAttribute("data-reveal", "idle");
    expect(el).toHaveAttribute("data-is-revealed", "true");
    expect(instances).toHaveLength(0);
  });

  it("keeps initially in-viewport sections visible (idle) while still observing for later scroll-up re-reveal", () => {
    mockElementRect(200, 400);

    render(<TestSection />);
    const el = screen.getByTestId("reveal-section");

    expect(el).toHaveAttribute("data-reveal", "idle");
    expect(instances).toHaveLength(1);
  });

  it("reveals on scroll down, re-arms off-screen above (pending-top), and re-reveals when scrolling back up", () => {
    mockElementRect(1200, 400);

    render(<TestSection />);
    const el = screen.getByTestId("reveal-section");

    expect(el).toHaveAttribute("data-reveal", "pending");
    expect(instances).toHaveLength(1);
    expect(instances[0]?.options?.threshold).toEqual([0, 0.12]);

    // 1. Scroll down into viewport -> reveals
    act(() => {
      instances[0]?.callback(
        [
          {
            isIntersecting: true,
            intersectionRatio: 0.15,
            boundingClientRect: {
              top: 680,
              bottom: 1080,
              height: 400,
            } as DOMRectReadOnly,
          } as IntersectionObserverEntry,
        ],
        instances[0] as unknown as IntersectionObserver,
      );
    });
    expect(el).toHaveAttribute("data-reveal", "visible");
    expect(instances[0]?.unobserve).not.toHaveBeenCalled();

    // 2. Scroll further down until completely off-screen above -> arms pending-top
    act(() => {
      instances[0]?.callback(
        [
          {
            isIntersecting: false,
            intersectionRatio: 0,
            boundingClientRect: {
              top: -500,
              bottom: -100,
              height: 400,
            } as DOMRectReadOnly,
          } as IntersectionObserverEntry,
        ],
        instances[0] as unknown as IntersectionObserver,
      );
    });
    expect(el).toHaveAttribute("data-reveal", "pending-top");

    // 3. Scroll back up into viewport -> re-reveals smoothly
    act(() => {
      instances[0]?.callback(
        [
          {
            isIntersecting: true,
            intersectionRatio: 0.2,
            boundingClientRect: {
              top: -320,
              bottom: 80,
              height: 400,
            } as DOMRectReadOnly,
          } as IntersectionObserverEntry,
        ],
        instances[0] as unknown as IntersectionObserver,
      );
    });
    expect(el).toHaveAttribute("data-reveal", "visible");
  });

  it("supports one-shot mode (once: true) by unobserving after first reveal", () => {
    mockElementRect(1200, 400);

    render(<TestSection options={{ once: true }} />);
    const el = screen.getByTestId("reveal-section");

    act(() => {
      instances[0]?.callback(
        [
          {
            isIntersecting: true,
            intersectionRatio: 0.15,
            boundingClientRect: {
              top: 680,
              bottom: 1080,
              height: 400,
            } as DOMRectReadOnly,
          } as IntersectionObserverEntry,
        ],
        instances[0] as unknown as IntersectionObserver,
      );
    });

    expect(el).toHaveAttribute("data-reveal", "visible");
    expect(instances[0]?.unobserve).toHaveBeenCalledWith(el);
    expect(instances[0]?.disconnect).toHaveBeenCalled();
  });

  it("caps effective threshold for tall mobile sections so reveal triggers near ~12% viewport entry", () => {
    Object.defineProperty(window, "innerHeight", {
      configurable: true,
      writable: true,
      value: 667,
    });
    mockElementRect(1000, 1200);

    render(<TestSection />);

    expect(instances).toHaveLength(1);
    const thresholds = instances[0]?.options?.threshold as number[];
    expect(thresholds[0]).toBe(0);
    expect(thresholds[1]).toBeLessThan(0.12);
    expect(thresholds[1]).toBeGreaterThanOrEqual(0.03);
    expect(thresholds[1]).toBeCloseTo((667 * 0.12) / 1200, 3);
  });
});
