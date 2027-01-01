import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const repoRoot = path.resolve(__dirname, "../../../../../../..");
const frontendRoot = path.join(repoRoot, "frontend");
const require = createRequire(path.join(frontendRoot, "package.json"));
const { chromium } = require("@playwright/test");

const chartFull = JSON.parse(
  fs.readFileSync(
    path.join(frontendRoot, "e2e/fixtures/chartFull.json"),
    "utf8",
  ),
);

const SOURCE_SHA = process.env.SOURCE_SHA || "6e2b915";
const BASE_URL = process.env.BASE_URL || "http://localhost:4173";
const ORIGINALS_DIR = path.join(__dirname, "originals");
fs.mkdirSync(ORIGINALS_DIR, { recursive: true });

function sha256(buf) {
  return crypto.createHash("sha256").update(buf).digest("hex").toUpperCase();
}

function csvEscape(v) {
  const s = String(v ?? "");
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

const INITIAL_PROFILES = [
  {
    id: "11111111-1111-4111-8111-111111111111",
    userId: "usr-ge-sample",
    label: "Nguyễn Thị Minh Châu — Hồ sơ kiểm thử tên dài có đầy đủ dấu tiếng Việt",
    fullName: "Nguyễn Thị Minh Châu",
    birthDate: "1995-05-12",
    birthTime: "14:30",
    isBirthTimeKnown: true,
    placeName: "Đà Nẵng, Việt Nam",
    latitude: 16.0678,
    longitude: 108.2208,
    historicalTimezoneId: "Asia/Ho_Chi_Minh",
    warnings: [],
    createdAt: "2026-12-20T08:00:00.000Z",
    updatedAt: "2026-12-20T08:00:00.000Z",
  },
  {
    id: "22222222-2222-4222-8222-222222222222",
    userId: "usr-ge-sample",
    label: "Hồ sơ thử chưa rõ giờ sinh",
    fullName: "Trần Gia Huy",
    birthDate: "1998-11-03",
    birthTime: null,
    isBirthTimeKnown: false,
    placeName: "Hà Nội, Việt Nam",
    latitude: 21.0285,
    longitude: 105.8542,
    historicalTimezoneId: "Asia/Ho_Chi_Minh",
    warnings: [],
    createdAt: "2026-12-21T09:15:00.000Z",
    updatedAt: "2026-12-21T09:15:00.000Z",
  },
  {
    id: "33333333-3333-4333-8333-333333333333",
    userId: "usr-ge-sample",
    label: "Hồ sơ dùng một lần để xoá",
    fullName: "Lê Minh Quân",
    birthDate: "2001-02-18",
    birthTime: "07:45",
    isBirthTimeKnown: true,
    placeName: "Thành phố Hồ Chí Minh, Việt Nam",
    latitude: 10.8231,
    longitude: 106.6297,
    historicalTimezoneId: "Asia/Ho_Chi_Minh",
    warnings: [],
    createdAt: "2026-12-22T10:30:00.000Z",
    updatedAt: "2026-12-22T10:30:00.000Z",
  },
];

const EXTRA_PROFILES = Array.from({ length: 8 }, (_, idx) => ({
  id: `44444444-4444-4444-8444-44444444440${idx + 1}`,
  userId: "usr-ge-sample",
  label: `Hồ sơ mẫu bổ sung ${idx + 4}`,
  fullName: `Người mẫu ${idx + 4}`,
  birthDate: "1996-07-10",
  birthTime: "09:00",
  isBirthTimeKnown: true,
  placeName: "Huế, Việt Nam",
  latitude: 16.4637,
  longitude: 107.5909,
  historicalTimezoneId: "Asia/Ho_Chi_Minh",
  warnings: [],
  createdAt: `2026-12-${String(10 + idx).padStart(2, "0")}T07:00:00.000Z`,
  updatedAt: `2026-12-${String(10 + idx).padStart(2, "0")}T07:00:00.000Z`,
}));

const LOCATION_SUGGESTIONS = [
  {
    placeName: "Đà Nẵng, Việt Nam",
    latitude: 16.0678,
    longitude: 108.2208,
    historicalTimezoneId: "Asia/Ho_Chi_Minh",
  },
  {
    placeName: "Đà Lạt, Lâm Đồng, Việt Nam",
    latitude: 11.9404,
    longitude: 108.4583,
    historicalTimezoneId: "Asia/Ho_Chi_Minh",
  },
];

const CHARTS_ITEMS = [
  {
    id: chartFull.id,
    birthProfileId: INITIAL_PROFILES[0].id,
    houseSystem: "placidus",
    calculatedAt: "2026-12-27T14:47:00.000Z",
  },
  {
    id: "55555555-5555-4555-8555-555555555555",
    birthProfileId: INITIAL_PROFILES[1].id,
    houseSystem: "whole_sign",
    calculatedAt: "2026-12-28T09:12:00.000Z",
  },
  ...Array.from({ length: 11 }, (_, idx) => ({
    id: `66666666-6666-4666-8666-6666666666${String(idx + 1).padStart(2, "0")}`,
    birthProfileId: INITIAL_PROFILES[0].id,
    houseSystem: idx % 2 === 0 ? "placidus" : "whole_sign",
    calculatedAt: `2026-12-${String(10 + idx).padStart(2, "0")}T11:00:00.000Z`,
  })),
];

async function setupRoutes(page, state) {
  await page.route("**/api/v1/auth/refresh", async (route) => {
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({
        accessToken: "mock-ge-token",
        refreshToken: "mock-ge-refresh",
        expiresIn: 3600,
        user: {
          id: "usr-ge-sample",
          email: "sample-qa@example.test",
          displayName: "Người dùng mẫu",
          role: "user",
          createdAt: "2026-01-01T00:00:00.000Z",
        },
      }),
    });
  });

  await page.route("**/api/v1/locations/search**", async (route) => {
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify(LOCATION_SUGGESTIONS),
    });
  });

  await page.route("**/api/v1/birth-profiles**", async (route) => {
    const req = route.request();
    const url = new URL(req.url());
    const method = req.method();
    const segments = url.pathname.split("/").filter(Boolean);
    const maybeId = segments[segments.length - 1];

    if (method === "GET" && maybeId === "birth-profiles") {
      const pageNum = Number(url.searchParams.get("page") || "1");
      const pageSize = Number(url.searchParams.get("pageSize") || "10");
      const start = (pageNum - 1) * pageSize;
      const items = state.profiles.slice(start, start + pageSize);
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({
          items,
          total: state.profiles.length,
          page: pageNum,
          pageSize,
        }),
      });
      return;
    }

    if (method === "GET" && maybeId !== "birth-profiles") {
      const found = state.profiles.find((p) => p.id === maybeId);
      await route.fulfill({
        status: found ? 200 : 404,
        contentType: "application/json",
        body: JSON.stringify(
          found ?? { errorCode: "RESOURCE_NOT_FOUND", message: "Not found" },
        ),
      });
      return;
    }

    if (method === "DELETE") {
      state.profiles = state.profiles.filter((p) => p.id !== maybeId);
      await route.fulfill({ status: 204, body: "" });
      return;
    }

    if (method === "POST") {
      const body = req.postDataJSON();
      const created = {
        id: "77777777-7777-4777-8777-777777777777",
        userId: "usr-ge-sample",
        label: body.label || "Hồ sơ mới",
        fullName: body.fullName ?? null,
        birthDate: body.birthDate,
        birthTime: body.birthTime ?? null,
        isBirthTimeKnown: Boolean(body.isBirthTimeKnown),
        placeName: body.birthLocation?.placeName || "Đà Nẵng, Việt Nam",
        latitude: body.birthLocation?.latitude ?? 16.0678,
        longitude: body.birthLocation?.longitude ?? 108.2208,
        historicalTimezoneId:
          body.birthLocation?.historicalTimezoneId || "Asia/Ho_Chi_Minh",
        warnings: [],
        createdAt: "2027-01-01T09:00:00.000Z",
        updatedAt: "2027-01-01T09:00:00.000Z",
      };
      state.profiles = [created, ...state.profiles];
      await route.fulfill({
        status: 201,
        contentType: "application/json",
        body: JSON.stringify(created),
      });
      return;
    }

    if (method === "PATCH") {
      const body = req.postDataJSON();
      state.profiles = state.profiles.map((p) =>
        p.id === maybeId
          ? {
              ...p,
              ...body,
              ...(body.birthLocation
                ? {
                    placeName: body.birthLocation.placeName,
                    latitude: body.birthLocation.latitude,
                    longitude: body.birthLocation.longitude,
                    historicalTimezoneId:
                      body.birthLocation.historicalTimezoneId,
                  }
                : {}),
              updatedAt: "2027-01-01T09:05:00.000Z",
            }
          : p,
      );
      const updated = state.profiles.find((p) => p.id === maybeId);
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify(updated),
      });
      return;
    }

    await route.continue();
  });

  await page.route("**/api/v1/charts**", async (route) => {
    const req = route.request();
    const url = new URL(req.url());
    const segments = url.pathname.split("/").filter(Boolean);
    const maybeId = segments[segments.length - 1];

    if (req.method() === "GET" && maybeId === "charts") {
      const pageNum = Number(url.searchParams.get("page") || "1");
      const pageSize = Number(url.searchParams.get("pageSize") || "12");
      const start = (pageNum - 1) * pageSize;
      const items = CHARTS_ITEMS.slice(start, start + pageSize);
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({
          items,
          total: CHARTS_ITEMS.length,
          page: pageNum,
          pageSize,
        }),
      });
      return;
    }

    await route.fulfill({
      status: req.method() === "POST" ? 201 : 200,
      contentType: "application/json",
      body: JSON.stringify(chartFull),
    });
  });
}

async function main() {
  const browser = await chromium.launch();
  const manifestRows = [];

  const modes = [
    { theme: "light", zoom: 100, width: 1440, height: 1000, dpr: 1 },
    { theme: "light", zoom: 200, width: 720, height: 500, dpr: 2 },
    { theme: "dark", zoom: 100, width: 1440, height: 1000, dpr: 1 },
    { theme: "dark", zoom: 200, width: 720, height: 500, dpr: 2 },
  ];

  async function runCase(caseId, screenCode, mode, fn, { fullPage = true } = {}) {
    const state = {
      profiles: [...INITIAL_PROFILES, ...EXTRA_PROFILES],
    };
    const context = await browser.newContext({
      viewport: { width: mode.width, height: mode.height },
      deviceScaleFactor: mode.dpr,
      locale: "vi-VN",
      timezoneId: "Asia/Ho_Chi_Minh",
      reducedMotion: "reduce",
      colorScheme: mode.theme,
    });
    const page = await context.newPage();
    await page.addInitScript((t) => {
      try {
        window.localStorage.setItem(
          "astroviet-theme-preference",
          JSON.stringify({ state: { preference: t }, version: 0 }),
        );
      } catch {}
      document.documentElement.setAttribute("data-theme", t);
    }, mode.theme);
    await setupRoutes(page, state);

    await fn(page, state);
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(180);

    const filename = `${caseId}-${mode.theme}-${mode.zoom}.png`;
    const filePath = path.join(ORIGINALS_DIR, filename);
    const pngBuf = await page.screenshot({ path: filePath, fullPage });

    const dims = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
      innerHeight: window.innerHeight,
    }));

    manifestRows.push({
      caseId,
      screen: screenCode,
      theme: mode.theme,
      zoom: `${mode.zoom}%`,
      cssWidth: mode.width,
      cssHeight: mode.height,
      dpr: mode.dpr,
      sha: SOURCE_SHA,
      path: `P0.1/${filename}`,
      bytes: pngBuf.length,
      sha256: sha256(pngBuf),
      scrollWidth: dims.scrollWidth,
      innerWidth: dims.innerWidth,
      overflow: dims.scrollWidth > dims.innerWidth,
    });

    await context.close();
  }

  for (const mode of modes) {
    // 01A W03 — Hồ sơ sinh list with long Vietnamese name, pagination, focus ring on action
    await runCase("01A", "W03", mode, async (page) => {
      await page.goto(`${BASE_URL}/app/profiles`, { waitUntil: "domcontentloaded" });
      await page
        .getByRole("heading", { name: "Hồ sơ sinh của tôi" })
        .waitFor({ state: "visible", timeout: 15000 });
      const firstCalcBtn = page
        .getByRole("button", { name: /Tính lá số/i })
        .first();
      await firstCalcBtn.waitFor({ state: "visible", timeout: 15000 });
      await firstCalcBtn.focus();
    });

    // 01B W04 — Tạo hồ sơ Bước 1: blank submit validation error + focus + known birth time toggle
    await runCase("01B", "W04", mode, async (page) => {
      await page.goto(`${BASE_URL}/app/profiles/new`, {
        waitUntil: "domcontentloaded",
      });
      await page
        .getByRole("button", { name: /Tiếp tục/i })
        .waitFor({ state: "visible", timeout: 15000 });
      await page.getByRole("button", { name: /Tiếp tục/i }).click();
      await page.waitForTimeout(150);
    });

    // 01C W04 — Tạo hồ sơ Bước 2: date/time + location search suggestions + timezone + Quay lại / Hoàn tất
    await runCase("01C", "W04", mode, async (page) => {
      await page.goto(`${BASE_URL}/app/profiles/new`, {
        waitUntil: "domcontentloaded",
      });
      const nameInput = page.getByLabel("Họ và tên *");
      await nameInput.waitFor({ state: "visible", timeout: 15000 });
      await nameInput.fill("Hồ sơ tạo mới mẫu");
      await page.getByRole("button", { name: "Tiếp tục" }).click();

      const dateInput = page.getByLabel("Ngày sinh *");
      await dateInput.waitFor({ state: "visible", timeout: 15000 });
      await dateInput.fill("1995-05-12");
      const timeInput = page.getByLabel("Giờ sinh *");
      if (await timeInput.isVisible()) {
        await timeInput.fill("14:30");
      }
      const locInput = page.getByRole("combobox", { name: "Nơi sinh" });
      await locInput.fill("Đà Nẵng");
      await page.getByRole("option").first().waitFor({
        state: "visible",
        timeout: 10000,
      });
      await page.keyboard.press("ArrowDown");
      await page.keyboard.press("Enter");
      await page.waitForTimeout(150);
    });

    // 01D W05 — Sửa hồ sơ Bước 1 pre-filled
    await runCase("01D", "W05", mode, async (page) => {
      await page.goto(
        `${BASE_URL}/app/profiles/${INITIAL_PROFILES[0].id}/edit`,
        { waitUntil: "domcontentloaded" },
      );
      const nameInput = page.getByLabel("Họ và tên *");
      await nameInput.waitFor({ state: "visible", timeout: 15000 });
      await nameInput.focus();
    });

    // 01E W06 — Tính lá số dialog open on unknown-birth-time profile (with notice + Placidus/Whole Sign)
    await runCase(
      "01E",
      "W06",
      mode,
      async (page) => {
        await page.goto(`${BASE_URL}/app/profiles`, {
          waitUntil: "domcontentloaded",
        });
        const unknownRowCalc = page
          .getByRole("button", { name: /Tính lá số cho hồ sơ/i })
          .nth(1);
        await unknownRowCalc.waitFor({ state: "visible", timeout: 15000 });
        await unknownRowCalc.click();
        await page
          .getByRole("dialog")
          .waitFor({ state: "visible", timeout: 10000 });
      },
      { fullPage: false },
    );

    // 01F W07 — Xóa hồ sơ dialog open (focus on Hủy button)
    await runCase(
      "01F",
      "W07",
      mode,
      async (page) => {
        await page.goto(`${BASE_URL}/app/profiles`, {
          waitUntil: "domcontentloaded",
        });
        const delBtn = page
          .getByRole("button", { name: /^Xóa hồ sơ/i })
          .nth(2);
        await delBtn.waitFor({ state: "visible", timeout: 15000 });
        await delBtn.click();
        const dialog = page.getByRole("dialog");
        await dialog.waitFor({ state: "visible", timeout: 10000 });
      },
      { fullPage: false },
    );

    // 01G W07 — After confirming deletion of disposable profile (row removed, focus restored)
    await runCase("01G", "W07", mode, async (page) => {
      await page.goto(`${BASE_URL}/app/profiles`, {
        waitUntil: "domcontentloaded",
      });
      const delBtn = page
        .getByRole("button", { name: /^Xóa hồ sơ/i })
        .nth(2);
      await delBtn.waitFor({ state: "visible", timeout: 15000 });
      await delBtn.click();
      const dialog = page.getByRole("dialog");
      await dialog.waitFor({ state: "visible", timeout: 10000 });
      await dialog.getByRole("button", { name: "Xóa", exact: true }).click();
      await dialog.waitFor({ state: "hidden", timeout: 10000 });
      await page.waitForTimeout(200);
    });

    // 01H W08 — Lá số của tôi list with house badge, timestamp, pagination, focus on Xem lá số
    await runCase("01H", "W08", mode, async (page) => {
      await page.goto(`${BASE_URL}/app/charts`, {
        waitUntil: "domcontentloaded",
      });
      await page
        .getByRole("heading", { name: "Lá số của tôi" })
        .waitFor({ state: "visible", timeout: 15000 });
      const firstView = page.getByRole("link", { name: /Xem lá số/i }).first();
      await firstView.waitFor({ state: "visible", timeout: 15000 });
      await firstView.focus();
    });
  }

  await browser.close();

  const headers = [
    "caseId",
    "screen",
    "theme",
    "zoom",
    "cssWidth",
    "cssHeight",
    "dpr",
    "sha",
    "path",
    "bytes",
    "sha256",
    "scrollWidth",
    "innerWidth",
    "overflow",
  ];
  const csv =
    [
      headers.join(","),
      ...manifestRows.map((r) => headers.map((h) => csvEscape(r[h])).join(",")),
    ].join("\n") + "\n";
  fs.writeFileSync(path.join(__dirname, "manifest.csv"), csv, "utf8");

  console.log(
    JSON.stringify(
      {
        captured: manifestRows.length,
        totalBytes: manifestRows.reduce((a, r) => a + r.bytes, 0),
        manifestSha256: sha256(Buffer.from(csv, "utf8")),
        overflowCount: manifestRows.filter((r) => r.overflow).length,
      },
      null,
      2,
    ),
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
