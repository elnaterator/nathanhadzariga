import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import HomeSection from "./HomeSection";

describe("HomeSection", () => {
  it("renders a labelled section with heading, link and children", () => {
    render(
      <HomeSection
        id="recent-posts"
        title="Recent posts"
        href="/blog"
        linkLabel="All posts"
      >
        <p>Child content</p>
      </HomeSection>
    );

    const section = screen.getByRole("region", { name: "Recent posts" });
    expect(section).toHaveAttribute("aria-labelledby", "recent-posts-heading");

    const heading = screen.getByRole("heading", {
      level: 2,
      name: "Recent posts",
    });
    expect(heading).toHaveAttribute("id", "recent-posts-heading");

    const link = screen.getByRole("link", { name: /all posts/i });
    expect(link).toHaveAttribute("href", "/blog");

    expect(screen.getByText("Child content")).toBeInTheDocument();
  });
});
