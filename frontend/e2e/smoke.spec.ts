import { test, expect } from "@playwright/test";

test("renders landing page without coming soon placeholder", async ({
  page,
}) => {
  await page.goto("/");

  await expect(
    page.getByRole("heading", {
      level: 1,
      name: "Khám phá bản đồ sao phương Tây của bạn",
    }),
  ).toBeVisible();
  await expect(page.locator("text=Coming soon")).toHaveCount(0);
});

test("renders style guide", async ({ page }) => {
  await page.goto("/dev/style-guide");
  const heading = page.getByRole("heading", {
    name: "M3/M4 Verification",
    level: 1,
  });
  await expect(heading).toBeVisible();
});
