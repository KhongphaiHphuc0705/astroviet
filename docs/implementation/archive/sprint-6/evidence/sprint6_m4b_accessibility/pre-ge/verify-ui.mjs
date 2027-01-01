import { createRequire } from "node:module";
import { join, resolve } from "node:path";
import { randomUUID, createHash } from "node:crypto";
import { readFileSync, existsSync, statSync, writeFileSync } from "node:fs";
import assert from "node:assert/strict";
const root = resolve(process.argv[2]),
  dist = join(root, "dist");
const { chromium, expect } = createRequire(join(root, "package.json"))(
  "@playwright/test",
);
const browser = await chromium.launch();
const origin = "http://localhost:5173";
import { createServer } from "node:http";
const server = createServer((req, res) => {
  const path = new URL(req.url, origin).pathname;
  if (path.includes("..") || path.includes("\\")) {
    res.writeHead(400);
    res.end();
    return;
  }
  const name =
    path === "/"
      ? "landing.html"
      : path.startsWith("/knowledge") && existsSync(join(dist, path + ".html"))
        ? path + ".html"
        : existsSync(join(dist, path)) && statSync(join(dist, path)).isFile()
          ? path
          : "index.html";
  res.setHeader(
    "Content-Type",
    {
      js: "text/javascript",
      css: "text/css",
      html: "text/html; charset=utf-8",
      woff2: "font/woff2",
      svg: "image/svg+xml",
      png: "image/png",
    }[name.split(".").pop()] || "application/octet-stream",
  );
  res.end(readFileSync(join(dist, name)));
});
await new Promise((r) => server.listen(5173, "127.0.0.1", r));
const record = [];
const write = (name, txt) =>
  writeFileSync(new URL(name, import.meta.url), txt + "\n");
const viewport = (width) => ({ width, height: width >= 1024 ? 1000 : 812 });
async function open(theme) {
  const page = await browser.newPage({
    viewport: viewport(375),
    deviceScaleFactor: 1,
    colorScheme: theme,
    reducedMotion: "reduce",
    locale: "vi-VN",
    baseURL: origin,
  });
  page.setDefaultTimeout(15000);
  await page.route("**/api/v1/locations/search**", (r) =>
    r.fulfill({
      json: [
        {
          placeName: "Da Nang, Vietnam",
          latitude: 16.0544,
          longitude: 108.2022,
          historicalTimezoneId: "Asia/Ho_Chi_Minh",
        },
      ],
    }),
  );
  return page;
}
const settle = async (page) => {
  await page.evaluate(async () => {
    await document.fonts.ready;
    await new Promise((r) =>
      requestAnimationFrame(() => requestAnimationFrame(r)),
    );
  });
  await page.waitForTimeout(120);
};
async function run(theme, audit) {
  const page = await open(theme),
    errors = [];
  page.on("pageerror", (e) => errors.push(e.name));
  const role = (type, name) => page.getByRole(type, { name, exact: true });
  const btn = (name) => role("button", name);
  const field = (name) => page.getByLabel(name, { exact: true });
  const dialog = page.getByRole("dialog");
  const goto = async (url) => {
    await page.goto(url);
    await page.locator("main h1").first().waitFor();
  };
  const email = "e2e-" + randomUUID() + "@test.local",
    password = "Test!1aA" + randomUUID();
  await page.goto("/register");
  await field("Email").fill(email);
  await field("Mật khẩu").fill(password);
  await field("Xác nhận mật khẩu").fill(password);
  await btn("Đăng ký").click();
  await page.waitForURL("**/login");
  await field("Email").fill(email);
  await field("Mật khẩu").fill(password);
  await btn("Đăng nhập").click();
  await page.waitForURL("**/app");
  await page.locator("main h1").waitFor();
  await settle(page);
  console.log(
    theme,
    await page.evaluate(() => [
      document.documentElement.className,
      document.documentElement.dataset.theme,
      getComputedStyle(document.body).backgroundColor,
    ]),
  );
  await audit({ page, btn, theme, goto });
  await page.close();
}
const table = [],
  colors = [],
  router = [],
  screens = [];
const csv = (name, header, data) =>
  write(
    name,
    [
      header,
      ...data.map((row) =>
        row
          .map((v) =>
            typeof v === "number"
              ? v
              : '"' + String(v).replaceAll('"', '""') + '"',
          )
          .join(","),
      ),
    ].join("\n"),
  );
const widths = [375, 320, 768, 1024, 1440];
const cards = [],
  fallback = [],
  settings = [];
async function secondary(theme) {
  const page = await open(theme);
  await page.goto("/knowledge");
  for (const state of ["W11", "W11-filter"]) {
    if (state === "W11-filter")
      await page
        .getByRole("button", { name: "Hành tinh", exact: true })
        .click();
    for (const w of widths) {
      await page.setViewportSize(viewport(w));
      await settle(page);
      const hits = await page.evaluate(async () => {
        const samples = [];
        for (const card of document.querySelectorAll(
          "article.kb-article-card",
        )) {
          const a = card.querySelector("h2 a");
          card.scrollIntoView({ block: "center", behavior: "instant" });
          await new Promise((r) => requestAnimationFrame(r));
          const box = card.getBoundingClientRect();
          const points = [
            [15, 15],
            [box.width - 15, 15],
            [box.width / 2, box.height / 2],
            [15, box.height - 15],
            [box.width - 15, box.height - 15],
          ];
          const n = points.filter(
            ([x, y]) =>
              document.elementFromPoint(box.x + x, box.y + y)?.closest("a") ===
              a,
          ).length;
          const after = getComputedStyle(a, "::after");
          samples.push([
            after.position,
            after.inset,
            parseFloat(after.width),
            parseFloat(after.height),
            n,
          ]);
        }
        return samples;
      });
      assert.equal(hits.length, state === "W11" ? 15 : 3);
      cards.push([
        state,
        theme,
        w,
        hits.length,
        Math.min(...hits.map((h) => h[2])),
        Math.min(...hits.map((h) => h[3])),
        hits.filter(
          (h) =>
            h[0] === "absolute" &&
            h[1] === "0px" &&
            h[2] >= 44 &&
            h[3] >= 44 &&
            h[4] === 5,
        ).length,
      ]);
    }
  }
  await page.close();
  const fresh = await open(theme);
  const file = JSON.parse(
    readFileSync(join(root, "../dist-map/.vite/manifest.json")),
  )["src/pages/legal/terms/page.tsx"].file;
  let release;
  const gate = new Promise((r) => (release = r));
  await fresh.route("**/" + file, async (r) => {
    await gate;
    await r.continue();
  });
  try {
    await fresh.goto("/terms", { waitUntil: "domcontentloaded" });
    await expect(fresh.locator("main [role=status]")).toHaveText(
      "Đang tải trang...",
    );
    for (const w of widths) {
      await fresh.setViewportSize(viewport(w));
      await settle(fresh);
      const data = await fresh.evaluate(async () => {
        const el = document.querySelector("main [role=status]"),
          svg = el.querySelector("svg");
        const start = getComputedStyle(svg).transform,
          css = getComputedStyle(svg);
        await new Promise((r) => setTimeout(r, 250));
        return [
          matchMedia("(prefers-reduced-motion: reduce)").matches,
          document.querySelectorAll("main").length,
          document.querySelectorAll("main [role=status]").length,
          el.getAttribute("aria-live"),
          el.innerText.trim(),
          el.contains(document.activeElement),
          css.animationName,
          css.animationDuration,
          css.animationIterationCount,
          svg.getAnimations().filter((a) => a.playState === "running").length,
          start !== css.transform,
        ];
      });
      fallback.push([theme, w, ...data]);
    }
  } finally {
    release();
  }
  await fresh.locator("main h1").waitFor();
  await expect(fresh.locator("main [role=status]")).toHaveCount(0);
  await fresh.close();
}
async function inputCheck({ page, btn, theme, goto }) {
  await goto("/app/settings");
  await btn("Xoá tài khoản").click();
  await page.locator("main input[type=password]").waitFor();
  for (const w of widths) {
    await page.setViewportSize(viewport(w));
    await settle(page);
    const data = await page.evaluate(() => {
      const el = document.querySelector("main input[type=password]"),
        wrap = el.parentElement,
        btn = wrap.querySelector("button");
      const r = wrap.getBoundingClientRect(),
        b = btn.getBoundingClientRect();
      return [
        r.height,
        el.getBoundingClientRect().height,
        b.width,
        b.height,
        getComputedStyle(btn, "::after").content,
        getComputedStyle(btn, "::before").content,
      ];
    });
    settings.push([theme, w, ...data]);
  }
  await btn("Huỷ").click();
}
try {
  for (const theme of ["light", "dark"]) {
    await secondary(theme);
    await run(theme, inputCheck);
  }
} finally {
  csv(
    "cards.csv",
    "state,theme,width,cards,minAfterWidth,minAfterHeight,passedAllFive",
    cards,
  );
  csv(
    "fallback.csv",
    "theme,width,reduce,main,status,live,label,tookFocus,animation,duration,iterations,running,changed250ms",
    fallback,
  );
  csv(
    "settings.csv",
    "theme,width,wrapperHeight,passwordHeight,eyeWidth,eyeHeight,after,before",
    settings,
  );
  server.close();
  await browser.close();
}
