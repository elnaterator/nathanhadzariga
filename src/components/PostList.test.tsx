import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import PostList, { formatPostDate } from "./PostList";
import type { PostMeta } from "@/lib/posts";

const posts: PostMeta[] = [
  {
    slug: "second",
    title: "Second Post",
    date: "2026-06-01",
    summary: "Second summary.",
    readingTime: "3 min read",
    draft: false,
  },
  {
    slug: "first",
    title: "First Post",
    date: "2025-01-15",
    summary: "First summary.",
    readingTime: "1 min read",
    draft: false,
  },
];

describe("PostList", () => {
  it("renders an empty state with no posts", () => {
    render(<PostList posts={[]} />);
    expect(screen.getByText("No posts yet.")).toBeInTheDocument();
  });

  it("renders each post in the given order with its details", () => {
    render(<PostList posts={posts} />);

    const links = screen.getAllByRole("link");
    expect(links.map((l) => l.textContent)).toEqual([
      "Second Post",
      "First Post",
    ]);
    expect(links[0]).toHaveAttribute("href", "/blog/second");

    expect(screen.getByText("June 1, 2026")).toBeInTheDocument();
    expect(screen.getByText(/3 min read/)).toBeInTheDocument();
    expect(screen.getByText("Second summary.")).toBeInTheDocument();
  });
});

describe("formatPostDate", () => {
  it("formats ISO dates without timezone drift", () => {
    expect(formatPostDate("2025-01-01")).toBe("January 1, 2025");
  });
});
