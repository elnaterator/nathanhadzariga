import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import PageHeader from "./PageHeader";

describe("PageHeader", () => {
  it("renders the title as the page h1", () => {
    render(<PageHeader title="Portfolio" />);
    expect(
      screen.getByRole("heading", { name: "Portfolio", level: 1 })
    ).toBeInTheDocument();
  });

  it("renders the intro only when given", () => {
    const { rerender } = render(<PageHeader title="Blog" />);
    expect(screen.queryByText("Selected work.")).not.toBeInTheDocument();

    rerender(<PageHeader title="Blog">Selected work.</PageHeader>);
    expect(screen.getByText("Selected work.")).toBeInTheDocument();
  });
});
