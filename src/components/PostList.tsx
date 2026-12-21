import Link from "next/link";
import { format, parseISO } from "date-fns";
import type { PostMeta } from "@/lib/posts";

export function formatPostDate(date: string): string {
  return format(parseISO(date), "MMMM d, yyyy");
}

export default function PostList({ posts }: { posts: PostMeta[] }) {
  if (posts.length === 0) {
    return <p className="text-gray-400">No posts yet.</p>;
  }

  return (
    <ul className="space-y-8">
      {posts.map((post) => (
        <li key={post.slug}>
          <article>
            <h2 className="text-2xl font-semibold">
              <Link
                href={`/blog/${post.slug}`}
                className="hover:text-blue-400 transition-colors"
              >
                {post.title}
              </Link>
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              <time dateTime={post.date}>{formatPostDate(post.date)}</time>
              {" · "}
              {post.readingTime}
            </p>
            <p className="mt-2 text-gray-300">{post.summary}</p>
          </article>
        </li>
      ))}
    </ul>
  );
}
