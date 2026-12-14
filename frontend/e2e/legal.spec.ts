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
