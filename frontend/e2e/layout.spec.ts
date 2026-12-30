import { test, expect, type Page } from "@playwright/test";

test.describe("Layout Foundations (M4)", () => {
  test("AppLayout sidebar collapses on mobile", async ({ page }) => {
    // Desktop viewport
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/dev/style-guide");

    // Switch to App Layout demo
    await page.click("text=App Layout");

    // The desktop sidebar should be visible
    const sidebarNav = page.locator('aside nav[aria-label="Điều hướng chính"]');
    await expect(sidebarNav).toBeVisible();

    // Mobile viewport
    await page.setViewportSize({ width: 375, height: 667 });

    // The desktop sidebar should be hidden
    await expect(sidebarNav).toBeHidden();

    // The mobile drawer hamburger should be visible (use last() to target inner layout)
    const hamburger = page.locator('button[aria-label="Menu"]').last();
    await expect(hamburger).toBeVisible();

    // Open drawer
    await hamburger.click();

    // The mobile drawer should be visible
    const drawerNav = page
      .locator('nav[aria-label="Điều hướng chính (Mobile)"]')
      .last();
    await expect(drawerNav).toBeVisible();
  });

  test("SkipLink becomes visible on focus and focuses main content", async ({
    page,
  }) => {
    // Visit the home page, which uses MarketingLayout and is not nested
    await page.goto("/");

    const skipLink = page.locator("text=Chuyển đến nội dung chính");

    await expect(skipLink).not.toBeFocused();

    // Focus the page body to ensure Tab goes to the first element
    await page.locator("body").focus();

    await page.keyboard.press("Tab");

    // After focus, it should be visible (not-sr-only)
    await expect(skipLink).toBeFocused();
    // Playwright evaluates visibility based on CSS
    await expect(skipLink).toBeVisible();

    // Activating SkipLink moves focus to main content container
    await page.keyboard.press("Enter");
    await expect(page.locator("main#main-content")).toBeFocused();
  });

  test("S6.1.3: shared footer exposes AGPL source link and GeoNames attribution", async ({
    page,
  }) => {
    await page.goto("/");

    const footer = page.locator("footer");
    await expect(footer).toBeVisible();

    const sourceLink = footer.getByRole("link", { name: "Mã nguồn" });
    await expect(sourceLink).toHaveAttribute(
      "href",
      "https://github.com/KhongphaiHphuc0705/astroviet",
    );

    const geoNamesLink = footer.getByRole("link", { name: "GeoNames" });
    await expect(geoNamesLink).toHaveAttribute(
      "href",
      "https://www.geonames.org/",
    );
  });
});

async function signIn(page: Page) {
  const email = "shell-" + crypto.randomUUID() + "@example.test";
  const password = "ShellTest123!";
  await page.goto("/register");
  await page.getByLabel("Email", { exact: true }).fill(email);
  await page.getByLabel("Mật khẩu", { exact: true }).fill(password);
  await page.getByLabel("Xác nhận mật khẩu", { exact: true }).fill(password);
  await page.getByRole("button", { name: "Đăng ký" }).click();
  await expect(page).toHaveURL(/\/login$/);
  await page.getByLabel("Email", { exact: true }).fill(email);
  await page.getByLabel("Mật khẩu", { exact: true }).fill(password);
  await page.getByRole("button", { name: "Đăng nhập" }).click();
  await expect(page).toHaveURL(/\/app$/);
}

test("S6.4b.2c dashboard link keeps the SPA document and exactly one active item", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await signIn(page);
  const nav = page.getByRole("navigation", {
    name: "Điều hướng chính",
    exact: true,
  });
  const current = nav.locator('[aria-current="page"]');
  await nav.getByRole("link", { name: "Hồ sơ sinh" }).click();
  await expect(page).toHaveURL(/\/app\/profiles$/);
  await expect(current).toHaveAccessibleName("Hồ sơ sinh");
  await page.getByRole("button", { name: "Thu gọn sidebar" }).click();
  const dashboard = nav.getByRole("link", { name: "Bảng điều khiển" });
  await expect(dashboard).toHaveAttribute("href", "/app");
  const doc = await page.evaluateHandle(() => document);
  await dashboard.click();
  await expect(page).toHaveURL(/\/app$/);
  await expect(current).toHaveAccessibleName("Bảng điều khiển");
  expect(await doc.evaluate((original) => original === document)).toBe(true);
  await page.reload();
  await expect(current).toHaveAccessibleName("Bảng điều khiển");
  await expect(page.getByRole("banner")).toHaveCSS("height", "64px");
});

test("S6.4b.2d drawer traps focus and restores Menu, route and desktop focus", async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await signIn(page);
  const menu = page.getByRole("button", { name: "Menu", exact: true });
  const dialog = page.getByRole("dialog", { name: "Menu" });
  const close = dialog.getByRole("button", { name: "Đóng menu" });
  await menu.click();
  await expect(dialog).toHaveCSS("transition-property", "none");
  await expect(close).toBeFocused();
  await expect(page.locator("body")).toHaveCSS("position", "fixed");
  await expect(page.locator("html")).toHaveCSS("overflow", "hidden");
  await page.keyboard.press("Shift+Tab");
  await expect(dialog.getByRole("link", { name: "Cài đặt" })).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(close).toBeFocused();
  for (const label of [
    "Bảng điều khiển",
    "Hồ sơ sinh",
    "Lá số của tôi",
    "Cài đặt",
  ]) {
    await page.keyboard.press("Tab");
    await expect(dialog.getByRole("link", { name: label })).toBeFocused();
  }
  await page.keyboard.press("Tab");
  await expect(close).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(menu).toBeFocused();
  await expect(dialog).toHaveCount(0);
  await expect(page.locator("body")).not.toHaveCSS("position", "fixed");
  await menu.click();
  await dialog.getByRole("link", { name: "Hồ sơ sinh" }).click();
  await expect(page).toHaveURL(/\/app\/profiles$/);
  await expect(page.locator('aside [aria-current="page"]')).toHaveAttribute(
    "href",
    "/app/profiles",
  );
  await expect(menu).toBeFocused();
  await menu.click();
  await expect(close).toBeFocused();
  await page.goBack();
  await expect(page).toHaveURL(/\/app$/);
  await expect(menu).toBeFocused();
  await menu.click();
  await expect(close).toBeFocused();
  await page.setViewportSize({ width: 1024, height: 768 });
  await expect(dialog).toHaveCount(0);
  await expect(page.locator('aside [aria-current="page"]')).toBeFocused();
  await expect(page.locator("html")).not.toHaveCSS("overflow", "hidden");
  await page.setViewportSize({ width: 320, height: 700 });
  await expect(menu).toHaveAttribute("aria-expanded", "false");
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await menu.click();
  await expect(close).toBeFocused();
  await expect(dialog).toHaveCSS("transition-duration", "0.32s");
  await close.click();
  await expect(menu).toBeFocused();
  await expect(page.locator('[role="dialog"]')).toHaveCount(0);
});
