import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import Footer from "./Footer";
import { socialLinks } from "@/content/social";

describe("Footer", () => {
  it("renders the copyright with the current year", () => {
    render(<Footer />);
    expect(
      screen.getByText(new RegExp(`© ${new Date().getFullYear()}`))
    ).toBeInTheDocument();
  });

  it("renders every shared social link in a new tab", () => {
    render(<Footer />);

    for (const { name, url } of socialLinks) {
      const link = screen.getByRole("link", { name });
      expect(link).toHaveAttribute("href", url);
      expect(link).toHaveAttribute("target", "_blank");
      expect(link).toHaveAttribute("rel", "noopener noreferrer");
    }
  });
});
