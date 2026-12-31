import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { axe } from "vitest-axe";

import {
  evaluateViewerSticky,
  VIEWER_STICKY_RESERVED_HEIGHT,
  VIEWER_TWO_COLUMN_MIN_WIDTH,
} from "../ChartViewerShell/useViewerSticky";

import { ChartSectionNav } from "./ChartSectionNav";
import {
  CHART_SECTION_IDS,
  focusChartSection,
  focusChartSectionByHash,
  parseChartSectionHash,
} from "./sectionIds";

describe("ChartSectionNav (S6.4b.6b)", () => {
  afterEach(() => {
    window.history.replaceState(null, "", window.location.pathname);
    vi.restoreAllMocks();
  });

  it("renders two rows in G1 Amendment order when all sections are present and passes axe", async () => {
    const { container } = render(
      <ChartSectionNav hasHousesSection hasInterpretationSection />,
    );

    const nav = screen.getByRole("navigation", {
      name: "Điều hướng các mục lá số",
    });
    expect(nav).toBeInTheDocument();
    expect(nav).toHaveClass("[@container(min-width:1010px)]:hidden");

    const primaryRow = container.querySelector('[data-nav-row="primary"]');
    const tablesRow = container.querySelector('[data-nav-row="tables"]');
    expect(
      Array.from(primaryRow!.querySelectorAll("a"), (a) => a.textContent),
    ).toEqual(["Tổng quan", "Bánh xe", "Diễn giải"]);
    expect(
      Array.from(tablesRow!.querySelectorAll("a"), (a) => a.textContent),
    ).toEqual(["Hành tinh", "Nhà", "Góc chiếu"]);

    const links = screen.getAllByRole("link");
    expect(links.map((a) => a.getAttribute("href"))).toEqual([
      `#${CHART_SECTION_IDS.overview}`,
      `#${CHART_SECTION_IDS.wheel}`,
      `#${CHART_SECTION_IDS.interpretation}`,
      `#${CHART_SECTION_IDS.planets}`,
      `#${CHART_SECTION_IDS.houses}`,
      `#${CHART_SECTION_IDS.aspects}`,
    ]);
    for (const link of links) {
      expect(link.className).toContain("min-h-[44px]");
    }

    expect(await axe(container)).toHaveNoViolations();
  });

  it("omits Diễn giải and Nhà links when those sections are not rendered", () => {
    render(
      <ChartSectionNav
        hasHousesSection={false}
        hasInterpretationSection={false}
      />,
    );

    expect(
      screen.queryByRole("link", { name: "Diễn giải" }),
    ).not.toBeInTheDocument();
    expect(screen.queryByRole("link", { name: "Nhà" })).not.toBeInTheDocument();
    expect(screen.getAllByRole("link").map((link) => link.textContent)).toEqual(
      ["Tổng quan", "Bánh xe", "Hành tinh", "Góc chiếu"],
    );
  });

  it("updates local hash and invokes onNavigate on primary click without changing pathname", () => {
    const onNavigate = vi.fn();
    const initialPathname = window.location.pathname;
    render(
      <ChartSectionNav
        hasHousesSection
        hasInterpretationSection
        onNavigate={onNavigate}
      />,
    );

    fireEvent.click(screen.getByRole("link", { name: "Diễn giải" }));

    expect(window.location.pathname).toBe(initialPathname);
    expect(window.location.hash).toBe(`#${CHART_SECTION_IDS.interpretation}`);
    expect(onNavigate).toHaveBeenCalledWith(CHART_SECTION_IDS.interpretation);
  });

  it("focuses target heading and uses auto scroll when prefers-reduced-motion is active", () => {
    const scrollIntoView = vi.fn();
    const matchMediaSpy = vi.spyOn(window, "matchMedia").mockImplementation(
      (query) =>
        ({
          matches: query === "(prefers-reduced-motion: reduce)",
          media: query,
          onchange: null,
          addListener: vi.fn(),
          removeListener: vi.fn(),
          addEventListener: vi.fn(),
          removeEventListener: vi.fn(),
          dispatchEvent: vi.fn(),
        }) as unknown as MediaQueryList,
    );

    const { container } = render(
      <div>
        <section id={CHART_SECTION_IDS.interpretation}>
          <h2
            tabIndex={-1}
            data-chart-section-heading={CHART_SECTION_IDS.interpretation}
          >
            Diễn giải
          </h2>
        </section>
      </div>,
    );

    const section = container.querySelector(
      `#${CHART_SECTION_IDS.interpretation}`,
    )!;
    section.scrollIntoView = scrollIntoView;

    const focused = focusChartSection(CHART_SECTION_IDS.interpretation);
    expect(focused).toBe(true);
    expect(scrollIntoView).toHaveBeenCalledWith({
      behavior: "auto",
      block: "start",
    });
    expect(document.activeElement).toBe(
      screen.getByRole("heading", { name: "Diễn giải" }),
    );

    // Negative check: invalid/missing hash returns false and does not move focus
    expect(parseChartSectionHash("#unknown-section")).toBeNull();
    expect(focusChartSectionByHash("#unknown-section")).toBe(false);
    expect(focusChartSectionByHash(`#${CHART_SECTION_IDS.houses}`)).toBe(false);

    matchMediaSpy.mockRestore();
  });
});

describe("evaluateViewerSticky (G1 Amendment W09 §A)", () => {
  it("enables sticky only at >=1010px when natural left height fits viewport - 112px", () => {
    // Container threshold 1009 vs 1010
    expect(
      evaluateViewerSticky(VIEWER_TWO_COLUMN_MIN_WIDTH - 1, 700, 1000),
    ).toEqual({ isTwoColumn: false, canSticky: false });
    expect(
      evaluateViewerSticky(VIEWER_TWO_COLUMN_MIN_WIDTH, 700, 1000),
    ).toEqual({ isTwoColumn: true, canSticky: true });

    // Exact height fit vs 1px short (viewport 900 -> max left height = 900 - 112 = 788)
    const maxHeight = 900 - VIEWER_STICKY_RESERVED_HEIGHT;
    expect(evaluateViewerSticky(1136, maxHeight, 900)).toEqual({
      isTwoColumn: true,
      canSticky: true,
    });
    expect(evaluateViewerSticky(1136, maxHeight + 1, 900)).toEqual({
      isTwoColumn: true,
      canSticky: false,
    });

    // Unmeasured height (0) stays non-sticky
    expect(evaluateViewerSticky(1136, 0, 1000)).toEqual({
      isTwoColumn: true,
      canSticky: false,
    });
  });
});
