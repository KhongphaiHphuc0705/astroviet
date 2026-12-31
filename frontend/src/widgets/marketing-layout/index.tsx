import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link, NavLink, useLocation, useMatch } from "react-router-dom";

import { useAuthStore } from "@shared/stores/authStore";
import { useUiStore } from "@shared/stores/uiStore";
import { Button } from "@shared/ui/Button";
import { Container } from "@shared/ui/Container";
import { SiteFooter } from "@shared/ui/SiteFooter";
import { SkipLink } from "@shared/ui/SkipLink";
import { Stack } from "@shared/ui/Stack";
// Design System Spec: widgets được phép import shared, không import features.

const navLinkFocusClass =
  "rounded-sm focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-surface focus-visible:outline-none";

export function MarketingLayout({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  const isLandingRoute = pathname === "/";
  const isKnowledgeRoute = useMatch("/knowledge/*") !== null;
  const status = useAuthStore((state) => state.status);
  const mobileDrawerOpen = useUiStore((state) => state.mobileDrawerOpen);
  const setMobileDrawerOpen = useUiStore((state) => state.setMobileDrawerOpen);
  const scrollSentinelRef = useRef<HTMLDivElement | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    if (!isLandingRoute || typeof IntersectionObserver === "undefined") {
      return;
    }

    const sentinel = scrollSentinelRef.current;
    if (!sentinel) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setIsScrolled(!entry.isIntersecting);
        }
      },
      { threshold: 0 },
    );

    observer.observe(sentinel);
    return () => {
      observer.disconnect();
    };
  }, [isLandingRoute]);

  return (
    <Stack
      data-marketing-layout=""
      data-landing-page={isLandingRoute ? "" : undefined}
      className="relative min-h-screen bg-canvas text-primary"
    >
      {isLandingRoute && (
        <div
          ref={scrollSentinelRef}
          aria-hidden="true"
          data-testid="landing-scroll-sentinel"
          className="pointer-events-none absolute top-0 left-0 h-[1px] w-full"
        />
      )}
      <SkipLink />

      {/* Navbar */}
      <Stack
        as="header"
        direction="horizontal"
        align="center"
        justify="between"
        data-scrolled={isLandingRoute && isScrolled ? "true" : undefined}
        className="landing-header sticky top-0 z-sticky h-[64px] border-b border-subtle bg-surface px-4 md:px-8"
      >
        <Link
          to="/"
          className={`inline-flex min-h-hit-area items-center font-display text-heading-md font-bold text-header-brand transition-colors hover:text-marketing-action-hover motion-reduce:transition-none ${navLinkFocusClass}`}
        >
          AstroViet
        </Link>

        {/* Desktop Nav */}
        <nav
          aria-label="Điều hướng chính"
          className="hidden items-center gap-4 lg:flex"
        >
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `landing-nav-link relative inline-flex min-h-hit-area items-center border-b-2 px-2 text-[16px] transition-colors hover:text-accent-action motion-reduce:transition-none ${navLinkFocusClass} ${
                isActive
                  ? "border-accent-action font-semibold text-accent-action"
                  : "border-transparent text-primary"
              }`
            }
          >
            Trang chủ
          </NavLink>
          <NavLink
            to="/knowledge"
            className={({ isActive }) =>
              `landing-nav-link relative inline-flex min-h-hit-area items-center border-b-2 px-2 text-[16px] transition-colors hover:text-accent-action motion-reduce:transition-none ${navLinkFocusClass} ${
                isActive
                  ? "border-accent-action font-semibold text-accent-action"
                  : "border-transparent text-primary"
              }`
            }
          >
            Kiến thức
          </NavLink>

          <span
            aria-hidden="true"
            className="mx-1 h-5 w-[1px] shrink-0 bg-subtle"
          />

          <div className="flex min-h-hit-area items-center gap-3">
            {status === "resolving" && (
              <div
                aria-hidden="true"
                data-testid="marketing-header-cta-placeholder"
                className="h-hit-area w-[196px]"
              />
            )}
            {status === "authenticated" && (
              <Button
                as={Link}
                to="/app"
                variant="primary"
                size="md"
                className="landing-btn-lift"
              >
                Vào ứng dụng
              </Button>
            )}
            {status === "unauthenticated" && (
              <>
                <Button as={Link} to="/login" variant="ghost" size="md">
                  Đăng nhập
                </Button>
                <Button
                  as={Link}
                  to="/register"
                  variant="primary"
                  size="md"
                  className="landing-btn-lift"
                >
                  Đăng ký
                </Button>
              </>
            )}
          </div>
        </nav>

        {/* Mobile Nav Actions */}
        <div className="flex items-center gap-2 lg:hidden">
          {status === "resolving" && (
            <div
              aria-hidden="true"
              data-testid="marketing-mobile-cta-placeholder"
              className="h-hit-area w-[88px]"
            />
          )}
          {status === "authenticated" && (
            <Button
              as={Link}
              to="/app"
              variant="primary"
              size="md"
              className="px-3 text-body-sm"
            >
              Vào app
            </Button>
          )}
          {status === "unauthenticated" && (
            <Button
              as={Link}
              to="/login"
              variant="ghost"
              size="md"
              className="px-3 text-body-sm"
            >
              Đăng nhập
            </Button>
          )}

          <button
            type="button"
            className={`inline-flex h-hit-area w-hit-area shrink-0 items-center justify-center rounded-md text-primary transition-colors hover:bg-surface-hover motion-reduce:transition-none ${navLinkFocusClass}`}
            onClick={() => setMobileDrawerOpen(!mobileDrawerOpen)}
            aria-label="Menu"
            aria-expanded={mobileDrawerOpen}
          >
            <Menu size={24} aria-hidden="true" />
          </button>
        </div>
      </Stack>

      {/* Mobile Drawer (Placeholder) */}
      {/* TODO(Core): Thay thế bằng component Drawer thật có focus trap (Backlog M4) */}
      <div
        className={`fixed inset-0 z-drawer flex-col bg-surface p-4 lg:hidden ${mobileDrawerOpen ? "flex" : "hidden"}`}
      >
        <Stack
          direction="horizontal"
          justify="between"
          align="center"
          className="mb-6 min-h-hit-area"
        >
          <Link
            to="/"
            onClick={() => setMobileDrawerOpen(false)}
            className={`inline-flex min-h-hit-area items-center font-display text-heading-md font-bold text-header-brand ${navLinkFocusClass}`}
          >
            AstroViet
          </Link>
          <button
            type="button"
            onClick={() => setMobileDrawerOpen(false)}
            aria-label="Đóng menu"
            className={`inline-flex h-hit-area w-hit-area shrink-0 items-center justify-center rounded-md text-primary transition-colors hover:bg-surface-hover motion-reduce:transition-none ${navLinkFocusClass}`}
          >
            <X size={24} aria-hidden="true" />
          </button>
        </Stack>
        <nav
          aria-label="Điều hướng chính (Mobile)"
          className="flex flex-col gap-2"
        >
          <NavLink
            to="/"
            end
            onClick={() => setMobileDrawerOpen(false)}
            className={({ isActive }) =>
              `inline-flex min-h-hit-area items-center px-2 text-[16px] transition-colors hover:text-accent-action motion-reduce:transition-none ${navLinkFocusClass} ${
                isActive ? "font-semibold text-accent-action" : "text-primary"
              }`
            }
          >
            Trang chủ
          </NavLink>
          <NavLink
            to="/knowledge"
            onClick={() => setMobileDrawerOpen(false)}
            className={({ isActive }) =>
              `inline-flex min-h-hit-area items-center px-2 text-[16px] transition-colors hover:text-accent-action motion-reduce:transition-none ${navLinkFocusClass} ${
                isActive ? "font-semibold text-accent-action" : "text-primary"
              }`
            }
          >
            Kiến thức
          </NavLink>

          <div className="my-2 border-t border-subtle pt-4">
            {status === "authenticated" && (
              <Button
                as={Link}
                to="/app"
                variant="primary"
                size="md"
                className="w-full"
                onClick={() => setMobileDrawerOpen(false)}
              >
                Vào ứng dụng
              </Button>
            )}
            {status === "unauthenticated" && (
              <Stack gap="3">
                <Button
                  as={Link}
                  to="/login"
                  variant="secondary"
                  size="md"
                  className="w-full"
                  onClick={() => setMobileDrawerOpen(false)}
                >
                  Đăng nhập
                </Button>
                <Button
                  as={Link}
                  to="/register"
                  variant="primary"
                  size="md"
                  className="w-full"
                  onClick={() => setMobileDrawerOpen(false)}
                >
                  Đăng ký
                </Button>
              </Stack>
            )}
          </div>
        </nav>
      </div>

      {/* Keep the reading gradient on the full-width main, with gutters on the content. */}
      <Container
        as="main"
        id="main-content"
        tabIndex={-1}
        size={isKnowledgeRoute ? "full" : "default"}
        paddingX={!isKnowledgeRoute}
        className="flex-1 py-8 focus:outline-none"
      >
        {isKnowledgeRoute ? <Container>{children}</Container> : children}
      </Container>

      {/* Footer */}
      <SiteFooter
        leadingNavLink={
          <Link
            to="/knowledge"
            className="rounded-sm text-body-sm text-secondary underline-offset-4 transition-colors hover:text-primary hover:underline focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:outline-none"
          >
            Kiến thức
          </Link>
        }
      />
    </Stack>
  );
}
