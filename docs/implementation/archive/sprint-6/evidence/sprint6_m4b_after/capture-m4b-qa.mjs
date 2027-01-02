import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const repoRoot = path.resolve(__dirname, "../../../../../..");
const frontendRoot = path.join(repoRoot, "frontend");
const require = createRequire(path.join(frontendRoot, "package.json"));
const { chromium } = require("@playwright/test");
const axePath = require.resolve("axe-core/axe.min.js");

const chartFull = JSON.parse(
  fs.readFileSync(
    path.join(frontendRoot, "e2e/fixtures/chartFull.json"),
    "utf8",
  ),
);

const SOURCE_SHA = process.env.SOURCE_SHA || "working-tree";
const BASE_URL = process.env.BASE_URL || "http://localhost:4173";
const ORIGINALS_DIR = path.join(__dirname, "originals");
const A11Y_DIR = path.resolve(__dirname, "../sprint6_m4b_accessibility");
fs.mkdirSync(ORIGINALS_DIR, { recursive: true });
fs.mkdirSync(A11Y_DIR, { recursive: true });

function sha256(buf) {
  return crypto.createHash("sha256").update(buf).digest("hex").toUpperCase();
}

function csvEscape(v) {
  const s = String(v ?? "");
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

function parseRgb(str) {
  const m = String(str || "").match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);
  if (!m) return null;
  return [Number(m[1]), Number(m[2]), Number(m[3])];
}

function relLum([r, g, b]) {
  const s = [r, g, b].map((v) => {
    const c = v / 255;
    return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * s[0] + 0.7152 * s[1] + 0.0722 * s[2];
}

function contrastRatio(fg, bg) {
  const c1 = parseRgb(fg);
  const c2 = parseRgb(bg);
  if (!c1 || !c2) return null;
  const l1 = relLum(c1);
  const l2 = relLum(c2);
  const hi = Math.max(l1, l2);
  const lo = Math.min(l1, l2);
  return Number(((hi + 0.05) / (lo + 0.05)).toFixed(2));
}

async function setupMocks(page, authenticated = true) {
  await page.route("**/api/v1/auth/refresh", async (route) => {
    if (!authenticated) {
      await route.fulfill({
        status: 401,
        contentType: "application/json",
        body: JSON.stringify({ errorCode: "UNAUTHORIZED" }),
      });
      return;
    }
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({
        accessToken: "mock-qa-token",
        refreshToken: "mock-qa-refresh",
        expiresIn: 3600,
        user: {
          id: "usr-qa",
          email: "qa@example.test",
          displayName: "Người dùng mẫu",
          role: "user",
          createdAt: "2026-01-01T00:00:00Z",
        },
      }),
    });
  });

  await page.route("**/api/v1/birth-profiles**", async (route) => {
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({
        items: [
          {
            id: "prof-1",
            name: "Hồ sơ mẫu Đà Nẵng",
            birthDate: "1995-05-12",
            birthTime: "14:30",
            isBirthTimeKnown: true,
            locationName: "Đà Nẵng, Việt Nam",
            latitude: 16.0678,
            longitude: 108.2208,
            timezone: "Asia/Ho_Chi_Minh",
            createdAt: "2026-12-01T00:00:00Z",
            updatedAt: "2026-12-01T00:00:00Z",
          },
        ],
        total: 1,
        page: 1,
        pageSize: 12,
      }),
    });
  });

  await page.route("**/api/v1/charts?*", async (route) => {
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({
        items: [
          {
            id: chartFull.id,
            birthProfileId: "prof-1",
            houseSystem: "placidus",
            calculatedAt: chartFull.calculatedAt,
          },
        ],
        total: 1,
        page: 1,
        pageSize: 12,
      }),
    });
  });

  await page.route(`**/api/v1/charts/${chartFull.id}`, async (route) => {
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify(chartFull),
    });
  });
}

async function main() {
  const browser = await chromium.launch();
  const manifestRows = [];
  const responsiveRows = [];
  const axeRows = [];
  const contrastRows = [];

  async function openPage({
    routePath,
    theme,
    width,
    height,
    authenticated = true,
    waitSelector,
  }) {
    const context = await browser.newContext({
      viewport: { width, height },
      locale: "vi-VN",
      timezoneId: "Asia/Ho_Chi_Minh",
      reducedMotion: "reduce",
      colorScheme: theme,
      deviceScaleFactor: 1,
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
    }, theme);
    await setupMocks(page, authenticated);
    await page.goto(`${BASE_URL}${routePath}`, { waitUntil: "domcontentloaded" });
    await page.evaluate(
      (t) => document.documentElement.setAttribute("data-theme", t),
      theme,
    );
    if (waitSelector) {
      await page.locator(waitSelector).first().waitFor({ state: "visible", timeout: 15000 });
    } else {
      await page.locator("h1").first().waitFor({ state: "visible", timeout: 15000 });
    }
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(150);
    return { context, page };
  }

  async function captureShot({
    routeKey,
    state,
    step = "0",
    routePath,
    theme,
    width,
    height,
    authenticated = true,
    waitSelector,
    afterLoad,
  }) {
    const { context, page } = await openPage({
      routePath,
      theme,
      width,
      height,
      authenticated,
      waitSelector,
    });
    if (afterLoad) {
      await afterLoad(page);
      await page.waitForTimeout(150);
    }
    const filename = `m4b_after_${routeKey}_${state}_${step}_${theme}_${width}.png`;
    const filePath = path.join(ORIGINALS_DIR, filename);
    const pngBuf = await page.screenshot({ path: filePath, fullPage: true });
    const dims = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
    }));
    manifestRows.push({
      task: "G-D",
      phase: "after",
      route: routeKey,
      state,
      step,
      theme,
      width,
      height,
      fixture: authenticated ? "mock_auth" : "guest",
      sha: SOURCE_SHA,
      path: `G-D/${filename}`,
      bytes: pngBuf.length,
      sha256: sha256(pngBuf),
      scrollWidth: dims.scrollWidth,
      innerWidth: dims.innerWidth,
    });
    await context.close();
  }

  // 1. Capture 70 G-D & regression PNGs
  for (const theme of ["light", "dark"]) {
    // W10 Settings default (3 widths) + confirm open (2 widths)
    for (const [w, h] of [
      [1440, 1000],
      [375, 812],
      [320, 700],
    ]) {
      await captureShot({
        routeKey: "settings",
        state: "default",
        routePath: "/app/settings",
        theme,
        width: w,
        height: h,
      });
    }
    for (const [w, h] of [
      [1440, 1000],
      [375, 812],
    ]) {
      await captureShot({
        routeKey: "settings",
        state: "confirm",
        routePath: "/app/settings",
        theme,
        width: w,
        height: h,
        afterLoad: async (page) => {
          await page
            .getByRole("button", { name: "Xoá tài khoản", exact: true })
            .click();
        },
      });
    }

    // W11 Knowledge Library default (5 widths) + filtered "Hành tinh" (2 widths)
    for (const [w, h] of [
      [1440, 1000],
      [1024, 768],
      [768, 1024],
      [375, 812],
      [320, 700],
    ]) {
      await captureShot({
        routeKey: "kb",
        state: "default",
        routePath: "/knowledge",
        theme,
        width: w,
        height: h,
        authenticated: false,
      });
    }
    for (const [w, h] of [
      [1440, 1000],
      [375, 812],
    ]) {
      await captureShot({
        routeKey: "kb",
        state: "planets",
        routePath: "/knowledge",
        theme,
        width: w,
        height: h,
        authenticated: false,
        afterLoad: async (page) => {
          await page
            .getByRole("button", { name: "Hành tinh", exact: true })
            .click();
        },
      });
    }

    // W12 Article Detail
    for (const [w, h] of [
      [1440, 1000],
      [375, 812],
      [320, 700],
    ]) {
      await captureShot({
        routeKey: "article",
        state: "ready",
        routePath: "/knowledge/how-to-read-a-natal-chart",
        theme,
        width: w,
        height: h,
        authenticated: false,
        waitSelector: "article h2",
      });
    }

    // W13 ArticleNotFound
    for (const [w, h] of [
      [1440, 1000],
      [375, 812],
    ]) {
      await captureShot({
        routeKey: "article",
        state: "notfound",
        routePath: "/knowledge/non-existent-slug-qa",
        theme,
        width: w,
        height: h,
        authenticated: false,
      });
    }

    // W14 Privacy, W15 Terms, W16 404
    for (const [routeKey, routePath] of [
      ["privacy", "/privacy"],
      ["terms", "/terms"],
      ["404", "/khong-ton-tai-qa"],
    ]) {
      for (const [w, h] of [
        [1440, 1000],
        [375, 812],
        [320, 700],
      ]) {
        await captureShot({
          routeKey,
          state: "default",
          routePath,
          theme,
          width: w,
          height: h,
          authenticated: false,
        });
      }
    }

    // Regression: Landing, Login, Register
    for (const [routeKey, routePath] of [
      ["landing", "/"],
      ["login", "/login"],
      ["register", "/register"],
    ]) {
      for (const [w, h] of [
        [1440, 1000],
        [375, 812],
        [320, 700],
      ]) {
        await captureShot({
          routeKey,
          state: "regression",
          routePath,
          theme,
          width: w,
          height: h,
          authenticated: false,
        });
      }
    }
  }

  // 2. Live axe-core + Responsive + Reduced Motion + Contrast audit across all M4b routes
  const auditRoutes = [
    { key: "landing", path: "/", auth: false },
    { key: "login", path: "/login", auth: false },
    { key: "register", path: "/register", auth: false },
    { key: "dashboard", path: "/app", auth: true },
    { key: "profiles", path: "/app/profiles", auth: true },
    { key: "profile_new", path: "/app/profiles/new", auth: true },
    { key: "charts", path: "/app/charts", auth: true },
    { key: "viewer", path: `/app/charts/${chartFull.id}`, auth: true, waitSelector: '[data-testid="chart-wheel"]' },
    { key: "settings", path: "/app/settings", auth: true },
    { key: "kb", path: "/knowledge", auth: false },
    { key: "article", path: "/knowledge/how-to-read-a-natal-chart", auth: false, waitSelector: "article h2" },
    { key: "article_404", path: "/knowledge/unknown-slug-qa", auth: false },
    { key: "privacy", path: "/privacy", auth: false },
    { key: "terms", path: "/terms", auth: false },
    { key: "not_found_404", path: "/khong-ton-tai-qa", auth: false },
  ];

  for (const theme of ["light", "dark"]) {
    for (const r of auditRoutes) {
      // Axe + contrast at 1440x1000
      const { context, page } = await openPage({
        routePath: r.path,
        theme,
        width: 1440,
        height: 1000,
        authenticated: r.auth,
        waitSelector: r.waitSelector,
      });
      await page.addScriptTag({ path: axePath });
      const axeRes = await page.evaluate(async () => {
        const res = await window.axe.run(document, {
          runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21aa"] },
        });
        return {
          violations: res.violations.length,
          ids: res.violations.map((v) => `${v.id}(${v.nodes.length})`).join("; "),
        };
      });
      axeRows.push({
        route: r.key,
        theme,
        violations: axeRes.violations,
        details: axeRes.ids || "none",
      });

      // Responsive matrix across 320, 375, 768, 1024, 1440 + reduced motion running animations
      for (const [w, h] of [
        [320, 700],
        [375, 812],
        [768, 1024],
        [1024, 768],
        [1440, 1000],
      ]) {
        await page.setViewportSize({ width: w, height: h });
        await page.waitForTimeout(80);
        const m = await page.evaluate(() => {
          const anims = document.getAnimations
            ? document.getAnimations().filter((a) => a.playState === "running").length
            : 0;
          return {
            scrollWidth: document.documentElement.scrollWidth,
            innerWidth: window.innerWidth,
            overflow: document.documentElement.scrollWidth > window.innerWidth,
            runningAnimsReducedMotion: anims,
          };
        });
        responsiveRows.push({
          route: r.key,
          theme,
          width: w,
          height: h,
          ...m,
        });
      }

      // Measure computed contrast pairs on key G-D routes at 1440x1000
      await page.setViewportSize({ width: 1440, height: 1000 });
      await page.waitForTimeout(80);

      const pairsToMeasure = {
        settings: [
          ["h1_on_canvas", "h1", "self"],
          ["danger_zone_label_on_surface", "section p.text-danger", "self"],
          ["consequences_on_surface", "#delete-account-consequences", "self"],
          ["danger_btn_text_on_bg", "danger_btn", "self"],
        ],
        kb: [
          ["h1_on_canvas", "h1", "self"],
          ["filter_active_text_on_bg", '[aria-pressed="true"]', "self"],
          ["card_title_on_surface", "article h2 a", "self"],
          ["card_summary_on_surface", "article p", "self"],
        ],
        article: [
          ["h1_on_canvas", "article h1", "self"],
          ["body_p_on_canvas", "article p", "self"],
          ["internal_link_on_canvas", 'article a[href^="/knowledge/"]', "self"],
          ["back_link_on_canvas", 'article a[href="/knowledge"]', "self"],
        ],
        privacy: [
          ["h1_on_canvas", "article h1", "self"],
          ["draft_banner_strong_on_surface", "article header p strong", "self"],
          ["legal_link_on_canvas", 'article a[href="/terms"]', "self"],
        ],
        not_found_404: [
          ["404_h1_on_canvas", "main h1", "self"],
          ["404_desc_on_canvas", "main p", "self"],
        ],
      }[r.key];

      if (pairsToMeasure) {
        const measured = await page.evaluate((pairs) => {
          const getOpaqueBg = (el) => {
            let cur = el;
            while (cur) {
              const bg = window.getComputedStyle(cur).backgroundColor;
              if (bg && bg !== "rgba(0, 0, 0, 0)" && bg !== "transparent") return bg;
              cur = cur.parentElement;
            }
            return window.getComputedStyle(document.documentElement).backgroundColor;
          };
          return pairs.map(([label, fgSel]) => {
            const fgEl =
              fgSel === "danger_btn"
                ? Array.from(document.querySelectorAll("button")).find((b) =>
                    b.textContent?.includes("Xoá tài khoản"),
                  )
                : document.querySelector(fgSel);
            if (!fgEl) return { label, fg: null, bg: null };
            return {
              label,
              fg: window.getComputedStyle(fgEl).color,
              bg: getOpaqueBg(fgEl),
            };
          });
        }, pairsToMeasure);

        for (const item of measured) {
          const ratio = contrastRatio(item.fg, item.bg);
          contrastRows.push({
            route: r.key,
            theme,
            pair: item.label,
            fg: item.fg || "",
            bg: item.bg || "",
            ratio: ratio ?? "",
            threshold: item.label.includes("h1") ? "3.0" : "4.5",
            status:
              ratio === null
                ? "MISSING"
                : ratio >= (item.label.includes("h1") ? 3.0 : 4.5)
                  ? "PASS"
                  : "FAIL",
          });
        }
      }

      await context.close();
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

  const writeCsv = (filePath, headers, rows) => {
    const text =
      [
        headers.join(","),
        ...rows.map((r) => headers.map((h) => csvEscape(r[h])).join(",")),
      ].join("\n") + "\n";
    fs.writeFileSync(filePath, text, "utf8");
  };

  writeCsv(
    path.join(A11Y_DIR, "responsive.csv"),
    [
      "route",
      "theme",
      "width",
      "height",
      "scrollWidth",
      "innerWidth",
      "overflow",
      "runningAnimsReducedMotion",
    ],
    responsiveRows,
  );
  writeCsv(
    path.join(A11Y_DIR, "axe-live.csv"),
    ["route", "theme", "violations", "details"],
    axeRows,
  );
  // Append separated KG-M6-08 record (Owner disposition in S6.4b.10 manual report)
  contrastRows.push(
    {
      route: "viewer_kg_m6_08",
      theme: "light",
      pair: "KG-M6-08_tense_stroke_on_wheel_card",
      fg: "rgb(192, 138, 62)",
      bg: "rgb(255, 255, 255)",
      ratio: 3.02,
      threshold: "3.0 (historical paper-50 2.56)",
      status: "ACCEPTED_GAP",
    },
    {
      route: "viewer_kg_m6_08",
      theme: "dark",
      pair: "KG-M6-08_tense_stroke_on_wheel_card",
      fg: "rgb(212, 160, 94)",
      bg: "rgb(29, 35, 56)",
      ratio: 6.66,
      threshold: "3.0",
      status: "ACCEPTED_GAP",
    },
  );

  writeCsv(
    path.join(A11Y_DIR, "contrast.csv"),
    ["route", "theme", "pair", "fg", "bg", "ratio", "threshold", "status"],
    contrastRows,
  );

  const summary = {
    capturedPngs: manifestRows.length,
    manifestSha256: sha256(Buffer.from(manifestCsv, "utf8")),
    totalPngBytes: manifestRows.reduce((a, r) => a + r.bytes, 0),
    responsiveChecks: responsiveRows.length,
    responsiveOverflows: responsiveRows.filter((r) => r.overflow).length,
    reducedMotionActiveAnims: responsiveRows.filter(
      (r) => r.runningAnimsReducedMotion > 0,
    ).length,
    axeChecks: axeRows.length,
    axeViolationsTotal: axeRows.reduce((a, r) => a + r.violations, 0),
    axeFailedRoutes: axeRows.filter((r) => r.violations > 0),
    contrastChecks: contrastRows.filter((r) => r.status !== "ACCEPTED_GAP")
      .length,
    contrastFailures: contrastRows.filter(
      (r) => r.status !== "PASS" && r.status !== "ACCEPTED_GAP",
    ),
  };
  console.log(JSON.stringify(summary, null, 2));
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
