import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import PostList from "@/components/PostList";
import { getAllPosts } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Blog",
  description: "Writing on software engineering, systems and leadership.",
};

export default function BlogIndexPage() {
  const posts = getAllPosts();

  return (
    <div className="page-container pb-24">
      <PageHeader title="Blog">
        Writing on software engineering, systems and leadership.
      </PageHeader>
      <div className="max-w-3xl border-t border-rule pt-8">
        <PostList posts={posts} />
      </div>
    </div>
  );
}
