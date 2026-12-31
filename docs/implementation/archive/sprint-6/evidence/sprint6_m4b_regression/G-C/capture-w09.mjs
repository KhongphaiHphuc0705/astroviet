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
const chartNoHouses = JSON.parse(
  fs.readFileSync(
    path.join(frontendRoot, "e2e/fixtures/chartNoHouses.json"),
    "utf8",
  ),
);

const SOURCE_SHA = process.env.SOURCE_SHA || "fcc7fc3";
const BASE_URL = process.env.BASE_URL || "http://localhost:4173";
const ORIGINALS_DIR = path.join(__dirname, "originals");
fs.mkdirSync(ORIGINALS_DIR, { recursive: true });

async function setupAuth(page) {
  await page.route("**/api/v1/auth/refresh", async (route) => {
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({
        accessToken: "mock-gc-token",
        refreshToken: "mock-gc-refresh",
        expiresIn: 3600,
        user: {
          id: "usr-gc-tester",
          email: "gc-tester@example.com",
          displayName: "Người dùng mẫu",
          role: "user",
          createdAt: "2026-01-01T00:00:00Z",
        },
      }),
    });
  });
}

async function setupChartRoute(page, mode, chartData = chartFull) {
  await page.unroute("**/api/v1/charts/**");
  await page.route("**/api/v1/charts/**", async (route) => {
    if (mode === "404") {
      await route.fulfill({
        status: 404,
        contentType: "application/json",
        body: JSON.stringify({
          errorCode: "RESOURCE_NOT_FOUND",
          message: "Chart not found",
        }),
      });
      return;
    }
    if (mode === "error") {
      await route.fulfill({
        status: 500,
        contentType: "application/json",
        body: JSON.stringify({
          errorCode: "INTERNAL_SERVER_ERROR",
          message: "Synthetic server error",
        }),
      });
      return;
    }
    if (mode === "skeleton") {
      await new Promise((r) => setTimeout(r, 20000));
      await route.abort();
      return;
    }
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify(chartData),
    });
  });
}

function sha256(buf) {
  return crypto.createHash("sha256").update(buf).digest("hex").toUpperCase();
}

function csvEscape(v) {
  const s = String(v ?? "");
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

async function main() {
  const browser = await chromium.launch();
  const manifestRows = [];
  const geometryRows = [];

  async function capture({
    state,
    step = "0",
    theme,
    width,
    height,
    fixture,
    fullPage = true,
    routeMode = "ready",
    chartData = chartFull,
    afterLoad,
  }) {
    const context = await browser.newContext({
      viewport: { width, height },
      locale: "vi-VN",
      timezoneId: "Asia/Ho_Chi_Minh",
      reducedMotion: "reduce",
      deviceScaleFactor: 1,
    });
    const page = await context.newPage();
    await page.addInitScript((t) => {
      try {
        window.localStorage.setItem("astroviet-theme", t);
      } catch {}
      document.documentElement.setAttribute("data-theme", t);
    }, theme);
    await setupAuth(page);
    await setupChartRoute(page, routeMode, chartData);

    const chartId =
      routeMode === "404"
        ? "00000000-0000-4000-8000-000000000404"
        : chartData.id;
    await page.goto(`${BASE_URL}/app/charts/${chartId}`, {
      waitUntil: "domcontentloaded",
    });
    await page.evaluate(
      (t) => document.documentElement.setAttribute("data-theme", t),
      theme,
    );

    if (routeMode === "ready") {
      await page
        .getByTestId("chart-wheel")
        .waitFor({ state: "visible", timeout: 15000 });
    } else if (routeMode === "404") {
      await page
        .getByRole("heading", { name: /Không tìm thấy/i })
        .waitFor({ state: "visible", timeout: 15000 });
    } else if (routeMode === "error") {
      await page
        .getByRole("heading", { name: /Không thể tải lá số/i })
        .waitFor({ state: "visible", timeout: 15000 });
    } else if (routeMode === "skeleton") {
      await page
        .getByRole("status")
        .filter({ hasText: /Đang tải lá số/i })
        .waitFor({ state: "visible", timeout: 15000 });
    }

    await page.evaluate(() => document.fonts.ready);
    if (afterLoad) {
      await afterLoad(page);
    }
    await page.waitForTimeout(150);

    const filename = `m4b_after_viewer_${state}_${step}_${theme}_${width}.png`;
    const filePath = path.join(ORIGINALS_DIR, filename);
    const pngBuf = await page.screenshot({ path: filePath, fullPage });

    const metrics = await page.evaluate(() => {
      const wheelSection = document.getElementById("chart-section-wheel");
      const leftCol = document.querySelector(
        '[data-testid="chart-viewer-left-column"]',
      );
      const leftInner = leftCol?.firstElementChild;
      const interpTitle = document.getElementById("interpretation-panel-title");
      return {
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth,
        frameY: wheelSection
          ? Math.round(wheelSection.getBoundingClientRect().top)
          : "",
        interpHeadingY: interpTitle
          ? Math.round(interpTitle.getBoundingClientRect().top + window.scrollY)
          : "",
        twoColumn: leftCol?.getAttribute("data-two-column") ?? "",
        stickyActive: leftCol?.getAttribute("data-sticky-active") ?? "",
        leftHeight: leftInner
          ? Math.round(leftInner.getBoundingClientRect().height)
          : "",
        scrollY: Math.round(window.scrollY),
      };
    });

    const digest = sha256(pngBuf);
    manifestRows.push({
      task: "6b-6f",
      phase: "after",
      route: "viewer",
      state,
      step,
      theme,
      width,
      height,
      fixture,
      sha: SOURCE_SHA,
      path: `6b-6f/${filename}`,
      bytes: pngBuf.length,
      sha256: digest,
      scrollWidth: metrics.scrollWidth,
      innerWidth: metrics.innerWidth,
    });
    geometryRows.push({
      file: filename,
      state,
      theme,
      width,
      height,
      ...metrics,
    });

    await context.close();
  }

  for (const theme of ["light", "dark"]) {
    // 1. Level 1 & Level 3 full-page ready views (1440, 1024, 768, 375, 320)
    for (const [w, h] of [
      [1440, 1000],
      [1024, 768],
      [768, 1024],
      [375, 812],
      [320, 700],
    ]) {
      await capture({
        state: "ready",
        theme,
        width: w,
        height: h,
        fixture: "chartFull.json",
        fullPage: true,
      });
    }

    // 2. Level 2 error/loading states (404, error, skeleton) at 1440 & 375
    for (const [state, mode] of [
      ["404", "404"],
      ["error", "error"],
      ["skeleton", "skeleton"],
    ]) {
      for (const [w, h] of [
        [1440, 1000],
        [375, 812],
      ]) {
        await capture({
          state,
          theme,
          width: w,
          height: h,
          fixture: `synthetic_${mode}`,
          routeMode: mode,
          fullPage: true,
        });
      }
    }

    // 3. Sticky active scroll at 1440x1000 (scrolled to planets & aspects) — viewport shots
    await capture({
      state: "sticky_tables",
      step: "1",
      theme,
      width: 1440,
      height: 1000,
      fixture: "chartFull.json",
      fullPage: false,
      afterLoad: async (page) => {
        await page.evaluate(() => {
          const el = document.getElementById("chart-section-houses");
          el?.scrollIntoView({ behavior: "auto", block: "start" });
        });
      },
    });
    await capture({
      state: "sticky_aspects",
      step: "2",
      theme,
      width: 1440,
      height: 1000,
      fixture: "chartFull.json",
      fullPage: false,
      afterLoad: async (page) => {
        await page.evaluate(() => {
          const el = document.getElementById("chart-section-aspects");
          el?.scrollIntoView({ behavior: "auto", block: "start" });
        });
      },
    });

    // 4. Non-sticky left column when H_left > H_viewport - 112 (1440x900)
    await capture({
      state: "nonsticky_900",
      step: "0",
      theme,
      width: 1440,
      height: 900,
      fixture: "chartFull.json",
      fullPage: false,
      afterLoad: async (page) => {
        await page.evaluate(() => window.scrollTo(0, 320));
      },
    });

    // 5. Interpretation panel 2-column open Sun & 1-part open Ascendant at 1440x1000
    await capture({
      state: "interp_2col",
      step: "0",
      theme,
      width: 1440,
      height: 1000,
      fixture: "chartFull.json",
      fullPage: false,
      afterLoad: async (page) => {
        await page.evaluate(() => {
          document
            .getElementById("chart-section-interpretation")
            ?.scrollIntoView({ behavior: "auto", block: "start" });
        });
      },
    });
    await capture({
      state: "interp_1part",
      step: "0",
      theme,
      width: 1440,
      height: 1000,
      fixture: "chartFull.json",
      fullPage: false,
      afterLoad: async (page) => {
        const ascBtn = page.getByRole("button", { name: /^Cung Mọc/ });
        await ascBtn.click();
        await page.evaluate(() => {
          document
            .getElementById("angle:Ascendant")
            ?.scrollIntoView({ behavior: "auto", block: "center" });
        });
      },
    });

    // 6. 1280x1000 sidebar expanded (1-col + jump nav) vs collapsed (2-col sticky)
    await capture({
      state: "1280_expanded",
      step: "0",
      theme,
      width: 1280,
      height: 1000,
      fixture: "chartFull.json",
      fullPage: false,
    });
    await capture({
      state: "1280_collapsed",
      step: "0",
      theme,
      width: 1280,
      height: 1000,
      fixture: "chartFull.json",
      fullPage: false,
      afterLoad: async (page) => {
        await page.getByRole("button", { name: /Thu gọn/ }).click();
      },
    });

    // 7. Mobile 375x812 1-tap jump to Diễn giải
    await capture({
      state: "mobile_jump_interp",
      step: "0",
      theme,
      width: 375,
      height: 812,
      fixture: "chartFull.json",
      fullPage: false,
      afterLoad: async (page) => {
        await page
          .getByTestId("chart-section-nav")
          .getByRole("link", { name: "Diễn giải" })
          .click();
      },
    });

    // 8. No-houses chart (single-part items + HouseDataNotice) at 1440 & 375
    for (const [w, h] of [
      [1440, 1000],
      [375, 812],
    ]) {
      await capture({
        state: "nohouses",
        step: "0",
        theme,
        width: w,
        height: h,
        fixture: "chartNoHouses.json",
        chartData: chartNoHouses,
        fullPage: true,
      });
    }
  }

  await browser.close();

  // Write manifest.csv (UTF-8 LF)
  const manifestHeaders = [
    "task",
    "phase",
    "route",
    "state",
    "step",
    "theme",
    "width",
    "height",
    "fixture",
    "sha",
    "path",
    "bytes",
    "sha256",
    "scrollWidth",
    "innerWidth",
  ];
  const manifestCsv =
    [
      manifestHeaders.join(","),
      ...manifestRows.map((r) =>
        manifestHeaders.map((h) => csvEscape(r[h])).join(","),
      ),
    ].join("\n") + "\n";
  fs.writeFileSync(path.join(__dirname, "manifest.csv"), manifestCsv, "utf8");

  const geoHeaders = [
    "file",
    "state",
    "theme",
    "width",
    "height",
    "scrollWidth",
    "innerWidth",
    "frameY",
    "interpHeadingY",
    "twoColumn",
    "stickyActive",
    "leftHeight",
    "scrollY",
  ];
  const geoCsv =
    [
      geoHeaders.join(","),
      ...geometryRows.map((r) =>
        geoHeaders.map((h) => csvEscape(r[h])).join(","),
      ),
    ].join("\n") + "\n";
  fs.writeFileSync(path.join(__dirname, "geometry.csv"), geoCsv, "utf8");

  const totalBytes = manifestRows.reduce((acc, r) => acc + r.bytes, 0);
  const manifestSha = sha256(Buffer.from(manifestCsv, "utf8"));
  const overflows = manifestRows.filter((r) => r.scrollWidth > r.innerWidth);
  console.log(
    JSON.stringify(
      {
        captured: manifestRows.length,
        totalBytes,
        manifestSha256: manifestSha,
        overflowCount: overflows.length,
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
