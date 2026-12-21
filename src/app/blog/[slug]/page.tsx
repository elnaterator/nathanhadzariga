import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { formatPostDate } from "@/components/PostList";
import { getAllPosts, getPostMeta } from "@/lib/posts";
import "highlight.js/styles/github-dark.css";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostMeta(slug);
  if (!post) return {};
  return { title: post.title, description: post.summary };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPostMeta(slug);
  if (!post) notFound();

  const { default: Post } = await import(`@/content/blog/${slug}.mdx`);

  return (
    <article className="container mx-auto max-w-3xl px-4 py-16">
      <header className="mb-10">
        <h1 className="text-4xl md:text-5xl font-bold mb-3">{post.title}</h1>
        <p className="text-sm text-gray-500">
          <time dateTime={post.date}>{formatPostDate(post.date)}</time>
          {" · "}
          {post.readingTime}
        </p>
      </header>
      <Post />
    </article>
  );
}
