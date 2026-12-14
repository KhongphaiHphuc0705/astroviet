import { randomUUID } from "node:crypto";

import { expect, test } from "@playwright/test";

test("preview requires both affirmative choices before submitting registration", async ({
  page,
}) => {
  test.skip(
    process.env.VITE_REGISTRATION_CONSENT_PREVIEW !== "true",
    "Requires the coordinated consent preview",
  );
  await page.goto("/register");
  await page
    .getByLabel("Email", { exact: true })
    .fill(`consent-${randomUUID()}@example.test`);
  await page.getByLabel("Mật khẩu", { exact: true }).fill("Password123!");
  await page
    .getByLabel("Xác nhận mật khẩu", { exact: true })
    .fill("Password123!");
  const terms = page.getByRole("checkbox", { name: /chấp nhận Điều khoản/ });
  const birth = page.getByRole("checkbox", {
    name: /đồng ý xử lý dữ liệu sinh/,
  });
  await expect(terms).not.toBeChecked();
  await expect(birth).not.toBeChecked();
  await page.getByRole("button", { name: "Đăng ký" }).click();
  await expect(page.getByText("Cần chấp nhận Điều khoản.")).toBeVisible();
  await expect(
    page.getByText("Cần xác nhận lựa chọn xử lý dữ liệu sinh."),
  ).toBeVisible();
  await terms.check();
  await birth.check();
  const response = page.waitForResponse(
    (res) =>
      new URL(res.url()).pathname === "/api/v1/auth/register" &&
      res.request().method() === "POST",
  );
  await page.getByRole("button", { name: "Đăng ký" }).click();
  expect((await response).status()).toBe(201);
  await expect(page).toHaveURL(/\/login$/);
});
