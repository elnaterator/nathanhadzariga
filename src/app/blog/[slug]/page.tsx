import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PostMetaLine } from "@/components/PostList";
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
    <article className="page-container pb-24">
      <header className="max-w-4xl pt-16 pb-10 md:pt-24 md:pb-12">
        <h1 className="mb-5 text-4xl font-extrabold leading-[1.02] tracking-[-0.035em] md:text-6xl">
          {post.title}
        </h1>
        <PostMetaLine post={post} />
      </header>
      <div className="max-w-[68ch] border-t border-rule pt-10 text-[1.0625rem]">
        <Post />
      </div>
    </article>
  );
}
