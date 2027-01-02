export type TableDensity = "comfortable" | "compact";

/**
 * Standard table cell padding classes matching UI Spec §6.2:
 * - comfortable: space-3 (px-3 py-3)
 * - compact: space-2 (px-2 py-2)
 */
export const TABLE_CELL_PADDING: Record<TableDensity, string> = {
  comfortable: "px-3 py-3",
  compact: "px-2 py-2",
};

/**
 * Utility classes for numerical tabular data (IBM Plex Mono 15px + tabular figures)
 */
export const TABLE_NUMERIC_FONT =
  "font-data text-data-md tabular-nums whitespace-nowrap";

export const TABLE_CONTAINER_CLASSES =
  "overflow-x-auto rounded-lg border border-subtle bg-surface";

export const TABLE_HEADER_ROW_CLASSES =
  "border-b border-subtle bg-surface-raised/50 text-label font-medium text-secondary uppercase";

export const SECTION_HEADING_CLASSES =
  "w-fit max-w-full scroll-mt-[var(--chart-scroll-offset,80px)] font-display text-heading-md font-semibold text-primary outline-none focus:outline-none focus-visible:underline focus-visible:decoration-focus focus-visible:decoration-2 focus-visible:underline-offset-4";

/**
 * Standard utility helper to resolve table cell density classes
 */
export function getTableCellPadding(
  density: TableDensity = "comfortable",
): string {
  return TABLE_CELL_PADDING[density] ?? TABLE_CELL_PADDING.comfortable;
}
