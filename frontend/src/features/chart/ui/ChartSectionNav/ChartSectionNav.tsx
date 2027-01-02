import type { MouseEvent, Ref } from "react";

import { cn } from "@shared/lib/cn";

import {
  CHART_SECTION_IDS,
  focusChartSection,
  type ChartSectionId,
} from "./sectionIds";

export interface ChartSectionNavProps {
  hasHousesSection?: boolean;
  hasInterpretationSection?: boolean;
  onNavigate?: (sectionId: ChartSectionId) => void;
  navRef?: Ref<HTMLElement>;
  className?: string;
}

interface NavItem {
  id: ChartSectionId;
  label: string;
  prominent?: boolean;
}

const LINK_CLASSES =
  "inline-flex min-h-[44px] items-center rounded-md border border-subtle bg-surface px-3 py-1.5 text-body-sm font-medium text-primary transition-colors hover:bg-surface-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-surface motion-reduce:transition-none";

const PROMINENT_LINK_CLASSES =
  "border-input-boundary bg-surface-raised font-semibold text-accent-action";

export function ChartSectionNav({
  hasHousesSection = true,
  hasInterpretationSection = false,
  onNavigate,
  navRef,
  className,
}: ChartSectionNavProps) {
  const primaryRow: NavItem[] = [
    { id: CHART_SECTION_IDS.overview, label: "Tổng quan" },
    { id: CHART_SECTION_IDS.wheel, label: "Bánh xe" },
    ...(hasInterpretationSection
      ? [
          {
            id: CHART_SECTION_IDS.interpretation,
            label: "Diễn giải",
            prominent: true,
          },
        ]
      : []),
  ];

  const dataRow: NavItem[] = [
    { id: CHART_SECTION_IDS.planets, label: "Hành tinh" },
    ...(hasHousesSection
      ? [{ id: CHART_SECTION_IDS.houses, label: "Nhà" }]
      : []),
    { id: CHART_SECTION_IDS.aspects, label: "Góc chiếu" },
  ];

  function handleClick(
    event: MouseEvent<HTMLAnchorElement>,
    sectionId: ChartSectionId,
  ) {
    if (
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    event.preventDefault();

    const targetHash = `#${sectionId}`;
    if (typeof window !== "undefined" && window.location.hash !== targetHash) {
      window.history.pushState(null, "", targetHash);
    }

    if (onNavigate) {
      onNavigate(sectionId);
    } else {
      focusChartSection(sectionId);
    }
  }

  return (
    <nav
      ref={navRef}
      aria-label="Điều hướng các mục lá số"
      data-testid="chart-section-nav"
      className={cn(
        "sticky top-16 z-20 space-y-1.5 rounded-lg border border-subtle bg-surface/95 px-3 py-2 shadow-level-1 backdrop-blur-sm [@container(min-width:1010px)]:hidden",
        className,
      )}
    >
      <ul
        role="list"
        className="flex flex-wrap items-center gap-1.5"
        data-nav-row="primary"
      >
        {primaryRow.map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              onClick={(event) => handleClick(event, item.id)}
              className={cn(
                LINK_CLASSES,
                item.prominent && PROMINENT_LINK_CLASSES,
              )}
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>

      <ul
        role="list"
        className="flex flex-wrap items-center gap-1.5"
        data-nav-row="tables"
      >
        {dataRow.map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              onClick={(event) => handleClick(event, item.id)}
              className={LINK_CLASSES}
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
