import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { gzipSync } from "node:zlib";

import { expect, test } from "@playwright/test";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST_DIR = path.resolve(__dirname, "..", "dist");
const LANDING_HTML_PATH = path.join(DIST_DIR, "landing.html");
const INDEX_HTML_PATH = path.join(DIST_DIR, "index.html");
const SITEMAP_PATH = path.join(DIST_DIR, "sitemap.xml");
const ROBOTS_PATH = path.join(DIST_DIR, "robots.txt");
const OG_IMAGE_PATH = path.join(
  DIST_DIR,
  "og",
  "astroviet-landing-1200x630.png",
);

const PNG_SIGNATURE = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a] as const;
const MAX_OG_BYTES = 300 * 1024;

function ensureBuildArtifactsOrSkip() {
  if (!fs.existsSync(LANDING_HTML_PATH)) {
    if (process.env.CI) {
      throw new Error(
        `Missing required build artifact "${LANDING_HTML_PATH}" in CI. Ensure "npm run build" runs before Playwright E2E.`,
      );
    }
    test.skip(
      true,
      "dist/landing.html is not built locally — run `npm run build` in frontend/ to execute build-output checks.",
    );
  }
}

test.describe("Landing Build Output Verification (dist/) — M4 S6.4.6", () => {
  test("KG-S6-23: production entry stays within the M4b gzip budget", () => {
    ensureBuildArtifactsOrSkip();

    // B-05, Node gzipSync defaults. Check the entry Vite actually serves.
    const baselineBytes = 80_785;
    const html = fs.readFileSync(INDEX_HTML_PATH, "utf8");
    const entry = html.match(
      /<script\b[^>]*type="module"[^>]*src="(\/assets\/[^"]+\.js)"/,
    )?.[1];
    if (!entry) throw new Error("Missing Vite module entry in dist/index.html");

    const bytes = gzipSync(fs.readFileSync(path.join(DIST_DIR, entry))).length;
    expect(bytes, entry).toBeLessThanOrEqual(baselineBytes + 2_000);
  });

  test("dist/landing.html has complete raw SEO/OG tags, display font preload, prerender marker, and real hero content", () => {
    ensureBuildArtifactsOrSkip();

    const html = fs.readFileSync(LANDING_HTML_PATH, "utf8");

    expect(html).toContain(
      '<title data-base-title="AstroViet">AstroViet — Bản đồ sao phương Tây và kiến thức chiêm tinh</title>',
    );
    expect(html).toContain(
      'rel="preload" as="font" type="font/woff2" crossorigin href="/fonts/newsreader/newsreader-semibold.woff2"',
    );
    expect(html).toMatch(
      /<meta name="description" content="[^"]+" data-prerendered="1" \/>/,
    );
    expect(html).toMatch(
      /<link rel="canonical" href="https?:\/\/[^"]+\/" data-prerendered="1" \/>/,
    );
    expect(html).toContain(
      '<meta property="og:type" content="website" data-prerendered="1" />',
    );
    expect(html).toMatch(
      /<meta property="og:image" content="https?:\/\/[^"]+\/og\/astroviet-landing-1200x630\.png" data-prerendered="1" \/>/,
    );
    expect(html).toContain(
      '<meta property="og:image:width" content="1200" data-prerendered="1" />',
    );
    expect(html).toContain(
      '<meta property="og:image:height" content="630" data-prerendered="1" />',
    );
    expect(html).toMatch(
      /<meta property="og:image:alt" content="[^"]+" data-prerendered="1" \/>/,
    );
    expect(html).not.toMatch(/twitter:/i);

    expect(html).toContain(
      '<div id="root" data-prerendered="1" data-prerender-route="/" data-prerender-version="1">',
    );
    expect(html).toContain('id="main-content"');
    expect(html).toContain("Khám phá bản đồ sao phương Tây của bạn");
    expect(html).not.toMatch(/coming\s+soon/i);

    const h1Matches = html.match(/<h1\b[^>]*>[\s\S]*?<\/h1>/gi) ?? [];
    expect(h1Matches).toHaveLength(1);
  });

  test("dist/index.html stays a neutral SPA shell and all 17 KB files contain 0 og:image", () => {
    ensureBuildArtifactsOrSkip();

    const indexHtml = fs.readFileSync(INDEX_HTML_PATH, "utf8");
    expect(indexHtml).toContain("<title>AstroViet</title>");
    expect(indexHtml).not.toContain('rel="canonical"');
    expect(indexHtml).not.toContain('property="og:');
    expect(indexHtml).not.toContain("data-prerendered");
    expect(indexHtml).not.toContain("newsreader-semibold.woff2");

    const kbHtmlPaths = [
      path.join(DIST_DIR, "knowledge.html"),
      path.join(DIST_DIR, "knowledge", "index.html"),
    ];
    const knowledgeDir = path.join(DIST_DIR, "knowledge");
    for (const entry of fs.readdirSync(knowledgeDir)) {
      if (entry.endsWith(".html") && entry !== "index.html") {
        kbHtmlPaths.push(path.join(knowledgeDir, entry));
      }
    }

    expect(kbHtmlPaths).toHaveLength(17);
    for (const kbFile of kbHtmlPaths) {
      const kbHtml = fs.readFileSync(kbFile, "utf8");
      expect(kbHtml, `Unexpected og:image in ${kbFile}`).not.toContain(
        "og:image",
      );
    }
  });

  test("dist/sitemap.xml lists 17 unique URLs (root / first), robots.txt preserves /app/ disallow, and OG PNG is valid 1200x630 <= 300 KB", () => {
    ensureBuildArtifactsOrSkip();

    const sitemap = fs.readFileSync(SITEMAP_PATH, "utf8");
    const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
    expect(locs).toHaveLength(17);
    expect(new Set(locs).size).toBe(17);
    expect(locs[0]).toMatch(/^https?:\/\/[^/]+\/$/);
    expect(locs[1]).toMatch(/^https?:\/\/[^/]+\/knowledge$/);

    const robots = fs.readFileSync(ROBOTS_PATH, "utf8");
    expect(robots).toContain("User-agent: *");
    expect(robots).toContain("Disallow: /app/");
    expect(robots).toMatch(/Sitemap:\s+https?:\/\/[^/]+\/sitemap\.xml/);

    expect(fs.existsSync(OG_IMAGE_PATH)).toBe(true);
    const pngBytes = fs.readFileSync(OG_IMAGE_PATH);
    expect(pngBytes.byteLength).toBeGreaterThan(24);
    expect(pngBytes.byteLength).toBeLessThanOrEqual(MAX_OG_BYTES);
    for (let i = 0; i < PNG_SIGNATURE.length; i += 1) {
      expect(pngBytes[i]).toBe(PNG_SIGNATURE[i]);
    }
    expect(pngBytes.toString("ascii", 12, 16)).toBe("IHDR");
    expect(pngBytes.readUInt32BE(16)).toBe(1200);
    expect(pngBytes.readUInt32BE(20)).toBe(630);
  });
});
