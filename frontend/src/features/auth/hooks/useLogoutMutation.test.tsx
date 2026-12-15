import { QueryClientProvider } from "@tanstack/react-query";
import { renderHook, waitFor, act } from "@testing-library/react";
import { describe, it, expect, beforeEach } from "vitest";

import {
  logoutSuccess,
  logoutServerError,
} from "@features/auth/api/mocks/handlers";
import { createQueryClient } from "@shared/api/queryClient";
import { useAuthStore } from "@shared/stores/authStore";
import { server } from "@test/msw-server";

import { useLogoutMutation } from "./useLogoutMutation";

const queryClient = createQueryClient();
const wrapper = ({ children }: { children: React.ReactNode }) => (
  <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
);

describe("useLogoutMutation", () => {
  beforeEach(() => {
    queryClient.clear();
    queryClient.setQueryData(["charts"], ["private chart"]);
    // Start from authenticated for these tests
    useAuthStore.setState({
      status: "authenticated",
      accessToken: "fake-access-token",
      user: {
        id: "123",
        email: "test@example.com",
        displayName: "Test",
        role: "user",
        createdAt: "2023-01-01T00:00:00.000Z",
      },
    });
  });

  it("E — Logout success: clears session", async () => {
    server.use(logoutSuccess());

    const { result } = renderHook(() => useLogoutMutation(), { wrapper });

    act(() => {
      result.current.mutate();
    });

    await waitFor(() => {
      expect(result.current.isSuccess).toBe(true);
    });

    const state = useAuthStore.getState();
    expect(state.status).toBe("unauthenticated");
    expect(state.user).toBeNull();
    expect(state.accessToken).toBeNull();
    expect(queryClient.getQueryCache().getAll()).toHaveLength(0);
  });

  it("F — Logout failure: still clears session (onSettled), exposes error", async () => {
    server.use(logoutServerError());

    const { result } = renderHook(() => useLogoutMutation(), { wrapper });

    act(() => {
      result.current.mutate();
    });

    await waitFor(() => {
      expect(result.current.isError).toBe(true);
    });

    const state = useAuthStore.getState();
    expect(state.status).toBe("unauthenticated");
    expect(state.user).toBeNull();
    expect(state.accessToken).toBeNull();
    expect(queryClient.getQueryCache().getAll()).toHaveLength(0);
  });
});
