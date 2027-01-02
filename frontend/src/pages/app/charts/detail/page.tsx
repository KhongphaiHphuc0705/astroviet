import { ArrowLeft } from "lucide-react";
import { useEffect, useMemo, useRef } from "react";
import { Link, useParams } from "react-router-dom";

import {
  ChartViewerShell,
  ChartViewerSkeleton,
  ChartViewModelError,
  buildInterpretationModel,
  focusChartSectionByHash,
  isValidChartId,
  toChartViewModel,
  useChartQuery,
  type ChartViewModel,
  type InterpretationModel,
} from "@features/chart";
import type { ApiError } from "@shared/api/client";
import { getErrorMessage } from "@shared/lib/error-messages";
import { reportError } from "@shared/lib/report-error";
import { Button } from "@shared/ui/Button";
import { Container } from "@shared/ui/Container";
import { EmptyState } from "@shared/ui/EmptyState";

type ChartViewErrorKind = "not-found" | "forbidden" | "connection" | "server";

const statePanel = {
  headingLevel: "h2",
  className:
    "wrap-anywhere rounded-lg border border-subtle bg-surface px-4 sm:px-8 [&>p]:text-secondary",
} as const;

type ChartViewKind =
  | "loading"
  | "not-found"
  | "forbidden"
  | "connection"
  | "server"
  | "invalid-data"
  | "ready";

function classifyChartError(error: ApiError | null): ChartViewErrorKind {
  if (!error) return "server";
  if (error.status === 404 || error.errorCode === "RESOURCE_NOT_FOUND") {
    return "not-found";
  }
  if (error.status === 403 || error.errorCode === "FORBIDDEN") {
    return "forbidden";
  }
  if (error.errorCode === "MALFORMED_REQUEST") {
    return "not-found";
  }
  if (error.errorCode === "UNKNOWN_ERROR") {
    return "connection";
  }
  return "server";
}

export default function ChartDetailPage() {
  const { chartId } = useParams<{ chartId: string }>();
  const headingRef = useRef<HTMLHeadingElement>(null);
  const isValidId = isValidChartId(chartId);
  const query = useChartQuery(chartId);

  const mapping = useMemo(() => {
    if (!query.data) return null;
    let vm: ChartViewModel;
    try {
      vm = toChartViewModel(query.data);
    } catch (error) {
      if (error instanceof ChartViewModelError) {
        return { ok: false as const, error };
      }
      throw error;
    }

    let interpretation: InterpretationModel | undefined;
    let interpretationBuildFailed = false;
    let interpretationBuildError: unknown = null;
    try {
      interpretation = buildInterpretationModel(query.data, vm);
    } catch (error) {
      interpretation = undefined;
      interpretationBuildFailed = true;
      interpretationBuildError = error;
    }

    return {
      ok: true as const,
      vm,
      interpretation,
      interpretationBuildFailed,
      interpretationBuildError,
    };
  }, [query.data]);

  const serverErrorMessage = useMemo(() => {
    if (!query.error) return "";
    return getErrorMessage(query.error.errorCode);
  }, [query.error]);

  useEffect(() => {
    if (mapping && !mapping.ok) {
      reportError(mapping.error, "chart-view-model");
    }
  }, [mapping]);

  const lastReportedInterpretationSignatureRef = useRef<string | null>(null);

  useEffect(() => {
    if (!mapping?.ok) return;

    if (mapping.interpretationBuildFailed) {
      const buildSignature = `build-error:${String(mapping.interpretationBuildError)}`;
      if (lastReportedInterpretationSignatureRef.current !== buildSignature) {
        lastReportedInterpretationSignatureRef.current = buildSignature;
        reportError(
          mapping.interpretationBuildError,
          "interpretation-model-build",
        );
      }
      return;
    }

    if (!mapping.interpretation) return;

    const counts = new Map<string, number>();
    for (const issue of mapping.interpretation.issues) {
      if (issue.category === "defect") {
        counts.set(issue.code, (counts.get(issue.code) ?? 0) + issue.count);
      }
    }
    if (counts.size > 0) {
      const summary = [...counts]
        .map(([code, count]) => `${code}×${count}`)
        .join(", ");
      const defectSignature = `defects:${summary}`;
      if (lastReportedInterpretationSignatureRef.current !== defectSignature) {
        lastReportedInterpretationSignatureRef.current = defectSignature;
        reportError(
          new Error(`Interpretation data issues: ${summary}`),
          "interpretation-model",
        );
      }
    }
  }, [mapping]);

  useEffect(() => {
    const previousTitle = document.title;
    document.title = "Lá số sinh — AstroViet";
    return () => {
      document.title = previousTitle;
    };
  }, []);

  let viewKind: ChartViewKind;
  if (!isValidId) {
    viewKind = "not-found";
  } else if (mapping) {
    viewKind = mapping.ok ? "ready" : "invalid-data";
  } else if (query.isLoading) {
    viewKind = "loading";
  } else if (query.isError) {
    viewKind = classifyChartError(query.error);
  } else {
    viewKind = "loading";
  }

  useEffect(() => {
    if (viewKind === "loading") return;
    if (
      viewKind === "ready" &&
      typeof window !== "undefined" &&
      focusChartSectionByHash(window.location.hash)
    ) {
      return;
    }
    headingRef.current?.focus();
  }, [viewKind, chartId]);

  let content: React.ReactNode;

  if (viewKind === "loading") {
    content = <ChartViewerSkeleton />;
  } else if (viewKind === "ready" && mapping?.ok) {
    content = (
      <ChartViewerShell
        key={chartId}
        vm={mapping.vm}
        interpretation={mapping.interpretation}
        onFallbackFocus={() => headingRef.current?.focus()}
      />
    );
  } else if (viewKind === "invalid-data") {
    content = (
      <EmptyState
        {...statePanel}
        variant="danger"
        title="Dữ liệu lá số không hợp lệ"
        description="Lá số được tải về nhưng không thể hiển thị. Vui lòng thử lại sau."
        action={
          <div className="flex flex-wrap justify-center gap-3">
            <Button
              variant="primary"
              onClick={() => query.refetch()}
              isLoading={query.isFetching}
            >
              Thử lại
            </Button>
            <Button as={Link} to="/app/profiles" variant="secondary">
              Về danh sách hồ sơ
            </Button>
          </div>
        }
      />
    );
  } else if (viewKind === "not-found" || viewKind === "forbidden") {
    content = (
      <EmptyState
        {...statePanel}
        title="Không tìm thấy lá số"
        description="Lá số này không tồn tại hoặc bạn không có quyền xem."
        action={
          <Button as={Link} to="/app/profiles">
            Về danh sách hồ sơ
          </Button>
        }
      />
    );
  } else if (viewKind === "connection") {
    content = (
      <EmptyState
        {...statePanel}
        variant="danger"
        title="Không thể kết nối"
        description="Không thể tải lá số. Vui lòng kiểm tra kết nối mạng và thử lại."
        action={
          <Button
            variant="primary"
            onClick={() => query.refetch()}
            isLoading={query.isFetching}
          >
            Thử lại
          </Button>
        }
      />
    );
  } else {
    content = (
      <EmptyState
        {...statePanel}
        variant="danger"
        title="Không thể tải lá số"
        description={serverErrorMessage}
        action={
          <Button
            variant="primary"
            onClick={() => query.refetch()}
            isLoading={query.isFetching}
          >
            Thử lại
          </Button>
        }
      />
    );
  }

  return (
    <Container size="wide" paddingX={false} data-app-backdrop>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3 sm:pt-6">
        <h1
          ref={headingRef}
          tabIndex={-1}
          className="w-fit max-w-full scroll-mt-[80px] font-display text-heading-lg font-bold text-primary outline-none focus-visible:underline focus-visible:decoration-focus focus-visible:decoration-2 focus-visible:underline-offset-4"
        >
          Lá số sinh
        </h1>
        <Button
          as={Link}
          to="/app/profiles"
          leftIcon={<ArrowLeft size={16} aria-hidden="true" />}
        >
          Hồ sơ sinh
        </Button>
      </div>
      {content}
    </Container>
  );
}
