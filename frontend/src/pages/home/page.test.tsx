import { screen, within } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import { axe } from "vitest-axe";

import { LANDING_CONTENT } from "@features/landing";
import { useAuthStore } from "@shared/stores/authStore";
import { useUiStore } from "@shared/stores/uiStore";
import { renderWithProviders } from "@test/render";
import { MarketingLayout } from "@widgets/marketing-layout";

import HomePage from "./page";

describe("HomePage (Landing Page · S6.4.2)", () => {
  beforeEach(() => {
    useUiStore.setState({ mobileDrawerOpen: false });
    useAuthStore.setState({
      status: "unauthenticated",
      accessToken: null,
      user: null,
    });
  });

  it("renders real landing content inside MarketingLayout with exactly 1 h1, 1 main, 1 SkipLink and no Coming soon stub", () => {
    renderWithProviders(
      <MarketingLayout>
        <HomePage />
      </MarketingLayout>,
      { initialEntries: ["/"] },
    );

    expect(screen.queryByText(/coming soon/i)).not.toBeInTheDocument();

    const h1s = screen.getAllByRole("heading", { level: 1 });
    expect(h1s).toHaveLength(1);
    expect(h1s[0]).toHaveTextContent(LANDING_CONTENT.hero.title);

    const mains = screen.getAllByRole("main");
    expect(mains).toHaveLength(1);
    expect(mains[0]).toHaveAttribute("id", "main-content");

    expect(
      screen.getAllByRole("link", { name: "Chuyển đến nội dung chính" }),
    ).toHaveLength(1);
  });

  it("renders the 6 approved sections in G1 order (Knowledge before 4 steps) with preview images and disclaimers", () => {
    const { container } = renderWithProviders(
      <MarketingLayout>
        <HomePage />
      </MarketingLayout>,
      { initialEntries: ["/"] },
    );

    const h2Texts = screen
      .getAllByRole("heading", { level: 2 })
      .map((el) => el.textContent);

    expect(h2Texts).toEqual([
      LANDING_CONTENT.preview.title,
      LANDING_CONTENT.values.title,
      LANDING_CONTENT.knowledge.title,
      LANDING_CONTENT.howItWorks.title,
      LANDING_CONTENT.finalCta.title,
      LANDING_CONTENT.disclaimer.title,
    ]);

    // Fixed eyebrow and short disclaimer in Hero
    const heroSection = container.querySelector(
      'section[aria-labelledby="landing-hero-heading"]',
    );
    expect(heroSection).not.toBeNull();
    expect(
      within(heroSection as HTMLElement).getByText(
        LANDING_CONTENT.hero.eyebrow,
      ),
    ).toBeInTheDocument();
    expect(
      within(heroSection as HTMLElement).getByText(
        LANDING_CONTENT.hero.shortDisclaimer,
      ),
    ).toBeInTheDocument();

    // Hero has exactly 2 links (Primary + Knowledge) and NO Login link
    const heroLinks = within(heroSection as HTMLElement).getAllByRole("link");
    expect(heroLinks).toHaveLength(2);
    expect(heroLinks[0]).toHaveAttribute("href", "/register");
    expect(heroLinks[1]).toHaveAttribute("href", "/knowledge");

    // Static decorative SVG is aria-hidden (Hero + FinalCta corner arcs)
    const decorativeSvgs = (heroSection as HTMLElement).querySelectorAll("svg");
    expect(decorativeSvgs.length).toBe(1);
    expect(decorativeSvgs[0]?.closest('[aria-hidden="true"]')).not.toBeNull();

    const finalCtaSection = container.querySelector(
      'section[aria-labelledby="landing-final-cta-heading"]',
    ) as HTMLElement;
    const finalCtaSvgs = Array.from(finalCtaSection.querySelectorAll("svg"));
    expect(finalCtaSvgs.length).toBe(2);
    for (const svg of finalCtaSvgs) {
      expect(svg).toHaveAttribute("aria-hidden", "true");
    }

    // KnowledgeTeaser renders numbered vertical list of 5 exact topics
    const knowledgeSection = container.querySelector(
      'section[aria-labelledby="landing-knowledge-heading"]',
    ) as HTMLElement;
    const topicItems = within(knowledgeSection).getAllByRole("listitem");
    expect(topicItems).toHaveLength(5);
    expect(topicItems[0]).toHaveTextContent("Khái niệm cơ bản");
    expect(topicItems[4]).toHaveTextContent("Góc chiếu");

    // H1 stays immediately visible (no entrance animation class)
    const h1 = screen.getByRole("heading", { level: 1 });
    expect(h1).not.toHaveClass("landing-hero-enter");

    // Preview images (Light & Dark) remain static while outer figure reveals
    const previewImgs = screen.getAllByAltText(LANDING_CONTENT.preview.alt);
    expect(previewImgs).toHaveLength(2);
    for (const img of previewImgs) {
      expect(img).toHaveAttribute("loading", "lazy");
      expect(img).toHaveAttribute(
        "width",
        String(LANDING_CONTENT.preview.images.width),
      );
      expect(img).toHaveAttribute(
        "height",
        String(LANDING_CONTENT.preview.images.height),
      );
      expect(img).not.toHaveClass("landing-reveal-item");
    }
    expect(
      screen.getByText(LANDING_CONTENT.preview.caption),
    ).toBeInTheDocument();

    // Full disclaimer note stays strictly static (no data-reveal)
    const disclaimerNote = screen.getByRole("note");
    expect(disclaimerNote).toHaveTextContent(LANDING_CONTENT.disclaimer.body);
    expect(disclaimerNote).not.toHaveAttribute("data-reveal");
  });

  it("renders anonymous CTAs for both resolving and unauthenticated states", () => {
    for (const status of ["resolving", "unauthenticated"] as const) {
      useAuthStore.setState({ status, accessToken: null, user: null });
      const { container, unmount } = renderWithProviders(<HomePage />, {
        initialEntries: ["/"],
      });

      const hero = container.querySelector(
        'section[aria-labelledby="landing-hero-heading"]',
      ) as HTMLElement;
      expect(
        within(hero).getByRole("link", {
          name: LANDING_CONTENT.hero.primaryAnonymous.label,
        }),
      ).toHaveAttribute("href", "/register");
      expect(
        within(hero).getByRole("link", {
          name: LANDING_CONTENT.hero.secondaryKnowledge.label,
        }),
      ).toHaveAttribute("href", "/knowledge");

      const finalCta = container.querySelector(
        'section[aria-labelledby="landing-final-cta-heading"]',
      ) as HTMLElement;
      expect(
        within(finalCta).getByRole("link", {
          name: LANDING_CONTENT.finalCta.anonymousPrimary.label,
        }),
      ).toHaveAttribute("href", "/register");
      expect(
        within(finalCta).getByRole("link", {
          name: LANDING_CONTENT.finalCta.anonymousSecondary.label,
        }),
      ).toHaveAttribute("href", "/login");

      unmount();
    }
  });

  it("switches Hero and Final CTA to /app when authenticated without redirecting", () => {
    useAuthStore.setState({
      status: "authenticated",
      accessToken: "mock-token",
      user: {
        id: "1",
        email: "user@example.com",
        displayName: "Minh",
        role: "user",
        createdAt: "2026-01-01",
      },
    });

    const { container } = renderWithProviders(<HomePage />, {
      initialEntries: ["/"],
    });

    const hero = container.querySelector(
      'section[aria-labelledby="landing-hero-heading"]',
    ) as HTMLElement;
    expect(
      within(hero).getByRole("link", { name: "Vào ứng dụng" }),
    ).toHaveAttribute("href", "/app");
    expect(
      within(hero).queryByRole("link", { name: /tạo tài khoản/i }),
    ).not.toBeInTheDocument();

    const finalCta = container.querySelector(
      'section[aria-labelledby="landing-final-cta-heading"]',
    ) as HTMLElement;
    expect(
      within(finalCta).getByRole("link", { name: "Vào ứng dụng" }),
    ).toHaveAttribute("href", "/app");
    expect(
      within(finalCta).getByRole("link", { name: "Đọc kiến thức chiêm tinh" }),
    ).toHaveAttribute("href", "/knowledge");
    expect(
      within(finalCta).queryByRole("link", { name: /đăng nhập/i }),
    ).not.toBeInTheDocument();
  });

  it("passes vitest-axe accessibility audit with zero violations", async () => {
    const { container } = renderWithProviders(
      <MarketingLayout>
        <HomePage />
      </MarketingLayout>,
      { initialEntries: ["/"] },
    );

    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
