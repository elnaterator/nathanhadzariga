import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import ProjectList from "./ProjectList";
import type { Project } from "@/content/projects";

const projects: Project[] = [
  { title: "Alpha", description: "First." },
  { title: "Beta", description: "Second." },
];

describe("ProjectList", () => {
  it("renders an empty state with no projects", () => {
    render(<ProjectList projects={[]} />);
    expect(screen.getByText("No projects yet.")).toBeInTheDocument();
  });

  it("renders a card per project in data order", () => {
    render(<ProjectList projects={projects} />);

    expect(
      screen
        .getAllByRole("article")
        .map((a) => a.querySelector("h2")?.textContent)
    ).toEqual(["Alpha", "Beta"]);
  });
});
