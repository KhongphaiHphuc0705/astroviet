import { describe, expect, it } from "vitest";

import { KNOWLEDGE_MANIFEST } from "@features/knowledge-base/model/manifest";
import { KNOWLEDGE_CATEGORY_LABELS } from "@features/knowledge-base/model/types";

import { LANDING_CONTENT } from "./content";

describe("LANDING_CONTENT invariants", () => {
  it("matches the live Knowledge Base manifest article count and category labels without importing KB in runtime bundle", () => {
    expect(LANDING_CONTENT.knowledge.articleCount).toBe(
      KNOWLEDGE_MANIFEST.length,
    );
    expect(LANDING_CONTENT.knowledge.description).toContain(
      String(KNOWLEDGE_MANIFEST.length),
    );
    expect(LANDING_CONTENT.knowledge.cta.label).toContain(
      String(KNOWLEDGE_MANIFEST.length),
    );
    expect([...LANDING_CONTENT.knowledge.topics]).toEqual(
      Object.values(KNOWLEDGE_CATEGORY_LABELS),
    );
  });

  it("enforces G1 approved terminology and excludes stub or forbidden wording", () => {
    const serialized = JSON.stringify(LANDING_CONTENT);

    expect(serialized).not.toMatch(/coming soon/i);
    expect(serialized).not.toContain("lá số sinh");
    expect(LANDING_CONTENT.hero.eyebrow).toBe("Chiêm tinh học phương Tây");
    expect(LANDING_CONTENT.hero.title).toContain("bản đồ sao");
    expect(LANDING_CONTENT.hero.subheadline).toContain("(lá số natal)");
    expect(LANDING_CONTENT.preview.caption).toContain("Ví dụ minh hoạ");
    expect(LANDING_CONTENT.preview.meta).toBe(
      "Placidus · 10 hành tinh · 12 nhà",
    );
  });
});
