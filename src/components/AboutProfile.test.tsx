import { describe, expect, it } from "vitest";
import { render, screen, within } from "@testing-library/react";
import AboutProfile from "./AboutProfile";
import type { About } from "@/content/about";
import type { SocialLink } from "@/content/social";

const about: About = {
  name: "Ada Lovelace",
  role: "Analyst at Engine Co",
  bio: ["First paragraph.", "Second paragraph."],
  highlights: ["Wrote the first program.", "Described loops."],
};

const links: SocialLink[] = [{ name: "GitHub", url: "https://github.com/ada" }];

describe("AboutProfile", () => {
  it("renders name, role and each bio paragraph", () => {
    render(<AboutProfile about={about} links={links} />);

    expect(screen.getByText("Ada Lovelace")).toBeInTheDocument();
    expect(screen.getByText("Analyst at Engine Co")).toBeInTheDocument();
    expect(screen.getByText("First paragraph.").tagName).toBe("P");
    expect(screen.getByText("Second paragraph.").tagName).toBe("P");
  });

  it("lists experience highlights under an Experience heading", () => {
    render(<AboutProfile about={about} links={links} />);

    const section = screen.getByRole("region", { name: "Experience" });
    expect(
      within(section)
        .getAllByRole("listitem")
        .map((li) => li.textContent)
    ).toEqual(about.highlights);
  });

  it("renders contact links under a Contact heading", () => {
    render(<AboutProfile about={about} links={links} />);

    const section = screen.getByRole("region", { name: "Contact" });
    expect(
      within(section).getByRole("link", { name: "GitHub" })
    ).toBeInTheDocument();
  });

  it("omits Experience and Contact sections when empty", () => {
    render(<AboutProfile about={{ ...about, highlights: [] }} links={[]} />);

    expect(
      screen.queryByRole("heading", { name: "Experience" })
    ).not.toBeInTheDocument();
    expect(
      screen.queryByRole("heading", { name: "Contact" })
    ).not.toBeInTheDocument();
  });
});
