import { expect, test } from "@playwright/test";

const APPROVED_HERO_H1 = "Khám phá bản đồ sao phương Tây của bạn";
const APPROVED_LANDING_TITLE =
  "AstroViet — Bản đồ sao phương Tây và kiến thức chiêm tinh";
const APPROVED_DISCLAIMER_SNIPPET =
  "Nội dung chiêm tinh trên AstroViet chỉ mang tính tham khảo và giúp bạn suy ngẫm về bản thân";

test.describe("Landing Page (/) — M4 S6.4.6", () => {
  test("renders real 6-section landing without Coming soon stub, single h1/main, and visible disclaimer on scroll", async ({
    page,
  }) => {
    await page.route("**/api/v1/auth/refresh", (route) =>
      route.fulfill({
        status: 401,
        contentType: "application/json",
        body: JSON.stringify({ message: "Unauthorized" }),
      }),
    );

    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/");

    await expect(page.getByText(/coming soon/i)).toHaveCount(0);
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(
      page.getByRole("heading", { level: 1, name: APPROVED_HERO_H1 }),
    ).toBeVisible();
    await expect(page.locator("main#main-content")).toHaveCount(1);
    await expect(page.locator("h2")).toHaveCount(6);

    const disclaimer = page.getByRole("note");
    await disclaimer.scrollIntoViewIfNeeded();
    await expect(disclaimer).toBeVisible();
    await expect(disclaimer).toContainText(APPROVED_DISCLAIMER_SNIPPET);
  });

  test("anonymous navigation & CTA journeys work cleanly with no duplicate Giới thiệu link", async ({
    page,
  }) => {
    await page.route("**/api/v1/auth/refresh", (route) =>
      route.fulfill({
        status: 401,
        contentType: "application/json",
        body: JSON.stringify({ message: "Unauthorized" }),
      }),
    );

    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/");

    const desktopNav = page.locator('nav[aria-label="Điều hướng chính"]');
    const homeNavLink = desktopNav.getByRole("link", {
      name: "Trang chủ",
      exact: true,
    });
    const knowledgeNavLink = desktopNav.getByRole("link", {
      name: "Kiến thức",
      exact: true,
    });

    await expect(homeNavLink).toHaveAttribute("aria-current", "page");
    await expect(knowledgeNavLink).toBeVisible();
    // O-M4-03 Option B: no duplicate "Giới thiệu" link pointing to "/"
    await expect(
      desktopNav.getByRole("link", { name: "Giới thiệu" }),
    ).toHaveCount(0);

    // Hero primary CTA -> /register
    const heroSection = page.locator(
      'section[aria-labelledby="landing-hero-heading"]',
    );
    await heroSection
      .getByRole("link", { name: "Tạo tài khoản để bắt đầu" })
      .click();
    await expect(page).toHaveURL(/\/register$/);

    // Hero secondary CTA -> /knowledge (nav active)
    await page.goto("/");
    await heroSection
      .getByRole("link", { name: "Đọc kiến thức chiêm tinh" })
      .click();
    await expect(page).toHaveURL(/\/knowledge$/);
    await expect(knowledgeNavLink).toHaveAttribute("aria-current", "page");

    // Final CTA secondary link -> /login
    await page.goto("/");
    const finalCta = page.locator(
      'section[aria-labelledby="landing-final-cta-heading"]',
    );
    await finalCta.scrollIntoViewIfNeeded();
    await finalCta
      .getByRole("link", { name: "Đã có tài khoản? Đăng nhập" })
      .click();
    await expect(page).toHaveURL(/\/login$/);
  });

  test("authenticated user stays on / (no redirect loop) and sees /app CTAs", async ({
    page,
  }) => {
    await page.route("**/api/v1/auth/refresh", (route) =>
      route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({
          accessToken: "mock-e2e-access-token",
          user: {
            id: "e2e-user-1",
            email: "e2e@astroviet.vn",
            displayName: "Minh Anh",
            role: "user",
            createdAt: "2026-01-01T00:00:00Z",
          },
        }),
      }),
    );

    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/");

    // Must remain on Landing without redirecting to /app
    await expect(page).toHaveURL(/\/$/);
    await expect(
      page.getByRole("heading", { level: 1, name: APPROVED_HERO_H1 }),
    ).toBeVisible();

    const header = page.locator("header");
    await expect(
      header.getByRole("link", { name: "Vào ứng dụng" }),
    ).toHaveAttribute("href", "/app");

    const heroSection = page.locator(
      'section[aria-labelledby="landing-hero-heading"]',
    );
    await expect(
      heroSection.getByRole("link", { name: "Vào ứng dụng" }),
    ).toHaveAttribute("href", "/app");
    await expect(
      heroSection.getByRole("link", { name: /tạo tài khoản/i }),
    ).toHaveCount(0);

    const finalCta = page.locator(
      'section[aria-labelledby="landing-final-cta-heading"]',
    );
    await expect(
      finalCta.getByRole("link", { name: "Vào ứng dụng" }),
    ).toHaveAttribute("href", "/app");
    await expect(
      finalCta.getByRole("link", { name: /đăng nhập/i }),
    ).toHaveCount(0);
  });

  test("responsive 1440/375/320px in Light and Dark themes have 0 horizontal overflow, >=44px header targets, and working mobile drawer", async ({
    page,
  }) => {
    await page.route("**/api/v1/auth/refresh", (route) =>
      route.fulfill({
        status: 401,
        contentType: "application/json",
        body: JSON.stringify({ message: "Unauthorized" }),
      }),
    );

    const viewports = [
      { width: 1440, height: 900 },
      { width: 375, height: 667 },
      { width: 320, height: 568 },
    ];

    for (const theme of ["light", "dark"] as const) {
      await page.addInitScript((selectedTheme) => {
        localStorage.setItem(
          "astroviet-theme-preference",
          JSON.stringify({ state: { preference: selectedTheme }, version: 0 }),
        );
      }, theme);

      for (const vp of viewports) {
        await page.setViewportSize(vp);
        await page.goto("/");
        await expect(
          page.getByRole("heading", { level: 1, name: APPROVED_HERO_H1 }),
        ).toBeVisible();

        const metrics = await page.evaluate(() => {
          const overflow =
            document.documentElement.scrollWidth > window.innerWidth;
          const header = document.querySelector("header");
          const smallTargets: string[] = [];
          if (header) {
            for (const el of header.querySelectorAll("a, button")) {
              const rect = el.getBoundingClientRect();
              if (rect.width === 0 && rect.height === 0) continue;
              if (rect.height < 43.5) {
                smallTargets.push(
                  `${el.textContent?.trim() || el.getAttribute("aria-label")}: ${Math.round(rect.width)}x${Math.round(rect.height)}`,
                );
              }
            }
          }
          return { overflow, smallTargets };
        });

        expect(
          metrics.overflow,
          `Horizontal overflow at ${vp.width}px (${theme})`,
        ).toBe(false);
        expect(
          metrics.smallTargets,
          `Header targets below 44px at ${vp.width}px (${theme})`,
        ).toEqual([]);
      }
    }

    // Mobile drawer check at 375px
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto("/");
    await page.getByRole("button", { name: "Menu", exact: true }).click();
    const mobileNav = page.locator(
      'nav[aria-label="Điều hướng chính (Mobile)"]',
    );
    await expect(mobileNav).toBeVisible();
    await expect(
      mobileNav.getByRole("link", { name: "Trang chủ", exact: true }),
    ).toHaveAttribute("aria-current", "page");
    await expect(
      mobileNav.getByRole("link", { name: "Giới thiệu" }),
    ).toHaveCount(0);

    await mobileNav
      .getByRole("link", { name: "Kiến thức", exact: true })
      .click();
    await expect(page).toHaveURL(/\/knowledge$/);
    await expect(mobileNav).toBeHidden();
  });

  test("keyboard Tab order reaches SkipLink, header, Hero CTA, and reduced motion disables animations", async ({
    page,
  }) => {
    await page.route("**/api/v1/auth/refresh", (route) =>
      route.fulfill({
        status: 401,
        contentType: "application/json",
        body: JSON.stringify({ message: "Unauthorized" }),
      }),
    );

    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/");
    await expect(
      page.getByRole("heading", { level: 1, name: APPROVED_HERO_H1 }),
    ).toBeVisible();

    // Verify reduced motion leaves 0 pending reveals and 0 running animations
    const motionState = await page.evaluate(() => ({
      pending: document.querySelectorAll(
        '[data-reveal="pending"], [data-reveal="pending-top"]',
      ).length,
      runningAnimations: document
        .getAnimations()
        .filter((a) => a.playState === "running").length,
    }));
    expect(motionState.pending).toBe(0);
    expect(motionState.runningAnimations).toBe(0);

    // Tab traversal: SkipLink -> AstroViet -> Trang chủ -> Kiến thức -> Đăng nhập -> Đăng ký -> Hero CTA
    await page.locator("body").focus();
    const focusedLabels: string[] = [];
    for (let i = 0; i < 8; i += 1) {
      await page.keyboard.press("Tab");
      const label = await page.evaluate(() => {
        const el = document.activeElement;
        return el?.textContent?.trim() || el?.getAttribute("aria-label") || "";
      });
      focusedLabels.push(label);
    }

    expect(focusedLabels[0]).toBe("Chuyển đến nội dung chính");
    expect(focusedLabels).toContain("AstroViet");
    expect(focusedLabels).toContain("Trang chủ");
    expect(focusedLabels).toContain("Kiến thức");
    expect(focusedLabels).toContain("Tạo tài khoản để bắt đầu");
  });

  test("CSR metadata sets Landing OG tags and cleans up cleanly without leaking to /knowledge or /login", async ({
    page,
  }) => {
    await page.route("**/api/v1/auth/refresh", (route) =>
      route.fulfill({
        status: 401,
        contentType: "application/json",
        body: JSON.stringify({ message: "Unauthorized" }),
      }),
    );

    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/");

    await expect(page).toHaveTitle(APPROVED_LANDING_TITLE);
    const landingMeta = await page.evaluate(() => ({
      description: document
        .querySelector('meta[name="description"]')
        ?.getAttribute("content"),
      canonical: document
        .querySelector('link[rel="canonical"]')
        ?.getAttribute("href"),
      ogImage: document
        .querySelector('meta[property="og:image"]')
        ?.getAttribute("content"),
      twitterCount: document.querySelectorAll(
        'meta[name^="twitter:"], meta[property^="twitter:"]',
      ).length,
    }));
    expect(landingMeta.description).toBeTruthy();
    expect(landingMeta.canonical).toMatch(/\/$/);
    expect(landingMeta.ogImage).toMatch(
      /\/og\/astroviet-landing-1200x630\.png$/,
    );
    expect(landingMeta.twitterCount).toBe(0);

    // Navigate to /knowledge -> og:image MUST NOT leak to KB
    await page
      .locator('nav[aria-label="Điều hướng chính"]')
      .getByRole("link", { name: "Kiến thức", exact: true })
      .click();
    await expect(page).toHaveURL(/\/knowledge$/);
    await expect(page.locator('meta[property="og:image"]')).toHaveCount(0);

    // Navigate to /login -> title resets to AstroViet and no landing canonical/OG remains
    await page
      .locator("header")
      .getByRole("link", { name: "Đăng nhập", exact: true })
      .click();
    await expect(page).toHaveURL(/\/login$/);
    await expect(page).toHaveTitle("AstroViet");
    await expect(page.locator('meta[property="og:image"]')).toHaveCount(0);
    await expect(page.locator('link[rel="canonical"]')).toHaveCount(0);
  });
});
