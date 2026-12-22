import { QueryClientProvider } from "@tanstack/react-query";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { HttpResponse } from "msw";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { describe, expect, it, vi } from "vitest";
import { axe } from "vitest-axe";

import { mockRegister } from "@features/auth/api/mocks/handlers";
import { createQueryClient } from "@shared/api/queryClient";
import { server } from "@test/msw-server";
import { AuthLayout } from "@widgets/auth-layout";

import RegisterPage from "./page";

vi.mock("@shared/config/registrationPolicy", () => ({
  registrationConsentPreview: true,
  registrationDraftVersion: "2026-12-14-draft",
}));

function renderPreviewRegister() {
  return render(
    <QueryClientProvider client={createQueryClient()}>
      <MemoryRouter initialEntries={["/register"]}>
        <Routes>
          <Route
            path="/register"
            element={
              <AuthLayout>
                <RegisterPage />
              </AuthLayout>
            }
          />
          <Route
            path="/login"
            element={<div data-testid="login-page">Login Page</div>}
          />
        </Routes>
      </MemoryRouter>
    </QueryClientProvider>,
  );
}

describe("RegisterPage — Registration Consent Preview (S6.3.5a)", () => {
  it("preserves draft version 2026-12-14-draft, handles error-both / error-single / checked states, disables during submit, and passes axe", async () => {
    let resolveRegister!: () => void;
    let capturedPayload: Record<string, unknown> | null = null;

    server.use(
      mockRegister(async ({ request }) => {
        capturedPayload = (await request.json()) as Record<string, unknown>;
        await new Promise<void>((resolve) => {
          resolveRegister = resolve;
        });
        return HttpResponse.json({}, { status: 201 });
      }),
    );

    const user = userEvent.setup();
    const { container } = renderPreviewRegister();

    // State 1: Default unchecked with exact 2026-12-14-draft notice
    const fieldset = screen
      .getByText("Xác nhận cho bản thử nghiệm")
      .closest("fieldset");
    expect(fieldset).toBeInTheDocument();
    expect(fieldset).toHaveClass("border-subtle", "bg-canvas");
    expect(screen.getByText(/2026-12-14-draft/)).toBeInTheDocument();

    const terms = screen.getByRole("checkbox", {
      name: "Tôi chấp nhận Điều khoản sử dụng bản nháp",
    });
    const birth = screen.getByRole("checkbox", {
      name: "Tôi đồng ý xử lý dữ liệu sinh của mình để lập lá số",
    });
    expect(terms).not.toBeChecked();
    expect(birth).not.toBeChecked();

    // Fill valid text fields
    await user.type(screen.getByLabelText("Email"), "preview@example.com");
    await user.type(screen.getByLabelText("Mật khẩu"), "Password123!");
    await user.type(screen.getByLabelText("Xác nhận mật khẩu"), "Password123!");

    // State 5: Error both unchecked
    await user.click(screen.getByRole("button", { name: "Đăng ký" }));
    expect(
      await screen.findByText("Cần chấp nhận Điều khoản."),
    ).toBeInTheDocument();
    expect(
      screen.getByText("Cần xác nhận lựa chọn xử lý dữ liệu sinh."),
    ).toBeInTheDocument();
    expect(fieldset).toHaveClass("border-danger", "auth-tint-danger");
    expect(terms).toHaveAttribute("aria-invalid", "true");
    expect(birth).toHaveAttribute("aria-invalid", "true");
    expect(await axe(container)).toHaveNoViolations();

    // State 3 / 7: Terms checked, birth data error only
    await user.click(terms);
    await user.click(screen.getByRole("button", { name: "Đăng ký" }));
    await waitFor(() => {
      expect(
        screen.queryByText("Cần chấp nhận Điều khoản."),
      ).not.toBeInTheDocument();
    });
    expect(
      screen.getByText("Cần xác nhận lựa chọn xử lý dữ liệu sinh."),
    ).toBeInTheDocument();
    expect(fieldset).toHaveClass("border-danger", "auth-tint-danger");

    // State 4 / 6: Birth checked, terms error only
    await user.click(terms);
    await user.click(birth);
    await user.click(screen.getByRole("button", { name: "Đăng ký" }));
    await waitFor(() => {
      expect(screen.getByText("Cần chấp nhận Điều khoản.")).toBeInTheDocument();
      expect(
        screen.queryByText("Cần xác nhận lựa chọn xử lý dữ liệu sinh."),
      ).not.toBeInTheDocument();
    });

    // State 2 & 8: Both checked -> submit -> pending disables fieldset & inputs
    await user.click(terms);
    await user.click(screen.getByRole("button", { name: "Đăng ký" }));

    await waitFor(() => {
      expect(fieldset).toBeDisabled();
      expect(terms).toBeDisabled();
      expect(birth).toBeDisabled();
      expect(screen.getByRole("button", { name: "Đăng ký" })).toHaveAttribute(
        "aria-busy",
        "true",
      );
    });

    expect(capturedPayload).toMatchObject({
      email: "preview@example.com",
      termsAccepted: true,
      birthDataConsent: true,
      termsVersion: "2026-12-14-draft",
      privacyVersion: "2026-12-14-draft",
    });

    resolveRegister();

    await waitFor(() => {
      expect(screen.getByRole("status")).toHaveTextContent(
        "Đăng ký thành công! Đang chuyển tới trang đăng nhập...",
      );
    });
    expect(await axe(container)).toHaveNoViolations();
  });
});
