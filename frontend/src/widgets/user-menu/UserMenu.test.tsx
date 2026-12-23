import { QueryClientProvider } from "@tanstack/react-query";
import { act, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { http, HttpResponse } from "msw";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { beforeEach, afterEach, describe, expect, it } from "vitest";
import { axe } from "vitest-axe";

import {
  logoutSuccess,
  logoutServerError,
} from "@features/auth/api/mocks/handlers";
import { createQueryClient } from "@shared/api/queryClient";
import { useAuthStore } from "@shared/stores/authStore";
import { usePreferenceStore } from "@shared/stores/preferenceStore";
import { server } from "@test/msw-server";

import { UserMenu } from "./index";

const mockUser = {
  id: "1",
  email: "test@example.com",
  displayName: "Test User",
  role: "user" as const,
  createdAt: new Date().toISOString(),
};

const wrapper = ({ children }: { children: React.ReactNode }) => (
  <QueryClientProvider client={createQueryClient()}>
    <MemoryRouter initialEntries={["/app"]}>
      <Routes>
        <Route path="/app" element={children} />
        <Route
          path="/login"
          element={<div data-testid="login-page">Login Page</div>}
        />
      </Routes>
    </MemoryRouter>
  </QueryClientProvider>
);

describe("UserMenu - Tests", () => {
  beforeEach(() => {
    // Setup authenticated state
    useAuthStore.setState({
      status: "authenticated",
      user: mockUser,
      accessToken: "fake-token",
    });
  });

  afterEach(() => {
    useAuthStore.getState().clearSession();
  });

  it("Test 1: Logout success - clears session and navigates to /login", async () => {
    server.use(logoutSuccess());

    const user = userEvent.setup();
    render(<UserMenu />, { wrapper });

    // Verify initial rendering
    expect(screen.getByText("Test User")).toBeInTheDocument();

    // Click logout
    const logoutBtn = screen.getByRole("button", { name: "Đăng xuất" });
    await user.click(logoutBtn);

    // Wait for the navigation to happen
    await waitFor(() => {
      expect(screen.getByTestId("login-page")).toBeInTheDocument();
    });

    // Check store state
    expect(useAuthStore.getState().status).toBe("unauthenticated");
  });

  it("Test 2: Logout failure - still clears session and navigates to /login", async () => {
    server.use(logoutServerError());

    const user = userEvent.setup();
    render(<UserMenu />, { wrapper });

    expect(screen.getByText("Test User")).toBeInTheDocument();

    // Click logout
    const logoutBtn = screen.getByRole("button", { name: "Đăng xuất" });
    await user.click(logoutBtn);

    // Wait for the navigation to happen even on failure
    await waitFor(() => {
      expect(screen.getByTestId("login-page")).toBeInTheDocument();
    });

    // Check store state
    expect(useAuthStore.getState().status).toBe("unauthenticated");
  });

  it("Test 3: Theme toggle switch renders and toggles theme", async () => {
    usePreferenceStore.setState({
      preference: "light",
      resolvedTheme: "light",
    });
    const user = userEvent.setup();
    render(<UserMenu />, { wrapper });

    const themeSwitch = screen.getByRole("switch");
    expect(themeSwitch).toBeInTheDocument();
    expect(themeSwitch).toHaveAttribute("aria-checked", "false");
    await act(async () => {
      await user.click(themeSwitch);
    });
    expect(themeSwitch).toHaveAttribute("aria-checked", "true");
  });

  it("Test 4 (S6.3.5b): keeps 44px touch targets, accessible names, readable user label, prevents duplicate logout clicks while loading, and passes axe", async () => {
    let callCount = 0;
    let resolveLogout!: () => void;
    server.use(
      http.post("*/api/v1/auth/logout", async () => {
        callCount += 1;
        await new Promise<void>((resolve) => {
          resolveLogout = resolve;
        });
        return new HttpResponse(null, { status: 204 });
      }),
    );

    const user = userEvent.setup();
    const { container } = render(<UserMenu />, { wrapper });

    const themeSwitch = screen.getByRole("switch", { name: "Giao diện tối" });
    expect(themeSwitch).toHaveClass("h-hit-area", "w-hit-area");

    const userLabel = screen.getByText("Test User");
    expect(userLabel).toHaveClass("text-secondary");

    const settingsLink = screen.getByRole("link", { name: "Cài đặt" });
    expect(settingsLink).toHaveAttribute("href", "/app/settings");
    expect(settingsLink).toHaveClass("h-hit-area", "w-hit-area");

    const logoutBtn = screen.getByRole("button", { name: "Đăng xuất" });
    expect(logoutBtn).toHaveClass("h-hit-area", "w-hit-area");

    expect(await axe(container)).toHaveNoViolations();

    // Trigger logout and attempt rapid duplicate click while pending
    await user.click(logoutBtn);
    await waitFor(() => {
      expect(logoutBtn).toHaveAttribute("aria-busy", "true");
      expect(logoutBtn).toBeDisabled();
    });
    await user.click(logoutBtn);
    expect(callCount).toBe(1);

    resolveLogout();

    await waitFor(() => {
      expect(screen.getByTestId("login-page")).toBeInTheDocument();
    });
    expect(callCount).toBe(1);
  });
});
