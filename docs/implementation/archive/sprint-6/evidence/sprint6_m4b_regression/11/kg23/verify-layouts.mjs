// Run with node verify-layouts.mjs <before frontend> <candidate frontend>.
// Serve each production dist via Playwright routing. All API responses are synthetic.
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { join, resolve } from "node:path";
import { readFileSync, existsSync } from "node:fs";
import { createHash } from "node:crypto";
import { gzipSync } from "node:zlib";
const [oldRoot, root] = process.argv.slice(2).map((x) => resolve(x));
const { chromium } = createRequire(join(root, "package.json"))(
  "@playwright/test",
);
const hash = (b) => createHash("sha256").update(b).digest("hex");
const browser = await chromium.launch();
const origin = "http://localhost:5173";
const runs = [
  ["/", false, "/", "public"],
  ["/knowledge", false, "/knowledge", "public"],
  ["/login", false, "/login", "auth"],
  ["/register", false, "/register", "auth"],
  ["/app", true, "/app", "app"],
  ["/app/settings", true, "/app/settings", "app"],
  ["/app/settings", false, "/login", "auth"],
  ["/login", true, "/app", "app"],
];
async function inspect(folder, run, width, theme, candidate) {
  const [path, auth, expected, kind] = run;
  const page = await browser.newPage({
    viewport: { width, height: width === 1440 ? 1000 : 812 },
    colorScheme: theme,
    locale: "vi-VN",
    reducedMotion: "reduce",
  });
  try {
    const dist = join(folder, "dist");
    const requests = new Set(),
      errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("request", (req) => {
      const name = new URL(req.url()).pathname;
      if (name.endsWith(".js")) requests.add(name);
    });
    await page.clock.setFixedTime(new Date("2026-12-31T00:00:00Z"));
    await page.route("**/*", (r) => {
      const u = new URL(r.request().url());
      if (u.pathname.startsWith("/api/")) {
        if (u.pathname.endsWith("/auth/refresh"))
          return r.fulfill(
            auth
              ? {
                  json: {
                    accessToken: "mock",
                    expiresIn: 3600,
                    user: {
                      id: "demo",
                      email: "demo@example.test",
                      displayName: "Người dùng mẫu",
                      role: "user",
                    },
                  },
                }
              : { status: 401, json: { errorCode: "UNAUTHORIZED" } },
          );
        return r.fulfill({
          json: { items: [], page: 1, pageSize: 3, total: 0, totalPages: 0 },
        });
      }
      if (u.origin !== origin) return r.abort();
      const file = r.request().isNavigationRequest()
        ? u.pathname === "/"
          ? "landing.html"
          : u.pathname === "/knowledge"
            ? "knowledge.html"
            : "index.html"
        : u.pathname;
      const target = join(dist, file);
      return existsSync(target) ? r.fulfill({ path: target }) : r.abort();
    });
    await page.goto(origin + path, { timeout: 45000 });
    await page.waitForURL((u) => u.pathname === expected, { timeout: 20000 });
    await page.locator("main h1").first().waitFor({ timeout: 20000 });
    await page.waitForFunction(() => !!window.__ASTROV_BOOT_MODE__);
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(600);
    const actual = await page.evaluate(() => ({
      theme: document.documentElement.dataset.theme,
      overflow: document.documentElement.scrollWidth > innerWidth,
      headings: document.querySelectorAll("h1").length,
      main: document.querySelectorAll("main").length,
      boot: window.__ASTROV_BOOT_MODE__,
    }));
    assert.equal(actual.theme, theme);
    assert.equal(actual.overflow, false);
    assert.equal(actual.headings, 1);
    assert.equal(actual.main, 1);
    assert.equal(actual.boot, kind === "public" ? "hydrate" : "csr");
    assert.deepEqual(errors, []);
    const files = [...requests];
    if (candidate) {
      assert.equal(
        files.some((x) => x.includes("/auth-layout-")),
        kind === "auth",
      );
      assert.equal(
        files.some((x) => x.includes("/ProtectedLayout-")),
        kind === "app",
      );
      assert.equal(
        files.some((x) => x.includes("/app-layout-")),
        kind === "app",
      );
      if (kind === "public")
        assert(!files.some((x) => /\/chart-|interpretation/i.test(x)));
    }
    const bytes = files.reduce(
      (a, n) => a + gzipSync(readFileSync(join(dist, n))).length,
      0,
    );
    const geometry = await page.evaluate(() =>
      Array.from(document.querySelectorAll("body *"), (el) => [
        el.tagName,
        el.getBoundingClientRect().toJSON(),
      ]),
    );
    const png = await page.screenshot({
      animations: "disabled",
      fullPage: true,
      timeout: 30000,
    });
    const pixels = hash(png);
    const boxes = hash(JSON.stringify(geometry));
    return { files: files.length, bytes, pixels, boxes, png };
  } finally {
    await page.close();
  }
}
async function diff(a, b) {
  const page = await browser.newPage();
  try {
    return await page.evaluate(
      async (images) => {
        const [x, y] = await Promise.all(
          images.map(async (data) => {
            const img = new Image();
            img.src = "data:image/png;base64," + data;
            await img.decode();
            const canvas = document.createElement("canvas");
            canvas.width = img.width;
            canvas.height = img.height;
            const ctx = canvas.getContext("2d");
            ctx.drawImage(img, 0, 0);
            return ctx.getImageData(0, 0, img.width, img.height);
          }),
        );
        if (x.width !== y.width || x.height !== y.height)
          throw new Error("Screenshot size changed");
        let count = 0,
          max = 0;
        for (let i = 0; i < x.data.length; i += 4) {
          let delta = 0;
          for (let j = i; j < i + 4; j++)
            delta = Math.max(delta, Math.abs(x.data[j] - y.data[j]));
          if (delta) {
            count++;
            max = Math.max(max, delta);
          }
        }
        return { count, max };
      },
      [a.toString("base64"), b.toString("base64")],
    );
  } finally {
    await page.close();
  }
}
try {
  let checked = 0,
    matched = 0;
  for (const [width, theme] of [
    [1440, "light"],
    [375, "dark"],
  ]) {
    for (const run of runs) {
      const { png: left, ...before } = await inspect(
        oldRoot,
        run,
        width,
        theme,
        false,
      );
      const { png: right, ...after } = await inspect(
        root,
        run,
        width,
        theme,
        true,
      );
      const equal = before.pixels === after.pixels;
      const difference = equal ? { count: 0, max: 0 } : await diff(left, right);
      assert.equal(before.boxes, after.boxes);
      console.log(
        run[0],
        run[1] ? "signed-in" : "guest",
        "=>",
        run[2],
        width,
        theme,
        JSON.stringify({ before, after, equal, difference }),
      );
      // Chromium can round edge pixels differently between two captures of the same Auth form.
      if (run[3] === "auth")
        assert(difference.max <= 1 && difference.count <= 64);
      else assert(equal);
      checked++;
      if (equal) matched++;
    }
  }
  console.log(
    "PASS guards, chunk isolation, DOM, overflow, theme, boot mode and page errors",
    checked,
    "identical PNG hashes",
    matched,
  );
  assert.equal(checked, 16);
} finally {
  await browser.close();
}
