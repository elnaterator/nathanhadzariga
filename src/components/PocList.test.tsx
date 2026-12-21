import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import PocList from "./PocList";
import type { Poc } from "@/content/pocs";

const pocs: Poc[] = [
  { title: "Alpha", description: "First.", status: "active" },
  { title: "Beta", description: "Second.", status: "archived" },
];

describe("PocList", () => {
  it("renders an empty state with no experiments", () => {
    render(<PocList pocs={[]} />);
    expect(screen.getByText("No experiments yet.")).toBeInTheDocument();
  });

  it("renders a card per experiment in data order", () => {
    render(<PocList pocs={pocs} />);

    expect(
      screen
        .getAllByRole("article")
        .map((a) => a.querySelector("h2")?.textContent)
    ).toEqual(["Alpha", "Beta"]);
  });
});
