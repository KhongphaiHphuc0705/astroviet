import {
  useCallback,
  useEffect,
  useId,
  useMemo,
  useReducer,
  useRef,
  useState,
  type CSSProperties,
} from "react";

import { useMediaQuery } from "@shared/hooks/useMediaQuery";
import { cn } from "@shared/lib/cn";
import { usePreferenceStore } from "@shared/stores/preferenceStore";
import { Alert } from "@shared/ui/Alert";
import { Card } from "@shared/ui/Card";
import { SkipLink } from "@shared/ui/SkipLink";
import { Switch } from "@shared/ui/Switch";

import { buildAspectGeometry } from "../../model/aspectGeometry";
import type {
  AspectKey,
  ChartViewModel,
  PlanetKey,
} from "../../model/chartViewModel";
import {
  getInterpretationItemId,
  type InterpretationModel,
} from "../../model/interpretation";
import {
  buildLiveMessage,
  computeEmphasis,
  INITIAL_INTERACTION_STATE,
  interactionReducer,
  resolvePreview,
  resolveSelection,
  type InteractionTarget,
} from "../../model/selection";
import { buildWheelGeometry } from "../../model/wheelGeometry";
import { DEFAULT_ZOOM, zoomIn, zoomOut } from "../../model/zoom";
import { AspectTable } from "../AspectTable";
import {
  CHART_SECTION_IDS,
  ChartSectionNav,
  focusChartSection,
  focusChartSectionByHash,
  type ChartSectionId,
} from "../ChartSectionNav";
import { AspectLegend, ChartWheel, ChartZoomControls } from "../ChartWheel";
import { HouseTable } from "../HouseTable";
import {
  InterpretationPanel,
  type InterpretationPanelHandle,
} from "../InterpretationPanel";
import { PlanetTable } from "../PlanetTable";
import { SelectionDetail } from "../SelectionDetail";

import { focusChartObject } from "./focusChartObject";
import { formatCalculatedAt } from "./formatCalculatedAt";
import { HouseDataNotice } from "./HouseDataNotice";
import { useViewerSticky } from "./useViewerSticky";

export const ASPECT_LINES_DEFAULT_QUERY = "(min-width: 768px)";

const DEFAULT_SCROLL_OFFSET_PX = 80;
const APP_HEADER_HEIGHT_PX = 64;
const JUMP_NAV_CLEARANCE_PX = 12;

export interface ChartViewerShellProps {
  vm: ChartViewModel;
  interpretation?: InterpretationModel;
  onFallbackFocus?: () => void;
  className?: string;
}

export function ChartViewerShell({
  vm,
  interpretation,
  onFallbackFocus,
  className,
}: ChartViewerShellProps) {
  const hintId = useId();
  const overviewHeadingId = useId();
  const wheelHeadingId = useId();
  const isTable = useMediaQuery("(min-width: 640px)");
  const layout = isTable ? "table" : "cards";
  const density = usePreferenceStore((s) => s.densityMode);
  const wheelGeometry = useMemo(() => buildWheelGeometry(vm), [vm]);

  const aspectGeometry = useMemo(
    () => buildAspectGeometry(vm.aspects, vm.planets, wheelGeometry.rotation),
    [vm.aspects, vm.planets, wheelGeometry.rotation],
  );

  const matchesMd = useMediaQuery(ASPECT_LINES_DEFAULT_QUERY);
  const [userChoice, setUserChoice] = useState<boolean | null>(null);
  const showAspectLines = userChoice ?? matchesMd;

  // Milestone F4-M9: Zoom state for compact viewports (< md)
  const [zoom, setZoom] = useState(DEFAULT_ZOOM);
  const handleZoomIn = useCallback(() => setZoom((z) => zoomIn(z)), []);
  const handleZoomOut = useCallback(() => setZoom((z) => zoomOut(z)), []);
  const handleZoomReset = useCallback(() => setZoom(DEFAULT_ZOOM), []);

  // Milestone F4-M8: Interaction & Selection State Management
  const [interactionState, dispatch] = useReducer(
    interactionReducer,
    INITIAL_INTERACTION_STATE,
  );

  const availableKeys = useMemo(
    () => ({
      planetKeys: new Set(vm.planets.map((p) => p.key)),
      aspectKeys: new Set(vm.aspects.map((a) => a.key)),
    }),
    [vm.planets, vm.aspects],
  );

  const effectiveSelection = useMemo(
    () => resolveSelection(interactionState.selection, availableKeys),
    [interactionState.selection, availableKeys],
  );

  const preview = useMemo(
    () => resolvePreview(interactionState.focused, interactionState.hovered),
    [interactionState.focused, interactionState.hovered],
  );

  const emphasis = useMemo(
    () => computeEmphasis(effectiveSelection, preview, vm),
    [effectiveSelection, preview, vm],
  );

  const filterPlanetKey =
    effectiveSelection.kind === "planet" ? effectiveSelection.key : null;

  const filterPlanet = useMemo(() => {
    if (!filterPlanetKey) return undefined;
    const p = vm.planets.find((item) => item.key === filterPlanetKey);
    return p
      ? {
          key: p.key,
          labelVi: p.nameVi,
          glyph: p.glyph,
          known: p.known,
        }
      : undefined;
  }, [filterPlanetKey, vm.planets]);

  const liveMessage = useMemo(
    () =>
      buildLiveMessage(interactionState.announcement, effectiveSelection, vm),
    [interactionState.announcement, effectiveSelection, vm],
  );

  const handlePreview = useCallback(
    (
      target: InteractionTarget,
      source: "hover" | "focus",
      phase: "enter" | "leave",
    ) => {
      if (phase === "enter") {
        dispatch(
          source === "hover"
            ? { type: "hoverEnter", target }
            : { type: "focusEnter", target },
        );
      } else {
        dispatch(
          source === "hover"
            ? { type: "hoverLeave", target }
            : { type: "focusLeave", target },
        );
      }
    },
    [],
  );

  const wheelInteraction = useMemo(
    () => ({
      selection: effectiveSelection,
      emphasis,
      onSelect: (target: InteractionTarget) =>
        dispatch({ type: "select", target }),
      onPreview: handlePreview,
    }),
    [effectiveSelection, emphasis, handlePreview],
  );

  const handleSelectPlanet = useCallback((key: PlanetKey) => {
    dispatch({ type: "select", target: { kind: "planet", key } });
  }, []);

  const handleSelectAspect = useCallback((key: AspectKey) => {
    dispatch({ type: "select", target: { kind: "aspect", key } });
  }, []);

  const handleClearSelection = useCallback(() => {
    dispatch({ type: "clear" });
  }, []);

  const handlePreviewPlanet = useCallback(
    (key: PlanetKey, source: "hover" | "focus", phase: "enter" | "leave") => {
      handlePreview({ kind: "planet", key }, source, phase);
    },
    [handlePreview],
  );

  const handlePreviewAspect = useCallback(
    (key: AspectKey, source: "hover" | "focus", phase: "enter" | "leave") => {
      handlePreview({ kind: "aspect", key }, source, phase);
    },
    [handlePreview],
  );

  const shellRef = useRef<HTMLDivElement>(null);
  const gridContainerRef = useRef<HTMLDivElement>(null);
  const leftContentRef = useRef<HTMLDivElement>(null);
  const jumpNavRef = useRef<HTMLElement>(null);
  const panelRef = useRef<InterpretationPanelHandle>(null);

  const stickyState = useViewerSticky(gridContainerRef, leftContentRef);
  const [scrollOffsetPx, setScrollOffsetPx] = useState(
    DEFAULT_SCROLL_OFFSET_PX,
  );

  useEffect(() => {
    const navEl = jumpNavRef.current;
    if (!navEl) return;

    const updateOffset = () => {
      const navHeight = navEl.getBoundingClientRect().height;
      const nextOffset =
        navHeight > 0
          ? Math.ceil(APP_HEADER_HEIGHT_PX + navHeight + JUMP_NAV_CLEARANCE_PX)
          : DEFAULT_SCROLL_OFFSET_PX;
      setScrollOffsetPx((prev) => (prev === nextOffset ? prev : nextOffset));
    };

    updateOffset();

    let ro: ResizeObserver | null = null;
    if (typeof ResizeObserver !== "undefined") {
      ro = new ResizeObserver(updateOffset);
      ro.observe(navEl);
    }
    window.addEventListener("resize", updateOffset);

    return () => {
      ro?.disconnect();
      window.removeEventListener("resize", updateOffset);
    };
  }, []);

  const handleSectionNavigate = useCallback((sectionId: ChartSectionId) => {
    focusChartSection(sectionId, { root: shellRef.current ?? document });
  }, []);

  useEffect(() => {
    const onHashOrHistory = () => {
      if (typeof window === "undefined") return;
      const focused = focusChartSectionByHash(window.location.hash, {
        root: shellRef.current ?? document,
      });
      if (!focused) {
        onFallbackFocus?.();
      }
    };

    window.addEventListener("hashchange", onHashOrHistory);
    window.addEventListener("popstate", onHashOrHistory);
    return () => {
      window.removeEventListener("hashchange", onHashOrHistory);
      window.removeEventListener("popstate", onHashOrHistory);
    };
  }, [onFallbackFocus]);

  const canReadInterpretation = useMemo(() => {
    if (!interpretation || interpretation.status === "unavailable") {
      return false;
    }
    if (!filterPlanetKey) return false;
    const itemId = getInterpretationItemId(filterPlanetKey);
    return Boolean(itemId && interpretation.itemsById[itemId]);
  }, [interpretation, filterPlanetKey]);

  const handleReadInterpretation = useCallback(() => {
    if (filterPlanetKey) {
      panelRef.current?.revealItem(filterPlanetKey);
    }
  }, [filterPlanetKey]);

  const handleViewOnChart = useCallback((planetKey: PlanetKey) => {
    focusChartObject(shellRef.current, planetKey);
  }, []);

  useEffect(() => {
    const node = shellRef.current;
    if (!node) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        dispatch({ type: "escape" });
      }
    };

    node.addEventListener("keydown", onKeyDown);
    return () => {
      node.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  const shellStyle = useMemo(
    () =>
      ({
        "--chart-scroll-offset": `${scrollOffsetPx}px`,
      }) as CSSProperties,
    [scrollOffsetPx],
  );

  return (
    <div
      ref={shellRef}
      style={shellStyle}
      className={cn("[container-type:inline-size] space-y-5", className)}
      data-testid="chart-viewer-shell"
    >
      {/* Polite centralized screen reader live region (D-M8-09) */}
      <div
        role="status"
        aria-live="polite"
        aria-atomic="true"
        className="sr-only"
      >
        {liveMessage}
      </div>

      {/* Internal skip link to bypass wheel interactive tab stops (D-M9-08) */}
      <SkipLink href="#chart-data-tables" className="focus:fixed">
        Chuyển tới bảng dữ liệu
      </SkipLink>

      {/* Narrow-container (<1010px) section jump navigation (D-M4B-09) */}
      <ChartSectionNav
        navRef={jumpNavRef}
        hasHousesSection
        hasInterpretationSection={Boolean(interpretation)}
        onNavigate={handleSectionNavigate}
      />

      <Card
        id={CHART_SECTION_IDS.overview}
        padding="none"
        className="[container-type:inline-size] scroll-mt-[var(--chart-scroll-offset,80px)] rounded-lg px-4 py-3 sm:px-5"
        aria-labelledby={overviewHeadingId}
      >
        <h2
          id={overviewHeadingId}
          tabIndex={-1}
          data-chart-section-heading={CHART_SECTION_IDS.overview}
          className="sr-only scroll-mt-[var(--chart-scroll-offset,80px)] focus:not-sr-only focus:mb-2 focus:inline-block focus:rounded-sm focus:text-heading-sm focus:font-semibold focus:text-primary focus:ring-2 focus:ring-focus focus:outline-none"
        >
          Thông tin lá số
        </h2>
        <dl className="flex flex-wrap items-baseline gap-x-8 gap-y-3 text-body-sm wrap-anywhere text-secondary">
          <div className="flex flex-wrap items-baseline gap-x-2">
            <dt>Hệ nhà</dt>
            <dd className="text-body-md font-semibold text-primary">
              {vm.meta.houseSystem.labelVi}
            </dd>
          </div>
          <div className="flex flex-wrap items-baseline gap-x-2">
            <dt>Tính lúc</dt>
            <dd className="font-data text-data-md font-semibold text-primary">
              <time dateTime={vm.meta.calculatedAt}>
                {formatCalculatedAt(vm.meta.calculatedAt)}
              </time>
            </dd>
          </div>
          <div className="flex max-w-full min-w-0 flex-wrap items-baseline gap-x-2 [@container(min-width:54rem)]:ml-auto">
            <dt>Phiên bản engine</dt>
            <dd className="font-data text-data-sm">{vm.meta.engineVersion}</dd>
          </div>
        </dl>
      </Card>

      {vm.flags.partialData && (
        <Alert
          variant="warning"
          title="Dữ liệu chưa đầy đủ"
          description="Một số dữ liệu của lá số chưa thể hiển thị đầy đủ."
        />
      )}

      {/* Responsive layout container (D-M9-04 & G1 Amendment W09: two-column when container >= 1010px) */}
      <div ref={gridContainerRef} className="[container-type:inline-size]">
        <div className="space-y-6 [@container(min-width:1010px)]:grid [@container(min-width:1010px)]:grid-cols-[minmax(448px,5fr)_minmax(0,7fr)] [@container(min-width:1010px)]:items-start [@container(min-width:1010px)]:gap-6 [@container(min-width:1010px)]:space-y-0">
          {/* Left Column: dynamic height-checked sticky only in two-column mode (G1 Amendment W09 §A) */}
          <div
            data-testid="chart-viewer-left-column"
            data-two-column={stickyState.isTwoColumn ? "true" : "false"}
            data-sticky-active={stickyState.canSticky ? "true" : "false"}
            className={cn(stickyState.canSticky && "sticky top-[88px]")}
          >
            <div ref={leftContentRef}>
              <Card
                id={CHART_SECTION_IDS.wheel}
                variant="raised"
                padding="none"
                className="scroll-mt-[var(--chart-scroll-offset,80px)] space-y-3 rounded-lg p-3 sm:p-4"
                aria-labelledby={wheelHeadingId}
              >
                <h2
                  id={wheelHeadingId}
                  tabIndex={-1}
                  data-chart-section-heading={CHART_SECTION_IDS.wheel}
                  className="sr-only scroll-mt-[var(--chart-scroll-offset,80px)] focus:not-sr-only focus:mb-2 focus:inline-block focus:rounded-sm focus:text-heading-sm focus:font-semibold focus:text-primary focus:ring-2 focus:ring-focus focus:outline-none"
                >
                  Biểu đồ lá số
                </h2>
                {aspectGeometry.lines.length > 0 && (
                  <Switch
                    size="md"
                    label="Hiện đường góc chiếu"
                    checked={showAspectLines}
                    onChange={(e) => setUserChoice(e.target.checked)}
                    aria-describedby={hintId}
                    description={
                      <span id={hintId} className="text-secondary">
                        Bật hoặc tắt các đường nối góc chiếu giữa các hành tinh
                        trên biểu đồ.
                      </span>
                    }
                  />
                )}
                {!matchesMd && (
                  <ChartZoomControls
                    zoom={zoom}
                    onZoomIn={handleZoomIn}
                    onZoomOut={handleZoomOut}
                    onZoomReset={handleZoomReset}
                  />
                )}
                <ChartWheel
                  vm={vm}
                  geometry={wheelGeometry}
                  aspectGeometry={aspectGeometry}
                  showAspectLines={showAspectLines}
                  interaction={wheelInteraction}
                  zoom={zoom}
                />
                {aspectGeometry.lines.length > 0 && showAspectLines && (
                  <div className="border-t border-subtle pt-3">
                    <AspectLegend legend={aspectGeometry.legend} />
                  </div>
                )}
                <SelectionDetail
                  selection={effectiveSelection}
                  vm={vm}
                  onClear={handleClearSelection}
                  onReadInterpretation={
                    canReadInterpretation ? handleReadInterpretation : undefined
                  }
                />
              </Card>
            </div>
          </div>

          {/* Right Column: Tables (with min-w-0 to prevent flex/grid expansion) */}
          <div
            id="chart-data-tables"
            tabIndex={-1}
            className="min-w-0 scroll-mt-[var(--chart-scroll-offset,80px)] space-y-6 focus:outline-none"
          >
            <PlanetTable
              id={CHART_SECTION_IDS.planets}
              planets={vm.planets}
              houseDataAvailable={vm.flags.houseDataAvailable}
              layout={layout}
              density={density}
              selectedKey={
                effectiveSelection.kind === "planet"
                  ? effectiveSelection.key
                  : null
              }
              onSelect={handleSelectPlanet}
              relatedKeys={emphasis.planets}
              onPreview={handlePreviewPlanet}
            />

            <HouseTable
              id={CHART_SECTION_IDS.houses}
              houses={vm.houses}
              angles={vm.angles}
              houseDataAvailable={vm.flags.houseDataAvailable}
              hasAngles={vm.flags.hasAngles}
              houseSystemLabel={vm.meta.houseSystem.labelVi}
              unavailableContent={<HouseDataNotice warnings={vm.warnings} />}
              layout={layout}
              density={density}
            />

            <AspectTable
              id={CHART_SECTION_IDS.aspects}
              aspects={vm.aspects}
              layout={layout}
              density={density}
              selectedKey={
                effectiveSelection.kind === "aspect"
                  ? effectiveSelection.key
                  : null
              }
              onSelect={handleSelectAspect}
              filterPlanetKey={filterPlanetKey}
              filterPlanet={filterPlanet}
              onClearFilter={handleClearSelection}
              onPreview={handlePreviewAspect}
            />
          </div>
        </div>
      </div>
      {interpretation && (
        <InterpretationPanel
          id={CHART_SECTION_IDS.interpretation}
          ref={panelRef}
          vm={vm}
          model={interpretation}
          selectedPlanetKey={filterPlanetKey}
          onViewOnChart={handleViewOnChart}
        />
      )}
    </div>
  );
}
