import type { UseQueryResult } from "@tanstack/react-query";
import { ArrowRight, Compass, IdCard, MapPin, Orbit } from "lucide-react";
import { type ReactNode, useId } from "react";
import { Link } from "react-router-dom";

import { Button } from "@shared/ui/Button";
import { Card } from "@shared/ui/Card";
import { Container } from "@shared/ui/Container";
import { Skeleton } from "@shared/ui/Skeleton";

import styles from "./Dashboard.module.css";

interface Profile {
  id: string;
  label: string;
  placeName: string;
}

interface Chart {
  id: string;
  birthProfileId: string | null;
  birthProfileLabel: string | null;
  calculatedAt: string;
}

type RecentQuery<T> = Pick<
  UseQueryResult<{ items: T[] }>,
  "data" | "isError" | "isPending" | "isFetching" | "refetch"
>;

interface DashboardProps {
  displayName?: string | null;
  profiles: RecentQuery<Profile>;
  charts: RecentQuery<Chart>;
}

const date = new Intl.DateTimeFormat("vi-VN", {
  day: "2-digit",
  month: "2-digit",
  year: "numeric",
});

function nextStep({ profiles, charts }: DashboardProps) {
  const latest = charts.data?.items[0];
  if (latest)
    return {
      label: "Xem lá số gần nhất",
      to: "/app/charts/" + latest.id,
      hint: "Mở lại lá số gần nhất để xem bản đồ sao và phần diễn giải.",
    };
  // Unknown lists must never be mistaken for a first visit.
  if (!charts.data || !profiles.data || charts.isError || profiles.isError)
    return null;
  return profiles.data.items.length
    ? {
        label: "Chọn hồ sơ để tính lá số",
        to: "/app/profiles",
        hint: "Chọn một hồ sơ đã lưu để lập lá số đầu tiên.",
      }
    : {
        label: "Tạo hồ sơ sinh",
        to: "/app/profiles/new",
        hint: "Tạo hồ sơ sinh đầu tiên để lập lá số của bạn.",
      };
}

// A stable callback ref keeps the observer independent of query updates.
function revealOnce(node: HTMLDivElement | null) {
  if (
    !node ||
    typeof IntersectionObserver === "undefined" ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
    return;
  const observer = new IntersectionObserver((entries) => {
    if (!entries.some((entry) => entry.isIntersecting)) return;
    observer.disconnect();
    if (!node.querySelector('[role="alert"]')) node.dataset.revealed = "true";
  });
  observer.observe(node);
  return () => observer.disconnect();
}

function RecentSection<T extends { id: string }>({
  title,
  icon,
  query,
  empty,
  renderItem,
  footer,
}: {
  title: string;
  icon: ReactNode;
  query: RecentQuery<T>;
  empty: string;
  renderItem: (item: T) => ReactNode;
  footer?: ReactNode;
}) {
  const heading = useId();
  const items = query.data?.items;
  return (
    <div ref={revealOnce} className={styles.recent}>
      <Card
        as="section"
        aria-labelledby={heading}
        padding="none"
        className="h-full px-4 sm:px-6"
      >
        <h2
          id={heading}
          className="flex items-center gap-3 border-b border-subtle py-5 font-display text-heading-md font-semibold"
        >
          <span className="shrink-0 text-accent-action">{icon}</span>
          {title}
        </h2>
        {query.isPending && (
          <div role="status" aria-busy="true" className="grid gap-4 py-4">
            <span className="sr-only">Đang tải {title.toLowerCase()}…</span>
            <Skeleton count={3} className="h-16" />
          </div>
        )}
        {query.isError && (
          <div className="flex flex-wrap items-center justify-between gap-3 py-4">
            <p role="alert" className="text-body-lg text-danger">
              Không thể tải {title.toLowerCase()}.
            </p>
            <Button
              variant="secondary"
              disabled={query.isFetching}
              onClick={() => void query.refetch()}
            >
              Thử lại
            </Button>
          </div>
        )}
        {items && items.length > 0 ? (
          <ul className="divide-y divide-subtle">
            {items.slice(0, 3).map((item) => (
              <li
                key={item.id}
                className="flex min-h-20 items-center justify-between gap-4 py-3"
              >
                {renderItem(item)}
              </li>
            ))}
          </ul>
        ) : (
          items &&
          !query.isError && (
            <p className="py-6 text-body-lg text-secondary">{empty}</p>
          )
        )}
        {footer && <div className="border-t border-subtle py-2">{footer}</div>}
      </Card>
    </div>
  );
}

export function Dashboard(props: DashboardProps) {
  const { profiles, charts, displayName } = props;
  const action = nextStep(props);
  const greeting = displayName?.trim();
  return (
    <Container
      data-app-backdrop
      size="wide"
      paddingX={false}
      className="space-y-6 wrap-anywhere"
    >
      <div className={styles.intro}>
        <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
          <h1 className="shrink-0 font-display text-heading-lg font-bold">
            Bảng điều khiển
          </h1>
          {greeting && (
            <p className="min-w-0 text-body-lg text-secondary">
              Xin chào, {greeting}
            </p>
          )}
        </div>
        <Card
          as="section"
          aria-labelledby="dashboard-start"
          padding="none"
          className="flex flex-col items-start gap-4 p-4 sm:p-6 md:flex-row md:items-center md:justify-between md:gap-6"
        >
          <div className="flex min-w-0 items-start gap-4">
            <span className="hidden rounded-full border border-subtle bg-canvas p-3 text-accent-action sm:block">
              <Compass size={28} aria-hidden="true" />
            </span>
            <div>
              <h2
                id="dashboard-start"
                className="font-display text-heading-md font-semibold"
              >
                Bắt đầu
              </h2>
              {action ? (
                <p className="mt-1 text-body-lg text-secondary">
                  {action.hint}
                </p>
              ) : profiles.isError || charts.isError ? (
                <p className="mt-1 text-body-lg text-secondary">
                  Hãy thử tải lại danh sách bên dưới để tiếp tục.
                </p>
              ) : (
                <Skeleton className="mt-1 h-[48px] w-[12rem] max-w-full sm:h-[24px]" />
              )}
            </div>
          </div>
          {action ? (
            <Button
              as={Link}
              to={action.to}
              rightIcon={
                <ArrowRight size={18} aria-hidden="true" className="shrink-0" />
              }
              className="h-auto w-full py-3 md:w-auto md:shrink-0"
            >
              {action.label}
            </Button>
          ) : (
            !profiles.isError &&
            !charts.isError && (
              <Skeleton className="h-[44px] w-full md:w-[14rem] md:shrink-0" />
            )
          )}
        </Card>
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        <RecentSection
          title="Hồ sơ gần đây"
          icon={<IdCard aria-hidden="true" size={22} />}
          query={profiles}
          empty="Bạn chưa có hồ sơ sinh. Hồ sơ mới sẽ xuất hiện ở đây."
          footer={
            <Button
              as={Link}
              variant="link"
              to="/app/profiles"
              className="px-0"
              rightIcon={<ArrowRight size={16} aria-hidden="true" />}
            >
              Hồ sơ sinh
            </Button>
          }
          renderItem={(profile) => (
            <div className="min-w-0">
              <p className="text-body-lg font-semibold">{profile.label}</p>
              <p className="mt-1 flex items-start gap-2 text-body-md text-secondary">
                <MapPin
                  size={16}
                  className="mt-0.5 shrink-0"
                  aria-hidden="true"
                />
                {profile.placeName}
              </p>
            </div>
          )}
        />
        <RecentSection
          title="Lá số gần đây"
          icon={<Orbit aria-hidden="true" size={22} />}
          query={charts}
          empty="Bạn chưa có lá số. Chọn một hồ sơ sinh để tính lá số đầu tiên."
          renderItem={(chart) => {
            const label = chart.birthProfileId
              ? (profiles.data?.items.find((p) => p.id === chart.birthProfileId)
                  ?.label ?? chart.birthProfileLabel)
              : null;
            const day = date.format(new Date(chart.calculatedAt));
            return (
              <>
                <div className="min-w-0 flex-1">
                  {label && (
                    <p className="text-body-lg font-semibold">{label}</p>
                  )}
                  <p className="text-body-md text-secondary">
                    Ngày tính{" "}
                    <time dateTime={chart.calculatedAt} className="font-data">
                      {day}
                    </time>
                  </p>
                </div>
                <Button
                  as={Link}
                  variant="link"
                  className="shrink-0 px-0"
                  to={"/app/charts/" + chart.id}
                  aria-label={["Xem lá số", label, day]
                    .filter(Boolean)
                    .join(" ")}
                >
                  Xem lá số
                </Button>
              </>
            );
          }}
        />
      </div>
    </Container>
  );
}
