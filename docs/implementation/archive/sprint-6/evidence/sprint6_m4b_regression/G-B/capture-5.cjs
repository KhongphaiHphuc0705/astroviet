const { createRequire } = require("node:module");
const path = require("node:path");
const fs = require("node:fs");
const assert = require("node:assert/strict");
const fromFrontend = createRequire(path.resolve("package.json"));
const { chromium, expect } = fromFrontend("@playwright/test");
const { pathToFileURL } = require("node:url");
const dir = fs.mkdtempSync(
  path.join(require("node:os").tmpdir(), "astroviet-gb-5-"),
);
console.log("Output", dir);
const rows = [
  "route,state,step,theme,width,height,scrollWidth,innerWidth,regionWidth,rows,layout,minWidth,minHeight,focus,filename,rowHeight,gap,headingPx,timePx,sidebar,zoom",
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
      "Nguyễn Hoàng Minh Anh – Hồ sơ lưu trữ gia đình",
      "Đỗ Mai",
      "Phạm Ngọc Anh",
      "Trần Thanh",
      "Lê Phương",
      "Hồ sơ cuối",
    ].map((label, i) => ({
      id: "b1a2c3d4-e5f6-4a1b-8c2d-3e4f5a6b7c" + String(i).padStart(2, "0"),
      label,
      fullName: i == 2 ? null : label,
    }));
    const charts = Array.from({ length: 13 }, (_, i) => ({
      id: "ac123456-abcd-4123-8bcd-ccddddeeee" + String(i).padStart(2, "0"),
      birthProfileId:
        i === 6
          ? null
          : i === 7
            ? "unresolved"
            : users[i === 0 ? 0 : (i - 1) % 10].id,
      houseSystem: [
        "Placidus",
        "WholeSign",
        "Placidus",
        "Porphyry",
        "Koch",
        "Placidus",
      ][i % 6],
      calculatedAt:
        "2026-12-" + String(20 - i).padStart(2, "0") + "T02:15:00.000Z",
      birthProfileLabel: null,
    }));
    console.log(
      "Chromium",
      browser.version(),
      "synthetic, reduced motion, /charts?pageSize=12 and /birth-profiles?pageSize=100",
    );
    for (const theme of ["light", "dark"]) {
      const page = await browser.newPage({
        baseURL: "http://localhost:5182",
        locale: "vi-VN",
        timezoneId: "Asia/Ho_Chi_Minh",
        colorScheme: theme,
        reducedMotion: "reduce",
      });
      page.setDefaultTimeout(30000);
      let state,
        delayed,
        releasePage,
        releaseNames,
        error = false;
      const main = page.locator("main"),
        list = main.locator("ul"),
        items = main.getByRole("listitem");
      const next = main.getByRole("button", { name: "Sau", exact: true }),
        prev = main.getByRole("button", { name: "Trước", exact: true });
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
        const fail = () => r.fulfill({ status: 500, json: { status: 500 } });
        if (k === "birth-profiles") {
          assert.equal(u.searchParams.get("pageSize"), "100");
          assert.equal(u.searchParams.get("page"), "1");
          if (state === "late")
            await new Promise((resolve) => (releaseNames = resolve));
          if (state === "unavailable") return fail();
          return r.fulfill({
            json: {
              items: users,
              page: 1,
              pageSize: 100,
              total: state === "full" ? 101 : users.length,
            },
          });
        }
        if (k !== "charts") return r.abort();
        assert.equal(u.searchParams.get("pageSize"), "12");
        const p = Number(u.searchParams.get("page")),
          size = state === "custom" ? 2 : 12;
        if (state === "loading") return;
        if (state === "error" || error || (state === "pageError" && p === 2))
          return fail();
        if (p === 2 && delayed)
          await new Promise((resolve) => (releasePage = resolve));
        if (state === "range" && p === 2) state = "shrunk";
        const total =
          {
            shrunk: 4,
            data: 6,
            empty: 0,
            custom: 3,
            one: 1,
            twelve: 12,
            late: 6,
            unavailable: 6,
            range: p === 1 ? 13 : 4,
          }[state] ?? 13;
        return r.fulfill({
          json: {
            items: charts.slice((p - 1) * size, Math.min(p * size, total)),
            page: p,
            pageSize: size,
            total,
          },
        });
      });
      async function go(mode) {
        state = mode;
        await page.goto("/app/charts");
        await main.locator("h1").waitFor();
        if (mode === "empty")
          await main.getByText("Bạn chưa có lá số nào").waitFor();
        else if (mode === "error") await main.getByRole("alert").waitFor();
        else if (mode === "loading") await main.getByRole("status").waitFor();
        else {
          await list.waitFor();
          if (mode === "late")
            await main
              .getByText("Đang tải tên hồ sơ…")
              .first()
              .waitFor({ state: "attached" });
          else if (mode === "unavailable")
            await main.getByText("Không tải được tên hồ sơ").first().waitFor();
          else await main.getByText(users[0].label).first().waitFor();
        }
        await page.evaluate(() => document.fonts.ready);
        await expect(page.locator("html")).toHaveAttribute("data-theme", theme);
      }
      async function measure(mode, w, shot = false, exact = 0, zoom = 1) {
        const h = w === 375 ? 812 : w === 320 ? 700 : w === 640 ? 500 : 1000;
        await page.setViewportSize({ width: w, height: h });
        await page.evaluate((z) => {
          document.documentElement.style.zoom = z === 1 ? "" : z;
          document.activeElement.blur();
          window.scrollTo(0, 0);
        }, zoom);
        if (exact)
          await list.evaluate((e, v) => (e.style.width = v + "px"), exact);
        await wait(340);
        const m = await main.evaluate((root) => {
          const ul = root.querySelector("ul"),
            reg =
              ul || root.querySelector("[role=status][aria-busy=true]") || root,
            li =
              ul?.querySelector("li") ||
              root.querySelector("[role=status] > div[aria-hidden=true]");
          const all = [...root.querySelectorAll("a,button")].filter(
            (e) => e.offsetWidth,
          );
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
            ...root.querySelectorAll("h1,h2,p,a,button,span,time,div"),
          ]
            .filter(
              (e) =>
                e.offsetWidth > 1 &&
                e.offsetHeight > 1 &&
                !e.closest(":disabled") &&
                [...e.childNodes].some(
                  (n) => n.nodeType === 3 && n.textContent.trim(),
                ),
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
                root.contains(a) ? "solid" : "gradient",
                getComputedStyle(e).opacity,
              ];
            });
          const style = (q) =>
            ul ? getComputedStyle(ul.querySelector(q)).fontSize : "-";
          return {
            sw: document.documentElement.scrollWidth,
            iw: innerWidth,
            reg: reg.offsetWidth,
            n: ul?.children.length || 0,
            layout,
            mw: dims.length ? Math.min(...dims.map((r) => r.width)) : "-",
            mh: dims.length ? Math.min(...dims.map((r) => r.height)) : "-",
            gradient:
              getComputedStyle(root).backgroundImage.includes("gradient") &&
              [...document.querySelectorAll("header,aside,footer")].every(
                (e) => getComputedStyle(e).backgroundImage === "none",
              ),
            overflow: [
              ...root.querySelectorAll(
                "li,h1,h2,button,time,a,nav,p,li > span",
              ),
            ]
              .filter(
                (x) => x.scrollWidth > x.clientWidth + 1 && x.clientWidth > 0,
              )
              .map((x) => x.tagName),
            anim: root.getAnimations({ subtree: true }).length,
            colors,
            rowHeight: li?.offsetHeight || 0,
            gap: li ? getComputedStyle(li.parentElement).rowGap : "-",
            heading: style("h2"),
            time: style("time"),
            side: document.querySelector("aside")?.offsetWidth || 0,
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
          m.rowHeight,
          m.heading,
          m.time,
          m.side,
          zoom,
        ];
        console.log(...label);
        for (const v of m.colors)
          colors.add(JSON.stringify([theme, mode, ...v]));
        assert(
          m.sw === m.iw &&
            m.gradient &&
            !m.overflow.length &&
            (m.mw === "-" || (m.mw >= 44 && m.mh >= 44)) &&
            m.anim === 0,
          JSON.stringify(label),
        );
        if (exact) assert.equal(m.reg, exact);
        let focus = "-";
        if (m.n || mode === "loading") {
          const reg = m.reg;
          assert.equal(
            m.layout,
            reg >= 1024 ? "horizontal" : reg >= 640 ? "two-tier" : "stacked",
          );
          assert.equal(m.gap, "12px");
          if (m.layout === "horizontal") assert(m.rowHeight >= 80);
        }
        if (m.n) {
          assert.equal(m.heading, "18px");
          assert.equal(m.time, "15px");
          const actions = main.locator("button:enabled,a");
          const count = await actions.count();
          const first = actions.first();
          await first.focus();
          for (let i = 0; i < count; i++) {
            if (i) await page.keyboard.press("Tab");
            const action = actions.nth(i);
            await expect(action).toBeFocused();
            if (await action.evaluate((e) => e.tagName === "A")) {
              const idx = await action.evaluate((a) =>
                Array.from(a.closest("ul").querySelectorAll("a")).indexOf(a),
              );
              await expect(action).toHaveAttribute(
                "href",
                "/app/charts/" +
                  charts[
                    idx + (mode === "last" ? 12 : mode === "customLast" ? 2 : 0)
                  ].id,
              );
            }
          }
          if (count > 1) {
            await page.keyboard.press("Shift+Tab");
            await expect(actions.nth(count - 2)).toBeFocused();
          }
          focus =
            "first>" +
            String(count - 1) +
            "Tab" +
            (count > 1 ? ">ShiftTab" : "");
          await page.evaluate(() => {
            document.activeElement.blur();
            window.scrollTo(0, 0);
          });
        }
        const file = shot
          ? ["m4b", "after", "charts", mode, 0, theme, w].join("_") + ".png"
          : "";
        if (shot)
          await page.screenshot({ path: dir + "/" + file, fullPage: true });
        rows.push(
          [
            "charts",
            mode,
            0,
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
            m.rowHeight,
            m.gap,
            m.heading,
            m.time,
            m.side,
            zoom,
          ].join(","),
        );
      }

      await go("data");
      for (const w of [1440, 375, 320, 768, 1024, 1280])
        await measure(
          w === 1280 ? "expanded" : "data",
          w,
          ![768, 1024].includes(w),
        );
      await page.getByRole("button", { name: "Thu gọn sidebar" }).click();
      await measure("collapsed", 1280, true);
      await page.getByRole("button", { name: "Mở rộng sidebar" }).click();
      for (const n of [639, 640, 1023, 1024])
        await measure("threshold", 1440, false, n);
      await list.evaluate((e) => e.style.removeProperty("width"));
      await measure("reflow200", 640);
      await measure("zoom200", 1280, false, 0, 2);
      await page.setViewportSize({ width: 1440, height: 1000 });
      for (const state of [
        "empty",
        "loading",
        "error",
        "one",
        "twelve",
        "unavailable",
        "late",
        "full",
      ]) {
        await go(state);
        for (const w of [1440, 375, 320])
          await measure(
            state,
            w,
            w !== 320 && !["one", "twelve"].includes(state),
          );
        if (["one", "twelve"].includes(state))
          await expect(next).toHaveCount(0);
        if (state === "late") {
          releaseNames();
          await expect(main.getByText(users[0].label).first()).toBeVisible();
        }
      }
      await expect(items).toHaveCount(12);
      await expect(main.getByText("Không xác định được hồ sơ")).toBeVisible();
      await expect(main.getByText("Hồ sơ đã xoá hoặc không còn")).toBeVisible();
      await expect(prev).toBeDisabled();
      await expect(next).toBeEnabled();
      await expect(main.locator("[aria-current=page]")).toHaveText(
        "Trang 1 / 2",
      );
      delayed = true;
      await next.click();
      await expect(main.locator("[aria-busy=true] ul")).toBeVisible();
      await expect(next).toBeDisabled();
      await expect(prev).toBeDisabled();
      await measure("placeholder", 375, true);
      await expect.poll(() => typeof releasePage).toBe("function");
      releasePage();
      delayed = false;
      await expect(items).toHaveCount(1);
      await expect(prev).toBeEnabled();
      await expect(next).toBeDisabled();
      await expect(main.locator("[aria-current=page]")).toHaveText(
        "Trang 2 / 2",
      );
      for (const w of [1440, 375, 320]) await measure("last", w, true);
      await measure("last", 1280);
      await page.getByRole("button", { name: "Thu gọn sidebar" }).click();
      await measure("last", 1280);
      await expect(main.locator("[aria-current=page]")).toHaveText(
        "Trang 2 / 2",
      );
      await page.getByRole("button", { name: "Mở rộng sidebar" }).click();
      console.log(
        "PASS 12+1 rows, placeholder/aria-busy, disabled boundaries, last page survives collapse",
      );
      await go("custom");
      await measure("custom", 375);
      await next.click();
      await expect(items).toHaveCount(1);
      await measure("customLast", 375);
      await go("range");
      await next.click();
      await main.getByRole("button", { name: "Về trang cuối" }).waitFor();
      await measure("range", 320, true);
      await main.getByRole("button", { name: "Về trang cuối" }).click();
      await expect(items).toHaveCount(4, { timeout: 15000 });
      await go("pageError");
      await next.click();
      await main.getByRole("button", { name: "Về trang đầu" }).waitFor();
      await measure("pageError", 320, true);
      await main.getByRole("button", { name: "Về trang đầu" }).click();
      await expect(items).toHaveCount(12);
      console.log(
        "PASS server size 2, out of range -> last, page error -> first",
      );
      await go("data");
      error = true;
      await page.evaluate(() => {
        document.dispatchEvent(new Event("visibilitychange"));
        window.dispatchEvent(new Event("visibilitychange"));
      });
      await main.getByRole("alert").waitFor({ timeout: 15000 });
      await measure("cache", 320, true);
      error = false;
      await main.getByRole("button", { name: "Thử lại" }).click();
      await expect(main.getByRole("alert")).toHaveCount(0);
      await expect(items).toHaveCount(6);
      console.log("PASS cache retained, retry");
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
