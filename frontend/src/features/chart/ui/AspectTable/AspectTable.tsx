import { useCallback, useId, useRef } from "react";

import { cn } from "@shared/lib/cn";
import { Card } from "@shared/ui/Card";
import { EmptyState } from "@shared/ui/EmptyState";

import type { AspectKey, AspectVM } from "../../model/chartViewModel";
import type { GlyphLabel } from "../../model/labels";
import { AspectBadge, PlanetGlyph } from "../ChartBadges";
import {
  getTableCellPadding,
  SECTION_HEADING_CLASSES,
  TABLE_CONTAINER_CLASSES,
  TABLE_HEADER_ROW_CLASSES,
  TABLE_NUMERIC_FONT,
  type TableDensity,
} from "../tableStyles";

import { AspectFilterChip } from "./AspectFilterChip";

export interface AspectTableProps {
  id?: string;
  aspects: AspectVM[];
  layout?: "table" | "cards";
  density?: TableDensity;
  selectedKey?: string | null;
  onSelect?: (key: AspectKey) => void;
  filterPlanetKey?: string | null;
  filterPlanet?: GlyphLabel;
  onClearFilter?: () => void;
  onPreview?: (
    key: AspectKey,
    source: "hover" | "focus",
    phase: "enter" | "leave",
  ) => void;
  className?: string;
}

export function AspectTable({
  id,
  aspects,
  layout = "table",
  density = "comfortable",
  selectedKey,
  onSelect,
  filterPlanetKey,
  filterPlanet,
  onClearFilter,
  onPreview,
  className,
}: AspectTableProps) {
  const headingId = useId();
  const headingRef = useRef<HTMLHeadingElement>(null);
  const cellPadding = getTableCellPadding(density);

  const handleClearFilter = useCallback(() => {
    onClearFilter?.();
    headingRef.current?.focus();
  }, [onClearFilter]);

  const resolvedFilterPlanet: GlyphLabel | undefined = filterPlanetKey
    ? (filterPlanet ?? {
        key: filterPlanetKey,
        labelVi: filterPlanetKey,
        glyph: null,
        known: false,
      })
    : undefined;

  const displayedAspects = filterPlanetKey
    ? aspects.filter(
        (a) =>
          a.planetA.key === filterPlanetKey ||
          a.planetB.key === filterPlanetKey,
      )
    : aspects;

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={cn("scroll-mt-[var(--chart-scroll-offset,80px)]", className)}
    >
      <h2
        id={headingId}
        ref={headingRef}
        tabIndex={-1}
        data-chart-section-heading={id}
        className={cn("mb-3", SECTION_HEADING_CLASSES)}
      >
        Góc chiếu
      </h2>

      <div className="min-h-[2rem]">
        {filterPlanetKey && resolvedFilterPlanet && (
          <div className="mb-3">
            <AspectFilterChip
              planet={resolvedFilterPlanet}
              onClear={handleClearFilter}
            />
          </div>
        )}
      </div>

      {aspects.length === 0 ? (
        <EmptyState title="Không tìm thấy góc chiếu nào trong phạm vi orb hiện tại" />
      ) : displayedAspects.length === 0 ? (
        <p className="rounded-lg border border-subtle bg-surface py-6 text-center text-body-md text-secondary italic">
          Không có góc chiếu nào của {resolvedFilterPlanet?.labelVi} trong dữ
          liệu
        </p>
      ) : layout === "table" ? (
        <div className={TABLE_CONTAINER_CLASSES}>
          <table className="w-full border-collapse text-left text-body-md text-primary">
            <caption className="sr-only">
              Góc chiếu giữa các hành tinh — Natal Chart,{" "}
              {displayedAspects.length} hàng, sắp theo orb tăng dần
            </caption>
            <thead>
              <tr className={TABLE_HEADER_ROW_CLASSES}>
                <th scope="col" className={cn(cellPadding, "text-left")}>
                  Hành tinh A
                </th>
                <th scope="col" className={cn(cellPadding, "text-left")}>
                  Góc chiếu
                </th>
                <th scope="col" className={cn(cellPadding, "text-left")}>
                  Hành tinh B
                </th>
                <th scope="col" className={cn(cellPadding, "text-left")}>
                  Orb
                </th>
                <th scope="col" className={cn(cellPadding, "text-left")}>
                  Trạng thái
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-subtle">
              {displayedAspects.map((aspect) => {
                const isSelected = selectedKey === aspect.key;
                const buttonLabel = `Chọn góc chiếu ${aspect.type.labelVi} giữa ${aspect.planetA.labelVi} và ${aspect.planetB.labelVi}`;

                return (
                  <tr
                    key={aspect.key}
                    className={cn(
                      "transition-colors motion-reduce:transition-none",
                      isSelected
                        ? "bg-surface-raised font-semibold shadow-[inset_3px_0_0_var(--color-accent-action)]"
                        : "hover:bg-surface-hover/50",
                    )}
                  >
                    <th
                      scope="row"
                      className={cn(
                        cellPadding,
                        "py-1.5 font-medium text-primary",
                      )}
                    >
                      {onSelect ? (
                        <button
                          type="button"
                          aria-pressed={isSelected}
                          onClick={() => onSelect(aspect.key)}
                          onPointerEnter={(e) => {
                            if (e.pointerType === "mouse") {
                              onPreview?.(aspect.key, "hover", "enter");
                            }
                          }}
                          onPointerLeave={(e) => {
                            if (e.pointerType === "mouse") {
                              onPreview?.(aspect.key, "hover", "leave");
                            }
                          }}
                          onFocus={() =>
                            onPreview?.(aspect.key, "focus", "enter")
                          }
                          onBlur={() =>
                            onPreview?.(aspect.key, "focus", "leave")
                          }
                          aria-label={buttonLabel}
                          className={cn(
                            "rounded inline-flex min-h-[44px] min-w-[44px] items-center py-1 text-left transition-colors motion-reduce:transition-none",
                            "focus:outline-none focus-visible:ring-2 focus-visible:ring-focus",
                            isSelected && "font-semibold",
                          )}
                        >
                          <PlanetGlyph planet={aspect.planetA} />
                        </button>
                      ) : (
                        <PlanetGlyph planet={aspect.planetA} />
                      )}
                    </th>
                    <td className={cellPadding}>
                      <AspectBadge type={aspect.type} nature={aspect.nature} />
                    </td>
                    <td className={cellPadding}>
                      <PlanetGlyph planet={aspect.planetB} />
                    </td>
                    <td className={cn(cellPadding, TABLE_NUMERIC_FONT)}>
                      {aspect.orbLabel ?? (
                        <>
                          <span aria-hidden="true">—</span>
                          <span className="sr-only">Không có dữ liệu</span>
                        </>
                      )}
                    </td>
                    <td className={cellPadding}>
                      <span className="text-secondary">
                        {aspect.applyingLabelVi}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      ) : (
        <ul
          role="list"
          className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3"
        >
          {displayedAspects.map((aspect) => {
            const isSelected = selectedKey === aspect.key;
            const buttonLabel = `Chọn góc chiếu ${aspect.type.labelVi} giữa ${aspect.planetA.labelVi} và ${aspect.planetB.labelVi}`;

            return (
              <Card
                as="li"
                key={aspect.key}
                padding="sm"
                className={cn(
                  "flex flex-col gap-3 transition-colors motion-reduce:transition-none",
                  isSelected && "bg-surface-raised ring-2 ring-accent-action",
                )}
              >
                <div>
                  {onSelect ? (
                    <button
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => onSelect(aspect.key)}
                      onPointerEnter={(e) => {
                        if (e.pointerType === "mouse") {
                          onPreview?.(aspect.key, "hover", "enter");
                        }
                      }}
                      onPointerLeave={(e) => {
                        if (e.pointerType === "mouse") {
                          onPreview?.(aspect.key, "hover", "leave");
                        }
                      }}
                      onFocus={() => onPreview?.(aspect.key, "focus", "enter")}
                      onBlur={() => onPreview?.(aspect.key, "focus", "leave")}
                      aria-label={buttonLabel}
                      className={cn(
                        "rounded inline-flex min-h-[44px] w-full min-w-[44px] items-center text-left transition-colors motion-reduce:transition-none",
                        "focus:outline-none focus-visible:ring-2 focus-visible:ring-focus",
                        isSelected && "font-semibold",
                      )}
                    >
                      <div className="flex flex-wrap items-center gap-2">
                        <PlanetGlyph planet={aspect.planetA} size="md" />
                        <AspectBadge
                          type={aspect.type}
                          nature={aspect.nature}
                          size="md"
                        />
                        <PlanetGlyph planet={aspect.planetB} size="md" />
                      </div>
                    </button>
                  ) : (
                    <div className="flex flex-wrap items-center gap-2">
                      <PlanetGlyph planet={aspect.planetA} size="md" />
                      <AspectBadge
                        type={aspect.type}
                        nature={aspect.nature}
                        size="md"
                      />
                      <PlanetGlyph planet={aspect.planetB} size="md" />
                    </div>
                  )}
                </div>

                <dl className="grid grid-cols-2 gap-2 text-body-md">
                  <div>
                    <dt className="text-label text-secondary">Orb</dt>
                    <dd
                      className={cn(
                        "mt-0.5 font-medium text-primary",
                        TABLE_NUMERIC_FONT,
                      )}
                    >
                      {aspect.orbLabel ?? (
                        <>
                          <span aria-hidden="true">—</span>
                          <span className="sr-only">Không có dữ liệu</span>
                        </>
                      )}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-label text-secondary">Trạng thái</dt>
                    <dd className="mt-0.5 font-medium text-secondary">
                      {aspect.applyingLabelVi}
                    </dd>
                  </div>
                </dl>
              </Card>
            );
          })}
        </ul>
      )}
    </section>
  );
}
