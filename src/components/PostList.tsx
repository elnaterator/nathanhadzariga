import Link from "next/link";
import { format, parseISO } from "date-fns";
import type { PostMeta } from "@/lib/posts";

export function formatPostDate(date: string): string {
  return format(parseISO(date), "MMMM d, yyyy");
}

/** Date and reading time, laid out as two quiet facts rather than a joined string. */
export function PostMetaLine({ post }: { post: PostMeta }) {
  return (
    <p className="flex flex-wrap gap-x-5 text-sm text-muted">
      <time dateTime={post.date}>{formatPostDate(post.date)}</time>
      <span>{post.readingTime}</span>
    </p>
  );
}

export default function PostList({ posts }: { posts: PostMeta[] }) {
  if (posts.length === 0) {
    return <p className="text-muted">No posts yet.</p>;
  }

  return (
    <ul className="divide-y divide-rule">
      {posts.map((post) => (
        <li key={post.slug} className="py-6 first:pt-0 last:pb-0">
          <article>
            <h2 className="text-xl font-bold tracking-tight md:text-2xl">
              <Link
                href={`/blog/${post.slug}`}
                className="transition-colors hover:text-accent"
              >
                {post.title}
              </Link>
            </h2>
            <div className="mt-1">
              <PostMetaLine post={post} />
            </div>
            <p className="mt-3 max-w-[65ch] text-foreground/80">
              {post.summary}
            </p>
          </article>
        </li>
      ))}
    </ul>
  );
}
