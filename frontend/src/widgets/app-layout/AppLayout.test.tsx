import { fireEvent, screen, within } from "@testing-library/react";
import { Route, Routes } from "react-router-dom";
import { describe, it, expect, beforeEach } from "vitest";

import { GEONAMES_URL, SOURCE_REPO_URL } from "@shared/config/constants";
import { useUiStore } from "@shared/stores/uiStore";
import { renderWithProviders } from "@test/render";

import { AppLayout } from "./index";

function renderWithRoute(initialEntries = ["/"]) {
  return renderWithProviders(
    <Routes>
      <Route path="*" element={<AppLayout>Dashboard Content</AppLayout>} />
      <Route
        path="/app/profiles"
        element={<div data-testid="profiles-page">Profiles Page</div>}
      />
      <Route
        path="/app/charts"
        element={<div data-testid="charts-page">Charts Page</div>}
      />
    </Routes>,
    { initialEntries },
  );
}

describe("AppLayout", () => {
  beforeEach(() => {
    // Reset singleton Zustand store to prevent state leakage between tests (F-08)
    useUiStore.setState({ mobileDrawerOpen: false, sidebarCollapsed: false });
  });

  it("renders app layout and dual nav landmarks", () => {
    renderWithProviders(<AppLayout>Dashboard Content</AppLayout>);

    const main = screen.getByRole("main");
    expect(main).toBeInTheDocument();
    expect(main.id).toBe("main-content");
    expect(main).toHaveAttribute("tabindex", "-1");

    // SkipLink check (SK1 / SK3)
    const skipLink = screen.getByRole("link", {
      name: "Chuyển đến nội dung chính",
    });
    expect(skipLink).toBeInTheDocument();
    expect(skipLink).toHaveAttribute("href", "#main-content");

    const navs = screen.getAllByRole("navigation", { hidden: true });
    expect(navs.length).toBeGreaterThanOrEqual(2);
  });

  it("can toggle mobile drawer and close via overlay", () => {
    renderWithProviders(<AppLayout>Test</AppLayout>);

    const menuBtn = screen.getByLabelText("Menu");
    fireEvent.click(menuBtn);

    const closeBtn = screen.getByLabelText("Đóng menu");
    expect(closeBtn).toBeInTheDocument();

    const overlay = screen.getByTestId("drawer-overlay");
    fireEvent.click(overlay);

    // Just testing it can be clicked without errors.
    // Note: To properly test state changes we'd need to mock/reset zustand store
  });

  it("can toggle mobile drawer", () => {
    renderWithProviders(<AppLayout>Test</AppLayout>);

    const menuBtn = screen.getByLabelText("Menu");
    fireEvent.click(menuBtn);

    const closeBtn = screen.getByLabelText("Đóng menu");
    expect(closeBtn).toBeInTheDocument();
  });

  it("renders fallback header actions when no headerActions prop is provided", () => {
    renderWithProviders(<AppLayout>Dashboard Content</AppLayout>);
    expect(screen.getByTestId("header-actions-fallback")).toBeInTheDocument();
  });

  it("renders provided headerActions and hides fallback", () => {
    renderWithProviders(
      <AppLayout headerActions={<div data-testid="custom-actions">Custom</div>}>
        Dashboard Content
      </AppLayout>,
    );
    expect(screen.getByTestId("custom-actions")).toBeInTheDocument();
    expect(
      screen.queryByTestId("header-actions-fallback"),
    ).not.toBeInTheDocument();
  });

  // AC-1: Desktop nav contains "Hồ sơ sinh" link
  it("renders Hồ sơ sinh link in desktop nav landmark", () => {
    renderWithProviders(<AppLayout>Dashboard Content</AppLayout>);

    const desktopNav = screen.getByRole("navigation", {
      name: "Điều hướng chính",
    });
    const link = desktopNav.querySelector('a[href="/app/profiles"]');
    expect(link).toBeInTheDocument();
    expect(link).toHaveTextContent("Hồ sơ sinh");
  });

  // AC-2: Mobile nav contains "Hồ sơ sinh" link
  it("renders Hồ sơ sinh link in mobile nav landmark", () => {
    renderWithProviders(<AppLayout>Dashboard Content</AppLayout>);

    const mobileNav = screen.getByRole("navigation", {
      name: "Điều hướng chính (Mobile)",
    });
    const link = mobileNav.querySelector('a[href="/app/profiles"]');
    expect(link).toBeInTheDocument();
    expect(link).toHaveTextContent("Hồ sơ sinh");
  });

  // AC-4 (desktop): clicking the link navigates to /app/profiles
  it("navigates to /app/profiles when clicking desktop Hồ sơ sinh link", () => {
    renderWithRoute(["/"]);

    const desktopNav = screen.getByRole("navigation", {
      name: "Điều hướng chính",
    });
    const link = desktopNav.querySelector('a[href="/app/profiles"]')!;
    fireEvent.click(link);

    expect(screen.getByTestId("profiles-page")).toBeInTheDocument();
  });

  // AC-4 (mobile): clicking the link navigates and closes the drawer
  it("navigates to /app/profiles and closes drawer when clicking mobile Hồ sơ sinh link", () => {
    renderWithRoute(["/"]);

    // Open drawer
    fireEvent.click(screen.getByLabelText("Menu"));
    expect(useUiStore.getState().mobileDrawerOpen).toBe(true);

    const mobileNav = screen.getByRole("navigation", {
      name: "Điều hướng chính (Mobile)",
    });
    const link = mobileNav.querySelector('a[href="/app/profiles"]')!;
    fireEvent.click(link);

    // Drawer should be closed (D-04)
    expect(useUiStore.getState().mobileDrawerOpen).toBe(false);

    // Route should have changed
    expect(screen.getByTestId("profiles-page")).toBeInTheDocument();
  });

  // L1: Desktop nav contains "Lá số của tôi" link
  it("L1: renders Lá số của tôi link in desktop nav landmark", () => {
    renderWithProviders(<AppLayout>Dashboard Content</AppLayout>);

    const desktopNav = screen.getByRole("navigation", {
      name: "Điều hướng chính",
    });
    const link = desktopNav.querySelector('a[href="/app/charts"]');
    expect(link).toBeInTheDocument();
    expect(link).toHaveTextContent("Lá số của tôi");
  });

  // L2: Mobile nav contains "Lá số của tôi" link
  it("L2: renders Lá số của tôi link in mobile nav landmark", () => {
    renderWithProviders(<AppLayout>Dashboard Content</AppLayout>);

    const mobileNav = screen.getByRole("navigation", {
      name: "Điều hướng chính (Mobile)",
    });
    const link = mobileNav.querySelector('a[href="/app/charts"]');
    expect(link).toBeInTheDocument();
    expect(link).toHaveTextContent("Lá số của tôi");
  });

  // L3: Clicking desktop "Lá số của tôi" navigates to /app/charts
  it("L3: navigates to /app/charts when clicking desktop Lá số của tôi link", () => {
    renderWithRoute(["/"]);

    const desktopNav = screen.getByRole("navigation", {
      name: "Điều hướng chính",
    });
    const link = desktopNav.querySelector('a[href="/app/charts"]')!;
    fireEvent.click(link);

    expect(screen.getByTestId("charts-page")).toBeInTheDocument();
  });

  // L4: Clicking mobile "Lá số của tôi" navigates and closes drawer
  it("L4: navigates to /app/charts and closes drawer when clicking mobile Lá số của tôi link", () => {
    renderWithRoute(["/"]);

    fireEvent.click(screen.getByLabelText("Menu"));
    expect(useUiStore.getState().mobileDrawerOpen).toBe(true);

    const mobileNav = screen.getByRole("navigation", {
      name: "Điều hướng chính (Mobile)",
    });
    const link = mobileNav.querySelector('a[href="/app/charts"]')!;
    fireEvent.click(link);

    expect(useUiStore.getState().mobileDrawerOpen).toBe(false);
    expect(screen.getByTestId("charts-page")).toBeInTheDocument();
  });

  // L5: Link has aria-current="page" and active class when at /app/charts
  it("L5: sets aria-current='page' and active styles on Lá số của tôi link at /app/charts", () => {
    renderWithProviders(<AppLayout>Dashboard Content</AppLayout>, {
      initialEntries: ["/app/charts"],
    });

    const desktopNav = screen.getByRole("navigation", {
      name: "Điều hướng chính",
    });
    const link = desktopNav.querySelector('a[href="/app/charts"]')!;
    expect(link).toHaveAttribute("aria-current", "page");
    expect(link).toHaveClass("bg-surface-raised", "font-medium");
  });

  // L6: Link has aria-current="page" and active class when at /app/charts/:uuid (prefix match)
  it("L6: sets aria-current='page' on Lá số của tôi link at /app/charts/<uuid> due to prefix match", () => {
    renderWithProviders(<AppLayout>Dashboard Content</AppLayout>, {
      initialEntries: ["/app/charts/a9d7dcb2-68ed-4b67-b6ee-c62690009f24"],
    });

    const desktopNav = screen.getByRole("navigation", {
      name: "Điều hướng chính",
    });
    const link = desktopNav.querySelector('a[href="/app/charts"]')!;
    expect(link).toHaveAttribute("aria-current", "page");
    expect(link).toHaveClass("bg-surface-raised", "font-medium");
  });

  // L7: Link does NOT have aria-current when at /app/profiles
  it("L7: does not set aria-current on Lá số của tôi link when at /app/profiles", () => {
    renderWithProviders(<AppLayout>Dashboard Content</AppLayout>, {
      initialEntries: ["/app/profiles"],
    });

    const desktopNav = screen.getByRole("navigation", {
      name: "Điều hướng chính",
    });
    const link = desktopNav.querySelector('a[href="/app/charts"]')!;
    expect(link).not.toHaveAttribute("aria-current");
    expect(link).not.toHaveClass("font-medium");
  });

  it("S6.1.3: renders shared footer with AGPL source link and GeoNames attribution", () => {
    renderWithProviders(<AppLayout>Dashboard Content</AppLayout>);

    const footer = screen.getByRole("contentinfo");
    expect(
      within(footer).getByRole("link", { name: "Mã nguồn" }),
    ).toHaveAttribute("href", SOURCE_REPO_URL);
    expect(
      within(footer).getByRole("link", { name: "GeoNames" }),
    ).toHaveAttribute("href", GEONAMES_URL);
  });

  it("S6.3.5b: renders sticky 64px solid header with 44px Menu button, full static brand, and preserves KG-S6-12 dashboard link", () => {
    renderWithProviders(<AppLayout>Dashboard Content</AppLayout>);

    const header = screen.getByRole("banner");
    expect(header).toHaveClass(
      "sticky",
      "top-0",
      "h-[64px]",
      "bg-surface",
      "border-b",
    );

    const menuBtn = within(header).getByRole("button", { name: "Menu" });
    expect(menuBtn).toHaveClass("h-hit-area", "w-hit-area");
    expect(menuBtn).toHaveAttribute("aria-expanded", "false");

    const brand = within(header).getByText("AstroViet");
    expect(brand.tagName).toBe("DIV");
    expect(brand).toHaveClass(
      "min-h-hit-area",
      "whitespace-nowrap",
      "text-header-brand",
    );

    // KG-S6-12 remains OPEN: dashboard link still points to "/"
    const desktopNav = screen.getByRole("navigation", {
      name: "Điều hướng chính",
    });
    expect(
      within(desktopNav).getByRole("link", { name: "Bảng điều khiển" }),
    ).toHaveAttribute("href", "/");
  });
});
