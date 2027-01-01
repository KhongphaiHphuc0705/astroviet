import { QueryClientProvider } from "@tanstack/react-query";
import {
  act,
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { HttpResponse } from "msw";
import { createMemoryRouter, RouterProvider } from "react-router-dom";
import { beforeEach, expect, it, vi } from "vitest";
import { axe } from "vitest-axe";

import { routesConfig } from "@app/router";
import {
  mockDeleteAccount,
  mockUser,
  problemDetails,
} from "@features/auth/api/mocks/handlers";
import { createQueryClient } from "@shared/api/queryClient";
import { useAuthStore, type AuthUser } from "@shared/stores/authStore";
import { server } from "@test/msw-server";

const profileKey = ["birth-profiles", "test"];
const account = mockUser() as AuthUser;
const trigger = () => screen.getByRole("button", { name: "Xoá tài khoản" });
const form = () => screen.getByRole("form", { name: "Xoá tài khoản" });
const passwordField = () => within(form()).getByLabelText(/Mật khẩu hiện tại/);
const confirmButton = () =>
  within(form()).getByRole("button", { name: "Xoá tài khoản vĩnh viễn" });

function renderSettings() {
  const client = createQueryClient();
  client.setQueryData(profileKey, ["private profile"]);
  const router = createMemoryRouter(routesConfig, {
    initialEntries: ["/app/settings"],
  });
  const view = render(
    <QueryClientProvider client={client}>
      <RouterProvider router={router} />
    </QueryClientProvider>,
  );
  return { ...view, client, router };
}

async function confirm(user: ReturnType<typeof userEvent.setup>) {
  await user.click(
    await screen.findByRole("button", { name: "Xoá tài khoản" }),
  );
  await user.type(passwordField(), "Password123!");
  await user.click(
    within(form()).getByRole("checkbox", {
      name: "Tôi hiểu việc này không thể hoàn tác",
    }),
  );
}

beforeEach(() => {
  useAuthStore.getState().setSession(account, "test-access-token");
});

it("opens inline, focuses the password, requires both inputs, and restores focus on cancel", async () => {
  const user = userEvent.setup();
  renderSettings();
  await user.click(
    await screen.findByRole("button", { name: "Xoá tài khoản" }),
  );
  expect(passwordField()).toHaveFocus();
  expect(form()).toHaveAccessibleDescription(/xoá vĩnh viễn/);
  expect(confirmButton()).toBeDisabled();
  await user.type(passwordField(), "Password123!");
  expect(confirmButton()).toBeDisabled();
  await user.click(within(form()).getByRole("button", { name: "Huỷ" }));
  expect(screen.queryByRole("form", { name: "Xoá tài khoản" })).toBeNull();
  expect(trigger()).toHaveFocus();
  await user.click(trigger());
  expect(passwordField()).toHaveValue("");
  expect(within(form()).getByRole("checkbox")).not.toBeChecked();
  expect(await axe(form())).toHaveNoViolations();
});

it("keeps password and visibility controls reachable without submitting the deletion form", async () => {
  const user = userEvent.setup();
  renderSettings();
  await user.click(
    await screen.findByRole("button", { name: "Xoá tài khoản" }),
  );
  const password = passwordField();
  const toggle = within(form()).getByRole("button", { name: "Show password" });
  await user.type(password, "test");
  await user.tab();
  expect(toggle).toHaveFocus();
  await user.keyboard(" ");
  expect(password).toHaveAttribute("type", "text");
  expect(toggle).toHaveAccessibleName("Hide password");
  await user.keyboard("{Enter}");
  expect(password).toHaveAttribute("type", "password");
  expect(password).toHaveValue("test");
  expect(confirmButton()).toBeDisabled();
});

it.each([
  [403, "PASSWORD_CONFIRMATION_FAILED", "Mật khẩu hiện tại không đúng."],
  [
    429,
    "RATE_LIMIT_EXCEEDED",
    "Bạn đã gửi quá nhiều yêu cầu. Vui lòng thử lại sau ít phút.",
  ],
  [
    0,
    "NETWORK",
    "Không thể xác nhận kết quả xoá tài khoản. Vui lòng thử lại sau.",
  ],
] as const)(
  "keeps the session and data after a %s failure",
  async (status, errorCode, message) => {
    server.use(
      mockDeleteAccount(() =>
        status === 0
          ? HttpResponse.error()
          : problemDetails({ status, errorCode }),
      ),
    );
    const user = userEvent.setup();
    const { client } = renderSettings();
    await confirm(user);
    await user.click(confirmButton());
    expect(await within(form()).findByText(message)).toBeVisible();
    if (status === 403) {
      expect(passwordField()).toHaveFocus();
      expect(passwordField()).toHaveAccessibleDescription(message);
    } else {
      expect(within(form()).getByRole("alert")).toHaveTextContent(message);
    }
    expect(useAuthStore.getState().user).toEqual(account);
    expect(client.getQueryData(profileKey)).toEqual(["private profile"]);
  },
);

it("blocks duplicate submissions, clears caches and session, and renders the login confirmation", async () => {
  let release!: () => void;
  const gate = new Promise<void>((resolve) => {
    release = resolve;
  });
  const requestBody = vi.fn();
  server.use(
    mockDeleteAccount(async ({ request }) => {
      requestBody(await request.json(), request.headers.get("authorization"));
      await gate;
      return new HttpResponse(null, { status: 204 });
    }),
  );
  const user = userEvent.setup();
  const { client, router } = renderSettings();
  await confirm(user);
  fireEvent.submit(form());
  fireEvent.submit(form());
  await waitFor(() => expect(confirmButton()).toBeDisabled());
  expect(within(form()).getByRole("button", { name: "Huỷ" })).toBeDisabled();
  expect(form()).toHaveAttribute("aria-busy", "true");
  await waitFor(() => expect(requestBody).toHaveBeenCalledTimes(1));
  expect(requestBody).toHaveBeenCalledWith(
    { password: "Password123!" },
    "Bearer test-access-token",
  );
  release();
  expect(await screen.findByText("Tài khoản đã được xoá")).toBeVisible();
  expect(router.state.location.pathname).toBe("/login");
  expect(client.getQueryCache().getAll()).toHaveLength(0);
  expect(client.getMutationCache().getAll()).toHaveLength(0);
  expect(useAuthStore.getState()).toMatchObject({
    status: "unauthenticated",
    user: null,
    accessToken: null,
  });
  await act(() => router.navigate("/app/settings"));
  await waitFor(() => expect(router.state.location.pathname).toBe("/login"));
  expect(screen.queryByRole("heading", { name: "Cài đặt" })).toBeNull();
});

it("renders the Tài khoản and Vùng nguy hiểm hierarchy in a left-aligned 45rem column with 44px touch targets (S6.4b.7)", async () => {
  const { container } = renderSettings();
  const h1 = await screen.findByRole("heading", { level: 1, name: "Cài đặt" });
  expect(h1).toBeVisible();
  expect(
    screen.getByRole("heading", { level: 2, name: "Tài khoản" }),
  ).toBeVisible();
  expect(screen.getByText("Vùng nguy hiểm")).toBeVisible();
  expect(
    screen.getByRole("heading", { level: 3, name: "Xoá tài khoản" }),
  ).toBeVisible();

  const wrapper = h1.closest("div.max-w-\\[45rem\\]");
  expect(wrapper).not.toBeNull();
  expect(wrapper?.className).not.toContain("mx-auto");

  expect(trigger().className).toContain("min-h-[44px]");
  expect(await axe(container)).toHaveNoViolations();
});
