import { Calendar, MapPin, Plus } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import { type BirthProfile } from "@features/birth-profile/api/types";
import { useBirthProfilesQuery } from "@features/birth-profile/hooks/useBirthProfilesQuery";
import { useDeleteBirthProfileMutation } from "@features/birth-profile/hooks/useDeleteBirthProfileMutation";
import {
  CalculateChartDialog,
  type CalculateChartTarget,
} from "@features/chart";
import { Alert } from "@shared/ui/Alert";
import { Button } from "@shared/ui/Button";
import { Card } from "@shared/ui/Card";
import { Container } from "@shared/ui/Container";
import { EmptyState } from "@shared/ui/EmptyState";
import { Modal } from "@shared/ui/Modal";
import { Skeleton } from "@shared/ui/Skeleton";
import { Stack } from "@shared/ui/Stack";

import styles from "./Profiles.module.css";

const PAGE_SIZE = 10;

const formatDate = (dateStr: string) => {
  const parts = dateStr.split("-");
  if (parts.length !== 3) return dateStr;
  return `${parts[2]}/${parts[1]}/${parts[0]}`;
};

const formatTime = (timeStr: string) => {
  return timeStr.slice(0, 5);
};

export default function BirthProfilesPage() {
  const [page, setPage] = useState(1);
  const [deletingProfile, setDeletingProfile] = useState<BirthProfile | null>(
    null,
  );
  const [calculateTarget, setCalculateTarget] =
    useState<CalculateChartTarget | null>(null);
  const navigate = useNavigate();

  const deleteMutation = useDeleteBirthProfileMutation();

  const { data, isLoading, isError, refetch } = useBirthProfilesQuery({
    page,
    pageSize: PAGE_SIZE,
  });

  const heading = useRef<HTMLHeadingElement>(null);
  const deletedId = useRef<string | null>(null);
  // Wait for the list to refresh so the focus trap cannot restore a removed trigger.
  useEffect(() => {
    if (
      deletedId.current &&
      !deletingProfile &&
      !data?.items.some((item) => item.id === deletedId.current)
    ) {
      deletedId.current = null;
      if (!calculateTarget && document.activeElement === document.body)
        heading.current?.focus();
    }
  }, [data, deletingProfile, calculateTarget]);

  const renderContent = () => {
    if (isLoading) {
      return (
        <div role="status" aria-busy="true" className={styles.list}>
          <span className="sr-only">Đang tải hồ sơ sinh…</span>
          {Array.from({ length: 6 }, (_, i) => (
            <Card
              key={i}
              padding="none"
              className={styles.row}
              aria-hidden="true"
            >
              <Skeleton className="h-6 w-2/3" />
              <Skeleton className="h-6 w-3/4" />
              <Skeleton className="h-6 w-2/3" />
              <Skeleton className="h-[44px] w-full" />
            </Card>
          ))}
        </div>
      );
    }

    if (isError) {
      return (
        <EmptyState
          headingLevel="h2"
          className="rounded-lg border border-subtle bg-surface [&>p]:text-secondary"
          variant="danger"
          title="Không thể tải danh sách hồ sơ"
          description="Đã có lỗi xảy ra khi kết nối tới máy chủ. Vui lòng thử lại sau."
          action={<Button onClick={() => refetch()}>Thử lại</Button>}
        />
      );
    }

    if (!data || data.items.length === 0) {
      return (
        <EmptyState
          headingLevel="h2"
          className="rounded-lg border border-subtle bg-surface [&>p]:text-secondary"
          title="Bạn chưa có hồ sơ sinh nào"
          description="Tạo hồ sơ sinh đầu tiên để bắt đầu trải nghiệm các tính năng giải mã lá số."
          action={
            <Button onClick={() => navigate("/app/profiles/new")}>
              Tạo hồ sơ mới
            </Button>
          }
        />
      );
    }

    return (
      <div>
        <ul className={styles.list} aria-label="Hồ sơ sinh">
          {data.items.map((profile) => (
            <Card
              as="li"
              padding="none"
              key={profile.id}
              className={styles.row}
            >
              <h2 className="font-display text-heading-sm font-semibold">
                {profile.fullName ?? profile.label}
              </h2>
              <p className="flex items-start gap-2 font-data text-data-md text-secondary">
                <Calendar
                  size={16}
                  aria-hidden="true"
                  className="mt-1 shrink-0"
                />
                <span>
                  {formatDate(profile.birthDate)}
                  {profile.isBirthTimeKnown &&
                    profile.birthTime &&
                    ` lúc ${formatTime(profile.birthTime)}`}
                </span>
              </p>
              <p className="flex items-start gap-2 text-body-md text-secondary">
                <MapPin
                  size={16}
                  aria-hidden="true"
                  className="mt-0.5 shrink-0"
                />
                <span>{profile.placeName}</span>
              </p>
              <div className={styles.actions}>
                <Button
                  variant="primary"
                  onClick={() =>
                    setCalculateTarget({
                      id: profile.id,
                      displayName: profile.fullName ?? profile.label,
                      isBirthTimeKnown: profile.isBirthTimeKnown,
                    })
                  }
                  aria-label={`Tính lá số cho hồ sơ ${profile.fullName ?? profile.label}`}
                >
                  Tính lá số
                </Button>
                <Button
                  as={Link}
                  to={`/app/profiles/${profile.id}/edit`}
                  variant="secondary"
                  aria-label={`Sửa hồ sơ ${profile.fullName ?? profile.label}`}
                >
                  Sửa
                </Button>
                <Button
                  variant="secondary"
                  className="ml-auto text-danger hover:underline app:border-danger app:hover:bg-surface"
                  disabled={deleteMutation.isPending}
                  onClick={() => {
                    deleteMutation.reset();
                    setDeletingProfile(profile);
                  }}
                  aria-label={`Xóa hồ sơ ${profile.fullName ?? profile.label}`}
                >
                  Xóa
                </Button>
              </div>
            </Card>
          ))}
        </ul>

        {data.total > PAGE_SIZE && (
          <Stack
            direction="horizontal"
            justify="center"
            className="mt-6 flex-wrap items-center"
            gap="2"
          >
            <Button
              variant="secondary"
              disabled={page === 1}
              onClick={() => setPage((p) => p - 1)}
            >
              Trang trước
            </Button>
            <span
              aria-current="page"
              className="flex items-center text-body-sm font-medium"
            >
              Trang {page}
            </span>
            <Button
              variant="secondary"
              disabled={page * PAGE_SIZE >= data.total}
              onClick={() => setPage((p) => p + 1)}
            >
              Trang sau
            </Button>
          </Stack>
        )}
      </div>
    );
  };

  return (
    <Container
      data-app-backdrop
      size="wide"
      paddingX={false}
      className="wrap-anywhere"
    >
      <div className="mb-6 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h1
          ref={heading}
          tabIndex={-1}
          className="scroll-mt-[80px] font-display text-heading-lg font-bold"
        >
          Hồ sơ sinh của tôi
        </h1>
        <Button
          as={Link}
          to="/app/profiles/new"
          leftIcon={<Plus size={18} aria-hidden="true" />}
        >
          Tạo hồ sơ mới
        </Button>
      </div>
      {renderContent()}

      {deletingProfile && (
        <Modal
          isOpen
          variant="danger"
          onClose={() => setDeletingProfile(null)}
          title="Xóa hồ sơ"
        >
          <div className="space-y-4">
            <p className="text-body-lg text-secondary">
              Bạn có chắc chắn muốn xóa hồ sơ{" "}
              <strong className="text-primary">
                {deletingProfile.fullName ?? deletingProfile.label}
              </strong>{" "}
              vĩnh viễn không? Hành động này không thể hoàn tác.
            </p>

            {deleteMutation.isError && (
              <Alert
                variant="danger"
                className="bg-surface [&>div:last-child]:text-primary"
                title="Lỗi xóa hồ sơ"
                description="Không thể xóa hồ sơ lúc này. Vui lòng thử lại."
              />
            )}

            <div className="mt-6 flex flex-col gap-3 border-t border-subtle pt-4 sm:flex-row sm:justify-end">
              <Button
                variant="secondary"
                data-initial-focus
                onClick={() => setDeletingProfile(null)}
                disabled={deleteMutation.isPending}
              >
                Hủy
              </Button>
              <Button
                variant="danger"
                disabled={deleteMutation.isPending}
                isLoading={deleteMutation.isPending}
                onClick={() => {
                  if (deleteMutation.isPending) return;
                  deleteMutation.mutate(deletingProfile.id, {
                    onSuccess: () => {
                      deletedId.current = deletingProfile.id;
                      setDeletingProfile(null);
                      if (data && data.items.length === 1 && page > 1) {
                        setPage((p) => p - 1);
                      }
                    },
                  });
                }}
              >
                Xóa
              </Button>
            </div>
          </div>
        </Modal>
      )}

      {calculateTarget && (
        <CalculateChartDialog
          target={calculateTarget}
          onClose={() => setCalculateTarget(null)}
        />
      )}
    </Container>
  );
}
