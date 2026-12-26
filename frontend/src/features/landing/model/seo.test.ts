import { describe, expect, it } from "vitest";

import {
  buildLandingSeo,
  DEFAULT_LANDING_DEV_SITE_URL,
  LANDING_DESCRIPTION,
  LANDING_OG_IMAGE_ALT,
  LANDING_OG_IMAGE_HEIGHT,
  LANDING_OG_IMAGE_PATH,
  LANDING_OG_IMAGE_WIDTH,
  LANDING_TITLE,
  LandingSeoError,
  normalizeLandingSiteUrl,
  resolveLandingSiteUrl,
  serializeLandingHeadTags,
} from "./seo";

describe("Landing SEO model (S6.4.3a · K-08, O-M4-07/08/09)", () => {
  it("matches approved K-08 copy and character length budgets", () => {
    expect(LANDING_TITLE).toBe(
      "AstroViet — Bản đồ sao phương Tây và kiến thức chiêm tinh",
    );
    expect(LANDING_TITLE.length).toBe(57);
    expect(LANDING_TITLE.length).toBeLessThanOrEqual(60);

    expect(LANDING_DESCRIPTION).toBe(
      "Lập bản đồ sao cá nhân (lá số natal), xem bánh xe lá số trực quan, đọc diễn giải cơ bản và 15 bài kiến thức chiêm tinh phương Tây bằng tiếng Việt.",
    );
    expect(LANDING_DESCRIPTION.length).toBe(146);
    expect(LANDING_DESCRIPTION.length).toBeLessThanOrEqual(160);
    expect(LANDING_DESCRIPTION).not.toMatch(/Swiss Ephemeris/i);

    expect(LANDING_OG_IMAGE_ALT).toBe(
      "AstroViet — Bản đồ sao phương Tây và kiến thức chiêm tinh bằng tiếng Việt",
    );
    expect(LANDING_OG_IMAGE_ALT.length).toBe(73);
  });

  it("builds root canonical with trailing slash and absolute og:image when siteUrl is provided", () => {
    const seo = buildLandingSeo("https://astroviet.example/");

    expect(seo.title).toBe(LANDING_TITLE);
    expect(seo.description).toBe(LANDING_DESCRIPTION);
    expect(seo.canonicalUrl).toBe("https://astroviet.example/");
    expect(seo.robots).toBeUndefined();
    expect(seo.openGraph).toEqual({
      type: "website",
      title: LANDING_TITLE,
      description: LANDING_DESCRIPTION,
      url: "https://astroviet.example/",
      image: `https://astroviet.example${LANDING_OG_IMAGE_PATH}`,
      imageWidth: LANDING_OG_IMAGE_WIDTH,
      imageHeight: LANDING_OG_IMAGE_HEIGHT,
      imageAlt: LANDING_OG_IMAGE_ALT,
    });
    expect("twitter" in seo).toBe(false);
  });

  it("omits canonical, og:url, and og:image when siteUrl is undefined (never guesses domain)", () => {
    const seo = buildLandingSeo(undefined);

    expect(seo.title).toBe(LANDING_TITLE);
    expect(seo.description).toBe(LANDING_DESCRIPTION);
    expect(seo.canonicalUrl).toBeUndefined();
    expect(seo.openGraph).toEqual({
      type: "website",
      title: LANDING_TITLE,
      description: LANDING_DESCRIPTION,
    });
  });

  it("normalizes valid origins and rejects malformed, sub-path, query, hash, or credential URLs", () => {
    expect(normalizeLandingSiteUrl("https://astroviet.vn/")).toBe(
      "https://astroviet.vn",
    );
    expect(normalizeLandingSiteUrl("http://localhost:5173")).toBe(
      "http://localhost:5173",
    );

    for (const invalid of [
      "",
      "   ",
      "not-a-url",
      "ftp://astroviet.vn",
      "https://user:pass@astroviet.vn",
      "https://astroviet.vn/subpath",
      "https://astroviet.vn/?foo=1",
      "https://astroviet.vn/#hash",
    ]) {
      expect(() => normalizeLandingSiteUrl(invalid)).toThrow(LandingSeoError);
    }
  });

  it("resolves siteUrl with DEV fallback, PROD undefined, and invalid error reporting", () => {
    expect(resolveLandingSiteUrl(undefined, { isDev: true })).toEqual({
      siteUrl: DEFAULT_LANDING_DEV_SITE_URL,
    });
    expect(resolveLandingSiteUrl(undefined, { isDev: false })).toEqual({
      siteUrl: undefined,
    });
    expect(
      resolveLandingSiteUrl("https://astroviet.vn/", { isDev: false }),
    ).toEqual({
      siteUrl: "https://astroviet.vn",
    });

    const bad = resolveLandingSiteUrl("https://astroviet.vn/extra", {
      isDev: true,
    });
    expect(bad.siteUrl).toBeUndefined();
    expect(bad.invalidError).toBeInstanceOf(LandingSeoError);
  });

  it("serializes Landing head tags with og:image metadata, marker attribute, HTML escaping, and 0 twitter:*", () => {
    const seo = buildLandingSeo("https://astroviet.vn/");
    const html = serializeLandingHeadTags(seo, { marker: true });

    expect(html).toContain(
      `<meta name="description" content="${LANDING_DESCRIPTION}" data-prerendered="1" />`,
    );
    expect(html).toContain(
      '<link rel="canonical" href="https://astroviet.vn/" data-prerendered="1" />',
    );
    expect(html).toContain(
      `<meta property="og:title" content="${LANDING_TITLE}" data-prerendered="1" />`,
    );
    expect(html).toContain(
      `<meta property="og:description" content="${LANDING_DESCRIPTION}" data-prerendered="1" />`,
    );
    expect(html).toContain(
      '<meta property="og:type" content="website" data-prerendered="1" />',
    );
    expect(html).toContain(
      '<meta property="og:url" content="https://astroviet.vn/" data-prerendered="1" />',
    );
    expect(html).toContain(
      `<meta property="og:image" content="https://astroviet.vn${LANDING_OG_IMAGE_PATH}" data-prerendered="1" />`,
    );
    expect(html).toContain(
      `<meta property="og:image:width" content="${LANDING_OG_IMAGE_WIDTH}" data-prerendered="1" />`,
    );
    expect(html).toContain(
      `<meta property="og:image:height" content="${LANDING_OG_IMAGE_HEIGHT}" data-prerendered="1" />`,
    );
    expect(html).toContain(
      `<meta property="og:image:alt" content="${LANDING_OG_IMAGE_ALT}" data-prerendered="1" />`,
    );
    expect(html).not.toContain("twitter:");

    const escaped = serializeLandingHeadTags({
      title: `AstroViet & "Sao" <1>`,
      description: `Mô tả 'đặc biệt' & <script>`,
      openGraph: {
        type: "website",
        title: `AstroViet & "Sao"`,
        description: `Mô tả <1>`,
      },
    });
    expect(escaped).toContain(
      'content="Mô tả &#39;đặc biệt&#39; &amp; &lt;script&gt;"',
    );
    expect(escaped).not.toContain("<script>");

    expect(() => serializeLandingHeadTags({ ...seo, title: "   " })).toThrow(
      LandingSeoError,
    );
    expect(() => serializeLandingHeadTags({ ...seo, description: "" })).toThrow(
      LandingSeoError,
    );
  });
});
