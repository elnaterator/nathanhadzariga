import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import CardLink from "./CardLink";

describe("CardLink", () => {
  it("opens external links in a new tab", () => {
    render(
      <CardLink link={{ label: "Repo", href: "https://example.com/repo" }} />
    );

    const link = screen.getByRole("link", { name: "Repo" });
    expect(link).toHaveAttribute("href", "https://example.com/repo");
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noopener noreferrer");
  });

  it("keeps site paths in the same tab", () => {
    render(<CardLink link={{ label: "Post", href: "/blog/post" }} />);

    const link = screen.getByRole("link", { name: "Post" });
    expect(link).toHaveAttribute("href", "/blog/post");
    expect(link).not.toHaveAttribute("target");
    expect(link).not.toHaveAttribute("rel");
  });
});
