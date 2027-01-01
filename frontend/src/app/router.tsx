import { lazy, Suspense } from "react";
import {
  createBrowserRouter,
  Outlet,
  type RouteObject,
  useRouteError,
} from "react-router-dom";

import { GuestRoute } from "@app/routing/GuestRoute";
import { ProtectedRoute } from "@app/routing/ProtectedRoute";
import { PRIVACY_PATH, TERMS_PATH } from "@shared/config/constants";
import { Spinner } from "@shared/ui/Spinner";
import { ViewportCornerArcs } from "@shared/ui/ViewportCornerArcs";
import { MarketingLayout } from "@widgets/marketing-layout";

// Error Pages
const NotFoundPage = lazy(() => import("@pages/errors/not-found-page"));

// Public Pages
const HomePage = lazy(() => import("@pages/home/page"));
const VerifyPage = lazy(() => import("@pages/verify/page"));
const KnowledgeListPage = lazy(() => import("@pages/knowledge/page"));
const KnowledgeDetailPage = lazy(() => import("@pages/knowledge/detail/page"));
const PrivacyPage = lazy(() => import("@pages/legal/privacy/page"));
const TermsPage = lazy(() => import("@pages/legal/terms/page"));

// Auth Pages
const AuthLayout = lazy(() =>
  import("@widgets/auth-layout").then(({ AuthLayout }) => ({
    default: AuthLayout,
  })),
);
const LoginPage = lazy(() => import("@pages/auth/login/page"));
const RegisterPage = lazy(() => import("@pages/auth/register/page"));

// App Pages
const ProtectedLayout = lazy(() => import("./routing/ProtectedLayout"));
const AppPage = lazy(() => import("@pages/app/page"));
const SettingsPage = lazy(() => import("@pages/app/settings/page"));
const BirthProfilesPage = lazy(() => import("@pages/app/profiles/page"));
const BirthProfileCreatePage = lazy(
  () => import("@pages/app/profiles/new/page"),
);
const BirthProfileEditPage = lazy(
  () => import("@pages/app/profiles/edit/page"),
);
const ChartListPage = lazy(() => import("@pages/app/charts/page"));
const ChartDetailPage = lazy(() => import("@pages/app/charts/detail/page"));

export const SuspenseFallback = () => (
  <div className="flex min-h-[50vh] items-center justify-center">
    <Spinner
      size="lg"
      label="Đang tải trang..."
      className="motion-reduce:[&>svg]:animate-none"
    />
  </div>
);

// Keep the current layout mounted when only its nested page is loading.
const pageOutlet = (
  <Suspense fallback={<SuspenseFallback />}>
    <Outlet />
  </Suspense>
);

export const RootErrorBoundary = () => {
  const error = useRouteError();
  console.error("Router error:", error);
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center bg-surface px-4 py-12 text-center sm:px-6">
      <ViewportCornerArcs animated={false} belowHeader={false} />
      <div className="relative z-[1] flex max-w-[48ch] flex-col items-center">
        <h1 className="font-display text-[2.25rem] leading-[2.75rem] font-semibold text-danger md:text-[3rem] md:leading-[3.5rem]">
          Đã có lỗi xảy ra
        </h1>
        <p className="mt-4 font-ui text-[1.125rem] leading-[1.6875rem] text-secondary md:text-[1.25rem] md:leading-[1.875rem]">
          Không thể hiển thị trang này do lỗi nội bộ. Vui lòng thử lại sau.
        </p>
      </div>
    </main>
  );
};

export const routesConfig = [
  {
    path: "/",
    errorElement: <RootErrorBoundary />,
    // TODO(Core): Bổ sung khả năng cập nhật <title> động theo route (OQ-M8-1)
    // TODO(Core): Bổ sung focus management chủ động sau khi điều hướng (OQ-M8-2)
    children: [
      // 1. Marketing Layout (Public)
      {
        element: <MarketingLayout>{pageOutlet}</MarketingLayout>,
        children: [
          {
            index: true,
            element: <HomePage />,
          },
          {
            path: "knowledge",
            element: <KnowledgeListPage />,
          },
          {
            path: "knowledge/:slug",
            element: <KnowledgeDetailPage />,
          },
          { path: PRIVACY_PATH, element: <PrivacyPage /> },
          { path: TERMS_PATH, element: <TermsPage /> },
        ],
      },
      // 2. Auth Layout (Guest Only)
      {
        element: <GuestRoute />,
        children: [
          {
            element: (
              <Suspense fallback={<SuspenseFallback />}>
                <AuthLayout>{pageOutlet}</AuthLayout>
              </Suspense>
            ),
            children: [
              {
                path: "login",
                element: <LoginPage />,
              },
              {
                path: "register",
                element: <RegisterPage />,
              },
            ],
          },
        ],
      },
      // 3. App Layout (Protected)
      {
        path: "app",
        // TODO(Core): Ánh xạ đầy đủ các route của Phase 1/2/3 theo UI Spec (chart/new, app/charts, v.v.)
        element: <ProtectedRoute />,
        children: [
          {
            element: (
              <Suspense fallback={<SuspenseFallback />}>
                <ProtectedLayout>{pageOutlet}</ProtectedLayout>
              </Suspense>
            ),
            children: [
              {
                index: true,
                element: <AppPage />,
              },
              { path: "settings", element: <SettingsPage /> },
              {
                path: "profiles",
                element: <BirthProfilesPage />,
              },
              {
                path: "profiles/new",
                element: <BirthProfileCreatePage />,
              },
              {
                path: "profiles/:id/edit",
                element: <BirthProfileEditPage />,
              },
              {
                path: "charts",
                element: <ChartListPage />,
              },
              {
                path: "charts/:chartId",
                element: <ChartDetailPage />,
              },
            ],
          },
        ],
      },
      // 3.5 Dev-only Style Guide
      ...(import.meta.env.DEV
        ? [
            {
              path: "dev/style-guide",
              element: (
                <Suspense fallback={<SuspenseFallback />}>
                  <VerifyPage />
                </Suspense>
              ),
            },
          ]
        : []),
      // 4. Catch-all (Not Found)
      {
        path: "*",
        element: (
          <Suspense fallback={<SuspenseFallback />}>
            <NotFoundPage />
          </Suspense>
        ),
      },
    ],
  },
] satisfies RouteObject[];

export const router = createBrowserRouter(routesConfig);
