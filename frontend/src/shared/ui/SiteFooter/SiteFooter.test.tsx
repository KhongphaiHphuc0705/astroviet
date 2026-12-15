import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { axe } from "vitest-axe";

import { GEONAMES_URL, SOURCE_REPO_URL } from "@shared/config/constants";

import { SiteFooter } from "./index";

describe("SiteFooter (S6.1.3)", () => {
  it("renders contentinfo footer with AGPL source link and GeoNames CC-BY attribution", () => {
    render(<SiteFooter />);

    const footer = screen.getByRole("contentinfo");
    expect(footer).toBeInTheDocument();

    const footerNav = within(footer).getByRole("navigation", {
      name: "Chân trang",
    });
    const sourceLink = within(footerNav).getByRole("link", {
      name: "Mã nguồn",
    });
    expect(sourceLink).toHaveAttribute("href", SOURCE_REPO_URL);
    expect(sourceLink).toHaveAttribute("target", "_blank");
    expect(sourceLink).toHaveAttribute("rel", "noopener noreferrer");

    const geoNamesLink = within(footer).getByRole("link", {
      name: "GeoNames",
    });
    expect(geoNamesLink).toHaveAttribute("href", GEONAMES_URL);
    expect(geoNamesLink).toHaveAttribute("target", "_blank");
    expect(geoNamesLink).toHaveAttribute("rel", "noopener noreferrer");

    expect(footer).toHaveTextContent(/CC-BY 4\.0/);
    expect(footer).toHaveTextContent(/AGPL-3\.0/);
    expect(within(footer).queryAllByRole("heading")).toHaveLength(0);
  });

  it("renders optional leadingNavLink inside the footer navigation", () => {
    render(<SiteFooter leadingNavLink={<a href="/knowledge">Kiến thức</a>} />);

    const footerNav = screen.getByRole("navigation", { name: "Chân trang" });
    expect(
      within(footerNav).getByRole("link", { name: "Kiến thức" }),
    ).toHaveAttribute("href", "/knowledge");
    expect(
      within(footerNav).getByRole("link", { name: "Mã nguồn" }),
    ).toHaveAttribute("href", SOURCE_REPO_URL);
  });

  it.each(["default", "overlay"] as const)(
    "links to the legal drafts in the %s variant",
    (variant) => {
      render(<SiteFooter variant={variant} />);
      const nav = screen.getByRole("navigation", { name: "Chân trang" });
      expect(
        within(nav).getByRole("link", { name: "Chính sách riêng tư" }),
      ).toHaveAttribute("href", "/privacy");
      expect(
        within(nav).getByRole("link", { name: "Điều khoản sử dụng" }),
      ).toHaveAttribute("href", "/terms");
    },
  );

  it("passes vitest-axe accessibility audit in default variant", async () => {
    const { container } = render(<SiteFooter />);
    expect(await axe(container)).toHaveNoViolations();
  });

  it("passes vitest-axe accessibility audit in overlay variant", async () => {
    const { container } = render(
      <div className="bg-black">
        <SiteFooter variant="overlay" />
      </div>,
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});
