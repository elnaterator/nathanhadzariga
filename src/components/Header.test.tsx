import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import Header from "./Header";

// Mock Next.js navigation hooks
const mockUsePathname = vi.fn(() => "/");

vi.mock("next/navigation", () => ({
  usePathname: () => mockUsePathname(),
}));

beforeEach(() => {
  mockUsePathname.mockReturnValue("/");
});

describe("Header", () => {
  it("renders the site name", () => {
    render(<Header />);
    expect(screen.getByText("Nathan Hadzariga")).toBeInTheDocument();
  });

  it("renders all navigation items", () => {
    render(<Header />);

    expect(screen.getByText("Home")).toBeInTheDocument();
    expect(screen.getByText("Portfolio")).toBeInTheDocument();
    expect(screen.getByText("Blog")).toBeInTheDocument();
    expect(screen.getByText("POCs")).toBeInTheDocument();
    expect(screen.getByText("About")).toBeInTheDocument();
  });

  it("has correct navigation links", () => {
    render(<Header />);

    const homeLink = screen.getByRole("link", { name: /home/i });
    expect(homeLink).toHaveAttribute("href", "/");

    const portfolioLink = screen.getByRole("link", { name: /portfolio/i });
    expect(portfolioLink).toHaveAttribute("href", "/portfolio");

    const blogLink = screen.getByRole("link", { name: /blog/i });
    expect(blogLink).toHaveAttribute("href", "/blog");
  });

  it("renders mobile menu button", () => {
    render(<Header />);
    const menuButton = screen.getByLabelText("Toggle menu");
    expect(menuButton).toBeInTheDocument();
  });

  it("highlights active navigation item", () => {
    mockUsePathname.mockReturnValue("/portfolio");

    render(<Header />);

    const portfolioLink = screen.getByRole("link", { name: /portfolio/i });
    expect(portfolioLink).toHaveAttribute("aria-current", "page");
  });

  it("highlights About on /about", () => {
    mockUsePathname.mockReturnValue("/about");

    render(<Header />);

    expect(screen.getByRole("link", { name: /^about$/i })).toHaveAttribute(
      "aria-current",
      "page"
    );
  });

  it("keeps section active on nested paths but not Home", () => {
    mockUsePathname.mockReturnValue("/blog/hello-world");

    render(<Header />);

    expect(screen.getByRole("link", { name: /^blog$/i })).toHaveAttribute(
      "aria-current",
      "page"
    );
    expect(screen.getByRole("link", { name: /^home$/i })).not.toHaveAttribute(
      "aria-current"
    );
  });

  it("opens and closes the mobile menu", () => {
    render(<Header />);
    const button = screen.getByRole("button", { name: "Toggle menu" });
    expect(button).toHaveAttribute("aria-expanded", "false");
    expect(screen.getAllByRole("link", { name: /^blog$/i })).toHaveLength(1);

    fireEvent.click(button);
    expect(button).toHaveAttribute("aria-expanded", "true");
    const mobileLinks = screen.getAllByRole("link", { name: /^blog$/i });
    expect(mobileLinks).toHaveLength(2);

    fireEvent.click(mobileLinks[1]);
    expect(button).toHaveAttribute("aria-expanded", "false");
  });
});
