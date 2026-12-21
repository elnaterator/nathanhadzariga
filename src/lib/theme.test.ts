import { describe, it, expect, beforeEach } from "vitest";
import { themeScript, THEME_STORAGE_KEY } from "./theme";

beforeEach(() => {
  delete document.documentElement.dataset.theme;
  localStorage.clear();
});

describe("themeScript", () => {
  it("applies a stored theme to <html>", () => {
    localStorage.setItem(THEME_STORAGE_KEY, "dark");
    new Function(themeScript)();
    expect(document.documentElement.dataset.theme).toBe("dark");
  });

  it("ignores missing or unknown values", () => {
    new Function(themeScript)();
    expect(document.documentElement.dataset.theme).toBeUndefined();

    localStorage.setItem(THEME_STORAGE_KEY, "purple");
    new Function(themeScript)();
    expect(document.documentElement.dataset.theme).toBeUndefined();
  });
});
