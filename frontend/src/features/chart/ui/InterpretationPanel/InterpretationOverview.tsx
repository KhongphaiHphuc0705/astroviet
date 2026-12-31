import type { MouseEvent } from "react";

import type { InterpretationGroup } from "../../model/interpretation";

import {
  formatCount,
  getInterpretationGroupHeadingId,
  INTERPRETATION_COPY,
} from "./interpretationCopy";

export interface InterpretationOverviewProps {
  availableCount: number;
  groups: readonly InterpretationGroup[];
  houseDataAvailable: boolean;
  onGroupLinkClick: (id: InterpretationGroup["id"]) => void;
}

export function InterpretationOverview({
  availableCount,
  groups,
  houseDataAvailable,
  onGroupLinkClick,
}: InterpretationOverviewProps) {
  function handleLinkClick(
    event: MouseEvent<HTMLAnchorElement>,
    id: InterpretationGroup["id"],
  ) {
    if (
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    )
      return;
    event.preventDefault();
    onGroupLinkClick(id);
  }

  return (
    <div className="grid gap-3">
      <p className="max-w-[65ch] text-body-sm leading-relaxed text-primary">
        {INTERPRETATION_COPY.disclaimer}
      </p>
      <p className="text-body-md font-medium text-primary">
        {formatCount(availableCount)}
      </p>
      {groups.length > 0 && (
        <nav aria-label={INTERPRETATION_COPY.navigationLabel}>
          <ul className="flex flex-wrap gap-x-4 gap-y-1">
            {groups.map((group) => (
              <li key={group.id}>
                <a
                  href={`#${getInterpretationGroupHeadingId(group.id)}`}
                  onClick={(event) => handleLinkClick(event, group.id)}
                  className="inline-flex min-h-[44px] items-center rounded-sm text-body-md font-medium text-accent-action hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-focus"
                >
                  {INTERPRETATION_COPY.groups[group.id]} ({group.itemIds.length}
                  )
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
      {!houseDataAvailable && (
        <p className="max-w-[65ch] text-body-md text-secondary">
          {INTERPRETATION_COPY.houseDataUnavailable}
        </p>
      )}
      <p className="max-w-[65ch] text-body-md text-secondary">
        {INTERPRETATION_COPY.coverage}
      </p>
    </div>
  );
}
