import {
  Menu,
  X,
  LayoutDashboard,
  Settings,
  IdCard,
  Orbit,
} from "lucide-react";
import React from "react";
import { Link, NavLink } from "react-router-dom";

import { SETTINGS_PATH } from "@shared/config/constants";
import { useUiStore } from "@shared/stores/uiStore";
import { Container } from "@shared/ui/Container";
import { SiteFooter } from "@shared/ui/SiteFooter";
import { SkipLink } from "@shared/ui/SkipLink";
import { Stack } from "@shared/ui/Stack";

interface AppLayoutProps {
  children: React.ReactNode;
  headerActions?: React.ReactNode;
}

export function AppLayout({ children, headerActions }: AppLayoutProps) {
  const sidebarCollapsed = useUiStore((state) => state.sidebarCollapsed);
  const mobileDrawerOpen = useUiStore((state) => state.mobileDrawerOpen);
  const toggleSidebar = useUiStore((state) => state.toggleSidebar);
  const setMobileDrawerOpen = useUiStore((state) => state.setMobileDrawerOpen);

  return (
    <Stack className="min-h-screen bg-canvas text-primary">
      <SkipLink />

      {/* Navbar */}
      <Stack
        as="header"
        direction="horizontal"
        align="center"
        justify="between"
        className="sticky top-0 z-sticky h-[64px] border-b border-subtle bg-surface px-4 sm:px-6 lg:px-8"
      >
        <div className="flex min-w-0 items-center gap-1 sm:gap-3">
          {/* Mobile Hamburger */}
          <button
            type="button"
            className="inline-flex h-hit-area w-hit-area shrink-0 items-center justify-center rounded-md text-primary transition-colors hover:bg-surface-hover focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-surface focus-visible:outline-none active:bg-surface-hover motion-reduce:transition-none lg:hidden"
            onClick={() => setMobileDrawerOpen(!mobileDrawerOpen)}
            aria-label="Menu"
            aria-expanded={mobileDrawerOpen}
          >
            <Menu size={22} aria-hidden="true" />
          </button>

          <div className="inline-flex min-h-hit-area shrink-0 items-center font-display text-heading-md font-bold whitespace-nowrap text-header-brand">
            AstroViet
          </div>
        </div>

        {/* User profile placeholder / Header Actions */}
        <div className="flex shrink-0 items-center">
          {headerActions ?? (
            <div
              className="h-8 w-8 rounded-full border border-subtle bg-surface-raised"
              data-testid="header-actions-fallback"
            />
          )}
        </div>
      </Stack>

      {/* Main Area with Sidebar */}
      <Stack direction="horizontal" className="flex-1 items-stretch">
        {/* Desktop Sidebar */}
        <aside
          className={`sticky top-[64px] hidden h-[calc(100vh-64px)] flex-col overflow-y-auto border-r border-subtle bg-surface transition-all lg:flex ${
            sidebarCollapsed ? "w-[64px]" : "w-[240px]"
          }`}
        >
          <nav
            aria-label="Điều hướng chính"
            className="flex flex-1 flex-col gap-2 px-2 py-4"
          >
            <a
              href="/"
              className="flex items-center gap-3 rounded-md px-3 py-2 hover:bg-surface-raised"
            >
              <LayoutDashboard size={20} className="shrink-0" />
              {!sidebarCollapsed && <span>Bảng điều khiển</span>}
            </a>
            <Link
              to="/app/profiles"
              className="flex items-center gap-3 rounded-md px-3 py-2 hover:bg-surface-raised"
            >
              <IdCard size={20} className="shrink-0" />
              {!sidebarCollapsed && <span>Hồ sơ sinh</span>}
            </Link>
            <NavLink
              to="/app/charts"
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-md px-3 py-2 hover:bg-surface-raised ${
                  isActive ? "bg-surface-raised font-medium" : ""
                }`
              }
            >
              <Orbit size={20} className="shrink-0" />
              {!sidebarCollapsed && <span>Lá số của tôi</span>}
            </NavLink>
            <NavLink
              to={SETTINGS_PATH}
              aria-label="Cài đặt"
              className="flex items-center gap-3 rounded-md px-3 py-2 hover:bg-surface-raised"
            >
              <Settings size={20} className="shrink-0" />
              {!sidebarCollapsed && <span>Cài đặt</span>}
            </NavLink>
          </nav>

          <div className="flex justify-center border-t border-subtle p-4 lg:justify-start">
            <button
              onClick={toggleSidebar}
              className="flex w-full items-center justify-center text-left text-body-sm text-muted"
              aria-label={
                sidebarCollapsed ? "Mở rộng sidebar" : "Thu gọn sidebar"
              }
            >
              {sidebarCollapsed ? "»" : "« Thu gọn"}
            </button>
          </div>
        </aside>

        {/* Mobile Drawer */}
        {/* TODO(Core): Thay thế bằng component Drawer thật có focus trap (Backlog M4) */}
        <div
          className={`fixed inset-0 z-drawer lg:hidden ${mobileDrawerOpen ? "flex" : "hidden"}`}
        >
          {/* Overlay */}
          <div
            className="absolute inset-0 bg-overlay/50"
            onClick={() => setMobileDrawerOpen(false)}
            aria-hidden="true"
            data-testid="drawer-overlay"
          />

          {/* Drawer Content */}
          <div className="relative flex h-full w-[280px] flex-col bg-surface">
            <Stack
              direction="horizontal"
              justify="between"
              align="center"
              className="h-[64px] border-b border-subtle p-4"
            >
              <div className="font-display text-heading-md font-bold">
                AstroViet
              </div>
              <button
                onClick={() => setMobileDrawerOpen(false)}
                aria-label="Đóng menu"
                className="-mr-2 p-2"
              >
                <X size={24} />
              </button>
            </Stack>
            <nav
              aria-label="Điều hướng chính (Mobile)"
              className="flex flex-1 flex-col gap-2 p-4"
            >
              <a
                href="/"
                className="flex items-center gap-3 rounded-md px-3 py-2 hover:bg-surface-raised"
                onClick={() => setMobileDrawerOpen(false)}
              >
                <LayoutDashboard size={20} />
                <span>Bảng điều khiển</span>
              </a>
              <Link
                to="/app/profiles"
                className="flex items-center gap-3 rounded-md px-3 py-2 hover:bg-surface-raised"
                onClick={() => setMobileDrawerOpen(false)}
              >
                <IdCard size={20} />
                <span>Hồ sơ sinh</span>
              </Link>
              <NavLink
                to="/app/charts"
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-md px-3 py-2 hover:bg-surface-raised ${
                    isActive ? "bg-surface-raised font-medium" : ""
                  }`
                }
                onClick={() => setMobileDrawerOpen(false)}
              >
                <Orbit size={20} />
                <span>Lá số của tôi</span>
              </NavLink>
              <NavLink
                to={SETTINGS_PATH}
                className="flex items-center gap-3 rounded-md px-3 py-2 hover:bg-surface-raised"
                onClick={() => setMobileDrawerOpen(false)}
              >
                <Settings size={20} />
                <span>Cài đặt</span>
              </NavLink>
            </nav>
          </div>
        </div>

        {/* Page Content + Footer */}
        <div className="flex min-w-0 flex-1 flex-col">
          <Container
            as="main"
            id="main-content"
            tabIndex={-1}
            className="max-w-full flex-1 px-4 py-8 focus:outline-none md:px-8"
          >
            {children}
          </Container>
          <SiteFooter />
        </div>
      </Stack>
    </Stack>
  );
}
