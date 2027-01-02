import { Clock } from "lucide-react";
import { Link } from "react-router-dom";

import { Badge } from "@shared/ui/Badge";
import { Button } from "@shared/ui/Button";
import { Card } from "@shared/ui/Card";

import type { ChartSummary } from "../../api/types";
import { resolveHouseSystem } from "../../model/labels";
import { formatCalculatedAt } from "../ChartViewerShell/formatCalculatedAt";

import styles from "./ChartList.module.css";
import {
  buildChartItemAriaLabel,
  resolveChartProfileLabel,
  type ChartProfileLookup,
} from "./profileLabel";

export interface ChartListItemProps {
  item: ChartSummary;
  lookup: ChartProfileLookup;
}

export function ChartListItem({ item, lookup }: ChartListItemProps) {
  const { kind, text: profileLabel } = resolveChartProfileLabel(
    item.birthProfileId,
    lookup,
  );
  const houseSystemInfo = resolveHouseSystem(item.houseSystem);
  const formattedDate = formatCalculatedAt(item.calculatedAt);
  const ariaLabel = buildChartItemAriaLabel(profileLabel, formattedDate);

  return (
    <Card as="li" padding="none" className={styles.row}>
      <h2 className="w-full font-display text-heading-sm font-semibold text-primary">
        {kind === "loading" ? (
          <>
            <span className="sr-only">{profileLabel}</span>
            <span
              aria-hidden="true"
              className="w-36 block h-6 max-w-full animate-pulse rounded-md bg-subtle motion-reduce:animate-none"
            />
          </>
        ) : (
          profileLabel
        )}
      </h2>
      <Badge
        variant="outline"
        className="h-auto min-h-6 max-w-full rounded-md text-secondary"
      >
        {houseSystemInfo.labelVi}
      </Badge>
      <time
        dateTime={item.calculatedAt}
        className="flex items-start gap-2 font-data text-data-md text-secondary"
      >
        <Clock size={16} className="mt-1 shrink-0" aria-hidden="true" />
        {formattedDate}
      </time>
      <Button
        as={Link}
        to={`/app/charts/${encodeURIComponent(item.id)}`}
        variant="secondary"
        aria-label={ariaLabel}
      >
        Xem lá số
      </Button>
    </Card>
  );
}
