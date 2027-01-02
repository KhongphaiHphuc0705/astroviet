import { useMemo, useState } from "react";
import { Link } from "react-router-dom";

import { useBirthProfilesQuery } from "@features/birth-profile/hooks/useBirthProfilesQuery";
import {
  ChartList,
  ChartListSkeleton,
  type ChartProfileLookup,
  useChartsQuery,
} from "@features/chart";
import { Alert } from "@shared/ui/Alert";
import { Button } from "@shared/ui/Button";
import { Container } from "@shared/ui/Container";
import { EmptyState } from "@shared/ui/EmptyState";

const stateStyles =
  "rounded-lg border border-subtle bg-surface [&>p]:text-secondary";
const PAGE_SIZE = 12;
const PROFILE_LOOKUP_PAGE_SIZE = 100;

export default function ChartListPage() {
  const [page, setPage] = useState(1);

  const chartsQuery = useChartsQuery({
    page,
    pageSize: PAGE_SIZE,
  });

  const profilesQuery = useBirthProfilesQuery({
    page: 1,
    pageSize: PROFILE_LOOKUP_PAGE_SIZE,
  });

  const lookup: ChartProfileLookup = useMemo(() => {
    if (profilesQuery.isLoading && !profilesQuery.data) {
      return {
        status: "loading",
        labelsById: new Map(),
        isComplete: false,
      };
    }

    if (profilesQuery.isError && !profilesQuery.data) {
      return {
        status: "error",
        labelsById: new Map(),
        isComplete: false,
      };
    }

    const items = profilesQuery.data?.items ?? [];
    const total = profilesQuery.data?.total ?? 0;
    const labelsMap = new Map<string, string>();

    for (const p of items) {
      labelsMap.set(p.id, p.fullName ?? p.label);
    }

    return {
      status: "ready",
      labelsById: labelsMap,
      isComplete: total <= items.length,
    };
  }, [profilesQuery.isLoading, profilesQuery.isError, profilesQuery.data]);

  const renderContent = () => {
    // 1. Initial loading: exactly 6 skeleton cards
    if (chartsQuery.isLoading) {
      return <ChartListSkeleton />;
    }

    // 2. Initial error (no cached data)
    if (chartsQuery.isError && !chartsQuery.data) {
      return (
        <EmptyState
          headingLevel="h2"
          className={stateStyles}
          variant="danger"
          title="Không thể tải danh sách lá số"
          description="Đã có lỗi xảy ra khi kết nối tới máy chủ. Vui lòng thử lại sau."
          action={
            <div className="flex flex-wrap items-center justify-center gap-2">
              <Button
                onClick={() => chartsQuery.refetch()}
                isLoading={chartsQuery.isFetching}
              >
                Thử lại
              </Button>
              {page > 1 && (
                <Button variant="secondary" onClick={() => setPage(1)}>
                  Về trang đầu
                </Button>
              )}
            </div>
          }
        />
      );
    }

    // 3. Empty state: total === 0
    if (chartsQuery.data && chartsQuery.data.total === 0) {
      return (
        <EmptyState
          headingLevel="h2"
          className={stateStyles}
          title="Bạn chưa có lá số nào"
          description="Tính lá số từ một hồ sơ sinh để lưu và xem lại tại đây."
          action={
            <Button as={Link} to="/app/profiles">
              Đến hồ sơ sinh
            </Button>
          }
        />
      );
    }

    // 4. Out of range page: items is empty, but total > 0 and page > 1
    if (
      chartsQuery.data &&
      chartsQuery.data.items.length === 0 &&
      chartsQuery.data.total > 0 &&
      page > 1
    ) {
      const lastPage = Math.max(
        1,
        Math.ceil(
          chartsQuery.data.total / (chartsQuery.data.pageSize || PAGE_SIZE),
        ),
      );
      return (
        <EmptyState
          headingLevel="h2"
          className={stateStyles}
          title="Không còn lá số ở trang này"
          description="Danh sách lá số có thể đã thay đổi. Vui lòng quay lại trang có dữ liệu."
          action={
            <Button onClick={() => setPage(lastPage)}>Về trang cuối</Button>
          }
        />
      );
    }

    // 5. Populated state
    if (chartsQuery.data) {
      const { items, total, pageSize: serverPageSize } = chartsQuery.data;
      const effectivePageSize = serverPageSize || PAGE_SIZE;
      const totalPages = Math.max(1, Math.ceil(total / effectivePageSize));
      const showPagination = total > effectivePageSize;

      return (
        <div>
          {/* Background refetch error with cached data */}
          {chartsQuery.isError && (
            <Alert
              variant="warning"
              title="Không thể cập nhật danh sách"
              description="Đã xảy ra lỗi khi đồng bộ dữ liệu mới nhất. Bạn đang xem dữ liệu từ bộ nhớ tạm."
              className="mb-6 bg-surface text-primary [&>div:first-child]:text-secondary"
              actions={
                <Button
                  variant="secondary"
                  onClick={() => chartsQuery.refetch()}
                  isLoading={chartsQuery.isFetching}
                >
                  Thử lại
                </Button>
              }
            />
          )}

          <div aria-busy={chartsQuery.isPlaceholderData ? "true" : undefined}>
            <ChartList items={items} lookup={lookup} />
          </div>

          {showPagination && (
            <nav
              aria-label="Phân trang danh sách lá số"
              className="mt-6 flex flex-wrap items-center justify-center gap-2"
            >
              <Button
                variant="secondary"
                disabled={page === 1 || chartsQuery.isPlaceholderData}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
              >
                Trước
              </Button>
              <span
                aria-current="page"
                className="text-body-sm font-medium text-primary"
              >
                Trang {page} / {totalPages}
              </span>
              <Button
                variant="secondary"
                disabled={page >= totalPages || chartsQuery.isPlaceholderData}
                onClick={() => setPage((p) => p + 1)}
              >
                Sau
              </Button>
            </nav>
          )}
        </div>
      );
    }

    return null;
  };

  return (
    <Container
      size="wide"
      paddingX={false}
      data-app-backdrop
      className="wrap-anywhere"
    >
      <h1 className="mb-6 font-display text-heading-lg font-bold text-primary">
        Lá số của tôi
      </h1>
      {renderContent()}
    </Container>
  );
}
