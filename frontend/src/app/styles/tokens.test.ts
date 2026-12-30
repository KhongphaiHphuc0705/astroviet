import { readFileSync } from "node:fs";
import { join } from "node:path";

import { parse } from "postcss";
import { describe, expect, it } from "vitest";

const css = parse(readFileSync(join(__dirname, "tokens.css"), "utf8"));

function palette(theme: string, scope?: "auth" | "marketing" | "app") {
  const values = new Map<string, string>();
  const selectors = [":root", theme];
  if (scope === "auth") selectors.push("[data-auth-layout]");
  if (scope === "marketing") selectors.push("[data-marketing-layout]");
  if (scope === "app") selectors.push("[data-app-layout]");
  for (const selector of new Set(selectors)) {
    css.walkRules((rule) => {
      if (!rule.selectors.includes(selector)) return;
      rule.walkDecls(/^--color-/, ({ prop, value }) => {
        values.set(prop, value);
      });
    });
  }
  return (name: string) => {
    let value = values.get("--color-" + name);
    const seen = new Set<string>();
    while (value?.startsWith("var(")) {
      if (seen.has(value)) throw new Error("Cyclic alias: " + value);
      seen.add(value);
      value = values.get(value.slice(4, -1));
    }
    if (!value) throw new Error("Unknown color: " + name);
    return value;
  };
}

function luminance(hex: string) {
  return [0.2126, 0.7152, 0.0722].reduce((sum, weight, i) => {
    const channel = parseInt(hex.slice(1 + i * 2, 3 + i * 2), 16) / 255;
    const linear =
      channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
    return sum + weight * linear;
  }, 0);
}

function contrast(a: string, b: string) {
  const x = luminance(a) + 0.05;
  const y = luminance(b) + 0.05;
  return Math.max(x, y) / Math.min(x, y);
}

describe.each([":root", '[data-theme="light"]', '[data-theme="dark"]'])(
  "action and field tokens under %s",
  (theme) => {
    const dark = theme === '[data-theme="dark"]';
    const base = palette(theme);
    const auth = palette(theme, "auth");
    const marketing = palette(theme, "marketing");
    const actions = [
      "accent-action",
      "auth-action-hover",
      "auth-action-pressed",
    ].map(auth);
    const marketingActions = [
      "accent-action",
      "marketing-action-hover",
      "marketing-action-pressed",
    ].map(marketing);

    it("resolves App and portal colors without changing base tokens", () => {
      const app = palette(theme, "app");
      const colors = [
        "accent-action",
        "app-action-hover",
        "app-action-pressed",
      ].map(app);
      expect(colors).toEqual(marketingActions);
      expect(app("input-hint")).toBe(base("text-secondary"));
      expect(app("input-boundary")).toBe(auth("input-boundary"));
      for (const name of [
        "accent-primary",
        "text-muted",
        "danger",
        "focus-ring",
      ]) {
        expect(app(name)).toBe(base(name));
      }
      for (const color of [...colors, app("danger")]) {
        expect(contrast(app("text-on-accent"), color)).toBeGreaterThanOrEqual(
          4.5,
        );
        for (const bg of ["bg-canvas", "bg-surface"]) {
          expect(contrast(color, app(bg))).toBeGreaterThanOrEqual(4.5);
        }
      }
      for (const bg of ["bg-surface", "bg-canvas", "bg-surface-hover"]) {
        expect(contrast(app("focus-ring"), app(bg))).toBeGreaterThanOrEqual(3);
        expect(contrast(app("input-boundary"), app(bg))).toBeGreaterThanOrEqual(
          3,
        );
        expect(contrast(app("input-hint"), app(bg))).toBeGreaterThanOrEqual(
          4.5,
        );
      }
    });

    it("keeps the original palette outside scoped layouts", () => {
      expect(base("accent-primary")).toBe(dark ? "#d4a05e" : "#c08a3e");
      expect(base("text-muted")).toBe(dark ? "#6b7280" : "#9ca3af");
      expect(base("accent-action")).toBe(base("accent-primary"));
      expect(base("input-boundary")).toBe(base("border-strong"));
      expect(base("input-hint")).toBe(base("text-muted"));
    });

    it("matches the approved Auth and Marketing palettes", () => {
      const expectedActions = dark
        ? ["#d4a05e", "#dfae74", "#c58f4d"]
        : ["#94651f", "#865a1c", "#754b15"];
      expect(actions).toEqual(expectedActions);
      expect(marketingActions).toEqual(expectedActions);
      expect(auth("input-boundary")).toBe(dark ? "#9ca3af" : "#6b7280");
      expect(marketing("input-boundary")).toBe(dark ? "#9ca3af" : "#6b7280");
      expect(auth("input-hint")).toBe(dark ? "#9ca3af" : "#4b5563");
      expect(marketing("input-hint")).toBe(dark ? "#9ca3af" : "#4b5563");
      expect(auth("auth-orbit-line")).toBe(dark ? "#2d385c" : "#bfc5d6");
      expect(marketing("marketing-instrument-line")).toBe(
        dark ? "#2d385c" : "#bfc5d6",
      );
      expect(base("header-brand")).toBe(dark ? "#d4a05e" : "#94651f");
      expect(
        contrast(base("header-brand"), base("bg-surface")),
      ).toBeGreaterThanOrEqual(4.5);
    });

    it("meets contrast thresholds on the card, footer, marketing actions and controls", () => {
      for (const action of actions) {
        expect(contrast(auth("text-on-accent"), action)).toBeGreaterThanOrEqual(
          4.5,
        );
        for (const bg of ["bg-surface", "bg-canvas"]) {
          expect(contrast(action, auth(bg))).toBeGreaterThanOrEqual(4.5);
        }
      }
      for (const action of marketingActions) {
        expect(
          contrast(marketing("text-on-accent"), action),
        ).toBeGreaterThanOrEqual(4.5);
        for (const bg of ["bg-surface", "bg-canvas"]) {
          expect(contrast(action, marketing(bg))).toBeGreaterThanOrEqual(4.5);
        }
      }
      for (const bg of ["bg-surface", "bg-canvas", "bg-surface-hover"]) {
        expect(contrast(auth("input-hint"), auth(bg))).toBeGreaterThanOrEqual(
          4.5,
        );
        expect(
          contrast(auth("input-boundary"), auth(bg)),
        ).toBeGreaterThanOrEqual(3);
        expect(contrast(auth("focus-ring"), auth(bg))).toBeGreaterThanOrEqual(
          3,
        );
      }
    });
  },
);

describe("auth and landing motion reduced-motion guards", () => {
  it("disables all auth and landing animations and transitions under prefers-reduced-motion: reduce", () => {
    const rawCss = css.toString();
    expect(rawCss).toMatch(
      /@media\s*\(prefers-reduced-motion:\s*reduce\)\s*\{[\s\S]*?\[data-auth-layout\][\s\S]*?\[data-landing-page\][\s\S]*?animation-name:\s*none\s*!important;[\s\S]*?transition-property:\s*none\s*!important;/,
    );
  });

  it("uses zero infinite animations inside [data-landing-page] rules (O-M4-12 revised)", () => {
    css.walkRules((rule) => {
      if (!rule.selector.includes("[data-landing-page]")) return;
      rule.walkDecls(/animation/, (decl) => {
        expect(decl.value).not.toMatch(/\binfinite\b/i);
      });
    });
  });
});
