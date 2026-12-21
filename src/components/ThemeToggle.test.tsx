import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import ThemeToggle from "./ThemeToggle";
import { THEME_STORAGE_KEY } from "@/lib/theme";

const originalMatchMedia = window.matchMedia;

function mockOsTheme(dark: boolean) {
  window.matchMedia = vi.fn((query: string) => ({
    ...originalMatchMedia(query),
    matches: dark,
  })) as typeof window.matchMedia;
}

beforeEach(() => {
  delete document.documentElement.dataset.theme;
  localStorage.clear();
});

afterEach(() => {
  window.matchMedia = originalMatchMedia;
});

describe("ThemeToggle", () => {
  it("offers dark when the OS theme is light", () => {
    mockOsTheme(false);
    render(<ThemeToggle />);
    expect(
      screen.getByRole("button", { name: "Switch to dark theme" })
    ).toBeInTheDocument();
  });

  it("offers light when the OS theme is dark", () => {
    mockOsTheme(true);
    render(<ThemeToggle />);
    expect(
      screen.getByRole("button", { name: "Switch to light theme" })
    ).toBeInTheDocument();
  });

  it("respects a stored choice over the OS theme", () => {
    mockOsTheme(true);
    document.documentElement.dataset.theme = "light";
    render(<ThemeToggle />);
    expect(
      screen.getByRole("button", { name: "Switch to dark theme" })
    ).toBeInTheDocument();
  });

  it("switches theme, stores the choice and updates its label", () => {
    mockOsTheme(false);
    render(<ThemeToggle />);

    fireEvent.click(
      screen.getByRole("button", { name: "Switch to dark theme" })
    );
    expect(document.documentElement.dataset.theme).toBe("dark");
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe("dark");

    fireEvent.click(
      screen.getByRole("button", { name: "Switch to light theme" })
    );
    expect(document.documentElement.dataset.theme).toBe("light");
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe("light");
  });
});
