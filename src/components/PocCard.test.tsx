import { describe, expect, it } from "vitest";
import { render, screen, within } from "@testing-library/react";
import PocCard from "./PocCard";
import type { Poc } from "@/content/pocs";

const full: Poc = {
  title: "Edge Cache Spike",
  description: "Can we cache at the edge?",
  status: "active",
  date: "2026-11-15",
  tech: ["Rust", "WASM"],
  links: [
    { label: "Demo", href: "https://demo.example.com" },
    { label: "Write-up", href: "/blog/edge-cache" },
  ],
};

describe("PocCard", () => {
  it("renders title, description, status, date and tech", () => {
    render(<PocCard poc={full} />);

    const card = screen.getByRole("article");
    expect(
      within(card).getByRole("heading", { name: "Edge Cache Spike" })
    ).toBeInTheDocument();
    expect(screen.getByText("Can we cache at the edge?")).toBeInTheDocument();
    expect(screen.getByText("Active")).toBeInTheDocument();

    const time = screen.getByText("Nov 2026");
    expect(time.tagName).toBe("TIME");
    expect(time).toHaveAttribute("dateTime", "2026-11-15");

    const tech = screen.getByRole("list", { name: "Technologies" });
    expect(
      within(tech)
        .getAllByRole("listitem")
        .map((li) => li.textContent)
    ).toEqual(["Rust", "WASM"]);
  });

  it.each([
    ["active", "Active"],
    ["paused", "Paused"],
    ["archived", "Archived"],
  ] as const)("labels %s status as %s", (status, label) => {
    render(<PocCard poc={{ ...full, status }} />);
    expect(screen.getByText(label)).toBeInTheDocument();
  });

  it("opens external links in a new tab and keeps internal ones in place", () => {
    render(<PocCard poc={full} />);

    const demo = screen.getByRole("link", { name: "Demo" });
    expect(demo).toHaveAttribute("target", "_blank");
    expect(demo).toHaveAttribute("rel", "noopener noreferrer");

    const writeUp = screen.getByRole("link", { name: "Write-up" });
    expect(writeUp).toHaveAttribute("href", "/blog/edge-cache");
    expect(writeUp).not.toHaveAttribute("target");
  });

  it("omits date, tech and links when absent or empty", () => {
    const { container } = render(
      <PocCard
        poc={{
          title: "Bare",
          description: "Nothing else.",
          status: "paused",
          tech: [],
          links: [],
        }}
      />
    );

    expect(container.querySelector("time")).toBeNull();
    expect(screen.queryByRole("list")).not.toBeInTheDocument();
    expect(screen.queryByRole("link")).not.toBeInTheDocument();
  });
});
