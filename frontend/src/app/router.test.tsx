import { QueryClientProvider } from "@tanstack/react-query";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { HttpResponse } from "msw";
import { lazy, Suspense } from "react";
import {
  createMemoryRouter,
  Outlet,
  type RouteObject,
  RouterProvider,
} from "react-router-dom";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { axe } from "vitest-axe";

import { mockListBirthProfiles } from "@features/birth-profile/api/mocks/handlers";
import { chartFull } from "@features/chart/api/mocks/fixtures";
import {
  getChartSuccess,
  mockListCharts,
} from "@features/chart/api/mocks/handlers";
import {
  LANDING_DESCRIPTION,
  LANDING_OG_IMAGE_ALT,
  LANDING_OG_IMAGE_PATH,
  LANDING_TITLE,
} from "@features/landing";
import { createQueryClient } from "@shared/api/queryClient";
import { useAuthStore } from "@shared/stores/authStore";
import { server } from "@test/msw-server";
import { AppLayout } from "@widgets/app-layout";

import { routesConfig, SuspenseFallback } from "./router";

const FakeErrorComponent = () => {
  throw new Error("Fake error for testing ErrorBoundary");
};

describe("Router Integration Tests", () => {
  beforeEach(() => {
    // Reset state before each test
    useAuthStore.setState({
      status: "resolving",
      accessToken: null,
      user: null,
    });
  });

  const renderRouter = (initialPath: string) => {
    // Inject a fake error route for testing RootErrorBoundary by composing a new array
    const testRoutesConfig = [
      {
        ...routesConfig[0],
        children: [
          ...(routesConfig[0]?.children || []),
          {
            path: "test-error",
            element: <FakeErrorComponent />,
          },
        ],
      },
    ];

    const router = createMemoryRouter(testRoutesConfig, {
      initialEntries: [initialPath],
    });
    return render(
      <QueryClientProvider client={createQueryClient()}>
        <RouterProvider router={router} />
      </QueryClientProvider>,
    );
  };

  it("Public route (/) render đúng MarketingLayout + HomePage và test Lazy Loading / Suspense", async () => {
    renderRouter("/");

    // Suspense fallback (Spinner) xuất hiện trong khoảng chờ
    expect(screen.getByRole("status")).toBeInTheDocument();
    expect(screen.getByText("Đang tải trang...")).toBeInTheDocument();

    // Lazy route resolves đúng component sau khi import() promise resolve
    expect(
      await screen.findByRole("heading", {
        level: 1,
        name: /Khám phá bản đồ sao phương Tây của bạn/i,
      }),
    ).toBeInTheDocument();
    expect(
      screen.queryByText(/AstroViet — Coming soon/i),
    ).not.toBeInTheDocument();
  });

  it("Guest route (/login) render đúng AuthLayout khi authStore = unauthenticated", async () => {
    useAuthStore.setState({ status: "unauthenticated" });
    renderRouter("/login");

    expect(
      await screen.findByRole(
        "heading",
        { level: 1, name: /đăng nhập/i },
        { timeout: 5000 },
      ),
    ).toBeInTheDocument();
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(screen.getByRole("main")).toHaveAttribute("id", "main-content");
    expect(screen.getByRole("link", { name: "AstroViet" })).toHaveAttribute(
      "href",
      "/",
    );
  });

  it.each([
    ["/privacy", "Chính sách riêng tư", "unauthenticated"],
    ["/terms", "Điều khoản sử dụng", "unauthenticated"],
    ["/privacy", "Chính sách riêng tư", "authenticated"],
    ["/terms", "Điều khoản sử dụng", "authenticated"],
  ] as const)(
    "renders %s as a public draft for %s (%s)",
    async (path, title, status) => {
      useAuthStore.setState({ status });
      renderRouter(path);

      expect(
        await screen.findByRole("heading", { level: 1, name: title }),
      ).toBeVisible();
      expect(screen.getByText("Bản nháp chờ duyệt pháp lý.")).toBeVisible();
      expect(screen.getByRole("main")).toHaveAttribute("id", "main-content");
    },
  );

  it("Protected route (/app) redirect /login khi unauthenticated", async () => {
    useAuthStore.setState({ status: "unauthenticated" });
    renderRouter("/app");

    // Vì redirect sang /login nên ta sẽ thấy UI của trang đăng nhập
    expect(
      await screen.findByRole(
        "heading",
        { name: /đăng nhập/i },
        { timeout: 5000 },
      ),
    ).toBeInTheDocument();
  });

  it("Nested route (/app) render đúng bên trong <Outlet/> của AppLayout khi authenticated", async () => {
    useAuthStore.setState({ status: "authenticated" });
    renderRouter("/app");

    expect(
      await screen.findByRole("heading", { name: "Bảng điều khiển" }),
    ).toBeInTheDocument();
  });

  it("Unknown route (/khong-ton-tai) render NotFoundPage", async () => {
    renderRouter("/khong-ton-tai");

    expect(
      await screen.findByText("Không tìm thấy trang bạn yêu cầu."),
    ).toBeInTheDocument();
  });

  it("Error route catches exceptions using RootErrorBoundary", async () => {
    // Suppress console.error for this specific test to keep logs clean
    const consoleSpy = vi.spyOn(console, "error").mockImplementation(() => {});

    renderRouter("/test-error");

    expect(
      await screen.findByRole("heading", { name: "Đã có lỗi xảy ra" }),
    ).toBeInTheDocument();

    consoleSpy.mockRestore();
  });

  it("R1: Protected chart detail route (/app/charts/:chartId) renders in AppLayout when authenticated", async () => {
    useAuthStore.setState({ status: "authenticated" });
    server.use(getChartSuccess(chartFull));

    renderRouter(`/app/charts/${chartFull.id}`);

    expect(
      await screen.findByRole(
        "heading",
        { name: "Lá số sinh" },
        { timeout: 5000 },
      ),
    ).toBeInTheDocument();
    expect(
      screen.getAllByRole("navigation", { name: /điều hướng chính/i }).length,
    ).toBeGreaterThan(0);
  });

  it("R2: Protected chart route redirects to /login when unauthenticated", async () => {
    useAuthStore.setState({ status: "unauthenticated" });
    renderRouter(`/app/charts/${chartFull.id}`);

    expect(
      await screen.findByRole(
        "heading",
        { name: /đăng nhập/i },
        { timeout: 5000 },
      ),
    ).toBeInTheDocument();
  });

  it("R3: Invalid chartId format (/app/charts/not-a-uuid) renders not-found state without GET request, does not match chart list", async () => {
    useAuthStore.setState({ status: "authenticated" });
    renderRouter("/app/charts/not-a-uuid");

    expect(
      await screen.findByRole(
        "heading",
        { name: "Lá số sinh" },
        { timeout: 5000 },
      ),
    ).toBeInTheDocument();
    expect(screen.getByText("Không tìm thấy lá số")).toBeInTheDocument();
    expect(
      screen.queryByRole("heading", { level: 1, name: "Lá số của tôi" }),
    ).not.toBeInTheDocument();
  });

  it("R4: Unknown deep route under charts (/app/charts/:chartId/extra) falls back to NotFoundPage", async () => {
    useAuthStore.setState({ status: "authenticated" });
    renderRouter(`/app/charts/${chartFull.id}/extra`);

    expect(
      await screen.findByText("Không tìm thấy trang bạn yêu cầu.", undefined, {
        timeout: 5000,
      }),
    ).toBeInTheDocument();
  });

  it("R5: Suspense fallback xuất hiện trước khi trang lazy tải", async () => {
    useAuthStore.setState({ status: "authenticated" });
    let resolveComponent: (value: { default: () => React.JSX.Element }) => void;
    const DeferredComponent = lazy(
      () =>
        new Promise<{ default: () => React.JSX.Element }>((resolve) => {
          resolveComponent = resolve;
        }),
    );

    const testRoutesConfig: RouteObject[] = [
      {
        path: "/app",
        element: (
          <AppLayout>
            <Suspense fallback={<SuspenseFallback />}>
              <Outlet />
            </Suspense>
          </AppLayout>
        ),
        children: [
          {
            path: "charts-lazy-test",
            element: <DeferredComponent />,
          },
        ],
      },
    ];

    const router = createMemoryRouter(testRoutesConfig, {
      initialEntries: ["/app/charts-lazy-test"],
    });
    render(
      <QueryClientProvider client={createQueryClient()}>
        <RouterProvider router={router} />
      </QueryClientProvider>,
    );

    expect(screen.getByText("Đang tải trang...")).toBeInTheDocument();
    resolveComponent!({ default: () => <h1>Đã tải xong</h1> });
    expect(
      await screen.findByRole(
        "heading",
        { name: "Đã tải xong" },
        { timeout: 5000 },
      ),
    ).toBeInTheDocument();
  });

  it("R-L1: Authenticated /app/charts renders ChartListPage in AppLayout with h1 'Lá số của tôi'", async () => {
    useAuthStore.setState({ status: "authenticated" });
    server.use(
      mockListCharts(() =>
        HttpResponse.json({ items: [], total: 0, page: 1, pageSize: 12 }),
      ),
      mockListBirthProfiles(() =>
        HttpResponse.json({ items: [], total: 0, page: 1, pageSize: 100 }),
      ),
    );

    renderRouter("/app/charts");

    expect(
      await screen.findByRole(
        "heading",
        {
          level: 1,
          name: "Lá số của tôi",
        },
        { timeout: 5000 },
      ),
    ).toBeInTheDocument();
    expect(
      screen.getAllByRole("navigation", { name: /điều hướng chính/i }).length,
    ).toBeGreaterThan(0);
  });

  it("R-L4: Unauthenticated /app/charts redirects to /login", async () => {
    useAuthStore.setState({ status: "unauthenticated" });
    renderRouter("/app/charts");

    expect(
      await screen.findByRole(
        "heading",
        { name: /đăng nhập/i },
        { timeout: 5000 },
      ),
    ).toBeInTheDocument();
  });

  describe("Knowledge Base Route (/knowledge) (KB-U-route, KB-AC-01, KB-AC-03)", () => {
    it("KB-U-route-1: unauthenticated guest renders MarketingLayout with nav, main#main-content, and h1 'Kiến thức chiêm tinh' without redirect to /login", async () => {
      useAuthStore.setState({ status: "unauthenticated" });
      renderRouter("/knowledge");

      expect(
        await screen.findByRole(
          "heading",
          { level: 1, name: "Kiến thức chiêm tinh" },
          { timeout: 5000 },
        ),
      ).toBeInTheDocument();
      expect(
        screen.getByRole("navigation", { name: "Điều hướng chính" }),
      ).toBeInTheDocument();
      const main = document.getElementById("main-content");
      expect(main).toBeInTheDocument();
      expect(main).toHaveAttribute("tabIndex", "-1");
      expect(
        screen.queryByRole("heading", { name: /đăng nhập/i }),
      ).not.toBeInTheDocument();
    });

    it("KB-U-route-2: authenticated user stays on /knowledge and is not redirected to /app", async () => {
      useAuthStore.setState({ status: "authenticated" });
      renderRouter("/knowledge");

      expect(
        await screen.findByRole(
          "heading",
          { level: 1, name: "Kiến thức chiêm tinh" },
          { timeout: 5000 },
        ),
      ).toBeInTheDocument();
      expect(
        screen.queryByRole("heading", { name: "Bảng điều khiển" }),
      ).not.toBeInTheDocument();
    });

    it("KB-U-route-3: resolves lazy KnowledgeListPage within Suspense and renders article listing", async () => {
      renderRouter("/knowledge");

      expect(
        await screen.findByRole(
          "heading",
          { level: 1, name: "Kiến thức chiêm tinh" },
          { timeout: 5000 },
        ),
      ).toBeInTheDocument();
      expect(screen.queryByText("Đang tải trang...")).not.toBeInTheDocument();
    });

    it("KB-U-route-4: unknown article slug /knowledge/abc renders ArticleNotFound inside MarketingLayout (KB-AC-05)", async () => {
      useAuthStore.setState({ status: "unauthenticated" });
      renderRouter("/knowledge/abc");

      expect(
        await screen.findByRole(
          "heading",
          { level: 1, name: "Không tìm thấy bài viết" },
          { timeout: 5000 },
        ),
      ).toBeInTheDocument();
      expect(
        screen.getByRole("navigation", { name: "Điều hướng chính" }),
      ).toBeInTheDocument();
      expect(document.getElementById("main-content")).toBeInTheDocument();
      expect(
        screen.queryByText("Không tìm thấy trang bạn yêu cầu."),
      ).not.toBeInTheDocument();
    });

    it("KB-U-route-5a: unauthenticated guest accesses /knowledge/what-is-astrology in MarketingLayout without redirect to /login (KB-AC-02, KB-AC-04)", async () => {
      useAuthStore.setState({ status: "unauthenticated" });
      renderRouter("/knowledge/what-is-astrology");

      expect(
        await screen.findByRole(
          "heading",
          { level: 1, name: "Chiêm tinh học là gì?" },
          { timeout: 5000 },
        ),
      ).toBeInTheDocument();
      expect(
        screen.getByRole("navigation", { name: "Điều hướng chính" }),
      ).toBeInTheDocument();
      expect(document.getElementById("main-content")).toBeInTheDocument();
      expect(
        screen.queryByRole("heading", { name: /đăng nhập/i }),
      ).not.toBeInTheDocument();
    });

    it("KB-U-route-5b: authenticated user stays on /knowledge/what-is-astrology and is not redirected to /app (KB-AC-02)", async () => {
      useAuthStore.setState({ status: "authenticated" });
      renderRouter("/knowledge/what-is-astrology");

      expect(
        await screen.findByRole(
          "heading",
          { level: 1, name: "Chiêm tinh học là gì?" },
          { timeout: 5000 },
        ),
      ).toBeInTheDocument();
      expect(
        screen.queryByRole("heading", { name: "Bảng điều khiển" }),
      ).not.toBeInTheDocument();
    });

    it("KB-U-route-5c: deep two-segment unknown path /knowledge/a/b falls back to global NotFoundPage", async () => {
      renderRouter("/knowledge/a/b");

      expect(
        await screen.findByText(
          "Không tìm thấy trang bạn yêu cầu.",
          undefined,
          {
            timeout: 5000,
          },
        ),
      ).toBeInTheDocument();
    });

    it("KB-U-route-6: full real-router flow Listing -> Detail -> Listing -> Home updates and cleans up page metadata cleanly (AC-F6.4-A02, AC-F6.4-A03)", async () => {
      const user = userEvent.setup();
      const scrollSpy = vi
        .spyOn(window, "scrollTo")
        .mockImplementation(() => {});
      document.title = "AstroViet";
      useAuthStore.setState({ status: "unauthenticated" });

      renderRouter("/knowledge");

      // 1. Listing page loads with listing metadata
      expect(
        await screen.findByRole(
          "heading",
          { level: 1, name: "Kiến thức chiêm tinh" },
          { timeout: 5000 },
        ),
      ).toBeInTheDocument();
      await waitFor(() => {
        expect(document.title).toBe("Kiến thức chiêm tinh — AstroViet");
      });
      expect(
        document.head
          .querySelector('meta[property="og:type"]')
          ?.getAttribute("content"),
      ).toBe("website");

      // 2. Navigate Listing -> Detail via card link
      const articleLink = screen.getByRole("link", {
        name: "Chiêm tinh học là gì?",
      });
      await user.click(articleLink);

      // The detail page first renders the header with a loading skeleton, then swaps
      // the whole subtree for the loaded article. Re-query inside waitFor so the
      // assertion never runs against the detached loading-state <h1> (CI flake).
      await waitFor(
        () => {
          expect(
            screen.getByRole("heading", {
              level: 1,
              name: "Chiêm tinh học là gì?",
            }),
          ).toBeInTheDocument();
        },
        { timeout: 5000 },
      );
      await waitFor(
        () => {
          expect(
            screen.getByRole("heading", {
              level: 2,
              name: "Khái niệm nền tảng về chiêm tinh học",
            }),
          ).toBeInTheDocument();
        },
        { timeout: 5000 },
      );
      await waitFor(() => {
        expect(document.title).toBe("Chiêm tinh học là gì? — AstroViet");
      });
      expect(
        document.head
          .querySelector('meta[property="og:type"]')
          ?.getAttribute("content"),
      ).toBe("article");
      expect(
        document.head
          .querySelector('link[rel="canonical"]')
          ?.getAttribute("href"),
      ).toMatch(/\/knowledge\/what-is-astrology$/);
      expect(
        document.head.querySelector('meta[property="og:image"]'),
      ).toBeNull();

      // 3. Navigate Detail -> Listing via back-link
      await user.click(screen.getByRole("link", { name: "Tất cả bài viết" }));
      expect(
        await screen.findByRole(
          "heading",
          { level: 1, name: "Kiến thức chiêm tinh" },
          { timeout: 5000 },
        ),
      ).toBeInTheDocument();
      await waitFor(() => {
        expect(document.title).toBe("Kiến thức chiêm tinh — AstroViet");
      });
      expect(
        document.head
          .querySelector('meta[property="og:type"]')
          ?.getAttribute("content"),
      ).toBe("website");

      // 4. Navigate Listing -> Home (/): KB metadata replaced by Landing metadata (S6.4.3a)
      const brandLinks = screen.getAllByRole("link", { name: "AstroViet" });
      expect(brandLinks.length).toBeGreaterThan(0);
      await user.click(brandLinks[0]!);

      expect(
        await screen.findByRole(
          "heading",
          {
            level: 1,
            name: /Khám phá bản đồ sao phương Tây của bạn/i,
          },
          { timeout: 5000 },
        ),
      ).toBeInTheDocument();
      await waitFor(() => {
        expect(document.title).toBe(LANDING_TITLE);
      });
      expect(
        document.head
          .querySelector('meta[name="description"]')
          ?.getAttribute("content"),
      ).toBe(LANDING_DESCRIPTION);
      expect(
        document.head
          .querySelector('link[rel="canonical"]')
          ?.getAttribute("href"),
      ).toMatch(/\/$/);
      expect(
        document.head
          .querySelector('link[rel="canonical"]')
          ?.getAttribute("href"),
      ).not.toContain("/knowledge");
      expect(
        document.head
          .querySelector('meta[property="og:image"]')
          ?.getAttribute("content"),
      ).toContain(LANDING_OG_IMAGE_PATH);
      expect(
        document.head
          .querySelector('meta[property="og:image:alt"]')
          ?.getAttribute("content"),
      ).toBe(LANDING_OG_IMAGE_ALT);

      // 5. Navigate Home (/) -> /login (non-SEO route): all Landing metadata cleaned up & title restored
      const loginLinks = screen.getAllByRole("link", { name: "Đăng nhập" });
      expect(loginLinks.length).toBeGreaterThan(0);
      await user.click(loginLinks[0]!);

      expect(
        await screen.findByRole(
          "heading",
          { level: 1, name: /đăng nhập/i },
          { timeout: 5000 },
        ),
      ).toBeInTheDocument();
      await waitFor(() => {
        expect(document.title).toBe("AstroViet");
      });
      expect(
        document.head.querySelector('meta[name="description"]'),
      ).toBeNull();
      expect(document.head.querySelector('link[rel="canonical"]')).toBeNull();
      expect(
        document.head.querySelector('meta[property="og:type"]'),
      ).toBeNull();
      expect(
        document.head.querySelector('meta[property="og:image"]'),
      ).toBeNull();
      expect(
        document.head.querySelector('meta[property="og:image:width"]'),
      ).toBeNull();

      scrollSpy.mockRestore();
    });

    it("LP-U-route-1: navigating Home (/) -> Knowledge (/knowledge) removes Landing og:image* tags so KB keeps zero og:image (S6.4.3a, D-F6-D1)", async () => {
      const user = userEvent.setup();
      const scrollSpy = vi
        .spyOn(window, "scrollTo")
        .mockImplementation(() => {});

      const router = createMemoryRouter(routesConfig, {
        initialEntries: ["/"],
      });
      const queryClient = createQueryClient();

      render(
        <QueryClientProvider client={queryClient}>
          <RouterProvider router={router} />
        </QueryClientProvider>,
      );

      expect(
        await screen.findByRole(
          "heading",
          { level: 1, name: /Khám phá bản đồ sao phương Tây của bạn/i },
          { timeout: 5000 },
        ),
      ).toBeInTheDocument();
      await waitFor(() => {
        expect(document.title).toBe(LANDING_TITLE);
      });
      expect(
        document.head
          .querySelector('meta[property="og:image"]')
          ?.getAttribute("content"),
      ).toContain(LANDING_OG_IMAGE_PATH);

      const kbLinks = screen.getAllByRole("link", { name: "Kiến thức" });
      await user.click(kbLinks[0]!);

      expect(
        await screen.findByRole(
          "heading",
          { level: 1, name: "Kiến thức chiêm tinh" },
          { timeout: 5000 },
        ),
      ).toBeInTheDocument();
      await waitFor(() => {
        expect(document.title).toBe("Kiến thức chiêm tinh — AstroViet");
      });
      expect(
        document.head.querySelector('meta[property="og:image"]'),
      ).toBeNull();
      expect(
        document.head.querySelector('meta[property="og:image:width"]'),
      ).toBeNull();
      expect(
        document.head.querySelector('meta[property="og:image:height"]'),
      ).toBeNull();
      expect(
        document.head.querySelector('meta[property="og:image:alt"]'),
      ).toBeNull();

      scrollSpy.mockRestore();
    });
  });

  describe("S6.4b.9a & 9b: Legal Presentation, W16 System States, and W17 SuspenseFallback", () => {
    it("renders /privacy and /terms with animated viewport corner arcs, single h1, noindex, and 0 axe violations", async () => {
      for (const [path, title] of [
        ["/privacy", "Chính sách riêng tư"],
        ["/terms", "Điều khoản sử dụng"],
      ] as const) {
        const { container, unmount } = renderRouter(path);
        const h1 = await screen.findByRole(
          "heading",
          { level: 1, name: title },
          { timeout: 5000 },
        );
        expect(h1).toBeInTheDocument();
        expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
        const arcs = screen.getByTestId("viewport-corner-arcs");
        expect(arcs).toHaveAttribute("aria-hidden", "true");
        expect(arcs).toHaveAttribute("data-animated", "true");
        expect(await axe(container)).toHaveNoViolations();
        unmount();
      }
    });

    it("renders W16 404 with single main/h1, static corner arcs, zero extra CTA/links, and 0 axe violations", async () => {
      const { container } = renderRouter("/khong-ton-tai-w16");
      const h1 = await screen.findByRole(
        "heading",
        { level: 1, name: "404" },
        { timeout: 5000 },
      );
      expect(h1).toBeInTheDocument();
      expect(screen.getAllByRole("main")).toHaveLength(1);
      expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
      expect(
        screen.getByText("Không tìm thấy trang bạn yêu cầu."),
      ).toBeInTheDocument();
      expect(screen.queryAllByRole("link")).toHaveLength(0);
      expect(screen.queryAllByRole("button")).toHaveLength(0);
      const arcs = screen.getByTestId("viewport-corner-arcs");
      expect(arcs).toHaveAttribute("aria-hidden", "true");
      expect(arcs).toHaveAttribute("data-animated", "false");
      expect(await axe(container)).toHaveNoViolations();
    });

    it("renders W16 RootErrorBoundary with single main/h1, static corner arcs, zero extra CTA/links, console.error, and 0 axe violations", async () => {
      const consoleSpy = vi
        .spyOn(console, "error")
        .mockImplementation(() => {});
      try {
        const { container } = renderRouter("/test-error");
        const h1 = await screen.findByRole(
          "heading",
          { level: 1, name: "Đã có lỗi xảy ra" },
          { timeout: 5000 },
        );
        expect(h1).toBeInTheDocument();
        expect(screen.getAllByRole("main")).toHaveLength(1);
        expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
        expect(
          screen.getByText(
            "Không thể hiển thị trang này do lỗi nội bộ. Vui lòng thử lại sau.",
          ),
        ).toBeInTheDocument();
        expect(screen.queryAllByRole("link")).toHaveLength(0);
        expect(screen.queryAllByRole("button")).toHaveLength(0);
        expect(consoleSpy).toHaveBeenCalled();
        const arcs = screen.getByTestId("viewport-corner-arcs");
        expect(arcs).toHaveAttribute("aria-hidden", "true");
        expect(arcs).toHaveAttribute("data-animated", "false");
        expect(await axe(container)).toHaveNoViolations();
      } finally {
        consoleSpy.mockRestore();
      }
    });

    it("renders W17 SuspenseFallback with status role, no corner arcs, and 0 axe violations", async () => {
      const { container } = render(<SuspenseFallback />);
      const status = screen.getByRole("status");
      expect(status).toHaveAttribute("aria-live", "polite");
      expect(status).toHaveClass("motion-reduce:[&>svg]:animate-none");
      expect(status.querySelector("svg")).toHaveClass("animate-spin");
      expect(screen.getByText("Đang tải trang...")).toBeInTheDocument();
      expect(screen.queryByTestId("viewport-corner-arcs")).toBeNull();
      expect(await axe(container)).toHaveNoViolations();
    });
  });
});
