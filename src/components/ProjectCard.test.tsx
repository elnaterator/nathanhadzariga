import { describe, expect, it } from "vitest";
import { render, screen, within } from "@testing-library/react";
import ProjectCard from "./ProjectCard";
import type { Project } from "@/content/projects";

const full: Project = {
  title: "Widget Service",
  description: "Serves widgets at scale.",
  tech: ["Go", "Postgres"],
  links: [
    { label: "Source", href: "https://github.com/example/widgets" },
    { label: "Write-up", href: "/blog/widgets" },
  ],
};

describe("ProjectCard", () => {
  it("renders title, description and tech tags", () => {
    render(<ProjectCard project={full} />);

    expect(
      screen.getByRole("heading", { name: "Widget Service" })
    ).toBeInTheDocument();
    expect(screen.getByText("Serves widgets at scale.")).toBeInTheDocument();
    const tech = screen.getByRole("list", { name: "Technologies" });
    expect(
      within(tech)
        .getAllByRole("listitem")
        .map((li) => li.textContent)
    ).toEqual(["Go", "Postgres"]);
  });

  it("opens external links in a new tab", () => {
    render(<ProjectCard project={full} />);

    const source = screen.getByRole("link", { name: "Source" });
    expect(source).toHaveAttribute(
      "href",
      "https://github.com/example/widgets"
    );
    expect(source).toHaveAttribute("target", "_blank");
    expect(source).toHaveAttribute("rel", "noopener noreferrer");
  });

  it("keeps internal links in the same tab", () => {
    render(<ProjectCard project={full} />);

    const writeUp = screen.getByRole("link", { name: "Write-up" });
    expect(writeUp).toHaveAttribute("href", "/blog/widgets");
    expect(writeUp).not.toHaveAttribute("target");
  });

  it("omits tech and link lists when absent or empty", () => {
    render(
      <ProjectCard
        project={{ title: "Bare", description: "Nothing else.", tech: [] }}
      />
    );

    expect(screen.queryByRole("list")).not.toBeInTheDocument();
    expect(screen.queryByRole("link")).not.toBeInTheDocument();
  });
});
