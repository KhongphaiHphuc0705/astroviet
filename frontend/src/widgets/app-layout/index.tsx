import {
  Menu,
  X,
  LayoutDashboard,
  Settings,
  IdCard,
  Orbit,
} from "lucide-react";
import React, { useEffect, useId, useLayoutEffect, useRef } from "react";
import { NavLink, useLocation } from "react-router-dom";

import { SETTINGS_PATH } from "@shared/config/constants";
import { useFocusTrap } from "@shared/hooks/useFocusTrap";
import { useMediaQuery } from "@shared/hooks/useMediaQuery";
import { useMountAnimation } from "@shared/hooks/useMountAnimation";
import { cn } from "@shared/lib/cn";
import { useUiStore } from "@shared/stores/uiStore";
import { Container } from "@shared/ui/Container";
import { AppLayoutScope } from "@shared/ui/Modal";
import { SiteFooter } from "@shared/ui/SiteFooter";
import { SkipLink } from "@shared/ui/SkipLink";
import { Stack } from "@shared/ui/Stack";

const navigation = [
  { to: "/app", label: "Bảng điều khiển", icon: LayoutDashboard },
  { to: "/app/profiles", label: "Hồ sơ sinh", icon: IdCard },
  { to: "/app/charts", label: "Lá số của tôi", icon: Orbit },
  { to: SETTINGS_PATH, label: "Cài đặt", icon: Settings },
];

function NavigationLinks({
  collapsed = false,
  onSelect,
}: {
  collapsed?: boolean;
  onSelect?: () => void;
}) {
  return navigation.map(({ to, label, icon: Icon }) => (
    <NavLink
      key={to}
      to={to}
      end={to === "/app"}
      onClick={onSelect}
      aria-label={label}
      title={collapsed ? label : undefined}
      className={({ isActive }) =>
        cn(
          "flex min-h-hit-area items-center gap-3 rounded-md px-3 py-2 text-primary hover:bg-surface-hover focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-surface focus-visible:outline-none",
          collapsed && "justify-center",
          isActive &&
            "bg-surface-raised font-medium shadow-[inset_3px_0_var(--color-accent-action)]",
        )
      }
    >
      <Icon size={20} className="shrink-0" aria-hidden="true" />
      {!collapsed && <span>{label}</span>}
    </NavLink>
  ));
}

interface AppLayoutProps {
  children: React.ReactNode;
  headerActions?: React.ReactNode;
}

function useDrawerScrollLock(open: boolean) {
  useLayoutEffect(() => {
    if (!open) return;
    // Fix the body as well as locking the root for touch scrolling on iOS.
    const root = document.documentElement;
    const body = document.body.style;
    const previous = {
      position: body.position,
      top: body.top,
      width: body.width,
      overflow: body.overflow,
    };
    const overflow = root.style.overflow;
    const y = window.scrollY;
    root.style.overflow = "hidden";
    Object.assign(body, {
      position: "fixed",
      top: "-" + y + "px",
      width: "100%",
      overflow: "hidden",
    });
    return () => {
      Object.assign(body, previous);
      root.style.overflow = overflow;
      if (y) window.scrollTo({ top: y, behavior: "instant" });
    };
  }, [open]);
}

function MobileDrawer({
  open,
  id,
  close,
  trigger,
}: {
  open: boolean;
  id: string;
  close: () => void;
  trigger: React.RefObject<HTMLButtonElement | null>;
}) {
  const reduced = useMediaQuery("(prefers-reduced-motion: reduce)");
  const animation = useMountAnimation(open, reduced ? 0 : 320);
  const trap = useFocusTrap({
    active: open,
    onEscape: close,
    returnFocusRef: trigger,
  });
  useDrawerScrollLock(open);
  if (!open && (reduced || animation === "closed")) return null;

  return (
    <div
      className={cn(
        "fixed inset-0 z-drawer flex lg:hidden",
        !open && "pointer-events-none",
      )}
      inert={!open}
      aria-hidden={!open}
    >
      <div
        className={cn(
          "absolute inset-0 bg-overlay/50 transition-opacity duration-slow ease-decelerate motion-reduce:transition-none starting:opacity-0",
          !open && "opacity-0",
        )}
        onClick={close}
        aria-hidden="true"
        data-testid="drawer-overlay"
      />
      <div
        ref={trap}
        tabIndex={-1}
        role="dialog"
        id={id}
        aria-modal="true"
        aria-label="Menu"
        className={cn(
          "relative flex h-dvh w-[280px] max-w-full flex-col overflow-y-auto overscroll-contain bg-surface transition-transform duration-slow ease-decelerate motion-reduce:transition-none starting:-translate-x-full",
          !open && "-translate-x-full",
        )}
      >
        <Stack
          direction="horizontal"
          justify="between"
          align="center"
          className="h-[64px] shrink-0 border-b border-subtle px-4"
        >
          <div className="font-display text-heading-md font-bold">
            AstroViet
          </div>
          <button
            type="button"
            onClick={close}
            aria-label="Đóng menu"
            className="-mr-2 grid h-hit-area w-hit-area place-items-center rounded-md hover:bg-surface-hover focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-surface focus-visible:outline-none"
          >
            <X size={24} aria-hidden="true" />
          </button>
        </Stack>
        <nav
          aria-label="Điều hướng chính (Mobile)"
          className="flex flex-1 flex-col gap-2 p-4"
        >
          <NavigationLinks onSelect={close} />
        </nav>
      </div>
    </div>
  );
}

export function AppLayout({ children, headerActions }: AppLayoutProps) {
  const sidebarCollapsed = useUiStore((state) => state.sidebarCollapsed);
  const mobileDrawerOpen = useUiStore((state) => state.mobileDrawerOpen);
  const toggleSidebar = useUiStore((state) => state.toggleSidebar);
  const setMobileDrawerOpen = useUiStore((state) => state.setMobileDrawerOpen);

  const desktop = useMediaQuery("(min-width: 1024px)");
  const trigger = useRef<HTMLButtonElement>(null);
  const sidebar = useRef<HTMLElement>(null);
  const drawerId = useId();
  const location = useLocation();
  const open = mobileDrawerOpen && !desktop;

  useEffect(() => {
    // Reset on redirects and when leaving the protected shell.
    return () => setMobileDrawerOpen(false);
  }, [location.key, setMobileDrawerOpen]);

  useEffect(() => {
    if (!open) return;
    // Back can cancel an in-flight navigation before the router commits a new key.
    const closeOnHistory = () => setMobileDrawerOpen(false);
    window.addEventListener("popstate", closeOnHistory);
    return () => window.removeEventListener("popstate", closeOnHistory);
  }, [open, setMobileDrawerOpen]);

  useLayoutEffect(() => {
    if (desktop && mobileDrawerOpen) {
      setMobileDrawerOpen(false);
      sidebar.current
        ?.querySelector<HTMLElement>('a[aria-current="page"]')
        ?.focus();
    }
  }, [desktop, mobileDrawerOpen, setMobileDrawerOpen]);

  return (
    <AppLayoutScope.Provider value={true}>
      <div data-app-layout className="bg-canvas text-primary">
        <Stack inert={open} className="min-h-screen">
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
                ref={trigger}
                onClick={() => setMobileDrawerOpen(true)}
                aria-label="Menu"
                aria-expanded={open}
                aria-haspopup="dialog"
                aria-controls={open ? drawerId : undefined}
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
              ref={sidebar}
              className={`sticky top-[64px] hidden h-[calc(100vh-64px)] flex-col overflow-y-auto border-r border-subtle bg-surface transition-all motion-reduce:transition-none lg:flex ${
                sidebarCollapsed ? "w-[64px]" : "w-[240px]"
              }`}
            >
              <nav
                aria-label="Điều hướng chính"
                className="flex flex-1 flex-col gap-2 px-2 py-4"
              >
                <NavigationLinks collapsed={sidebarCollapsed} />
              </nav>

              <div className="flex justify-center border-t border-subtle p-2 lg:justify-start">
                <button
                  onClick={toggleSidebar}
                  className="flex min-h-hit-area w-full items-center justify-center rounded-md text-left text-body-sm text-secondary hover:bg-surface-hover focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-surface focus-visible:outline-none"
                  aria-label={
                    sidebarCollapsed ? "Mở rộng sidebar" : "Thu gọn sidebar"
                  }
                >
                  {sidebarCollapsed ? "»" : "« Thu gọn"}
                </button>
              </div>
            </aside>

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
        <MobileDrawer
          trigger={trigger}
          id={drawerId}
          open={open}
          close={() => setMobileDrawerOpen(false)}
        />
      </div>
    </AppLayoutScope.Provider>
  );
}
