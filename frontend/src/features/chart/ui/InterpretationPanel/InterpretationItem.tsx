import { ChevronDown } from "lucide-react";
import { useId } from "react";

import { cn } from "@shared/lib/cn";

import type { InterpretationPart } from "../../model/interpretation";

import {
  formatItemLabel,
  formatViewOnChartLabel,
  INTERPRETATION_COPY,
} from "./interpretationCopy";

export interface InterpretationItemProps {
  id: string;
  title: string;
  glyph: string | null;
  signLabel: string | null;
  houseLabel: string | null;
  bySign: InterpretationPart;
  byHouse: InterpretationPart | null;
  expanded: boolean;
  selected?: boolean;
  onToggle: (id: string) => void;
  onViewOnChart?: (id: string) => void;
  buttonRef?: (node: HTMLButtonElement | null) => void;
}

function getPartText(part: InterpretationPart): string {
  if (part.state === "available") return part.bodyText;
  if (part.state === "unavailable" && part.reason === "ANGLE_ABSENT") {
    return INTERPRETATION_COPY.ascendantUnavailable;
  }
  if (
    part.state === "unavailable" &&
    part.reason === "HOUSE_DATA_UNAVAILABLE"
  ) {
    return "";
  }
  return INTERPRETATION_COPY.itemMissing;
}

function PartRow({ label, part }: { label: string; part: InterpretationPart }) {
  const text = getPartText(part);
  if (!text) return null;
  return (
    <div className="flex min-w-0 flex-col gap-1.5">
      <dt className="text-label font-semibold text-secondary">{label}</dt>
      <dd className="max-w-[65ch] font-ui text-body-lg leading-[1.6] wrap-break-word text-primary">
        {text}
      </dd>
    </div>
  );
}

export function InterpretationItem({
  id,
  title,
  glyph,
  signLabel,
  houseLabel,
  bySign,
  byHouse,
  expanded,
  selected = false,
  onToggle,
  onViewOnChart,
  buttonRef,
}: InterpretationItemProps) {
  const panelId = useId();
  const accessibleName = formatItemLabel(title, signLabel ?? "");

  const showByHouse = Boolean(
    byHouse &&
    !(
      byHouse.state === "unavailable" &&
      byHouse.reason === "HOUSE_DATA_UNAVAILABLE"
    ),
  );
  const hasTwoParts = Boolean(
    getPartText(bySign) && showByHouse && byHouse && getPartText(byHouse),
  );

  return (
    <article
      id={id}
      className={cn(
        "border-b border-subtle py-3 transition-colors last:border-b-0 motion-reduce:transition-none motion-reduce:duration-0",
        selected &&
          "rounded-md bg-surface-raised/40 px-2 ring-1 ring-accent-action/60",
      )}
    >
      <h4 className="flex items-center gap-2">
        <button
          ref={buttonRef}
          type="button"
          aria-expanded={expanded}
          aria-controls={panelId}
          aria-label={accessibleName}
          aria-current={selected ? "true" : undefined}
          onClick={() => onToggle(id)}
          className="flex min-h-[44px] flex-1 scroll-mt-[var(--chart-scroll-offset,80px)] items-center gap-3 rounded-sm py-1 text-left text-body-md font-semibold text-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-focus"
        >
          {glyph && <span aria-hidden="true">{glyph}</span>}
          <span>
            {title}
            {signLabel && (
              <span className="font-normal text-secondary">{` \u00b7 ${signLabel}`}</span>
            )}
          </span>
          <ChevronDown
            aria-hidden="true"
            className={cn(
              "ml-auto h-4 w-4 text-secondary transition-transform motion-reduce:transition-none motion-reduce:duration-0",
              expanded && "rotate-180",
            )}
          />
        </button>
        {selected && (
          <span className="py-0.5 shrink-0 rounded-full border border-subtle bg-surface-raised px-2.5 text-body-sm font-medium text-accent-action">
            {INTERPRETATION_COPY.selectedBadge}
          </span>
        )}
      </h4>
      <div
        id={panelId}
        hidden={!expanded}
        className="[container-type:inline-size]"
      >
        {(bySign.state === "available" || byHouse?.state === "available") && (
          <p className="mt-3 max-w-[65ch] text-body-sm leading-relaxed text-primary">
            {INTERPRETATION_COPY.disclaimer}
          </p>
        )}
        <dl
          data-interpretation-columns={hasTwoParts ? "two-when-wide" : "single"}
          className={cn(
            "mt-4 grid grid-cols-1 items-start",
            hasTwoParts
              ? "gap-6 [@container(min-width:984px)]:grid-cols-2"
              : "gap-4",
          )}
        >
          <PartRow label={INTERPRETATION_COPY.parts.bySign} part={bySign} />
          {showByHouse && byHouse && (
            <PartRow
              label={
                houseLabel
                  ? formatItemLabel(
                      INTERPRETATION_COPY.parts.byHouse,
                      houseLabel,
                    )
                  : INTERPRETATION_COPY.parts.byHouse
              }
              part={byHouse}
            />
          )}
        </dl>
        {onViewOnChart && (
          <div className="mt-4 flex justify-end">
            <button
              type="button"
              onClick={() => onViewOnChart(id)}
              aria-label={formatViewOnChartLabel(title)}
              className="inline-flex min-h-[44px] items-center justify-center rounded-md border border-input-boundary bg-surface px-3 text-body-sm font-medium text-primary transition-all hover:bg-surface-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-focus active:scale-[0.98] motion-reduce:transition-none motion-reduce:duration-0 motion-reduce:active:scale-100"
            >
              {INTERPRETATION_COPY.viewOnChart}
            </button>
          </div>
        )}
      </div>
    </article>
  );
}
