const path = require("node:path");
const fs = require("node:fs");
const assert = require("node:assert/strict");
const { pathToFileURL } = require("node:url");
const req = require("node:module").createRequire(path.resolve("package.json"));
const { chromium, expect } = req("@playwright/test");
const [phase, out, subset] = process.argv.slice(2);
assert(["before", "after"].includes(phase));
fs.mkdirSync(out);
async function run() {
  const { chartFull, chartNoHouses } = await import(
    pathToFileURL(path.resolve("src/features/chart/api/mocks/fixtures.ts"))
  );
  const { createServer } = await import(pathToFileURL(req.resolve("vite")));
  const srv = await createServer({
    server: { host: "localhost", port: 5182, strictPort: true },
  });
  await srv.listen();
  let browser;
  const results = [];
  try {
    browser = await chromium.launch();
    console.log(browser.version(), phase);
    for (const theme of ["light", "dark"]) {
      const page = await browser.newPage({
        baseURL: "http://localhost:5182",
        colorScheme: theme,
        locale: "vi-VN",
        timezoneId: "Asia/Ho_Chi_Minh",
        reducedMotion: "reduce",
      });
      let state = "ready",
        release;
      await page.route("**/api/v1/**", async (r) => {
        const key = new URL(r.request().url()).pathname.split("/").at(-1);
        if (key === "refresh")
          return r.fulfill({
            json: {
              user: {
                id: "test",
                displayName: "Người dùng mẫu",
                email: "test@example.test",
                role: "user",
              },
              accessToken: "test",
              expiresIn: 900,
            },
          });
        if (key !== chartFull.id) return r.abort();
        if (state === "loading")
          await new Promise((resolve) => (release = resolve));
        if (state === "connection") return r.abort();
        const status = { "not-found": 404, forbidden: 403, server: 500 }[state];
        if (status)
          return r.fulfill({
            status,
            json: {
              status,
              errorCode: {
                404: "RESOURCE_NOT_FOUND",
                403: "FORBIDDEN",
                500: "INTERNAL_SERVER_ERROR",
              }[status],
            },
          });
        const data = structuredClone(
          state === "noHouses" ? chartNoHouses : chartFull,
        );
        if (state === "partial")
          data.planets = data.planets.filter((p) => p.name !== "Pluto");
        if (state === "long") data.engineVersion = "astroviet-".repeat(20);
        if (state === "invalid-data") data.planets = null;
        return r.fulfill({ json: data });
      });
      async function measure(width, mode) {
        if (mode === "loading") await page.goto("about:blank");
        state = mode;
        const height = width === 375 ? 812 : width === 320 ? 700 : 1000;
        await page.setViewportSize({ width, height });
        await page.goto(
          "/app/charts/" +
            chartFull.id +
            (mode === "loading" ? "#missing" : ""),
        );
        const main = page.locator("main"),
          h1 = main.locator("h1");
        const ready = ["ready", "long", "partial", "noHouses"].includes(mode);
        if (mode === "loading")
          await main.getByTestId("chart-viewer-skeleton").waitFor();
        else if (ready) await main.getByTestId("chart-wheel").waitFor();
        else
          await main
            .getByText(
              {
                "not-found": "Không tìm thấy lá số",
                forbidden: "Không tìm thấy lá số",
                server: "Không thể tải lá số",
                connection: "Không thể kết nối",
                "invalid-data": "Dữ liệu lá số không hợp lệ",
              }[mode],
              { exact: true },
            )
            .waitFor();
        await expect(h1).toHaveCount(1);
        if (mode !== "loading") await expect(h1).toBeFocused();
        await expect(
          main.getByRole("link", { name: /Hồ sơ sinh$/ }),
        ).toHaveAttribute("href", "/app/profiles");
        await page.evaluate(() => document.fonts.ready);
        await page.waitForTimeout(200);
        const info = await page.evaluate(() => {
          const q = (s) => document.querySelector(s),
            rect = (e) => e?.getBoundingClientRect(),
            heading = q("main h1"),
            dl = q("main dl"),
            back = q("main a[href='/app/profiles']"),
            wheel = q('[data-testid="chart-wheel"]');
          const card = Array.from(
            document.querySelectorAll("main [aria-labelledby]"),
          ).find((e) => e.querySelector("h2")?.textContent === "Biểu đồ lá số");
          const colors = {};
          for (const [key, node] of Object.entries({
            back,
            heading,
            dt: dl?.querySelector("dt"),
            dd: dl?.querySelector("dd"),
            time: dl?.querySelector("time"),
            engine: dl?.querySelector(":scope > div:last-child dd"),
            error: dl ? null : q("main h2"),
            description: dl ? null : q("main h2 + p"),
          })) {
            if (!node || node.offsetWidth === 0) continue;
            const r = rect(node),
              cs = getComputedStyle(node);
            colors[key] = [cs.color, cs.fontSize, r.x, r.y, r.width, r.height];
          }
          const children = dl ? [...dl.children] : [];
          return {
            theme: q("html").dataset.theme,
            scroll: document.documentElement.scrollWidth,
            focus: document.activeElement === heading,
            ring: getComputedStyle(heading).textDecorationColor,
            underline: getComputedStyle(heading).textDecorationLine,
            backHeight: rect(back).height,
            titleGap: rect(back).left - rect(heading).right,
            titleCenterDelta: rect(back).top + rect(back).height / 2 -
              rect(heading).top - rect(heading).height / 2,
            engineRightGap: dl ? rect(dl).right - rect(dl.lastElementChild).right : null,
            headingWidth: rect(heading).width,
            frameY: rect(card)?.top,
            wheelY: rect(wheel)?.top,
            rows: children.filter(
              (el, i) => !i || rect(el).top >= rect(children[i - 1]).bottom - 1,
            ).length,
            overflow: dl
              ? [...dl.querySelectorAll("dd,dt")].some(
                  (el) => el.scrollWidth > el.clientWidth + 1,
                )
              : false,
            gradient: getComputedStyle(q("main")).backgroundImage !== "none",
            colors,
          };
        });
        console.log(
          theme,
          width,
          mode,
          info.frameY,
          info.wheelY,
          info.rows,
          info.scroll,
          info.gradient,
          info.backHeight,
          info.overflow,
        );
        assert.equal(info.theme, theme);
        if (phase === "after") {
          assert(
            info.gradient &&
              info.scroll <= width &&
              !info.overflow &&
              info.backHeight >= 44 &&
              info.titleGap >= 12 &&
              Math.abs(info.titleCenterDelta) < 1,
          );
          if (ready) {
            assert(info.frameY > 0);
            if (width >= 1280 && mode === "ready") {
              assert.equal(info.rows, 1);
              assert(Math.abs(info.engineRightGap) < 1);
            }
          }
          if (mode === "partial")
            await expect(main.getByText("Dữ liệu chưa đầy đủ")).toBeVisible();
        }
        const name = ["m4b", phase, "viewer", mode, 0, theme, width].join("_") + ".png";
        results.push({ mode, width, height, name, ...info });
        await page.screenshot({ path: path.join(out, name), fullPage: false });
        if (phase === "after") {
          await page.addStyleTag({
            content:
              "main a svg{visibility:hidden}main h1,main a,main dt,main dd,main time,main h2,main p{ -webkit-text-fill-color: transparent !important; text-decoration:none!important }",
          });
          await page.screenshot({ path: path.join(out, "bg-" + name) });
        }
        if (mode === "loading") {
          assert(release);
          release();
          await main.getByTestId("chart-wheel").waitFor();
          await expect(h1).toBeFocused();
        }
      }
      if (phase === "after")
        for (const width of [1440, 375])
          for (const mode of ["not-found", "server", "loading"])
            await measure(width, mode);
      if (subset === "states") {
        await page.close();
        continue;
      }
      for (const w of [1440, 1280, 1024, 768, 375, 320])
        await measure(w, "ready");
      if (phase === "after")
        for (const mode of [
          "invalid-data",
          "not-found",
          "forbidden",
          "server",
          "connection",
          "long",
          "partial",
          "noHouses",
          "loading",
        ])
          await measure(320, mode);
      await page.close();
    }
    fs.writeFileSync(path.join(out, "measure.json"), JSON.stringify(results));
    console.log("PASS", results.length);
  } finally {
    await browser?.close();
    await srv.close();
  }
}
run().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
