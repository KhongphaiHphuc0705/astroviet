import { expect, test } from "@playwright/test";

for (const authenticated of [false, true]) {
  test(`opens both legal drafts directly with an ${authenticated ? "active" : "absent"} session`, async ({
    page,
  }) => {
    await page.route("**/api/v1/auth/refresh", async (route) => {
      if (authenticated) {
        await route.fulfill({
          json: {
            accessToken: "legal-e2e-access-token",
            refreshToken: "legal-e2e-refresh-token",
            expiresIn: 900,
            user: {
              id: "legal-test-user",
              email: "legal-test@example.test",
              displayName: "Legal test",
              role: "user",
              createdAt: "2026-12-10T00:00:00.000Z",
            },
          },
        });
        return;
      }
      await route.fulfill({
        status: 400,
        json: { errorCode: "MALFORMED_REQUEST" },
      });
    });

    for (const [path, title] of [
      ["/privacy", "Chính sách riêng tư"],
      ["/terms", "Điều khoản sử dụng"],
    ] as const) {
      await page.goto(path, { waitUntil: "domcontentloaded" });
      await expect(page).toHaveURL(new RegExp(`${path}$`));
      await expect(
        page.getByRole("heading", { level: 1, name: title }),
      ).toBeVisible();
      await expect(page.getByText("Bản nháp chờ duyệt pháp lý.")).toBeVisible();
      const mainNav = page.getByRole("navigation", {
        name: "Điều hướng chính",
      });
      await expect(
        mainNav.getByRole("link", {
          name: authenticated ? "Vào ứng dụng" : "Đăng nhập",
        }),
      ).toBeVisible();
    }
  });
}

test("S6.4b.9: verifies W14/W15 corner arcs clearance, zero overflow at 320px, and W16 404 typography scale", async ({
  page,
}) => {
  await page.route("**/api/v1/auth/refresh", async (route) => {
    await route.fulfill({
      status: 400,
      json: { errorCode: "MALFORMED_REQUEST" },
    });
  });

  for (const legalPath of ["/privacy", "/terms"]) {
    await page.setViewportSize({ width: 1440, height: 1000 });
    await page.goto(legalPath, { waitUntil: "domcontentloaded" });
    const arcs = page.getByTestId("viewport-corner-arcs");
    await expect(arcs).toBeVisible();
    const clearance = await page.evaluate(() => {
      const art = document.querySelector("article");
      const svgs = Array.from(
        document.querySelectorAll('[data-testid="viewport-corner-arcs"] svg'),
      );
      if (!art || svgs.length !== 2) return null;
      const a = art.getBoundingClientRect();
      const tr = svgs[0]!.getBoundingClientRect();
      const bl = svgs[1]!.getBoundingClientRect();
      return {
        rightClearance: Math.round(tr.left - a.right),
        leftClearance: Math.round(a.left - bl.right),
        overflowX: document.documentElement.scrollWidth > window.innerWidth,
      };
    });
    expect(clearance).not.toBeNull();
    expect(clearance!.rightClearance).toBeGreaterThanOrEqual(32);
    expect(clearance!.leftClearance).toBeGreaterThanOrEqual(32);
    expect(clearance!.overflowX).toBe(false);

    for (const width of [375, 320]) {
      await page.setViewportSize({ width, height: 812 });
      await expect(arcs).toBeHidden();
      const overflowX = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth,
      );
      expect(overflowX).toBe(false);
    }
  }

  // W16 404 desktop (72/80) -> mobile (48/56) & static arcs
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto("/route-khong-ton-tai-9b", { waitUntil: "domcontentloaded" });
  await expect(
    page.getByRole("heading", { level: 1, name: "404" }),
  ).toBeVisible();
  const w16Desktop = await page.evaluate(() => {
    const h1 = document.querySelector("h1");
    const p = document.querySelector("main p");
    const arcs = document.querySelector('[data-testid="viewport-corner-arcs"]');
    return {
      h1Size: h1 ? window.getComputedStyle(h1).fontSize : null,
      h1Line: h1 ? window.getComputedStyle(h1).lineHeight : null,
      pSize: p ? window.getComputedStyle(p).fontSize : null,
      pLine: p ? window.getComputedStyle(p).lineHeight : null,
      arcsAnimated: arcs?.getAttribute("data-animated"),
      overflowX: document.documentElement.scrollWidth > window.innerWidth,
    };
  });
  expect(w16Desktop).toEqual({
    h1Size: "72px",
    h1Line: "80px",
    pSize: "20px",
    pLine: "30px",
    arcsAnimated: "false",
    overflowX: false,
  });

  await page.setViewportSize({ width: 320, height: 700 });
  const w16Mobile = await page.evaluate(() => {
    const h1 = document.querySelector("h1");
    const p = document.querySelector("main p");
    const arcs = document.querySelector('[data-testid="viewport-corner-arcs"]');
    return {
      h1Size: h1 ? window.getComputedStyle(h1).fontSize : null,
      h1Line: h1 ? window.getComputedStyle(h1).lineHeight : null,
      pSize: p ? window.getComputedStyle(p).fontSize : null,
      pLine: p ? window.getComputedStyle(p).lineHeight : null,
      arcsHidden: arcs
        ? window.getComputedStyle(arcs).display === "none"
        : false,
      overflowX: document.documentElement.scrollWidth > window.innerWidth,
    };
  });
  expect(w16Mobile).toEqual({
    h1Size: "48px",
    h1Line: "56px",
    pSize: "18px",
    pLine: "27px",
    arcsHidden: true,
    overflowX: false,
  });
});
