import { useId, type ReactNode } from "react";

import { cn } from "@shared/lib/cn";
import { Badge } from "@shared/ui/Badge";
import { Card } from "@shared/ui/Card";

import type { AngleVM, HouseVM } from "../../model/chartViewModel";
import { HouseBadge, SignGlyph } from "../ChartBadges";
import {
  getTableCellPadding,
  SECTION_HEADING_CLASSES,
  TABLE_CONTAINER_CLASSES,
  TABLE_HEADER_ROW_CLASSES,
  TABLE_NUMERIC_FONT,
  type TableDensity,
} from "../tableStyles";

export interface HouseTableProps {
  id?: string;
  houses: HouseVM[];
  angles: AngleVM[];
  houseDataAvailable: boolean;
  hasAngles: boolean;
  houseSystemLabel: string;
  unavailableContent?: ReactNode;
  layout?: "table" | "cards";
  density?: TableDensity;
  className?: string;
}

export function HouseTable({
  id,
  houses,
  angles,
  houseDataAvailable,
  hasAngles,
  houseSystemLabel,
  unavailableContent,
  layout = "table",
  density = "comfortable",
  className,
}: HouseTableProps) {
  const headingId = useId();
  const cellPadding = getTableCellPadding(density);
  const showAngles = hasAngles && angles.length > 0;

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={cn(
        "scroll-mt-[var(--chart-scroll-offset,80px)] space-y-4",
        className,
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2
          id={headingId}
          tabIndex={-1}
          data-chart-section-heading={id}
          className={SECTION_HEADING_CLASSES}
        >
          Nhà và các góc
        </h2>
        <Badge variant="neutral" size="sm">
          {houseSystemLabel}
        </Badge>
      </div>

      {houseDataAvailable ? (
        layout === "table" ? (
          <div className={TABLE_CONTAINER_CLASSES}>
            <table className="w-full border-collapse text-left text-body-md text-primary">
              <caption className="sr-only">
                Nhà theo hệ {houseSystemLabel} — Natal Chart, {houses.length}{" "}
                hàng
              </caption>
              <thead>
                <tr className={TABLE_HEADER_ROW_CLASSES}>
                  <th scope="col" className={cn(cellPadding, "text-left")}>
                    Nhà
                  </th>
                  <th scope="col" className={cn(cellPadding, "text-left")}>
                    Cusp (độ)
                  </th>
                  <th scope="col" className={cn(cellPadding, "text-left")}>
                    Cung
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-subtle">
                {houses.map((house) => (
                  <tr
                    key={house.number}
                    className="transition-colors hover:bg-surface-hover/50 motion-reduce:transition-none"
                  >
                    <th
                      scope="row"
                      className={cn(cellPadding, "font-medium text-primary")}
                    >
                      <HouseBadge
                        house={house.number}
                        ariaLabel={house.ariaLabel}
                      />
                    </th>
                    <td className={cn(cellPadding, TABLE_NUMERIC_FONT)}>
                      {house.degreeLabel ?? (
                        <>
                          <span aria-hidden="true">—</span>
                          <span className="sr-only">Không có dữ liệu</span>
                        </>
                      )}
                    </td>
                    <td className={cellPadding}>
                      <SignGlyph sign={house.sign} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <ul
            role="list"
            className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3"
          >
            {houses.map((house) => (
              <Card
                as="li"
                key={house.number}
                padding="sm"
                className="flex flex-col gap-2"
              >
                <div>
                  <HouseBadge
                    house={house.number}
                    ariaLabel={house.ariaLabel}
                    size="md"
                  />
                </div>
                <dl className="grid grid-cols-2 gap-2 text-body-md">
                  <div>
                    <dt className="text-label text-secondary">Cusp</dt>
                    <dd
                      className={cn(
                        "mt-0.5 font-medium text-primary",
                        TABLE_NUMERIC_FONT,
                      )}
                    >
                      {house.degreeLabel ?? (
                        <>
                          <span aria-hidden="true">—</span>
                          <span className="sr-only">Không có dữ liệu</span>
                        </>
                      )}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-label text-secondary">Cung</dt>
                    <dd className="mt-0.5 font-medium text-primary">
                      <SignGlyph sign={house.sign} />
                    </dd>
                  </div>
                </dl>
              </Card>
            ))}
          </ul>
        )
      ) : (
        (unavailableContent ?? null)
      )}

      {showAngles && (
        <div className="space-y-3 pt-2">
          <h3 className="text-heading-sm font-semibold text-primary">
            Các góc chính
          </h3>
          {layout === "table" ? (
            <div className={TABLE_CONTAINER_CLASSES}>
              <table className="w-full border-collapse text-left text-body-md text-primary">
                <caption className="sr-only">
                  Các góc chính — Natal Chart, {angles.length} hàng
                </caption>
                <thead>
                  <tr className={TABLE_HEADER_ROW_CLASSES}>
                    <th scope="col" className={cn(cellPadding, "text-left")}>
                      Góc
                    </th>
                    <th scope="col" className={cn(cellPadding, "text-left")}>
                      Cung
                    </th>
                    <th scope="col" className={cn(cellPadding, "text-left")}>
                      Độ
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-subtle">
                  {angles.map((angle) => (
                    <tr
                      key={angle.key}
                      className="transition-colors hover:bg-surface-hover/50 motion-reduce:transition-none"
                    >
                      <th
                        scope="row"
                        className={cn(cellPadding, "font-medium text-primary")}
                      >
                        <span className="font-medium text-primary">
                          {angle.shortLabel && (
                            <span className="mr-1.5 font-bold">
                              {angle.shortLabel}
                            </span>
                          )}
                          <span className="text-secondary">
                            {angle.labelVi}
                          </span>
                        </span>
                      </th>
                      <td className={cellPadding}>
                        <SignGlyph sign={angle.sign} />
                      </td>
                      <td className={cn(cellPadding, TABLE_NUMERIC_FONT)}>
                        {angle.degreeLabel ?? (
                          <>
                            <span aria-hidden="true">—</span>
                            <span className="sr-only">Không có dữ liệu</span>
                          </>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <ul role="list" className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {angles.map((angle) => (
                <Card
                  as="li"
                  key={angle.key}
                  padding="sm"
                  className="flex flex-col gap-2"
                >
                  <div className="text-body-md font-medium text-primary">
                    {angle.shortLabel && (
                      <span className="mr-1.5 font-bold">
                        {angle.shortLabel}
                      </span>
                    )}
                    <span className="text-secondary">{angle.labelVi}</span>
                  </div>
                  <dl className="grid grid-cols-2 gap-2 text-body-md">
                    <div>
                      <dt className="text-label text-secondary">Cung</dt>
                      <dd className="mt-0.5 font-medium text-primary">
                        <SignGlyph sign={angle.sign} />
                      </dd>
                    </div>
                    <div>
                      <dt className="text-label text-secondary">Độ</dt>
                      <dd
                        className={cn(
                          "mt-0.5 font-medium text-primary",
                          TABLE_NUMERIC_FONT,
                        )}
                      >
                        {angle.degreeLabel ?? (
                          <>
                            <span aria-hidden="true">—</span>
                            <span className="sr-only">Không có dữ liệu</span>
                          </>
                        )}
                      </dd>
                    </div>
                  </dl>
                </Card>
              ))}
            </ul>
          )}
        </div>
      )}
    </section>
  );
}
