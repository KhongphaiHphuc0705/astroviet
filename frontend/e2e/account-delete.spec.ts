import { randomUUID } from "node:crypto";

import { expect, test } from "@playwright/test";

test("deletes the current account and rejects login and refresh with its old credentials", async ({
  page,
}, testInfo) => {
  const email = `delete-${randomUUID()}@example.test`;
  const password = "DeleteAccount123!";

  await page.goto("/register");
  await page.getByLabel("Email", { exact: true }).fill(email);
  await page.getByLabel("Mật khẩu", { exact: true }).fill(password);
  await page.getByLabel("Xác nhận mật khẩu", { exact: true }).fill(password);
  await page.getByRole("button", { name: "Đăng ký" }).click();
  await expect(page).toHaveURL(/\/login$/);
  await page.getByLabel("Email", { exact: true }).fill(email);
  await page.getByLabel("Mật khẩu", { exact: true }).fill(password);
  const loginResponse = page.waitForResponse(
    (response) =>
      new URL(response.url()).pathname === "/api/v1/auth/login" &&
      response.request().method() === "POST",
  );
  await page.getByRole("button", { name: "Đăng nhập" }).click();
  const login = await loginResponse;
  expect(login.status()).toBe(200);
  const { refreshToken } = (await login.json()) as { refreshToken: string };
  expect(refreshToken).toBeTruthy();
  await expect(page).toHaveURL(/\/app$/);

  await page.getByRole("banner").getByRole("link", { name: "Cài đặt" }).click();
  await expect(page).toHaveURL(/\/app\/settings$/);
  await page
    .getByRole("button", { name: "Xoá tài khoản", exact: true })
    .click();
  const form = page.getByRole("form", { name: "Xoá tài khoản" });
  const passwordInput = form.getByLabel(/Mật khẩu hiện tại/);
  const submit = form.getByRole("button", { name: "Xoá tài khoản vĩnh viễn" });
  await expect(passwordInput).toBeFocused();
  await page.screenshot({
    path: testInfo.outputPath("account-delete-confirmation.png"),
  });
  await passwordInput.fill("WrongPassword123!");
  await form.getByRole("checkbox").check();
  await submit.click();
  await expect(form.getByText("Mật khẩu hiện tại không đúng.")).toBeVisible();
  await expect(page).toHaveURL(/\/app\/settings$/);

  await passwordInput.fill(password);
  await submit.click();
  await expect(page).toHaveURL(/\/login$/);
  await expect(page.getByText("Tài khoản đã được xoá")).toBeVisible();

  const api = new URL(login.url());
  const cookies = await page
    .context()
    .cookies(new URL("/api/v1/auth/refresh", api).href);
  expect(cookies.some(({ name }) => name === "refreshToken")).toBe(false);
  const refresh = await page.request.post(
    new URL("/api/v1/auth/refresh", api).href,
    { data: { refreshToken } },
  );
  expect(refresh.status()).toBe(401);
  expect(await refresh.json()).toMatchObject({ errorCode: "UNAUTHORIZED" });

  await page.getByLabel("Email", { exact: true }).fill(email);
  await page.getByLabel("Mật khẩu", { exact: true }).fill(password);
  await page.getByRole("button", { name: "Đăng nhập" }).click();
  await expect(page.getByRole("alert")).toHaveText(
    "Email hoặc mật khẩu không đúng.",
  );

  await page.goto("/app/settings");
  await expect(page).toHaveURL(/\/login\?redirect=/);
});
