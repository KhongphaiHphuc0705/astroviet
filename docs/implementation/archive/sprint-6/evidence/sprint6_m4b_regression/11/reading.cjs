// Run from the after frontend archive with Vite before on 4282 and after on 4281.
// Local Vite servers, no backend. Delaying and then aborting one lazy route tests W17 and W16.
const { chromium } = require("@playwright/test");
const assert = require("node:assert/strict");

const crypto = require("node:crypto");
const path = require("node:path");
async function main() {
  const browser = await chromium.launch();
  try {
    for (const [label, url] of [
      ["before", "http://127.0.0.1:4282/"],
      ["after", "http://127.0.0.1:4281/"],
    ]) {
      for (const theme of ["light", "dark"]) {
        const page = await browser.newPage({
          colorScheme: theme,
          reducedMotion: "reduce",
          locale: "vi-VN",
        });
        await page.route("http://localhost:3000/**", (r) =>
          r.fulfill({ status: 401, json: { errorCode: "UNAUTHORIZED" } }),
        );
        const ready = async (selector) => {
          await page.locator(selector).first().waitFor({ timeout: 18000 });
          await page.evaluate(() => document.fonts.ready);
          await page.waitForTimeout(300);
        };
        page.on("pageerror", (err) => console.log(err.message.slice(0, 120)));
        await page.goto(url + "knowledge");
        for (const width of [1440, 375, 320]) {
          await page.setViewportSize({
            width,
            height: width === 1440 ? 1000 : 812,
          });
          await ready("article h2");
          console.log(
            label,
            theme,
            width,
            "W11",
            JSON.stringify(
              await page.evaluate(() => {
                const q = (s) => document.querySelector(s),
                  rect = (e) => e.getBoundingClientRect(),
                  first = q("article");
                const result = {
                  firstY: rect(first).top,
                  width: rect(first).width,
                  overflow: document.documentElement.scrollWidth - innerWidth,
                };
                if (q(".kb-article-grid")) {
                  const h = q("main h1"),
                    group = q('main [role="group"]');
                  const parts = [
                    q("main"),
                    h,
                    h.nextElementSibling,
                    group.firstElementChild,
                    group.lastElementChild,
                    q('main [role="status"]'),
                    first,
                  ];
                  result.gaps = parts
                    .slice(1)
                    .map(
                      (x, i) =>
                        rect(x).top -
                        (i ? rect(parts[i]).bottom : rect(parts[i]).top),
                    );
                  const cards = [...document.querySelectorAll("article")];
                  result.minSeparatorGap = Math.min(
                    ...cards.map(
                      (e) =>
                        rect(e.querySelector("time").parentElement).top -
                        rect(e.querySelector("p")).bottom,
                    ),
                  );
                  result.dateAligned = cards.every((e) =>
                    cards.every(
                      (f) =>
                        rect(e).top !== rect(f).top ||
                        rect(e.querySelector("time")).top ===
                          rect(f.querySelector("time")).top,
                    ),
                  );
                }
                return result;
              }),
            ),
          );
        }
        if (label === "after") {
          await page.setViewportSize({ width: 1440, height: 1000 });
          await page.goto(url + "knowledge/how-to-read-a-natal-chart");
          await ready("article h2");
          console.log(
            label,
            theme,
            "W12",
            JSON.stringify(
              await page.evaluate(() => {
                const para = [...document.querySelectorAll("article p")].sort(
                  (a, b) => b.textContent.length - a.textContent.length,
                )[0];
                const r = new Range(),
                  n = para.firstChild;
                for (let i = 1; i <= n.length; i++) {
                  r.setStart(n, 0);
                  r.setEnd(n, i);
                  if (r.getClientRects().length > 1) {
                    const s = n.data.slice(0, i - 1);
                    return {
                      raw: s.length,
                      visible: [...s.trim().normalize("NFC")].length,
                      endsWithBlank: s !== s.trimEnd(),
                    };
                  }
                }
              }),
            ),
          );
          let release;
          const gate = new Promise((resolve) => {
            release = resolve;
          });
          await page.route("**/src/pages/legal/terms/page.tsx*", async (r) => {
            await gate;
            await r.abort();
          });
          await page.goto(url + "terms", { waitUntil: "domcontentloaded" });
          try {
            await ready('main [role="status"]');
            console.log(
              label,
              theme,
              "W17",
              await page.locator('main [role="status"]').first().textContent(),
            );
          } finally {
            release();
          }
          await ready("main h1");
          assert.equal(
            await page.locator("main h1").innerText(),
            "Đã có lỗi xảy ra",
          );
          for (const width of [1440, 375, 320]) {
            await page.setViewportSize({
              width,
              height: width === 1440 ? 1000 : 812,
            });
            await ready("main h1");
            const row = await page.evaluate(() => {
              const h = document.querySelector("main h1"),
                p = h.nextElementSibling;
              const size = (e) => [
                getComputedStyle(e).fontSize,
                getComputedStyle(e).lineHeight,
              ];
              return {
                heading: size(h),
                body: size(p),
                gap:
                  p.getBoundingClientRect().top -
                  h.getBoundingClientRect().bottom,
                arcs: document
                  .querySelector('[data-testid="viewport-corner-arcs"] svg')
                  ?.getBoundingClientRect().width,
                overflow: document.documentElement.scrollWidth - innerWidth,
              };
            });
            const file = "W16-router-" + theme + "-" + width + ".png";
            const png = await page.screenshot({
              path: path.join("originals", file),
            });
            console.log(
              label,
              theme,
              width,
              "W16",
              JSON.stringify(row),
              file,
              png.length,
              crypto.createHash("sha256").update(png).digest("hex"),
            );
            assert.equal(row.overflow, 0);
          }
        }
        await page.close();
      }
    }
  } finally {
    await browser.close();
  }
}
main().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
