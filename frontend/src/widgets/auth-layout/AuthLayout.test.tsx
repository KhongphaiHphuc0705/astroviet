import { render, screen, within } from "@testing-library/react";
import { describe, it, expect } from "vitest";

import { GEONAMES_URL, SOURCE_REPO_URL } from "@shared/config/constants";

import { AuthLayout } from "./index";

describe("AuthLayout", () => {
  it("renders auth layout correctly with shared legal footer", () => {
    render(<AuthLayout>Login Form</AuthLayout>);

    expect(screen.getByText("AstroViet")).toBeInTheDocument();
    expect(screen.getByText("Login Form")).toBeInTheDocument();

    const footer = screen.getByRole("contentinfo");
    expect(
      within(footer).getByRole("link", { name: "Mã nguồn" }),
    ).toHaveAttribute("href", SOURCE_REPO_URL);
    expect(
      within(footer).getByRole("link", { name: "GeoNames" }),
    ).toHaveAttribute("href", GEONAMES_URL);
  });
});
