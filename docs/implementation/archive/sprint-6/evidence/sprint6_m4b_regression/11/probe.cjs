// Run from the isolated frontend root with Vite on loopback. No real accounts.
const { chromium } = require("@playwright/test");
const chart = require("./e2e/fixtures/chartFull.json");
const assert = require("node:assert/strict");
async function main() {
  const browser = await chromium.launch();
  try {
    for (const theme of ["light", "dark"]) {
      const p = await browser.newPage({
        colorScheme: theme,
        reducedMotion: "reduce",
        locale: "vi-VN",
      });
      const wait = async () => {
        await p.evaluate(async () => {
          await document.fonts.ready;
          await new Promise((r) =>
            requestAnimationFrame(() =>
              requestAnimationFrame(() => requestAnimationFrame(r)),
            ),
          );
        });
        await p.waitForTimeout(120);
      };
      await p.route("**/api/v1/auth/refresh", (r) =>
        r.fulfill({
          json: {
            accessToken: "mock",
            expiresIn: 3600,
            user: {
              id: "demo",
              displayName: "Người dùng mẫu",
              role: "user",
              email: "demo@example.test",
            },
          },
        }),
      );
      await p.route("**/api/v1/charts/" + chart.id, (r) =>
        r.fulfill({ json: chart }),
      );
      for (const path of [
        "/knowledge",
        "/knowledge/how-to-read-a-natal-chart",
        "/privacy",
        "/terms",
        "/missing-qa",
        "/app/charts/" + chart.id,
      ]) {
        const viewer = path.startsWith("/app");
        await p.setViewportSize({ width: 1440, height: 1000 });
        await p.goto("http://127.0.0.1:4281" + path);
        await p
          .locator(
            viewer
              ? "[data-sticky-active]"
              : path === "/knowledge"
                ? "article h2"
                : path === "/missing-qa"
                  ? "main h1"
                  : "article h2",
          )
          .first()
          .waitFor({ timeout: 25000 });
        await wait();
        const name = viewer ? "viewer" : path;
        if (viewer) {
          await p.setViewportSize({ width: 1366, height: 768 });
          await wait();
          console.log(
            theme,
            "1366x768",
            JSON.stringify(
              await p.evaluate(() => {
                const el = document.querySelector("[data-sticky-active]");
                return {
                  sticky: el.dataset.stickyActive,
                  twoColumn: el.dataset.twoColumn,
                  leftHeight:
                    el.firstElementChild.getBoundingClientRect().height,
                  scrollWidth: document.documentElement.scrollWidth,
                  innerWidth,
                };
              }),
            ),
          );
          await p.setViewportSize({ width: 1440, height: 1000 });
          await wait();
          const h = await p
            .locator("[data-sticky-active]")
            .evaluate(
              (e) =>
                Math.ceil(e.firstElementChild.getBoundingClientRect().height) +
                112,
            );
          for (const height of [1000, 999, 900, h, h - 1]) {
            await p.setViewportSize({ width: 1440, height });
            await wait();
            const values = await p.evaluate(() => {
              const left = document.querySelector("[data-sticky-active]"),
                height = left.firstElementChild.getBoundingClientRect().height;
              return {
                height,
                sticky: left.dataset.stickyActive,
                top: getComputedStyle(left).top,
                expected: height <= innerHeight - 112,
              };
            });
            console.log(theme, "1440x" + height, JSON.stringify(values));
          }
          await p.setViewportSize({ width: 1440, height: 1000 });
          await wait();
          console.log(
            theme,
            "viewer-boundaries",
            JSON.stringify(
              await p.evaluate(async () => {
                const left = document.querySelector("[data-sticky-active]"),
                  outer = left.parentElement.parentElement;
                const sleep = () => new Promise((r) => setTimeout(r, 250));
                const out = {};
                for (const w of [1009, 1010]) {
                  outer.style.width = w + "px";
                  await sleep();
                  out[w] = [
                    left.dataset.twoColumn,
                    getComputedStyle(left.parentElement).gridTemplateColumns,
                  ];
                }
                outer.style.width = "";
                await sleep();
                const dd = Array.from(document.querySelectorAll("dd")).find(
                  (e) =>
                    e.offsetWidth && getComputedStyle(e).maxWidth !== "none",
                );
                const td = document.querySelector("tbody td");
                if (td)
                  out.table = [
                    getComputedStyle(td).fontSize,
                    td.parentElement.getBoundingClientRect().height,
                  ];
                if (dd) {
                  const range = new Range();
                  const walker = document.createTreeWalker(
                    dd,
                    NodeFilter.SHOW_TEXT,
                  );
                  let text = "",
                    top;
                  lines: while (walker.nextNode()) {
                    const n = walker.currentNode;
                    for (let i = 0; i < n.length; i++) {
                      range.setStart(n, i);
                      range.setEnd(n, i + 1);
                      const rect = range.getBoundingClientRect();
                      if (!rect.width) continue;
                      if (top === undefined) top = rect.y;
                      if (rect.y > top + 10) break lines;
                      text += n.data[i];
                    }
                  }
                  out.firstLineCharacters = [
                    ...text.trim().normalize("NFC"),
                  ].length;
                  const dl = dd.closest("dl"),
                    box = dl.parentElement;
                  out.body = [
                    getComputedStyle(dd).fontSize,
                    getComputedStyle(dd).lineHeight,
                    getComputedStyle(dd).maxWidth,
                    dd.offsetWidth,
                  ];
                  for (const w of [983, 984]) {
                    box.style.width = w + "px";
                    out[w] = [
                      getComputedStyle(dl).gridTemplateColumns,
                      getComputedStyle(dl).gap,
                    ];
                  }
                  box.style.width = "";
                }
                return out;
              }),
            ),
          );
          continue;
        }
        for (const width of [1440, 1024, 768, 375, 320]) {
          await p.setViewportSize({ width, height: width > 800 ? 1000 : 812 });
          await wait();
          const row = await p.evaluate(() => {
            const one = (s) => document.querySelector(s),
              box = (e) => e.getBoundingClientRect(),
              css = (e) => getComputedStyle(e),
              h = one("main h1");
            const a = one("article"),
              g = one(".kb-article-grid"),
              svg = one('[data-testid="viewport-corner-arcs"] svg');
            const v = {
              theme: document.documentElement.dataset.theme,
              width: innerWidth,
              scroll: document.documentElement.scrollWidth,
              h1: css(h).fontSize + "/" + css(h).lineHeight,
            };
            if (g) {
              const title = a.querySelector("h2"),
                para = a.querySelector("p"),
                time = a.querySelector("time"),
                buttons = [
                  ...document.querySelectorAll("main button[aria-pressed]"),
                ];
              v.grid = [g.offsetWidth, css(g).gridTemplateColumns, css(g).gap];
              v.card = [
                box(a).top,
                css(a).padding,
                box(title).top - box(title.previousElementSibling).bottom,
                box(para).top - box(title).bottom,
              ];
              if (time)
                v.date = [
                  css(time.parentElement).paddingTop,
                  box(time).top - box(para).bottom,
                ];
              v.minFilter = [
                Math.min(...buttons.map((e) => e.offsetWidth)),
                Math.min(...buttons.map((e) => e.offsetHeight)),
              ];
              if (innerWidth === 1440) {
                let c = g.parentElement;
                for (const w of [655, 656, 1007, 1008]) {
                  c.style.width = w + "px";
                  v[w] = css(g).gridTemplateColumns;
                }
                c.style.width = "";
              }
            } else {
              const target = a || h.parentElement,
                para = [...target.querySelectorAll("p")].sort(
                  (l, r) => r.textContent.length - l.textContent.length,
                )[0];
              v.read = [
                box(target).width,
                css(para).fontSize,
                css(para).lineHeight,
              ];
              if (para.firstChild?.nodeType === 3) {
                const range = new Range(),
                  n = para.firstChild;
                for (let i = 1; i < n.length; i++) {
                  range.setStart(n, 0);
                  range.setEnd(n, i);
                  if (range.getClientRects().length > 1) {
                    v.line = i - 1;
                    break;
                  }
                }
              }
              v.arcs = [0, 0.5, 1].map((x) => {
                window.scrollTo({
                  top: document.documentElement.scrollHeight * x,
                  behavior: "instant",
                });
                return svg && box(svg).width
                  ? [
                      box(svg).width,
                      box(svg).left - box(target).right,
                      box(target).left - box(svg.nextElementSibling).right,
                    ]
                  : null;
              });
              window.scrollTo({ top: 0, behavior: "instant" });
            }
            return v;
          });
          console.log(theme, name, JSON.stringify(row));
          assert.equal(row.scroll, width);
          assert.equal(row.theme, theme);
        }
      }
      await p.close();
    }
  } finally {
    await browser.close();
  }
}
main().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
