import { cn } from "@shared/lib/cn";
import { Card } from "@shared/ui/Card";

import type { ChartSummary } from "../../api/types";

import styles from "./ChartList.module.css";
import { ChartListItem } from "./ChartListItem";
import type { ChartProfileLookup } from "./profileLabel";

export interface ChartListProps {
  items: ChartSummary[];
  lookup: ChartProfileLookup;
  className?: string;
}

export function ChartListSkeleton() {
  return (
    <div role="status" aria-busy="true" className={styles.list}>
      <span className="sr-only">Đang tải danh sách lá số…</span>
      {Array.from({ length: 6 }, (_, index) => (
        <Card
          key={index}
          aria-hidden="true"
          padding="none"
          className={cn(styles.row, "animate-pulse motion-reduce:animate-none")}
        >
          <span className="h-6 w-2/3 rounded-md bg-subtle" />
          <span className="h-6 w-20 rounded-md bg-subtle" />
          <span className="w-48 h-6 max-w-full rounded-md bg-subtle" />
          <span className="h-11 w-28 rounded-md bg-subtle" />
        </Card>
      ))}
    </div>
  );
}

export function ChartList({ items, lookup, className }: ChartListProps) {
  if (items.length === 0) {
    return null;
  }

  return (
    <ul role="list" className={cn(styles.list, className)}>
      {items.map((item) => (
        <ChartListItem key={item.id} item={item} lookup={lookup} />
      ))}
    </ul>
  );
}
