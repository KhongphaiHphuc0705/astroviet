const { createRequire } = require("node:module");
const path = require("node:path");
const fs = require("node:fs");
const assert = require("node:assert/strict");
const fromFrontend = createRequire(path.resolve("package.json"));
const { chromium, expect } = fromFrontend("@playwright/test");
const { pathToFileURL } = require("node:url");
const dir = fs.mkdtempSync(
  path.join(require("node:os").tmpdir(), "astroviet-gb-4-"),
);
console.log("Output", dir);
const rows = [
  "route,state,step,theme,width,height,scrollWidth,innerWidth,regionWidth,rows,layout,minWidth,minHeight,focus,filename",
];
const colors = new Set();
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
async function run() {
  const { createServer } = await import(
    pathToFileURL(fromFrontend.resolve("vite")).href
  );
  const srv = await createServer({
    server: { host: "localhost", port: 5182, strictPort: true },
  });
  await srv.listen();
  let browser;
  try {
    browser = await chromium.launch();
    const users = [
      "Nguyễn Thị Ánh Nguyệt",
      "Trần Minh Hoàng",
      "Hồ sơ mẫu Đà Nẵng",
      "Lê Thị Thu Hà",
      "Hồ sơ chưa đặt tên",
      "Nguyễn Hoàng Minh Anh – Hồ sơ lưu trữ cá nhân",
      "Đỗ Mai",
      "Phạm Ngọc Anh",
      "Trần Thanh",
      "Lê Phương",
      "Hồ sơ cuối",
    ].map((label, i) => ({
      id: "b1a2c3d4-e5f6-4a1b-8c2d-3e4f5a6b7c" + String(i).padStart(2, "0"),
      label,
      fullName: i == 4 ? null : label,
      isBirthTimeKnown: i !== 1,
      birthTime: i === 1 ? null : "14:30:00",
      birthDate: "1995-05-12",
      placeName:
        i === 5
          ? "Thành phố Hồ Chí Minh, Việt Nam – Quận Bình Thạnh"
          : "Đà Nẵng, Việt Nam",
      latitude: 16.06,
      longitude: 108.2,
      historicalTimezoneId: "Asia/Ho_Chi_Minh",
      warnings: [],
    }));
    console.log(
      "Chromium",
      browser.version(),
      "synthetic fixtures, reduced motion",
    );
    for (const theme of ["light", "dark"]) {
      const page = await browser.newPage({
        baseURL: "http://localhost:5182",
        locale: "vi-VN",
        timezoneId: "Asia/Ho_Chi_Minh",
        colorScheme: theme,
        reducedMotion: "reduce",
      });
      page.setDefaultTimeout(14000);
      let state;
      const main = page.locator("main"),
        list = main.locator("ul"),
        dialog = page.getByRole("dialog");
      await page.route("**/api/v1/**", async (r) => {
        const u = new URL(r.request().url()),
          k = u.pathname.split("/").at(-1);
        if (k === "refresh")
          return r.fulfill({
            json: {
              user: {
                id: "test",
                displayName: "Người dùng mẫu",
                email: "fake@example.test",
                role: "user",
              },
              accessToken: "test",
              expiresIn: 900,
            },
          });
        if (k === users[0].id) return r.fulfill({ json: users[0] });
        if (k !== "birth-profiles") return r.abort();
        if (state === "error")
          return r.fulfill({ status: 500, json: { status: 500 } });
        if (state === "loading") return;
        assert.equal(u.searchParams.get("pageSize"), "10");
        const p = Number(u.searchParams.get("page")),
          total = state === "empty" ? 0 : state === "data" ? 6 : 11;
        return r.fulfill({
          json: {
            items: users.slice((p - 1) * 10, Math.min(p * 10, total)),
            page: p,
            pageSize: 10,
            total,
          },
        });
      });
      async function go(mode, extra = "") {
        state = mode;
        await page.goto("/app/profiles" + extra);
        await main.locator("h1").waitFor();
        if (extra) await main.locator("form").waitFor();
        else if (mode === "empty")
          await main.getByText("Bạn chưa có hồ sơ sinh nào").waitFor();
        else if (mode === "error") await main.getByRole("alert").waitFor();
        else if (mode === "loading") await main.getByRole("status").waitFor();
        else await list.waitFor();
        await page.evaluate(() => document.fonts.ready);
        await expect(page.locator("html")).toHaveAttribute("data-theme", theme);
      }
      async function measure(
        route,
        mode,
        step,
        w,
        shot = true,
        sidebar = "",
        exact = 0,
      ) {
        const h = w === 375 ? 812 : w === 320 ? 700 : w === 640 ? 500 : 1000;
        await page.setViewportSize({ width: w, height: h });
        if (exact)
          await list.evaluate((e, v) => (e.style.width = v + "px"), exact);
        await page.evaluate(() => window.scrollTo(0, 0));
        await wait(140);
        const m = await page.evaluate(() => {
          const q = (s) => document.querySelector(s),
            root = q("[role=dialog]") || q("main"),
            ul = root.querySelector("ul"),
            li = ul?.querySelector("li"),
            reg = ul || root.querySelector("form") || root;
          const all = [
            ...root.querySelectorAll(
              "a,button,input:not([type=radio]),label:has(input[type=radio])",
            ),
          ].filter((e) => e.offsetWidth);
          const dims = all.map((e) => e.getBoundingClientRect());
          const b = li
            ? [...li.children].map((e) => e.getBoundingClientRect())
            : [];
          const layout = li
            ? b[0].left === b[1].left
              ? "stacked"
              : b[3].top >= b[0].bottom
                ? "two-tier"
                : "horizontal"
            : "-";
          const colors = [
            ...root.querySelectorAll(
              "h1,h2,legend,p,a,button,label,span,input:not([type=radio],[type=checkbox])",
            ),
          ]
            .filter(
              (e) =>
                e.offsetWidth &&
                e.offsetHeight &&
                !e.disabled &&
                (!e.children.length ||
                  [...e.childNodes].some(
                    (n) => n.nodeType === 3 && n.textContent.trim(),
                  )),
            )
            .map((e) => {
              let a = e;
              while (
                a.parentElement &&
                getComputedStyle(a).backgroundColor === "rgba(0, 0, 0, 0)"
              )
                a = a.parentElement;
              return [
                e.tagName,
                getComputedStyle(e).color,
                getComputedStyle(a).backgroundColor,
                !!getComputedStyle(a).backgroundImage.includes("gradient") ||
                  (a.hasAttribute("data-app-layout") &&
                    !a.matches("[role=dialog]")),
              ];
            });
          return {
            sw: document.documentElement.scrollWidth,
            iw: innerWidth,
            reg: reg.offsetWidth,
            n: ul?.children.length || 0,
            layout,
            mw: Math.min(...dims.map((r) => r.width)),
            mh: Math.min(...dims.map((r) => r.height)),
            gradient:
              getComputedStyle(q("main")).backgroundImage.includes(
                "gradient",
              ) &&
              [...document.querySelectorAll("header,aside,footer")].every(
                (e) => getComputedStyle(e).backgroundImage === "none",
              ),
            overflow: [
              ...root.querySelectorAll("li,h1,h2,button,form,fieldset,label,p"),
            ]
              .filter(
                (x) => x.scrollWidth > x.clientWidth + 1 && x.clientWidth > 0,
              )
              .map((x) => x.tagName),
            anim: root.getAnimations({ subtree: true }).length,
            colors,
          };
        });
        const label = [
          theme,
          mode,
          w,
          m.reg,
          m.n,
          m.layout,
          m.mw,
          m.mh,
          m.overflow,
          m.gradient,
          m.anim,
        ];
        console.log(...label);
        for (const [tag, fg, bg, gradient] of m.colors)
          colors.add(JSON.stringify([theme, mode, tag, fg, bg, gradient]));
        assert(
          m.sw === m.iw &&
            m.gradient &&
            !m.overflow.length &&
            m.mw >= 44 &&
            m.mh >= 44 &&
            m.anim === 0,
          JSON.stringify(label),
        );
        if (route !== "profiles") assert(m.reg <= 720);
        if (exact) assert.equal(m.reg, exact);
        let focus = "-";
        if (m.n) {
          assert.equal(
            m.layout,
            m.reg >= 1024
              ? "horizontal"
              : m.reg >= 640
                ? "two-tier"
                : "stacked",
          );
          const first = list.locator("li").first();
          await main.getByRole("link", { name: "Tạo hồ sơ mới" }).focus();
          for (const item of [
            first.getByRole("button").first(),
            first.getByRole("link"),
            first.getByRole("button").last(),
          ]) {
            await page.keyboard.press("Tab");
            await expect(item).toBeFocused();
          }
          focus = "CTA>calc>edit>delete";
          await page.evaluate(() => {
            document.activeElement.blur();
            window.scrollTo(0, 0);
          });
        }
        const file = shot
          ? ["m4b", "after", route, mode, step, theme, w].join("_") + ".png"
          : "";
        if (shot)
          await page.screenshot({
            path: dir + "/" + file,
            fullPage: !["calculate", "delete"].includes(mode),
          });
        rows.push(
          [
            route,
            mode,
            step,
            theme,
            w,
            h,
            m.sw,
            m.iw,
            m.reg,
            m.n,
            m.layout,
            m.mw,
            m.mh,
            focus,
            file,
          ].join(","),
        );
      }
      const sizes = [1440, 375, 320];
      await go("data");
      for (const w of [...sizes, 768, 1024, 1280])
        await measure(
          "profiles",
          w === 1280 ? "expanded" : "data",
          0,
          w,
          sizes.includes(w) || w === 1280,
        );
      await page.getByRole("button", { name: "Thu gọn sidebar" }).click();
      await measure("profiles", "collapsed", 0, 1280);
      await page.getByRole("button", { name: "Mở rộng sidebar" }).click();
      for (const n of [639, 640, 1023, 1024])
        await measure("profiles", "threshold", 0, 1440, false, "", n);
      await list.evaluate((e) => e.style.removeProperty("width"));
      await measure("profiles", "reflow200", 0, 640, false);
      for (const mode of ["calculate", "delete"]) {
        for (const w of sizes) {
          await page.setViewportSize({ width: w, height: 900 });
          const trigger = list
            .locator("li")
            .nth(mode === "calculate" ? 1 : 0)
            .getByRole("button")
            .nth(mode === "calculate" ? 0 : 1);
          await trigger.click();
          await expect(
            dialog.getByRole("button", {
              name: mode === "calculate" ? "Đóng" : "Hủy",
              exact: true,
            }),
          ).toBeFocused();
          await measure("profiles", mode, 0, w);
          await page.keyboard.press("Escape");
          await expect(trigger).toBeFocused();
        }
      }
      for (const mode of ["empty", "error", "loading", "full"]) {
        await go(mode);
        for (const w of [1440, 375, 320])
          await measure("profiles", mode, 0, w, w !== 320);
      }
      await main.getByRole("button", { name: "Trang sau" }).click();
      await expect(list.locator("li")).toHaveCount(1);
      for (const w of sizes) await measure("profiles", "last", 0, w, w !== 375);
      for (const route of ["new", "edit"]) {
        await go(route, route === "new" ? "/new" : "/" + users[0].id + "/edit");
        for (const w of [...sizes, 768, 1024])
          await measure(route, "ready", 1, w, sizes.includes(w));
        if (route === "new")
          await main.getByLabel("Họ và tên *").fill("Nguyễn Minh Anh");
        await main.getByRole("button", { name: "Tiếp tục" }).click();
        await main.getByText("Bước 2/2").waitFor();
        for (const w of [...sizes, 768, 1024])
          await measure(route, "ready", 2, w, sizes.includes(w));
        if (route === "new") {
          await main.getByRole("checkbox").click();
          await measure(route, "unknown", 2, 320);
          await main.getByRole("button", { name: "Hoàn tất" }).click();
          await expect(main.getByLabel("Ngày sinh *")).toBeFocused();
          await measure(route, "invalid", 2, 375);
        }
      }
      await page.close();
    }
    fs.writeFileSync(path.join(dir, "responsive.csv"), rows.join("\n") + "\n");
    fs.writeFileSync(
      path.join(dir, "colors.json"),
      "[" + [...colors].join(",") + "]",
    );
    console.log("PASS", rows.length - 1);
  } finally {
    await browser?.close();
    await srv.close();
  }
}
run().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
