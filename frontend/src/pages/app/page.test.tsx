import userEvent from "@testing-library/user-event";
import { HttpResponse } from "msw";
import { Route, Routes } from "react-router-dom";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { axe } from "vitest-axe";

import { ProtectedRoute } from "@app/routing/ProtectedRoute";
import {
  mockBirthProfile,
  mockListBirthProfiles,
  createBirthProfileSuccess,
  updateBirthProfileSuccess,
  deleteBirthProfileSuccess,
} from "@features/birth-profile/api/mocks/handlers";
import { useCreateBirthProfileMutation } from "@features/birth-profile/hooks/useCreateBirthProfileMutation";
import { useDeleteBirthProfileMutation } from "@features/birth-profile/hooks/useDeleteBirthProfileMutation";
import { useUpdateBirthProfileMutation } from "@features/birth-profile/hooks/useUpdateBirthProfileMutation";
import {
  mockListCharts,
  createNatalChartSuccess,
} from "@features/chart/api/mocks/handlers";
import type { ChartSummary } from "@features/chart/api/types";
import { useCreateNatalChartMutation } from "@features/chart/hooks/useCreateNatalChartMutation";
import { useAuthStore } from "@shared/stores/authStore";
import { server } from "@test/msw-server";
import {
  act,
  renderWithProviders,
  screen,
  within,
  waitFor,
} from "@test/render";

import AppPage from "./page";

const profile = mockBirthProfile({
  label: "Hồ sơ mẫu",
  placeName: "Đà Nẵng",
  fullName: "Tên riêng tư",
});
const chart: ChartSummary = {
  id: "chart-1",
  birthProfileId: profile.id,
  birthProfileLabel: null,
  calculatedAt: "2026-12-02T09:30:00Z",
  houseSystem: "Placidus",
};
const user = {
  id: profile.userId,
  email: "private@example.test",
  displayName: "Minh",
  role: "user" as const,
  createdAt: "2026-12-01",
};
function list<T>(items: T[]) {
  return HttpResponse.json({
    items,
    total: items.length,
    page: 1,
    pageSize: 3,
  });
}
function lists(profiles: (typeof profile)[], charts: ChartSummary[]) {
  server.use(
    mockListBirthProfiles(() => list(profiles)),
    mockListCharts(() => list(charts)),
  );
}
const failure = () =>
  HttpResponse.json(
    { status: 500, detail: "private failure" },
    { status: 500 },
  );
const section = (name: string) => within(screen.getByRole("region", { name }));

describe("Dashboard W02", () => {
  beforeEach(() => useAuthStore.getState().setSession(user, "test-token"));
  afterEach(() => {
    act(() => useAuthStore.getState().clearSession());
  });

  it.each(["resolving", "unauthenticated"] as const)(
    "starts no private query while %s",
    (status) => {
      useAuthStore.setState({ user: null, accessToken: null, status });
      const { queryClient } = renderWithProviders(
        <Routes>
          <Route element={<ProtectedRoute />}>
            <Route path="/app" element={<AppPage />} />
          </Route>
          <Route path="/login" element={<p>Login</p>} />
        </Routes>,
        { initialEntries: ["/app"] },
      );
      expect(queryClient.getQueryCache().getAll()).toHaveLength(0);
      expect(screen.queryByRole("heading")).toBeNull();
    },
  );

  it("reserves space without suggesting an empty state before responses", () => {
    server.use(
      mockListBirthProfiles(() => new Promise<never>(() => {})),
      mockListCharts(() => new Promise<never>(() => {})),
    );
    renderWithProviders(<AppPage />);
    expect(screen.getAllByRole("status")).toHaveLength(2);
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      "Bảng điều khiển",
    );
    expect(screen.getByText("Xin chào, Minh")).toBeVisible();
    expect(section("Bắt đầu").queryByRole("link")).toBeNull();
    expect(screen.queryByText(/chưa có/)).toBeNull();
  });

  it("uses exactly two sorted lists and suggests creating a profile on first use", async () => {
    const calls: Record<string, string>[] = [];
    function record(request: Request) {
      calls.push(Object.fromEntries(new URL(request.url).searchParams));
      return list([]);
    }
    server.use(
      mockListBirthProfiles(({ request }) => record(request)),
      mockListCharts(({ request }) => record(request)),
    );
    useAuthStore.setState({ user: { ...user, displayName: null } });
    const { container } = renderWithProviders(<AppPage />);
    expect(
      await screen.findByRole("link", { name: "Tạo hồ sơ sinh" }),
    ).toHaveAttribute("href", "/app/profiles/new");
    expect(screen.getAllByText(/Bạn chưa có/)).toHaveLength(2);
    expect(container).not.toHaveTextContent(
      /Placeholder|Xin chào|private@example/,
    );
    expect(calls).toHaveLength(2);
    for (const sortBy of ["createdAt", "calculatedAt"])
      expect(calls).toContainEqual({
        page: "1",
        pageSize: "3",
        sortBy,
        order: "desc",
      });
    expect(await axe(container)).toHaveNoViolations();
  });

  it("offers the existing profile list and hides private fields", async () => {
    lists([profile], []);
    const { container } = renderWithProviders(<AppPage />);
    expect(
      await screen.findByRole("link", { name: "Chọn hồ sơ để tính lá số" }),
    ).toHaveAttribute("href", "/app/profiles");
    expect(screen.getByText(profile.placeName)).toBeVisible();
    expect(screen.getByText(profile.label)).toBeVisible();
    for (const value of [
      profile.fullName,
      profile.birthDate,
      profile.birthTime,
      profile.latitude,
      profile.longitude,
      profile.historicalTimezoneId,
      user.email,
    ])
      expect(container).not.toHaveTextContent(String(value));
  });

  it("limits both lists to three, associates by id only and preserves date order", async () => {
    lists(
      [
        profile,
        ...["a", "b", "c"].map((id) => ({ ...profile, id, label: id })),
      ],
      [
        chart,
        ...["x", "y", "z"].map((id) => ({ ...chart, id, birthProfileId: id })),
      ],
    );
    const { container } = renderWithProviders(<AppPage />);
    expect(
      await screen.findByRole("link", { name: "Xem lá số gần nhất" }),
    ).toHaveAttribute("href", "/app/charts/chart-1");
    await waitFor(() =>
      expect(screen.getAllByRole("listitem")).toHaveLength(6),
    );
    const recent = section("Lá số gần đây");
    expect(
      recent.getAllByRole("link").map((a) => a.getAttribute("href")),
    ).toEqual(["/app/charts/chart-1", "/app/charts/x", "/app/charts/y"]);
    expect(recent.getAllByText(profile.label)).toHaveLength(1);
    expect(recent.getAllByText("02/12/2026")).toHaveLength(3);
    expect(await axe(container)).toHaveNoViolations();
  });

  it("keeps a detached chart accessible when no profiles remain", async () => {
    lists(
      [],
      [{ ...chart, birthProfileId: null, birthProfileLabel: "Nhãn cũ" }],
    );
    renderWithProviders(<AppPage />);
    await screen.findByText(/Bạn chưa có hồ sơ/);
    expect(
      await screen.findByRole("link", { name: "Xem lá số gần nhất" }),
    ).toHaveAttribute("href", "/app/charts/chart-1");
    expect(screen.queryByText("Nhãn cũ")).toBeNull();
    expect(
      screen.getByRole("link", { name: "Xem lá số 02/12/2026" }),
    ).toBeVisible();
  });

  it("leaves charts usable while profiles fail", async () => {
    server.use(
      mockListBirthProfiles(failure),
      mockListCharts(() => list([chart])),
    );
    renderWithProviders(<AppPage />);
    expect(await screen.findByRole("alert")).toHaveTextContent(/hồ sơ/);
    expect(
      await screen.findByRole("link", { name: "Xem lá số gần nhất" }),
    ).toBeVisible();
  });

  it("retries only charts while preserving profile data and avoiding a false CTA", async () => {
    let profiles = 0,
      charts = 0;
    server.use(
      mockListBirthProfiles(() => {
        profiles++;
        return list([profile]);
      }),
      mockListCharts(() => (++charts === 1 ? failure() : list([]))),
    );
    renderWithProviders(<AppPage />);
    expect(await screen.findByRole("alert")).toHaveTextContent(/lá số/);
    expect(await screen.findByText(profile.label)).toBeVisible();
    expect(section("Bắt đầu").queryByRole("link")).toBeNull();
    await userEvent
      .setup()
      .click(screen.getByRole("button", { name: "Thử lại" }));
    await screen.findByRole("link", { name: "Chọn hồ sơ để tính lá số" });
    expect([profiles, charts]).toEqual([1, 2]);
  });

  it("does not expose server details or assume empty on two failures", async () => {
    server.use(mockListBirthProfiles(failure), mockListCharts(failure));
    const { container } = renderWithProviders(<AppPage />);
    await waitFor(() => expect(screen.getAllByRole("alert")).toHaveLength(2));
    expect(container).not.toHaveTextContent(/private failure|chưa có/);
    expect(section("Bắt đầu").queryByRole("link")).toBeNull();
  });

  it("refreshes the real dashboard keys after profile CRUD and chart creation", async () => {
    let profiles = 0,
      charts = 0;
    server.use(
      createBirthProfileSuccess(),
      updateBirthProfileSuccess(),
      deleteBirthProfileSuccess(),
      createNatalChartSuccess(),
      mockListBirthProfiles(() => {
        profiles++;
        return list(
          profiles === 1 || profiles === 4
            ? []
            : [{ ...profile, label: profiles === 2 ? "Mới" : "Đã sửa" }],
        );
      }),
      mockListCharts(() => list(++charts === 1 ? [] : [chart])),
    );
    function Actions() {
      const create = useCreateBirthProfileMutation(),
        update = useUpdateBirthProfileMutation(),
        remove = useDeleteBirthProfileMutation(),
        calculate = useCreateNatalChartMutation();
      return (
        <>
          <button
            onClick={() =>
              create.mutate({
                label: profile.label,
                birthDate: profile.birthDate,
                isBirthTimeKnown: true,
                birthTime: profile.birthTime,
                birthLocation: profile,
              })
            }
          >
            create
          </button>
          <button
            onClick={() =>
              update.mutate({ id: profile.id, input: { label: "Đã sửa" } })
            }
          >
            edit
          </button>
          <button
            onClick={() =>
              calculate.mutate({
                profileId: profile.id,
                houseSystem: "Placidus",
              })
            }
          >
            calculate
          </button>
          <button onClick={() => remove.mutate(profile.id)}>delete</button>
        </>
      );
    }
    const actor = userEvent.setup();
    renderWithProviders(
      <>
        <AppPage />
        <Actions />
      </>,
    );
    await screen.findByRole("link", { name: "Tạo hồ sơ sinh" });
    await actor.click(screen.getByText("create"));
    await screen.findByText("Mới");
    await actor.click(screen.getByText("edit"));
    await screen.findByText("Đã sửa");
    await actor.click(screen.getByText("calculate"));
    await screen.findByRole("link", { name: "Xem lá số gần nhất" });
    await actor.click(screen.getByText("delete"));
    await screen.findByText(/Bạn chưa có hồ sơ/);
    expect(screen.queryByText("Đã sửa")).toBeNull();
    expect(
      screen.getByRole("link", { name: "Xem lá số gần nhất" }),
    ).toBeVisible();
    expect([profiles, charts]).toEqual([4, 2]);
  });
});
