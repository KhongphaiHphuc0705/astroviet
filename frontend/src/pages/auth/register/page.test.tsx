import { QueryClientProvider } from "@tanstack/react-query";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { HttpResponse } from "msw";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { describe, expect, it, vi, beforeEach, afterEach } from "vitest";
import { axe } from "vitest-axe";

import {
  mockRegister,
  registerConflict,
  registerSuccess,
  registerServerError,
} from "@features/auth/api/mocks/handlers";
import { createQueryClient } from "@shared/api/queryClient";
import { useAuthStore } from "@shared/stores/authStore";
import { server } from "@test/msw-server";
import { AuthLayout } from "@widgets/auth-layout";

import RegisterPage from "./page";

const wrapper = ({
  children,
  initialEntries = ["/register"],
}: {
  children: React.ReactNode;
  initialEntries?: string[];
}) => (
  <QueryClientProvider client={createQueryClient()}>
    <MemoryRouter initialEntries={initialEntries}>
      <Routes>
        <Route path="/register" element={children} />
        <Route
          path="/login"
          element={<div data-testid="login-page">Login Page</div>}
        />
        <Route
          path="/app"
          element={<div data-testid="app-page">App Page</div>}
        />
      </Routes>
    </MemoryRouter>
  </QueryClientProvider>
);

describe("RegisterPage - Tests", () => {
  beforeEach(() => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    useAuthStore.setState({ status: "unauthenticated", user: null });
  });

  afterEach(() => {
    vi.runOnlyPendingTimers();
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it("links to both legal drafts from the registration form", () => {
    render(<RegisterPage />, { wrapper });
    const form = screen
      .getByRole("button", { name: "Đăng ký" })
      .closest("form");
    expect(form).toContainElement(
      screen.getByRole("link", { name: "Chính sách riêng tư" }),
    );
    expect(
      screen.getByRole("link", { name: "Chính sách riêng tư" }),
    ).toHaveAttribute("href", "/privacy");
    expect(form).toContainElement(
      screen.getByRole("link", { name: "Điều khoản sử dụng" }),
    );
    expect(
      screen.getByRole("link", { name: "Điều khoản sử dụng" }),
    ).toHaveAttribute("href", "/terms");
  });

  // M6-T01
  it("M6-T01: shows Zod error on password mismatch and blocks submit", async () => {
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });
    const fetchSpy = vi.spyOn(globalThis, "fetch");

    render(<RegisterPage />, { wrapper });

    await user.type(screen.getByLabelText("Email"), "test@example.com");
    await user.type(screen.getByLabelText("Mật khẩu"), "password123");
    await user.type(screen.getByLabelText("Xác nhận mật khẩu"), "different");

    // Trigger blur
    await user.click(document.body);

    expect(await screen.findByText("Mật khẩu không khớp.")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Đăng ký" }));

    expect(screen.getByText("Mật khẩu không khớp.")).toBeInTheDocument();
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  // M6-T02
  it("M6-T02: displayName empty is valid, API called without displayName", async () => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    let capturedPayload: any = null;
    server.use(
      mockRegister(async ({ request }) => {
        capturedPayload = await request.json();
        return HttpResponse.json({}, { status: 201 });
      }),
    );

    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });
    render(<RegisterPage />, { wrapper });

    await user.type(screen.getByLabelText("Email"), "test@example.com");
    await user.type(screen.getByLabelText("Mật khẩu"), "password123");
    await user.type(screen.getByLabelText("Xác nhận mật khẩu"), "password123");

    // leave displayName empty
    await user.click(screen.getByRole("button", { name: "Đăng ký" }));

    await waitFor(() => {
      expect(capturedPayload).not.toBeNull();
    });

    expect(capturedPayload.email).toBe("test@example.com");
    expect(capturedPayload.password).toBe("password123");
    expect(capturedPayload.confirmPassword).toBeUndefined(); // Ensure confirmPassword is stripped
    expect(capturedPayload.displayName).toBeUndefined();
  });

  // M6-T03
  it("M6-T03: 409 EMAIL_ALREADY_EXISTS shows error under email field", async () => {
    server.use(registerConflict());

    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });
    render(<RegisterPage />, { wrapper });

    await user.type(screen.getByLabelText("Email"), "test@example.com");
    await user.type(screen.getByLabelText("Mật khẩu"), "password123");
    await user.type(screen.getByLabelText("Xác nhận mật khẩu"), "password123");
    await user.click(screen.getByRole("button", { name: "Đăng ký" }));

    await waitFor(() => {
      expect(
        screen.getByText("Email này đã được đăng ký."),
      ).toBeInTheDocument();
    });

    // ensure it's not a generic Alert variant danger
    const genericAlert = screen.queryByRole("alert");
    expect(genericAlert).not.toBeInTheDocument();
  });

  it.each([
    {
      status: 400,
      errorCode: "MALFORMED_REQUEST",
      fieldErrors: {
        displayName: ["Tên hiển thị không được vượt quá 100 ký tự."],
      },
      message: "Tên hiển thị không được vượt quá 100 ký tự.",
      field: "Tên hiển thị",
    },
    {
      status: 400,
      errorCode: "MALFORMED_REQUEST",
      fieldErrors: { unknownField: ["Unknown field error"] },
      message: "Dữ liệu gửi lên không hợp lệ.",
      field: undefined,
    },
    {
      status: 422,
      errorCode: "POLICY_VERSION_MISMATCH",
      fieldErrors: undefined,
      message:
        "Nội dung đăng ký đã thay đổi. Vui lòng tải lại trang để xem bản mới trước khi tiếp tục.",
      field: undefined,
    },
    {
      status: 503,
      errorCode: "REGISTRATION_CONSENT_PREVIEW_UNAVAILABLE",
      fieldErrors: undefined,
      message:
        "Chế độ thử nghiệm xác nhận đăng ký hiện không được bật trên máy chủ. Vui lòng thử lại sau hoặc liên hệ hỗ trợ.",
      field: undefined,
    },
  ])(
    "shows the relevant message for $errorCode ($message)",
    async ({ status, errorCode, fieldErrors, message, field }) => {
      server.use(
        mockRegister(() =>
          HttpResponse.json(
            { status, errorCode, metadata: { fieldErrors } },
            { status, headers: { "Content-Type": "application/problem+json" } },
          ),
        ),
      );

      const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });
      render(<RegisterPage />, { wrapper });
      await user.type(screen.getByLabelText("Email"), "test@example.com");
      await user.type(screen.getByLabelText("Mật khẩu"), "password123");
      await user.type(
        screen.getByLabelText("Xác nhận mật khẩu"),
        "password123",
      );
      await user.click(screen.getByRole("button", { name: "Đăng ký" }));

      expect(await screen.findByText(message)).toBeVisible();
      if (field) {
        expect(screen.getByLabelText(field)).toHaveAccessibleDescription(
          message,
        );
        expect(screen.queryByRole("alert")).not.toBeInTheDocument();
      } else {
        expect(screen.getByRole("alert")).toHaveTextContent(message);
      }
      expect(screen.queryByTestId("login-page")).not.toBeInTheDocument();
    },
  );

  // M6-T04
  it("M6-T04: successful registration shows success alert and navigates after 2000ms", async () => {
    server.use(registerSuccess());

    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });
    render(<RegisterPage />, { wrapper });

    await user.type(screen.getByLabelText("Email"), "test@example.com");
    await user.type(screen.getByLabelText("Mật khẩu"), "password123");
    await user.type(screen.getByLabelText("Xác nhận mật khẩu"), "password123");

    // Spy on authStore to ensure it doesn't change
    const storeSpy = vi.spyOn(useAuthStore, "setState");

    await user.click(screen.getByRole("button", { name: "Đăng ký" }));

    // Success alert should appear
    await waitFor(() => {
      expect(screen.getByRole("status")).toBeInTheDocument();
      expect(
        screen.getByText(
          "Đăng ký thành công! Đang chuyển tới trang đăng nhập...",
        ),
      ).toBeInTheDocument();
    });

    expect(storeSpy).not.toHaveBeenCalled();
    expect(useAuthStore.getState().status).toBe("unauthenticated");

    // Before timer advances, still on register page (login not rendered)
    expect(screen.queryByTestId("login-page")).not.toBeInTheDocument();

    // Advance timer by 2000ms
    vi.advanceTimersByTime(2000);

    await waitFor(() => {
      expect(screen.getByTestId("login-page")).toBeInTheDocument();
    });
  });

  // M6-T04-B (Gap test M8)
  it("M6-T04-B: shows generic danger alert on non-409 errors (e.g., 500)", async () => {
    server.use(registerServerError());

    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });
    render(<RegisterPage />, { wrapper });

    await user.type(screen.getByLabelText("Email"), "test@example.com");
    await user.type(screen.getByLabelText("Mật khẩu"), "password123");
    await user.type(screen.getByLabelText("Xác nhận mật khẩu"), "password123");
    await user.click(screen.getByRole("button", { name: "Đăng ký" }));

    // Assert the generic danger alert is shown
    await waitFor(() => {
      const genericAlert = screen.getByRole("alert");
      expect(genericAlert).toBeInTheDocument();
      expect(
        screen.getByText("Đã có lỗi xảy ra, vui lòng thử lại."),
      ).toBeInTheDocument();
    });
  });

  // M6-T05
  it("M6-T05: Forgot Password is not present", () => {
    render(<RegisterPage />, { wrapper });
    expect(screen.queryByText(/quên mật khẩu/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/forgot/i)).not.toBeInTheDocument();
  });

  // M6-T06
  it("M6-T06: passes accessibility check (axe) in initial state", async () => {
    const { container } = render(<RegisterPage />, { wrapper });
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it("M6-T06: passes accessibility check (axe) with error states", async () => {
    server.use(registerConflict());

    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });
    const { container } = render(<RegisterPage />, { wrapper });

    await user.type(screen.getByLabelText("Email"), "test@example.com");
    await user.type(screen.getByLabelText("Mật khẩu"), "password123");
    await user.type(screen.getByLabelText("Xác nhận mật khẩu"), "password123");
    await user.click(screen.getByRole("button", { name: "Đăng ký" }));

    await waitFor(() => {
      expect(
        screen.getByText("Email này đã được đăng ký."),
      ).toBeInTheDocument();
    });

    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it("M6-T06: passes accessibility check (axe) with success state", async () => {
    server.use(registerSuccess());

    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });
    const { container } = render(<RegisterPage />, { wrapper });

    await user.type(screen.getByLabelText("Email"), "test@example.com");
    await user.type(screen.getByLabelText("Mật khẩu"), "password123");
    await user.type(screen.getByLabelText("Xác nhận mật khẩu"), "password123");
    await user.click(screen.getByRole("button", { name: "Đăng ký" }));

    await waitFor(() => {
      expect(screen.getByRole("status")).toBeInTheDocument();
    });

    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it("S6.3.5a: renders single h1, single main, skip link, no extra MVP-excluded fields, and passes axe inside AuthLayout", async () => {
    const { container } = render(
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
          </Routes>
        </MemoryRouter>
      </QueryClientProvider>,
    );

    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(
      screen.getByRole("heading", { level: 1, name: "ĐĂNG KÝ" }),
    ).toBeInTheDocument();
    expect(screen.getAllByRole("main")).toHaveLength(1);
    expect(screen.getByRole("main")).toHaveAttribute("id", "main-content");
    expect(
      screen.getByRole("link", { name: "Chuyển đến nội dung chính" }),
    ).toHaveAttribute("href", "#main-content");
    expect(screen.getByRole("link", { name: "AstroViet" })).toHaveAttribute(
      "href",
      "/",
    );
    expect(screen.queryByText(/ghi nhớ đăng nhập/i)).not.toBeInTheDocument();
    expect(
      screen.queryByText(/nhận bản tin|newsletter/i),
    ).not.toBeInTheDocument();

    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it("shows password strength meter, live confirm password match, and focuses first invalid field on submit", async () => {
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });
    render(<RegisterPage />, { wrapper });

    const emailInput = screen.getByLabelText("Email");
    const passwordInput = screen.getByLabelText("Mật khẩu");
    const confirmInput = screen.getByLabelText("Xác nhận mật khẩu");

    await user.type(passwordInput, "short");
    expect(screen.getByText("Yếu")).toBeInTheDocument();

    await user.clear(passwordInput);
    await user.type(passwordInput, "StrongPass1!");
    expect(screen.getByText("Mạnh")).toBeInTheDocument();

    await user.type(confirmInput, "StrongPass2!");
    expect(screen.getByText("Mật khẩu chưa khớp")).toBeInTheDocument();

    await user.clear(confirmInput);
    await user.type(confirmInput, "StrongPass1!");
    expect(screen.getByText("Mật khẩu khớp")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Đăng ký" }));
    expect(await screen.findByText("Email không hợp lệ.")).toBeInTheDocument();
    expect(emailInput).toHaveFocus();
  });
});
