import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { beforeEach, describe, expect, it } from "vitest";
import { axe } from "vitest-axe";

import { GEONAMES_URL, SOURCE_REPO_URL } from "@shared/config/constants";
import { usePreferenceStore } from "@shared/stores/preferenceStore";

import { AuthLayout } from "./index";

describe("AuthLayout", () => {
  beforeEach(() => {
    usePreferenceStore.setState({
      preference: "light",
      resolvedTheme: "light",
    });
  });

  it("renders skip link, brand link (not heading), single main landmark, solid card, and shared legal footer", () => {
    render(
      <MemoryRouter initialEntries={["/login"]}>
        <AuthLayout>
          <h1>ĐĂNG NHẬP</h1>
          <div>Login Form</div>
        </AuthLayout>
      </MemoryRouter>,
    );

    const skipLink = screen.getByRole("link", {
      name: "Chuyển đến nội dung chính",
    });
    expect(skipLink).toHaveAttribute("href", "#main-content");

    const brandLink = screen.getByRole("link", { name: "AstroViet" });
    expect(brandLink).toHaveAttribute("href", "/");
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);

    const main = screen.getByRole("main");
    expect(main).toHaveAttribute("id", "main-content");
    expect(main).toHaveAttribute("tabindex", "-1");

    const card = screen.getByText("Login Form").parentElement;
    expect(card).toHaveClass(
      "bg-surface",
      "rounded-lg",
      "p-5",
      "sm:p-8",
      "max-w-md",
    );
    expect(main).toContainElement(card);

    const scope = main.closest("[data-auth-layout]");
    expect(scope).toBeInTheDocument();

    const footer = screen.getByRole("contentinfo");
    expect(scope).toContainElement(footer);
    expect(footer).toHaveClass("bg-canvas");
    for (const link of within(footer).getAllByRole("link")) {
      expect(link).toHaveClass(
        "auth:text-accent-action",
        "auth:focus-visible:ring-focus",
      );
    }
    expect(
      within(footer).getByRole("link", { name: "Mã nguồn" }),
    ).toHaveAttribute("href", SOURCE_REPO_URL);
    expect(
      within(footer).getByRole("link", { name: "GeoNames" }),
    ).toHaveAttribute("href", GEONAMES_URL);
  });

  it("keeps decorative orbit and ephemeris metadata hidden from assistive technology", () => {
    const { container } = render(
      <MemoryRouter initialEntries={["/login"]}>
        <AuthLayout>
          <h1>ĐĂNG NHẬP</h1>
        </AuthLayout>
      </MemoryRouter>,
    );

    const orbitSvg = container.querySelector("svg[viewBox='0 0 420 420']");
    expect(orbitSvg).toBeInTheDocument();
    expect(orbitSvg).toHaveAttribute("aria-hidden", "true");
    expect(orbitSvg).toHaveAttribute("focusable", "false");
    expect(screen.queryByRole("img")).not.toBeInTheDocument();
  });

  it("toggles light/dark theme via accessible 44px switch", async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter initialEntries={["/login"]}>
        <AuthLayout>
          <h1>ĐĂNG NHẬP</h1>
        </AuthLayout>
      </MemoryRouter>,
    );

    const toggle = screen.getByRole("switch", { name: "Giao diện tối" });
    expect(toggle).toHaveAttribute("aria-checked", "false");
    expect(toggle).toHaveClass("h-hit-area", "w-hit-area");

    await user.click(toggle);
    expect(usePreferenceStore.getState().preference).toBe("dark");
    expect(toggle).toHaveAttribute("aria-checked", "true");
  });

  it("passes vitest-axe accessibility check", async () => {
    const { container } = render(
      <MemoryRouter initialEntries={["/login"]}>
        <AuthLayout>
          <h1>ĐĂNG NHẬP</h1>
        </AuthLayout>
      </MemoryRouter>,
    );

    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
