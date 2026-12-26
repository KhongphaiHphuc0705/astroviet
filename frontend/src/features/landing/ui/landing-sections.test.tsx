import { render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { axe } from "vitest-axe";

import { KNOWLEDGE_CATEGORY_LABELS } from "@features/knowledge-base";

import { LANDING_CONTENT } from "../model/content";

import { AstroIllustration } from "./AstroIllustration";
import { ChartPreview } from "./ChartPreview";
import { FinalCta } from "./FinalCta";
import { HowItWorks } from "./HowItWorks";
import { KnowledgeTeaser } from "./KnowledgeTeaser";
import { LandingDisclaimer } from "./LandingDisclaimer";
import { LandingHero } from "./LandingHero";
import { ValueCards } from "./ValueCards";

describe("features/landing UI components (S6.4.6)", () => {
  it("AstroIllustration renders purely decorative aria-hidden SVG with explicit viewBox and passes axe", async () => {
    const { container } = render(<AstroIllustration />);

    const wrapper = container.firstElementChild;
    expect(wrapper).toHaveAttribute("aria-hidden", "true");

    const svg = container.querySelector("svg");
    expect(svg).not.toBeNull();
    expect(svg).toHaveAttribute("viewBox", "0 0 360 360");
    expect(svg).toHaveAttribute("width", "360");
    expect(svg).toHaveAttribute("height", "360");

    // Purely decorative: exposes no interactive or semantic content roles
    expect(screen.queryByRole("img")).not.toBeInTheDocument();
    expect(screen.queryByRole("heading")).not.toBeInTheDocument();

    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it("ChartPreview renders static Light/Dark preview images with explicit dimensions and approved caption", async () => {
    const { container } = render(<ChartPreview />);

    expect(
      screen.getByRole("heading", {
        level: 2,
        name: LANDING_CONTENT.preview.title,
      }),
    ).toBeInTheDocument();

    const imgs = screen.getAllByAltText(LANDING_CONTENT.preview.alt);
    expect(imgs).toHaveLength(2);
    expect(imgs[0]).toHaveAttribute(
      "src",
      LANDING_CONTENT.preview.images.light,
    );
    expect(imgs[1]).toHaveAttribute("src", LANDING_CONTENT.preview.images.dark);
    for (const img of imgs) {
      expect(img).toHaveAttribute(
        "width",
        String(LANDING_CONTENT.preview.images.width),
      );
      expect(img).toHaveAttribute(
        "height",
        String(LANDING_CONTENT.preview.images.height),
      );
      expect(img).toHaveAttribute("loading", "lazy");
      expect(img).toHaveAttribute("decoding", "async");
    }

    expect(
      screen.getByText(LANDING_CONTENT.preview.caption),
    ).toBeInTheDocument();
    expect(screen.getByText(LANDING_CONTENT.preview.meta)).toBeInTheDocument();

    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it("ValueCards renders 3 approved value cards with decorative icons and passes axe", async () => {
    const { container } = render(<ValueCards />);

    expect(
      screen.getByRole("heading", {
        level: 2,
        name: LANDING_CONTENT.values.title,
      }),
    ).toBeInTheDocument();

    const cardHeadings = screen.getAllByRole("heading", { level: 3 });
    expect(cardHeadings).toHaveLength(3);
    expect(cardHeadings.map((h) => h.textContent)).toEqual(
      LANDING_CONTENT.values.items.map((item) => item.title),
    );

    const svgs = Array.from(container.querySelectorAll("svg"));
    expect(svgs).toHaveLength(3);
    for (const svg of svgs) {
      expect(svg).toHaveAttribute("aria-hidden", "true");
    }

    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it("KnowledgeTeaser renders 5 topic rows matching KNOWLEDGE_CATEGORY_LABELS and CTA to /knowledge", async () => {
    const { container } = render(
      <MemoryRouter>
        <KnowledgeTeaser />
      </MemoryRouter>,
    );

    expect(
      screen.getByRole("heading", {
        level: 2,
        name: LANDING_CONTENT.knowledge.title,
      }),
    ).toBeInTheDocument();

    const listItems = screen.getAllByRole("listitem");
    expect(listItems).toHaveLength(5);
    expect(
      listItems.map((li) => li.textContent?.replace(/^\d{2}/, "").trim()),
    ).toEqual(Object.values(KNOWLEDGE_CATEGORY_LABELS));

    expect(
      screen.getByRole("link", { name: LANDING_CONTENT.knowledge.cta.label }),
    ).toHaveAttribute("href", "/knowledge");

    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it("HowItWorks renders 4 numbered steps and trust strip linking /privacy and /terms", async () => {
    const { container } = render(
      <MemoryRouter>
        <HowItWorks />
      </MemoryRouter>,
    );

    expect(
      screen.getByRole("heading", {
        level: 2,
        name: LANDING_CONTENT.howItWorks.title,
      }),
    ).toBeInTheDocument();

    const stepHeadings = screen.getAllByRole("heading", { level: 3 });
    expect(stepHeadings).toHaveLength(4);
    expect(stepHeadings.map((h) => h.textContent)).toEqual(
      LANDING_CONTENT.howItWorks.steps.map((s) => s.title),
    );

    expect(
      screen.getByRole("link", { name: "Chính sách riêng tư" }),
    ).toHaveAttribute("href", "/privacy");
    expect(
      screen.getByRole("link", { name: "Điều khoản sử dụng" }),
    ).toHaveAttribute("href", "/terms");

    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it("LandingDisclaimer renders static role=note matching approved copy verbatim and passes axe", async () => {
    const { container } = render(<LandingDisclaimer />);

    const note = screen.getByRole("note");
    expect(note).not.toHaveAttribute("data-reveal");
    expect(
      within(note).getByRole("heading", {
        level: 2,
        name: LANDING_CONTENT.disclaimer.title,
      }),
    ).toBeInTheDocument();
    expect(note).toHaveTextContent(LANDING_CONTENT.disclaimer.body);

    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it("LandingHero and FinalCta switch primary/secondary CTAs accurately by authStatus", async () => {
    const { container, rerender } = render(
      <MemoryRouter>
        <LandingHero authStatus="unauthenticated" />
        <FinalCta authStatus="unauthenticated" />
      </MemoryRouter>,
    );

    expect(
      screen.getByRole("link", {
        name: LANDING_CONTENT.hero.primaryAnonymous.label,
      }),
    ).toHaveAttribute("href", "/register");
    expect(
      screen.getByRole("link", {
        name: LANDING_CONTENT.finalCta.anonymousSecondary.label,
      }),
    ).toHaveAttribute("href", "/login");

    rerender(
      <MemoryRouter>
        <LandingHero authStatus="authenticated" />
        <FinalCta authStatus="authenticated" />
      </MemoryRouter>,
    );

    const appLinks = screen.getAllByRole("link", { name: "Vào ứng dụng" });
    expect(appLinks).toHaveLength(2);
    for (const link of appLinks) {
      expect(link).toHaveAttribute("href", "/app");
    }
    expect(
      screen.queryByRole("link", { name: /đăng nhập/i }),
    ).not.toBeInTheDocument();

    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
