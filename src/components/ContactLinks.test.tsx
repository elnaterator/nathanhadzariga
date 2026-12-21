import { describe, expect, it } from "vitest";
import { render, screen, within } from "@testing-library/react";
import ContactLinks from "./ContactLinks";
import type { SocialLink } from "@/content/social";

const links: SocialLink[] = [
  { name: "GitHub", url: "https://github.com/example" },
  { name: "Email", url: "mailto:me@example.com" },
];

describe("ContactLinks", () => {
  it("renders a labelled link per entry in order", () => {
    render(<ContactLinks links={links} />);

    const list = screen.getByRole("list", { name: "Contact" });
    expect(
      within(list)
        .getAllByRole("link")
        .map((a) => a.textContent)
    ).toEqual(["GitHub", "Email"]);
  });

  it("opens external links in a new tab", () => {
    render(<ContactLinks links={links} />);

    const github = screen.getByRole("link", { name: "GitHub" });
    expect(github).toHaveAttribute("href", "https://github.com/example");
    expect(github).toHaveAttribute("target", "_blank");
    expect(github).toHaveAttribute("rel", "noopener noreferrer");
  });

  it("keeps mailto links in place", () => {
    render(<ContactLinks links={links} />);

    const email = screen.getByRole("link", { name: "Email" });
    expect(email).toHaveAttribute("href", "mailto:me@example.com");
    expect(email).not.toHaveAttribute("target");
    expect(email).not.toHaveAttribute("rel");
  });

  it("renders the LinkedIn icon variant", () => {
    render(
      <ContactLinks
        links={[{ name: "LinkedIn", url: "https://linkedin.com/in/x" }]}
      />
    );
    expect(screen.getByRole("link", { name: "LinkedIn" })).toBeInTheDocument();
  });
});
