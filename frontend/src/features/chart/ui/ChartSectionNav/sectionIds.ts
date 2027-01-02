export const CHART_SECTION_IDS = {
  overview: "chart-section-overview",
  wheel: "chart-section-wheel",
  planets: "chart-section-planets",
  houses: "chart-section-houses",
  aspects: "chart-section-aspects",
  interpretation: "chart-section-interpretation",
} as const;

export type ChartSectionKey = keyof typeof CHART_SECTION_IDS;
export type ChartSectionId = (typeof CHART_SECTION_IDS)[ChartSectionKey];

const VALID_SECTION_ID_SET = new Set<string>(Object.values(CHART_SECTION_IDS));

export function parseChartSectionHash(hash: string): ChartSectionId | null {
  const normalized = hash.startsWith("#") ? hash.slice(1) : hash;
  if (!normalized || !VALID_SECTION_ID_SET.has(normalized)) {
    return null;
  }
  return normalized as ChartSectionId;
}

export function prefersReducedMotion(): boolean {
  if (
    typeof window === "undefined" ||
    typeof window.matchMedia !== "function"
  ) {
    return false;
  }
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function getChartSectionHeading(
  sectionId: ChartSectionId,
  root: ParentNode = document,
): HTMLElement | null {
  return root.querySelector<HTMLElement>(
    `[data-chart-section-heading="${sectionId}"]`,
  );
}

/**
 * Scrolls to and focuses the heading for a rendered chart section.
 * Respects `prefers-reduced-motion` (never uses smooth scrolling when reduced).
 * Returns true if the target heading exists in the DOM and was focused.
 */
export function focusChartSection(
  sectionId: ChartSectionId,
  options?: { root?: ParentNode; scroll?: boolean },
): boolean {
  const root = options?.root ?? document;
  const heading = getChartSectionHeading(sectionId, root);
  if (!heading || !heading.isConnected) {
    return false;
  }

  const section =
    document.getElementById(sectionId) ?? heading.closest("section") ?? heading;

  if (
    options?.scroll !== false &&
    typeof section.scrollIntoView === "function"
  ) {
    section.scrollIntoView({
      behavior: prefersReducedMotion() ? "auto" : "smooth",
      block: "start",
    });
  }

  heading.focus({ preventScroll: true });
  return document.activeElement === heading;
}

/**
 * Attempts to focus a chart section matching the given URL hash (e.g. `#chart-section-interpretation`).
 * Returns false if the hash is empty, not a chart section hash, or its target section is not rendered.
 */
export function focusChartSectionByHash(
  hash: string,
  options?: { root?: ParentNode; scroll?: boolean },
): boolean {
  const sectionId = parseChartSectionHash(hash);
  if (!sectionId) return false;
  return focusChartSection(sectionId, options);
}
