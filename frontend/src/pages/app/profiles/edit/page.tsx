import { useNavigate, useParams } from "react-router-dom";

import type { UpdateBirthProfileInput } from "@features/birth-profile/api/types";
import { useBirthProfileQuery } from "@features/birth-profile/hooks/useBirthProfileQuery";
import { useUpdateBirthProfileMutation } from "@features/birth-profile/hooks/useUpdateBirthProfileMutation";
import {
  BirthProfileForm,
  type BirthProfileFormValues,
} from "@features/birth-profile/ui/BirthProfileForm";
import { toFormValues } from "@features/birth-profile/ui/BirthProfileForm";
import { getErrorMessage } from "@shared/lib/error-messages";
import { Alert } from "@shared/ui/Alert";
import { EmptyState } from "@shared/ui/EmptyState";
import { Skeleton } from "@shared/ui/Skeleton";

export default function BirthProfileEditPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { data: profile, isLoading, isError } = useBirthProfileQuery(id);
  const mutation = useUpdateBirthProfileMutation();

  if (isLoading) {
    return (
      <div data-app-backdrop className="w-full max-w-[45rem] wrap-anywhere">
        <h1 className="sr-only">Sửa hồ sơ sinh</h1>
        <Skeleton className="mb-8 h-10 w-1/3" />
        <Skeleton className="h-64 w-full" />
      </div>
    );
  }

  if (isError || !profile) {
    return (
      <div data-app-backdrop className="w-full max-w-[45rem] wrap-anywhere">
        <h1 className="sr-only">Sửa hồ sơ sinh</h1>
        <EmptyState
          headingLevel="h2"
          className="rounded-lg bg-surface [&>p]:text-secondary"
          variant="danger"
          title="Không thể tải hồ sơ"
          description="Hồ sơ không tồn tại hoặc bạn không có quyền truy cập."
        />
      </div>
    );
  }

  const handleSubmit = (values: BirthProfileFormValues) => {
    const payload: UpdateBirthProfileInput = {
      ...(values as UpdateBirthProfileInput),
      label: values.fullName.trim(),
    };
    mutation.mutate(
      { id: id!, input: payload },
      {
        onSuccess: () => setTimeout(() => navigate("/app/profiles"), 2000),
      },
    );
  };

  return (
    <div data-app-backdrop className="w-full max-w-[45rem] wrap-anywhere">
      <h1 className="mb-6 font-display text-heading-lg font-bold text-primary">
        Sửa hồ sơ sinh
      </h1>
      <div className="mb-6 space-y-4 empty:hidden">
        {mutation.isSuccess && (
          <Alert
            variant="success"
            className="bg-surface [&>div:last-child]:text-primary"
            title="Cập nhật thành công! Đang chuyển về danh sách..."
          />
        )}
        {mutation.isError && !mutation.isSuccess && (
          <Alert
            variant="danger"
            className="bg-surface [&>div:last-child]:text-primary"
            title={getErrorMessage(mutation.error.errorCode)}
          />
        )}
      </div>
      <BirthProfileForm
        defaultValues={toFormValues(profile)}
        onSubmit={handleSubmit}
        isLoading={mutation.isPending || mutation.isSuccess}
      />
    </div>
  );
}
