import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

import { cn } from "@shared/lib/cn";

import config, { typographyAliases } from "../../../tailwind.config";

const { fontSize } = config.theme;

function unknownSizes(source: string) {
  const classes = source.matchAll(
    /\btext-((?:display|heading|body|data)-[\w-]+|h3)\b/g,
  );
  const unknown: string[] = [];
  for (const [utility, size] of classes) {
    if (
      size &&
      !Object.hasOwn(fontSize, size) &&
      !Object.hasOwn(typographyAliases, size)
    )
      unknown.push(utility);
  }
  return unknown;
}

describe("Typography utilities", () => {
  it("uses configured font sizes in application sources", () => {
    const root = join(__dirname, "../..");
    const issues: string[] = [];
    const files = readdirSync(root, { recursive: true, encoding: "utf8" });
    for (const file of files) {
      if (!/\.(?:[jt]sx?|css)$/.test(file) || /\.(test|spec)\./.test(file))
        continue;
      const source = readFileSync(join(root, file), "utf8");
      for (const name of unknownSizes(source)) issues.push(file + " → " + name);
    }
    expect(issues).toEqual([]);
  });

  it("rejects missing sizes including responsive variants and legacy names", () => {
    const missing = [
      "text-heading-unknown",
      "text-h3",
      "text-display-sm",
      "text-body-base",
      "text-body-xs",
    ];
    expect(unknownSizes("text-primary md:" + missing.join(" "))).toEqual(
      missing,
    );
  });

  it("keeps the Wheel alias and merges it as a size without dropping the color", () => {
    expect(typographyAliases["heading-xs"]).toEqual(fontSize["heading-sm"]);
    expect(cn("text-body-sm text-primary", "text-heading-xs")).toBe(
      "text-primary text-heading-xs",
    );
  });

  it.each(["body-md", "body-lg"] as const)(
    "resolves both %s variables in tokens.css",
    (size) => {
      const tokens = readFileSync(join(__dirname, "tokens.css"), "utf8");
      expect(fontSize[size]).toEqual([
        "var(--font-size-" + size + ")",
        "var(--line-height-" + size + ")",
      ]);
      for (const value of fontSize[size])
        expect(tokens).toContain(value.slice(4, -1) + ":");
    },
  );
});
