import { useEffect, useRef, useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";

import { useDeleteAccountMutation } from "@features/auth/hooks/useDeleteAccountMutation";
import { usePageMeta } from "@shared/hooks/usePageMeta";
import { getErrorMessage } from "@shared/lib/error-messages";
import { Alert } from "@shared/ui/Alert";
import { Button } from "@shared/ui/Button";
import { Card } from "@shared/ui/Card";
import { Checkbox } from "@shared/ui/Checkbox";
import { Input } from "@shared/ui/Input";

export default function SettingsPage() {
  usePageMeta({ title: "Cài đặt — AstroViet", robots: "noindex" });
  const navigate = useNavigate();
  const mutation = useDeleteAccountMutation();
  const [isConfirming, setIsConfirming] = useState(false);
  const [password, setPassword] = useState("");
  const [confirmed, setConfirmed] = useState(false);
  const trigger = useRef<HTMLElement>(null);
  const passwordInput = useRef<HTMLInputElement>(null);
  const focusTrigger = useRef(false);
  const submitting = useRef(false);
  const passwordError =
    mutation.error?.errorCode === "PASSWORD_CONFIRMATION_FAILED";
  const errorCode = mutation.error?.errorCode;
  const pending = mutation.isPending || mutation.isSuccess;

  useEffect(() => {
    if (isConfirming) passwordInput.current?.focus();
    else if (focusTrigger.current) {
      trigger.current?.focus();
      focusTrigger.current = false;
    }
  }, [isConfirming]);

  useEffect(() => {
    if (passwordError) passwordInput.current?.focus();
  }, [passwordError]);

  function cancel() {
    if (submitting.current) return;
    mutation.reset();
    setPassword("");
    setConfirmed(false);
    focusTrigger.current = true;
    setIsConfirming(false);
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting.current || !confirmed || !password) return;
    submitting.current = true;
    try {
      await mutation.mutateAsync(password);
      void navigate("/login", {
        replace: true,
        state: { accountDeleted: true },
      });
    } catch {
      // The mutation exposes the API error to the form.
    } finally {
      submitting.current = false;
    }
  }

  return (
    <div className="mx-auto max-w-container-narrow space-y-6">
      <h1 className="text-heading-lg font-semibold">Cài đặt</h1>
      <Card
        as="section"
        aria-labelledby="delete-account-title"
        className="space-y-4"
      >
        <h2 id="delete-account-title" className="text-heading-sm font-semibold">
          Xoá tài khoản
        </h2>
        <p
          id="delete-account-consequences"
          className="text-body-sm text-secondary"
        >
          Tài khoản, hồ sơ sinh và lá số đã lưu sẽ bị xoá vĩnh viễn. Tất cả
          phiên đăng nhập sẽ hết hiệu lực.
        </p>
        {isConfirming ? (
          <form
            id="delete-account-form"
            aria-labelledby="delete-account-title"
            aria-describedby="delete-account-consequences"
            aria-busy={pending}
            className="space-y-4"
            onSubmit={(event) => {
              void submit(event);
            }}
          >
            {mutation.error && !passwordError && (
              <Alert
                variant="danger"
                title={
                  errorCode === "RATE_LIMIT_EXCEEDED"
                    ? getErrorMessage(errorCode)
                    : "Không thể xác nhận kết quả xoá tài khoản. Vui lòng thử lại sau."
                }
              />
            )}
            <Input
              ref={passwordInput}
              label="Mật khẩu hiện tại"
              labelClassName="normal-case"
              type="password"
              autoComplete="current-password"
              required
              value={password}
              disabled={pending}
              error={
                passwordError
                  ? getErrorMessage("PASSWORD_CONFIRMATION_FAILED")
                  : undefined
              }
              onChange={(event) => {
                setPassword(event.target.value);
                mutation.reset();
              }}
            />
            <Checkbox
              label="Tôi hiểu việc này không thể hoàn tác"
              checked={confirmed}
              disabled={pending}
              onChange={(event) => setConfirmed(event.target.checked)}
            />
            <div className="flex flex-wrap gap-3">
              <Button
                type="button"
                variant="secondary"
                disabled={pending}
                onClick={cancel}
              >
                Huỷ
              </Button>
              <Button
                type="submit"
                variant="danger"
                disabled={pending || !confirmed || !password}
                isLoading={pending}
              >
                Xoá tài khoản vĩnh viễn
              </Button>
            </div>
          </form>
        ) : (
          <Button
            ref={trigger}
            type="button"
            variant="danger"
            aria-expanded={false}
            onClick={() => setIsConfirming(true)}
          >
            Xoá tài khoản
          </Button>
        )}
      </Card>
    </div>
  );
}
