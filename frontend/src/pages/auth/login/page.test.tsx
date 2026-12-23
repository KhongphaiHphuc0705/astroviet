import { QueryClientProvider } from "@tanstack/react-query";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { http, HttpResponse } from "msw";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { describe, expect, it, vi } from "vitest";
import { axe } from "vitest-axe";

import {
  loginSuccess,
  loginInvalidCredentials,
} from "@features/auth/api/mocks/handlers";
import { createQueryClient } from "@shared/api/queryClient";
import { server } from "@test/msw-server";
import { AuthLayout } from "@widgets/auth-layout";

import LoginPage from "./page";

const wrapper = ({
  children,
  initialEntries = ["/login"],
}: {
  children: React.ReactNode;
  initialEntries?: string[];
}) => (
  <QueryClientProvider client={createQueryClient()}>
    <MemoryRouter initialEntries={initialEntries}>
      <Routes>
        <Route path="/login" element={children} />
        <Route
          path="/app"
          element={<div data-testid="app-page">App Page</div>}
        />
        <Route
          path="/profile"
          element={<div data-testid="profile-page">Profile Page</div>}
        />
      </Routes>
    </MemoryRouter>
  </QueryClientProvider>
);

describe("LoginPage - Form Validation", () => {
  // M5-T01: Invalid email -> Zod error, 0 API calls
  it("shows Zod error on invalid email blur and blocks submit", async () => {
    const user = userEvent.setup();

    // Mock fetch to verify no API calls are made
    const fetchSpy = vi.spyOn(globalThis, "fetch");

    render(<LoginPage />, { wrapper });

    const emailInput = screen.getByLabelText("Email");
    const passwordInput = screen.getByLabelText("Mật khẩu");
    const submitButton = screen.getByRole("button", { name: "Đăng nhập" });

    // Type invalid email and blur
    await user.type(emailInput, "invalid-email");
    await user.click(document.body); // trigger blur

    // Zod error should appear
    expect(await screen.findByText("Email không hợp lệ.")).toBeInTheDocument();

    // Type valid password
    await user.type(passwordInput, "password123");

    // Submit
    await user.click(submitButton);

    // Zod error still there, API not called
    expect(screen.getByText("Email không hợp lệ.")).toBeInTheDocument();
    expect(fetchSpy).not.toHaveBeenCalled();

    fetchSpy.mockRestore();
  });
});

describe("LoginPage - Mutation & Navigation", () => {
  // M5-T02: Login success, mặc định (/app)
  it("M5-T02: successful login navigates to /app by default", async () => {
    server.use(loginSuccess());

    const user = userEvent.setup();
    render(<LoginPage />, { wrapper });

    await user.type(screen.getByLabelText("Email"), "test@example.com");
    await user.type(screen.getByLabelText("Mật khẩu"), "password123");
    await user.click(screen.getByRole("button", { name: "Đăng nhập" }));

    await waitFor(() => {
      expect(screen.getByTestId("app-page")).toBeInTheDocument();
    });
  });

  // M5-T03: Login success, redirect hợp lệ (/profile)
  it("M5-T03: successful login navigates to valid redirect destination", async () => {
    server.use(loginSuccess());

    const user = userEvent.setup();
    render(<LoginPage />, {
      wrapper: (props) =>
        wrapper({ ...props, initialEntries: ["/login?redirect=%2Fprofile"] }),
    });

    await user.type(screen.getByLabelText("Email"), "test@example.com");
    await user.type(screen.getByLabelText("Mật khẩu"), "password123");
    await user.click(screen.getByRole("button", { name: "Đăng nhập" }));

    await waitFor(() => {
      expect(screen.getByTestId("profile-page")).toBeInTheDocument();
    });
  });

  // M5-T04: Login failure (401) shows Alert with getErrorMessage
  it("M5-T04: login failure 401 shows error Alert", async () => {
    server.use(loginInvalidCredentials());

    const user = userEvent.setup();
    render(<LoginPage />, { wrapper });

    await user.type(screen.getByLabelText("Email"), "test@example.com");
    await user.type(screen.getByLabelText("Mật khẩu"), "wrongpassword");
    await user.click(screen.getByRole("button", { name: "Đăng nhập" }));

    await waitFor(() => {
      expect(screen.getByRole("alert")).toBeInTheDocument();
      expect(
        screen.getByText("Email hoặc mật khẩu không đúng."),
      ).toBeInTheDocument();
    });
  });

  // S6.1.9: Login failure (429) shows clear Vietnamese rate-limit Alert
  it("S6.1.9: login failure 429 RATE_LIMIT_EXCEEDED shows Vietnamese Alert", async () => {
    server.use(
      http.post("*/api/v1/auth/login", () => {
        return HttpResponse.json(
          {
            errorCode: "RATE_LIMIT_EXCEEDED",
            title: "Rate Limit Exceeded",
            detail: "Too many requests, please try again later",
            status: 429,
          },
          { status: 429, headers: { "Retry-After": "900" } },
        );
      }),
    );

    const user = userEvent.setup();
    render(<LoginPage />, { wrapper });

    await user.type(screen.getByLabelText("Email"), "test@example.com");
    await user.type(screen.getByLabelText("Mật khẩu"), "password123");
    await user.click(screen.getByRole("button", { name: "Đăng nhập" }));

    await waitFor(() => {
      expect(screen.getByRole("alert")).toBeInTheDocument();
      expect(
        screen.getByText(
          "Bạn đã gửi quá nhiều yêu cầu. Vui lòng thử lại sau ít phút.",
        ),
      ).toBeInTheDocument();
    });
  });

  // M5-T05: dangerous redirect defaults to /app
  it("M5-T05: dangerous redirect defaults to /app", async () => {
    server.use(loginSuccess());

    const user = userEvent.setup();
    render(<LoginPage />, {
      wrapper: (props) =>
        wrapper({
          ...props,
          initialEntries: ["/login?redirect=https://evil.com"],
        }),
    });

    await user.type(screen.getByLabelText("Email"), "test@example.com");
    await user.type(screen.getByLabelText("Mật khẩu"), "password123");
    await user.click(screen.getByRole("button", { name: "Đăng nhập" }));

    await waitFor(() => {
      expect(screen.getByTestId("app-page")).toBeInTheDocument();
    });
  });
});

describe("LoginPage - Accessibility", () => {
  // M5-T06: axe tests
  it("M5-T06: passes accessibility check (axe) in initial state", async () => {
    const { container } = render(<LoginPage />, { wrapper });
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it("M5-T06: passes accessibility check (axe) with error states", async () => {
    server.use(loginInvalidCredentials());

    const user = userEvent.setup();
    const { container } = render(<LoginPage />, { wrapper });

    await user.type(screen.getByLabelText("Email"), "test@example.com");
    await user.type(screen.getByLabelText("Mật khẩu"), "wrong");
    await user.click(screen.getByRole("button", { name: "Đăng nhập" }));

    await waitFor(() => {
      expect(screen.getByRole("alert")).toBeInTheDocument();
    });

    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it("S6.3.5a: renders single h1, single main, skip link, brand link, and keyboard tab order inside AuthLayout", async () => {
    const user = userEvent.setup();
    const { container } = render(
      <QueryClientProvider client={createQueryClient()}>
        <MemoryRouter
          initialEntries={[
            { pathname: "/login", state: { accountDeleted: true } },
          ]}
        >
          <Routes>
            <Route
              path="/login"
              element={
                <AuthLayout>
                  <LoginPage />
                </AuthLayout>
              }
            />
          </Routes>
        </MemoryRouter>
      </QueryClientProvider>,
    );

    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(
      screen.getByRole("heading", { level: 1, name: "ĐĂNG NHẬP" }),
    ).toBeInTheDocument();
    expect(screen.getAllByRole("main")).toHaveLength(1);
    expect(screen.getByRole("main")).toHaveAttribute("id", "main-content");
    expect(screen.getByRole("status")).toHaveTextContent(
      "Tài khoản đã được xoá",
    );
    expect(screen.queryByText(/quên mật khẩu/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/ghi nhớ đăng nhập/i)).not.toBeInTheDocument();
    expect(
      screen.queryByText(/nhận bản tin|newsletter/i),
    ).not.toBeInTheDocument();

    // Keyboard Tab order: SkipLink -> brand -> theme switch -> Email -> Password -> toggle -> submit -> register link
    await user.tab();
    expect(
      screen.getByRole("link", { name: "Chuyển đến nội dung chính" }),
    ).toHaveFocus();
    await user.tab();
    expect(screen.getByRole("link", { name: "AstroViet" })).toHaveFocus();
    await user.tab();
    expect(screen.getByRole("switch", { name: "Giao diện tối" })).toHaveFocus();
    await user.tab();
    expect(screen.getByLabelText("Email")).toHaveFocus();
    await user.tab();
    expect(screen.getByLabelText("Mật khẩu")).toHaveFocus();
    await user.tab();
    expect(screen.getByRole("button", { name: "Show password" })).toHaveFocus();
    await user.tab();
    expect(screen.getByRole("button", { name: "Đăng nhập" })).toHaveFocus();
    await user.tab();
    expect(screen.getByRole("link", { name: "Đăng ký" })).toHaveFocus();

    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it("S6.3.5a: disables inputs and shows loading state while submitting via Enter key", async () => {
    let resolveLogin!: () => void;
    server.use(
      http.post("*/api/v1/auth/login", async () => {
        await new Promise<void>((resolve) => {
          resolveLogin = resolve;
        });
        return HttpResponse.json({
          accessToken: "mock-token",
          expiresIn: 900,
          user: {
            id: "1",
            email: "test@example.com",
            displayName: "Test",
            role: "user",
          },
        });
      }),
    );

    const user = userEvent.setup();
    render(<LoginPage />, { wrapper });

    await user.type(screen.getByLabelText("Email"), "test@example.com");
    await user.type(screen.getByLabelText("Mật khẩu"), "password123{Enter}");

    await waitFor(() => {
      expect(screen.getByRole("button", { name: "Đăng nhập" })).toHaveAttribute(
        "aria-busy",
        "true",
      );
      expect(screen.getByLabelText("Email")).toBeDisabled();
      expect(screen.getByLabelText("Mật khẩu")).toBeDisabled();
    });

    resolveLogin();

    await waitFor(() => {
      expect(screen.getByTestId("app-page")).toBeInTheDocument();
    });
  });

  it("shows Caps Lock hint when active on password input, clears on blur, and focuses first invalid field on submit", async () => {
    const user = userEvent.setup();
    render(<LoginPage />, { wrapper });

    const emailInput = screen.getByLabelText("Email");
    const passwordInput = screen.getByLabelText("Mật khẩu");

    await user.click(screen.getByRole("button", { name: "Đăng nhập" }));
    expect(await screen.findByText("Email không hợp lệ.")).toBeInTheDocument();
    expect(emailInput).toHaveFocus();

    passwordInput.focus();
    const capsEvent = new KeyboardEvent("keydown", {
      key: "A",
      bubbles: true,
    });
    Object.defineProperty(capsEvent, "getModifierState", {
      value: (modifier: string) => modifier === "CapsLock",
    });
    passwordInput.dispatchEvent(capsEvent);

    expect(await screen.findByText("Caps Lock đang bật")).toBeInTheDocument();

    emailInput.focus();
    await waitFor(() => {
      expect(screen.queryByText("Caps Lock đang bật")).not.toBeInTheDocument();
    });
  });
});
