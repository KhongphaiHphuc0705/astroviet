import { AlertCircle } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

import { useRegisterMutation } from "@features/auth/hooks/useRegisterMutation";
import {
  registerSchema,
  type RegisterFormValues,
} from "@features/auth/model/schema";
import { PRIVACY_PATH, TERMS_PATH } from "@shared/config/constants";
import {
  registrationConsentPreview,
  registrationDraftVersion,
} from "@shared/config/registrationPolicy";
import { useZodForm } from "@shared/hooks/useZodForm";
import { cn } from "@shared/lib/cn";
import { getErrorMessage } from "@shared/lib/error-messages";
import { getInputFieldProps } from "@shared/lib/formFields";
import { Alert } from "@shared/ui/Alert";
import { Button } from "@shared/ui/Button";
import { Checkbox } from "@shared/ui/Checkbox";
import { Input } from "@shared/ui/Input";
import { Stack } from "@shared/ui/Stack";

const registerApiFields = [
  "email",
  "password",
  "displayName",
  "termsAccepted",
  "birthDataConsent",
] as const;

export default function RegisterPage() {
  const form = useZodForm<RegisterFormValues>(registerSchema, {
    defaultValues: registrationConsentPreview
      ? { termsAccepted: false, birthDataConsent: false }
      : undefined,
  });
  const registerMutation = useRegisterMutation();
  const navigate = useNavigate();

  const onSubmit = form.handleSubmit((values) => {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { confirmPassword, ...payload } =
      values as unknown as RegisterFormValues;
    if (payload.displayName === "") {
      delete payload.displayName;
    }
    registerMutation.mutate(
      {
        ...payload,
        ...(registrationConsentPreview && {
          termsVersion: registrationDraftVersion,
          privacyVersion: registrationDraftVersion,
        }),
      },
      {
        onSuccess: () => {
          setTimeout(() => navigate("/login"), 2000);
        },
        onError: (error) => {
          if (error.errorCode === "EMAIL_ALREADY_EXISTS") {
            form.setError("email", {
              message: getErrorMessage("EMAIL_ALREADY_EXISTS"),
            });
          }
          if (error.errorCode === "MALFORMED_REQUEST") {
            for (const field of registerApiFields) {
              const message = error.fieldErrors?.[field]?.[0];
              if (message) form.setError(field, { message });
            }
          }
        },
      },
    );
  });

  const apiError = registerMutation.error;
  const hasFieldErrors = registerApiFields.some(
    (field) => apiError?.fieldErrors?.[field]?.[0],
  );
  const isGenericError =
    apiError &&
    apiError.errorCode !== "EMAIL_ALREADY_EXISTS" &&
    !(apiError.errorCode === "MALFORMED_REQUEST" && hasFieldErrors);

  const isFormDisabled =
    registerMutation.isPending || registerMutation.isSuccess;
  const hasConsentError = Boolean(
    form.formState.errors.termsAccepted ||
    form.formState.errors.birthDataConsent,
  );

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <h1 className="font-display text-heading-md font-semibold text-primary">
          ĐĂNG KÝ
        </h1>
      </div>

      <form onSubmit={onSubmit} noValidate>
        <Stack gap="4">
          {registerMutation.isSuccess && (
            <Alert
              variant="success"
              title="Đăng ký thành công! Đang chuyển tới trang đăng nhập..."
            />
          )}

          {isGenericError && (
            <Alert
              variant="danger"
              title={getErrorMessage(apiError.errorCode || "")}
            />
          )}

          <Input
            label="Email"
            labelClassName="normal-case"
            autoComplete="email"
            placeholder="Nhập địa chỉ email"
            disabled={isFormDisabled}
            {...getInputFieldProps("email", form)}
          />

          <Input
            label="Mật khẩu"
            labelClassName="normal-case"
            type="password"
            autoComplete="new-password"
            placeholder="Nhập mật khẩu"
            disabled={isFormDisabled}
            {...getInputFieldProps("password", form)}
          />

          <Input
            label="Xác nhận mật khẩu"
            labelClassName="normal-case"
            type="password"
            autoComplete="new-password"
            placeholder="Nhập lại mật khẩu"
            disabled={isFormDisabled}
            {...getInputFieldProps("confirmPassword", form)}
          />

          <Input
            label="Tên hiển thị"
            labelClassName="normal-case"
            autoComplete="name"
            placeholder="Nhập tên hiển thị (tùy chọn)"
            disabled={isFormDisabled}
            {...getInputFieldProps("displayName", form, {
              setValueAs: (v: unknown) => (v === "" ? undefined : v),
            })}
          />

          <p className="text-body-sm text-secondary">
            Xem bản nháp{" "}
            <Link to={PRIVACY_PATH} className="auth-link underline">
              Chính sách riêng tư
            </Link>{" "}
            và{" "}
            <Link to={TERMS_PATH} className="auth-link underline">
              Điều khoản sử dụng
            </Link>
            .
          </p>

          {registrationConsentPreview && (
            <fieldset
              className={cn(
                "rounded-md border p-3 transition-colors sm:p-4",
                hasConsentError
                  ? "auth-tint-danger border-danger"
                  : "border-subtle bg-canvas",
              )}
              disabled={isFormDisabled}
            >
              <legend className="float-left mb-2 w-full text-body-md font-semibold text-primary">
                Xác nhận cho bản thử nghiệm
              </legend>
              <p
                id="birth-consent-notice"
                className="clear-both mb-3 text-body-sm text-secondary"
              >
                AstroViet do cá nhân vận hành. Họ tên pháp lý và kênh liên hệ
                chờ xác nhận trước khi công bố. Dữ liệu gồm tên, ngày giờ và nơi
                sinh, tọa độ và múi giờ, dùng để lập hồ sơ và tính lá số của
                chính bạn. Bạn có thể yêu cầu truy cập, sửa, xoá hoặc rút lại
                đồng ý theo Chính sách riêng tư. Vui lòng chỉ nhập dữ liệu của
                mình và cung cấp thông tin chính xác. Bản nháp{" "}
                {registrationDraftVersion}.
              </p>
              <div className="space-y-3">
                <div>
                  <Checkbox
                    label="Tôi chấp nhận Điều khoản sử dụng bản nháp"
                    disabled={isFormDisabled}
                    {...form.register("termsAccepted")}
                    aria-invalid={Boolean(form.formState.errors.termsAccepted)}
                    aria-describedby={
                      form.formState.errors.termsAccepted
                        ? "terms-acceptance-error"
                        : undefined
                    }
                  />
                  {form.formState.errors.termsAccepted && (
                    <p
                      id="terms-acceptance-error"
                      role="alert"
                      className="mt-1.5 flex items-start gap-1.5 pl-8 text-body-sm text-danger"
                    >
                      <AlertCircle
                        size={15}
                        aria-hidden="true"
                        className="mt-0.5 shrink-0"
                      />
                      <span>{form.formState.errors.termsAccepted.message}</span>
                    </p>
                  )}
                </div>
                <div>
                  <Checkbox
                    label="Tôi đồng ý xử lý dữ liệu sinh của mình để lập lá số"
                    disabled={isFormDisabled}
                    {...form.register("birthDataConsent")}
                    aria-invalid={Boolean(
                      form.formState.errors.birthDataConsent,
                    )}
                    aria-describedby={
                      form.formState.errors.birthDataConsent
                        ? "birth-consent-notice birth-consent-error"
                        : "birth-consent-notice"
                    }
                  />
                  {form.formState.errors.birthDataConsent && (
                    <p
                      id="birth-consent-error"
                      role="alert"
                      className="mt-1.5 flex items-start gap-1.5 pl-8 text-body-sm text-danger"
                    >
                      <AlertCircle
                        size={15}
                        aria-hidden="true"
                        className="mt-0.5 shrink-0"
                      />
                      <span>
                        {form.formState.errors.birthDataConsent.message}
                      </span>
                    </p>
                  )}
                </div>
              </div>
            </fieldset>
          )}

          <Button
            type="submit"
            variant="primary"
            className="w-full"
            isLoading={registerMutation.isPending}
            disabled={isFormDisabled}
          >
            Đăng ký
          </Button>
        </Stack>
      </form>

      <div className="text-center text-body-md text-secondary">
        Đã có tài khoản?{" "}
        <Link to="/login" className="auth-link font-medium">
          Đăng nhập
        </Link>
      </div>
    </div>
  );
}
