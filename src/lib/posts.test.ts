import path from "path";
import { afterEach, describe, expect, it, vi } from "vitest";
import { getAllPosts, getPostMeta, getPostSlugs, POSTS_DIR } from "./posts";

const FIXTURES = path.join(__dirname, "__fixtures__/posts");
const BAD_FIXTURES = path.join(__dirname, "__fixtures__/bad-posts");

afterEach(() => {
  vi.unstubAllEnvs();
});

describe("getPostSlugs", () => {
  it("lists .mdx files as slugs", () => {
    expect(getPostSlugs(FIXTURES).sort()).toEqual([
      "draft-post",
      "newer-post",
      "older-post",
    ]);
  });

  it("returns an empty list when the directory is missing", () => {
    expect(getPostSlugs(path.join(FIXTURES, "nope"))).toEqual([]);
  });

  it("finds the real seed post", () => {
    expect(getPostSlugs(POSTS_DIR)).toContain("hello-world");
  });
});

describe("getAllPosts", () => {
  it("sorts posts newest first and includes drafts outside production", () => {
    vi.stubEnv("NODE_ENV", "development");
    expect(getAllPosts(FIXTURES).map((p) => p.slug)).toEqual([
      "draft-post",
      "newer-post",
      "older-post",
    ]);
  });

  it("hides drafts in production", () => {
    vi.stubEnv("NODE_ENV", "production");
    expect(getAllPosts(FIXTURES).map((p) => p.slug)).toEqual([
      "newer-post",
      "older-post",
    ]);
  });

  it("normalizes dates and computes reading time", () => {
    const older = getAllPosts(FIXTURES).find((p) => p.slug === "older-post");
    expect(older).toMatchObject({
      title: "Older Post",
      date: "2025-01-15",
      summary: "The older one.",
      readingTime: "1 min read",
      draft: false,
    });
  });

  it("throws a clear error when frontmatter is missing a field", () => {
    expect(() => getAllPosts(BAD_FIXTURES)).toThrow(
      'Post "no-title.mdx" is missing frontmatter field "title"'
    );
  });
});

describe("getPostMeta", () => {
  it("returns metadata for a known slug", () => {
    expect(getPostMeta("newer-post", FIXTURES)?.title).toBe("Newer Post");
  });

  it("returns null for an unknown slug", () => {
    expect(getPostMeta("missing", FIXTURES)).toBeNull();
  });

  it("rejects slugs with path characters", () => {
    expect(getPostMeta("../posts/newer-post", FIXTURES)).toBeNull();
  });

  it("hides drafts in production", () => {
    vi.stubEnv("NODE_ENV", "production");
    expect(getPostMeta("draft-post", FIXTURES)).toBeNull();
  });
});
