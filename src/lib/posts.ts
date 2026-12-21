import fs from "fs";
import path from "path";
import matter from "gray-matter";
import readingTime from "reading-time";

export const POSTS_DIR = path.join(process.cwd(), "src/content/blog");

export type PostMeta = {
  slug: string;
  title: string;
  date: string;
  summary: string;
  readingTime: string;
  draft: boolean;
};

const REQUIRED_FIELDS = ["title", "date", "summary"] as const;

function showDrafts(): boolean {
  return process.env.NODE_ENV !== "production";
}

function readPost(filePath: string, slug: string): PostMeta {
  const raw = fs.readFileSync(filePath, "utf8");
  const { data, content } = matter(raw);

  for (const field of REQUIRED_FIELDS) {
    if (!data[field]) {
      throw new Error(
        `Post "${path.basename(filePath)}" is missing frontmatter field "${field}"`
      );
    }
  }

  // gray-matter parses unquoted YAML dates into Date objects.
  const date =
    data.date instanceof Date
      ? data.date.toISOString().slice(0, 10)
      : String(data.date);

  return {
    slug,
    title: String(data.title),
    date,
    summary: String(data.summary),
    readingTime: readingTime(content).text,
    draft: data.draft === true,
  };
}

export function getPostSlugs(dir: string = POSTS_DIR): string[] {
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => file.replace(/\.mdx$/, ""));
}

export function getPostMeta(
  slug: string,
  dir: string = POSTS_DIR
): PostMeta | null {
  if (!/^[a-z0-9-]+$/i.test(slug)) return null;
  const filePath = path.join(dir, `${slug}.mdx`);
  if (!fs.existsSync(filePath)) return null;
  const post = readPost(filePath, slug);
  if (post.draft && !showDrafts()) return null;
  return post;
}

export function getAllPosts(dir: string = POSTS_DIR): PostMeta[] {
  return getPostSlugs(dir)
    .map((slug) => readPost(path.join(dir, `${slug}.mdx`), slug))
    .filter((post) => !post.draft || showDrafts())
    .sort((a, b) => b.date.localeCompare(a.date));
}
