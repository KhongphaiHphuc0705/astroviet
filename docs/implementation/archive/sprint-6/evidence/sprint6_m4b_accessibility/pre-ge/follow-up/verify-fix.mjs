import { createServer } from "node:http";
import { createRequire } from "node:module";
import { join, resolve } from "node:path";
import { randomUUID } from "node:crypto";
import { readFileSync, existsSync, statSync, writeFileSync } from "node:fs";
import assert from "node:assert/strict";
const root = resolve(process.argv[2]),
  dist = join(root, "dist");
const { chromium, expect } = createRequire(join(root, "package.json"))(
  "@playwright/test",
);
const browser = await chromium.launch();
const origin = "http://localhost:5173";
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
  const page = await open(theme);
  const role = (type, name) => page.getByRole(type, { name, exact: true });
  const btn = (name) => role("button", name);
  const field = (name) => page.getByLabel(name, { exact: true });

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
const fallback = [],
  settings = [];
async function checkFallback(theme, motion) {
  const fresh = await open(theme);
  await fresh.emulateMedia({ reducedMotion: motion });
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
      assert.equal(data[0], motion === "reduce");
      assert.deepEqual(data.slice(1, 6), [
        1,
        1,
        "polite",
        "Đang tải trang...",
        false,
      ]);
      assert.equal(data.at(-1), motion !== "reduce");
      assert.equal(data.at(-2), motion === "reduce" ? 0 : 1);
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
    const input = page.locator("main input[type=password]");
    await input.focus();
    await page.keyboard.press("Tab");
    const toggle = btn("Show password");
    await expect(toggle).toBeFocused();
    const ring = await toggle.evaluate((el) => {
      const s = getComputedStyle(el);
      return [s.outlineWidth, s.outlineColor, s.outlineStyle];
    });
    await toggle.click();
    await expect(page.locator("main input[type=text]")).toBeVisible();
    const other = await btn("Hide password").boundingBox();
    await btn("Hide password").click();
    await expect(input).toBeVisible();
    const rest = await input.evaluate((el) => [
      el.getBoundingClientRect().width,
      document.documentElement.scrollWidth - innerWidth,
    ]);
    console.log(theme, w, data, ring, rest, other.width, other.height);
    assert(
      [data[1], data[2], data[3], other.width, other.height, rest[0]].every(
        (n) => n >= 44,
      ),
    );
    assert.equal(rest[1], 0);
    assert.equal(ring[2], "solid");
    settings.push([
      theme,
      w,
      ...data,
      ...rest,
      ...ring,
      other.width,
      other.height,
    ]);
  }
  await btn("Huỷ").click();
  await expect(btn("Xoá tài khoản")).toBeFocused();
}
try {
  for (const theme of ["light", "dark"]) {
    for (const motion of ["reduce", "no-preference"])
      await checkFallback(theme, motion);
    await run(theme, inputCheck);
  }
} finally {
  csv(
    "fallback.csv",
    "theme,width,reduce,main,status,live,label,tookFocus,animation,duration,iterations,running,changed250ms",
    fallback,
  );
  csv(
    "settings.csv",
    "theme,width,wrapperHeight,passwordHeight,eyeWidth,eyeHeight,after,before,inputWidth,overflow,ringWidth,ringColor,ringStyle,hideWidth,hideHeight",
    settings,
  );
  server.close();
  await browser.close();
}
