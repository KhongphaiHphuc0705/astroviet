import {
  Link,
  useLocation,
  useNavigate,
  useSearchParams,
} from "react-router-dom";

import { useLoginMutation } from "@features/auth/hooks/useLoginMutation";
import { loginSchema, type LoginFormValues } from "@features/auth/model/schema";
import { useZodForm } from "@shared/hooks/useZodForm";
import { getErrorMessage } from "@shared/lib/error-messages";
import { getInputFieldProps } from "@shared/lib/formFields";
import { getSafeRedirectDestination } from "@shared/lib/redirect-url";
import { Alert } from "@shared/ui/Alert";
import { Button } from "@shared/ui/Button";
import { Input } from "@shared/ui/Input";
import { Stack } from "@shared/ui/Stack";

export default function LoginPage() {
  const form = useZodForm<LoginFormValues>(loginSchema);
  const loginMutation = useLoginMutation();
  const navigate = useNavigate();
  const { state } = useLocation();
  const accountDeleted =
    (state as { accountDeleted?: boolean } | null)?.accountDeleted === true;
  const [searchParams] = useSearchParams();

  const destination = getSafeRedirectDestination(searchParams.get("redirect"));

  const onSubmit = form.handleSubmit((values) => {
    loginMutation.mutate(values, {
      onSuccess: () => navigate(destination, { replace: true }),
    });
  });

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <h1 className="font-display text-heading-md font-semibold text-primary">
          ĐĂNG NHẬP
        </h1>
      </div>

      <form onSubmit={onSubmit} noValidate>
        <Stack gap="4">
          {accountDeleted && (
            <Alert variant="success" title="Tài khoản đã được xoá" />
          )}
          {loginMutation.isError && loginMutation.error && (
            <Alert
              variant="danger"
              title={getErrorMessage(loginMutation.error.errorCode || "")}
            />
          )}

          <Input
            label="Email"
            labelClassName="normal-case"
            autoComplete="email"
            placeholder="Nhập địa chỉ email"
            disabled={loginMutation.isPending}
            {...getInputFieldProps("email", form)}
          />

          <Input
            label="Mật khẩu"
            labelClassName="normal-case"
            type="password"
            autoComplete="current-password"
            placeholder="Nhập mật khẩu"
            disabled={loginMutation.isPending}
            {...getInputFieldProps("password", form)}
          />

          <Button
            type="submit"
            variant="primary"
            className="w-full"
            isLoading={loginMutation.isPending}
          >
            Đăng nhập
          </Button>
        </Stack>
      </form>

      <div className="text-center text-body-md text-secondary">
        Chưa có tài khoản?{" "}
        <Link to="/register" className="auth-link font-medium">
          Đăng ký
        </Link>
      </div>
    </div>
  );
}
