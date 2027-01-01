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
  const post = (path) =>
    page.waitForResponse(
      (r) =>
        r.request().method() === "POST" &&
        new URL(r.url()).pathname === "/api/v1/" + path,
    );
  const actions = [];
  async function step(name, loc, value) {
    if (value === undefined) await loc.click();
    else await loc.fill(value);
    actions.push(
      actions.length +
        1 +
        " " +
        (value === undefined ? "click" : "fill") +
        " " +
        name,
    );
  }
  const createLink = role("link", "Tạo hồ sơ mới");
  async function create(name) {
    await step("Tạo hồ sơ mới", createLink);
    await step("Họ và tên", field("Họ và tên *"), name);
    await step("Tiếp tục", btn("Tiếp tục"));
    await step("Ngày sinh", field("Ngày sinh *"), "1995-10-25");
    await step("Giờ sinh", field("Giờ sinh *"), "08:30");
    await step(
      "Nơi sinh",
      page.getByRole("combobox", { name: "Nơi sinh" }),
      "Da Nang",
    );
    await step("Da Nang, Vietnam", page.getByRole("option").first());
    const save = post("birth-profiles");
    await step("Hoàn tất", btn("Hoàn tất"));
    const profile = await save;
    assert(profile.ok());
    await page.waitForURL("**/app/profiles");
    await btn("Tính lá số cho hồ sơ " + name).waitFor();
    return profile.status();
  }
  await goto("/app/profiles");
  await create("QA Seed");
  actions.length = 0;
  await expect(
    page.getByRole("button", { name: /Tính lá số cho hồ sơ/ }),
  ).toHaveCount(1);
  const profile = await create("QA Mars");
  await step(
    "Tính lá số cho hồ sơ QA Mars",
    btn("Tính lá số cho hồ sơ QA Mars"),
  );
  await expect(page.getByRole("radio", { name: /Placidus/ })).toBeChecked();
  const natal = post("charts/natal");
  await step(
    "Tính lá số (Placidus)",
    dialog.getByRole("button", { name: "Tính lá số", exact: true }),
  );
  const response = await natal;
  assert(response.ok());
  assert.match(response.request().postData(), /placidus/i);
  const mars = page.locator('g[data-planet="Mars"][role="button"]');
  await mars.waitFor();
  await settle(page);
  const top = await page
    .getByTestId("chart-wheel")
    .first()
    .evaluate((el) => el.getBoundingClientRect().top + scrollY);
  await step("Mars", mars);
  await expect(mars).toHaveAttribute("aria-pressed", "true");
  await step("Đọc diễn giải", btn("Đọc diễn giải"));
  const target = role("region", "Diễn giải").getByRole("button", {
    name: /^Sao Hỏa/,
  });
  await expect(target).toHaveAttribute("aria-expanded", "true");
  await expect(target).toBeFocused();
  await settle(page);
  const box = await target.boundingBox();
  assert(box.y >= 64 && box.y + box.height <= 812);
  assert(actions.length <= 12);
  assert.equal(errors.length, 0);
  record.push(
    [
      theme + " 375x812 /app/profiles populated=1",
      ...actions,
      "POST birth-profiles " +
        profile +
        " | POST charts/natal " +
        response.status() +
        " Placidus | wheel document top=" +
        top +
        "px",
      "Mars pressed=true | Sao Hỏa expanded=true focused=true viewport y=" +
        box.y +
        " height=" +
        box.height +
        " | pageerrors=0 | " +
        actions.length +
        "/12 PASS",
    ].join("\n"),
  );
  console.log(record.at(-1));
  if (audit)
    await audit({ page, theme, role, btn, field, dialog, goto, createLink });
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
async function survey(page, state, theme, sizes = widths) {
  console.log(state, theme);
  for (const w of sizes) {
    await page.setViewportSize(viewport(w));
    await page.mouse.move(0, 0);
    await page.evaluate(() => window.scrollTo(0, 0));
    await settle(page);
    const meta = await page.evaluate(() => {
      const root = document.querySelector("[role=dialog]") || document;
      const targets = [];
      for (const control of root.querySelectorAll(
        "button,a[href],input:not([type=hidden]),select,textarea,[role=button],[role=link],[role=option],[role=switch],[role=combobox],[role=tab],[role=checkbox]",
      )) {
        const el = control.matches("input[type=radio]")
          ? control.closest("label") || control
          : control;
        const r = el.getBoundingClientRect();
        if (
          !r.width ||
          !r.height ||
          el.closest("[inert]") ||
          getComputedStyle(el).visibility === "hidden" ||
          el.classList.contains("sr-only") ||
          r.right <= 0 ||
          r.left >= innerWidth
        )
          continue;
        const type =
          control.getAttribute("role") || control.type || control.localName;
        const scope = el.closest("svg")
          ? "wheel"
          : el.closest("[role=dialog]")
            ? "dialog"
            : el.closest("main")
              ? "main"
              : el.closest("footer")
                ? "footer"
                : "shell";
        const name = (
          control.getAttribute("aria-label") ||
          el.innerText ||
          control.labels?.[0]?.innerText ||
          control.dataset.planet ||
          type
        )
          .replace(/\s+/g, " ")
          .trim()
          .replace(/\S+@\S+/g, "[test]")
          .slice(0, 45);
        targets.push([
          scope,
          type,
          name,
          +r.width.toFixed(3),
          +r.height.toFixed(3),
          control.matches(":disabled,[aria-disabled=true]")
            ? "disabled"
            : "enabled",
          r.width >= 44 && r.height >= 44 ? "PASS" : "<44",
        ]);
      }
      return {
        theme: document.documentElement.dataset.theme,
        overflow: document.documentElement.scrollWidth - innerWidth,
        targets,
      };
    });
    assert.equal(meta.theme, theme);
    const base = [state, theme, w];
    screens.push([
      ...base,
      meta.overflow,
      meta.targets.length,
      meta.targets.filter((t) => t.at(-1) === "<44").length,
    ]);
    for (const t of meta.targets) table.push([...base, ...t]);
    if (state.startsWith("W16") || state === "W17") {
      const info = await page.evaluate(() =>
        Array.from(
          document.querySelectorAll("main h1,main p,main [role=status] svg"),
        ).map((el) => [
          el.tagName,
          getComputedStyle(el).fontSize,
          getComputedStyle(el).lineHeight,
          getComputedStyle(el).animationDuration,
        ]),
      );
      assert.equal(info.length, state === "W17" ? 1 : 2);
      const shot =
        state === "W16-router"
          ? createHash("sha256")
              .update(await page.screenshot({ animations: "disabled" }))
              .digest("hex")
          : "";
      router.push([...base, JSON.stringify(info), meta.overflow, shot]);
    }
    if ([375, 1440].includes(w) || state.startsWith("W16") || state === "W17")
      await sample(page, base);
  }
  report();
  await page.setViewportSize(viewport(375));
  await settle(page);
}
async function sample(page, base) {
  const points = await page.evaluate(() => {
    const root = document.querySelector("[role=dialog]") || document.body;
    const pts = [];
    function add(el, r, kind, fg, label, limit) {
      if (
        r.width < 2 ||
        r.height < 2 ||
        r.left < 0 ||
        r.top < 0 ||
        r.right > innerWidth + 1 ||
        el.closest(".sr-only,[inert],:disabled,[aria-disabled=true]")
      )
        return;
      let opacity = 1;
      for (let p = el; p; p = p.parentElement)
        opacity *= Number(getComputedStyle(p).opacity);
      if (opacity !== 1 || getComputedStyle(el).visibility !== "visible")
        return;
      const area = el.closest("[role=dialog]")
        ? "dialog"
        : el.closest("main")
          ? "main"
          : el.closest("footer")
            ? "footer"
            : "shell";
      pts.push({
        area,
        kind,
        fg,
        limit,
        label: label
          .replace(/\s+/g, " ")
          .trim()
          .replace(/\S+@\S+/g, "[test]")
          .slice(0, 33),
        x: r.left,
        y: r.top,
        w: r.width,
        h: r.height,
      });
    }
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      const node = walker.currentNode,
        el = node.parentElement;
      if (!node.textContent.trim() || el.closest("script,style,svg,[hidden]"))
        continue;
      const range = document.createRange();
      range.selectNodeContents(node);
      const css = getComputedStyle(el);
      for (const r of range.getClientRects())
        add(
          el,
          r,
          el.localName,
          css.color,
          node.textContent,
          parseFloat(css.fontSize) >= 24 ? 3 : 4.5,
        );
    }
    for (const el of root.querySelectorAll(
      "button svg,a svg,[role=status] svg,svg.lucide",
    )) {
      const css = getComputedStyle(el);
      if (css.stroke !== "none" || el.closest("[role=status]"))
        add(
          el,
          el.getBoundingClientRect(),
          "icon",
          css.stroke === "none" ? css.color : css.stroke,
          el.closest("button,a")?.getAttribute("aria-label") ||
            el.getAttribute("class") ||
            "svg",
          3,
        );
    }
    return pts;
  });
  const png = await page.screenshot({
    fullPage: true,
    animations: "disabled",
    style:
      "* { -webkit-text-fill-color: transparent !important; text-shadow: none !important } button svg, a svg, [role=status] svg, svg.lucide {visibility:hidden!important}",
  });
  const summary = await page.evaluate(
    async ({ points, data }) => {
      const img = new Image();
      img.src = "data:image/png;base64," + data;
      await img.decode();
      const canvas = document.createElement("canvas");
      canvas.width = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext("2d");
      ctx.drawImage(img, 0, 0);
      const bytes = ctx.getImageData(0, 0, img.width, img.height).data;
      const hex = (rgb) =>
        "#" +
        rgb.map((c) => Math.round(c).toString(16).padStart(2, "0")).join("");
      const lum = (rgb) =>
        rgb.reduce((sum, v, i) => {
          const c = v / 255;
          return (
            sum +
            [0.2126, 0.7152, 0.0722][i] *
              (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4)
          );
        }, 0);
      const results = new Map();
      for (const { area, kind, fg, limit, label, x, y, w, h } of points) {
        if (!fg.startsWith("rgb")) continue;
        const [r, g, b, a = 1] = fg.match(/[\d.]+/g).map(Number);
        if (!a) continue;
        const key = [area, kind, fg, limit].join();
        for (const fx of [0.15, 0.5, 0.85]) {
          const X = Math.floor(x + w * fx),
            Y = Math.floor(y + h / 2);
          if (X >= img.width || Y >= img.height) continue;
          const pos = 4 * (Y * img.width + X);
          const bg = [...bytes.slice(pos, pos + 3)];
          const ink = [r, g, b].map((v, i) => a * v + (1 - a) * bg[i]);
          const u = lum(bg),
            v = lum(ink),
            ratio = (Math.max(u, v) + 0.05) / (Math.min(u, v) + 0.05);
          if (!results.has(key) || ratio < results.get(key).ratio)
            results.set(key, {
              ratio,
              row: [
                area,
                kind,
                label,
                hex(ink),
                hex(bg),
                +ratio.toFixed(3),
                limit,
                X,
                Y,
                ratio >= limit ? "PASS" : "CHECK",
              ],
            });
        }
      }
      return Array.from(results.values(), (v) => v.row);
    },
    { points, data: png.toString("base64") },
  );
  for (const row of summary) colors.push([...base, ...row]);
}
function report() {
  csv("coverage.csv", "state,theme,width,overflow,targets,below44", screens);
  csv(
    "targets.csv",
    "state,theme,width,area,kind,label,w,h,availability,size",
    table,
  );
  csv(
    "contrast.csv",
    "state,theme,width,area,kind,sample,fg,bg,minRatio,limit,x,y,result",
    colors,
  );
  csv(
    "system.csv",
    "state,theme,width,typographyOrSpinner,overflow,pngSha256",
    router,
  );
}
async function audit({
  page,
  theme,
  role,
  btn,
  field,
  dialog,
  goto,
  createLink,
}) {
  const check = (state, sizes) => survey(page, state, theme, sizes);
  await check("W09-Mars");
  await goto("/app/charts");
  await page.locator('main a[href*="/app/charts/"]').first().waitFor();
  await check("W08");
  await goto("/app");
  await page.waitForTimeout(650);
  await check("W02");
  await btn("Menu").click();
  await dialog.waitFor();
  await check("W01-drawer", [375, 320, 768]);
  await page.keyboard.press("Escape");
  const list = async () => {
    await goto("/app/profiles");
    await btn("Tính lá số cho hồ sơ QA Mars").waitFor();
  };
  await list();
  await check("W03");
  for (const [action, state] of [
    ["Tính lá số cho hồ sơ QA Mars", "W06"],
    ["Xóa hồ sơ QA Mars", "W07"],
  ]) {
    await btn(action).click();
    await dialog.waitFor();
    await check(state);
    await page.keyboard.press("Escape");
    await dialog.waitFor({ state: "hidden" });
  }
  for (const state of ["W04", "W05"]) {
    await (
      state === "W04" ? createLink : role("link", "Sửa hồ sơ QA Mars")
    ).click();
    await field("Họ và tên *").waitFor();
    await check(state + "-1");
    await field("Họ và tên *").fill("QA Check");
    await btn("Tiếp tục").click();
    await field("Ngày sinh *").waitFor();
    await check(state + "-2");
    if (state === "W04") {
      await field("Ngày sinh *").fill("1995-10-25");
      await role("combobox", "Nơi sinh").fill("Da Nang");
      await page.getByRole("option").first().waitFor();
      await check("W04-options");
    }
    await list();
  }
  await goto("/app/settings");
  await check("W10");
  await btn("Xoá tài khoản").click();
  await page.locator("main input[type=password]").waitFor();
  await check("W10-confirm");
  await btn("Huỷ").click();
}
async function marketing(theme) {
  const page = await open(theme);
  for (const [state, url] of [
    ["W11", "/knowledge"],
    ["W12", "/knowledge/how-to-read-a-natal-chart"],
    ["W13", "/knowledge/missing-prege"],
    ["W14", "/privacy"],
    ["W15", "/terms"],
    ["W16-404", "/missing-prege"],
  ]) {
    await page.goto(url);
    await page.locator("main h1").first().waitFor();
    if (state === "W12") await page.locator("article h2").first().waitFor();
    await survey(page, state, theme);
    if (state === "W11") {
      await page
        .getByRole("button", { name: "Hành tinh", exact: true })
        .click();
      await survey(page, "W11-filter", theme);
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
    await r.abort();
  });
  try {
    await fresh.goto("/terms", { waitUntil: "domcontentloaded" });
    const status = fresh.locator("main [role=status]");
    await expect(status).toHaveText("Đang tải trang...");
    await survey(fresh, "W17", theme);
  } finally {
    release();
  }
  await fresh.getByRole("heading", { name: "Đã có lỗi xảy ra" }).waitFor();
  await survey(fresh, "W16-router", theme);
  await fresh.close();
}
try {
  for (const theme of ["light", "dark"]) {
    await run(theme, audit);
  }

  if (record.length)
    write(
      "journey.txt",
      [
        new Date().toISOString(),
        "Chromium " + browser.version() + " vi-VN DPR 1 reduced motion",
        "Setup excluded: UI register, login, create QA Seed. 1995-10-25 08:30 Asia/Ho_Chi_Minh, synthetic names. Only location autocomplete uses fixture. One click or field fill per step. No force.",
        ...record,
      ].join("\n"),
    );
  for (const theme of ["light", "dark"]) await marketing(theme);
} finally {
  report();
  server.close();
  await browser.close();
}
