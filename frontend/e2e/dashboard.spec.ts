import { expect, test, type Page } from "@playwright/test";

async function registerAndSignIn(page: Page) {
  const email = crypto.randomUUID() + "@example.test";
  const password = "ShellTest123!";
  await page.goto("/register");
  await page.getByLabel("Email", { exact: true }).fill(email);
  await page.getByLabel("Mật khẩu", { exact: true }).fill(password);
  await page.getByLabel("Xác nhận mật khẩu", { exact: true }).fill(password);
  await page.getByRole("button", { name: "Đăng ký" }).click();
  await page.waitForURL("**/login");
  await page.getByLabel("Email", { exact: true }).fill(email);
  await page.getByLabel("Mật khẩu", { exact: true }).fill(password);
  await page.getByRole("button", { name: "Đăng nhập" }).click();
  await page.waitForURL("**/app");
}

test("W02: private lists, real profile creation and deletion on a warm Dashboard", async ({
  page,
}) => {
  const record = (...values: unknown[]) =>
    test.info().annotations.push({
      type: "network",
      description: JSON.stringify(values),
    });
  const requests: string[] = [];
  let refreshes = 0;
  page.on("request", (request) => {
    const url = new URL(request.url());
    if (url.pathname === "/api/v1/auth/refresh") refreshes++;
    if (
      request.method() === "GET" &&
      ["/api/v1/charts", "/api/v1/birth-profiles"].includes(url.pathname)
    )
      requests.push(url.pathname + url.search);
  });
  await page.goto("/app");
  await expect(page).toHaveURL(/\/login/);
  expect(requests).toHaveLength(0);
  record("anonymous: lists=0, bootstrap=" + refreshes);

  await registerAndSignIn(page);
  const main = page.getByRole("main");
  const create = main.getByRole("link", { name: "Tạo hồ sơ sinh" });
  await expect(create).toBeVisible();
  expect(requests).toHaveLength(2);
  record("cold", requests, "bootstrap (including register)=" + refreshes);
  await create.click();
  await page.getByLabel("Họ và tên *").fill("Hồ sơ kiểm thử");
  await page.getByRole("button", { name: "Tiếp tục" }).click();
  await page.getByLabel("Ngày sinh *").fill("2000-01-01");
  await page.getByLabel("Giờ sinh *").fill("12:00");
  // Only the external place autocomplete is stubbed.
  await page.route("**/api/v1/locations/search**", (route) =>
    route.fulfill({
      json: [
        {
          placeName: "Đà Nẵng, Việt Nam",
          latitude: 16.0544,
          longitude: 108.2022,
          historicalTimezoneId: "Asia/Ho_Chi_Minh",
        },
      ],
    }),
  );
  await page.getByRole("combobox", { name: "Nơi sinh" }).fill("Đà Nẵng");
  await page.getByRole("option").first().click();
  await page.getByRole("button", { name: "Hoàn tất" }).click();
  await page.waitForURL("**/app/profiles");
  await expect(main.getByText("Hồ sơ kiểm thử", { exact: true })).toBeVisible();

  const dashboard = page.getByRole("link", { name: "Bảng điều khiển" });
  requests.length = 0;
  await dashboard.click();
  await expect(main.getByText("Hồ sơ kiểm thử", { exact: true })).toBeVisible();
  await expect(
    main.getByRole("link", { name: "Chọn hồ sơ để tính lá số" }),
  ).toBeVisible();
  await expect(main).not.toContainText(/2000|12:00|Asia\/Ho_Chi_Minh/);
  expect(requests.length).toBeLessThanOrEqual(2);
  record("warm after create", requests);

  await main.getByRole("link", { name: "Hồ sơ sinh", exact: true }).click();
  await main
    .getByRole("button", { name: "Xóa hồ sơ Hồ sơ kiểm thử", exact: true })
    .click();
  await page
    .getByRole("dialog")
    .getByRole("button", { name: "Xóa", exact: true })
    .click();
  await expect(main.getByText("Bạn chưa có hồ sơ sinh nào")).toBeVisible();
  requests.length = 0;
  await dashboard.click();
  await expect(create).toBeVisible();
  await expect(main).not.toContainText("Hồ sơ kiểm thử");
  record("warm after delete", requests);
});
