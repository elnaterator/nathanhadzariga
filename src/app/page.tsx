import Link from "next/link";
import HomeSection from "@/components/HomeSection";
import PostList from "@/components/PostList";
import ProjectList from "@/components/ProjectList";
import { projects } from "@/content/projects";
import { getAllPosts } from "@/lib/posts";

const RECENT_POST_COUNT = 3;
const FEATURED_PROJECT_COUNT = 2;

export default function Home() {
  const recentPosts = getAllPosts().slice(0, RECENT_POST_COUNT);
  const featuredProjects = projects.slice(0, FEATURED_PROJECT_COUNT);

  return (
    <div className="container mx-auto px-4 py-16">
      {/* Hero Section */}
      <div className="flex flex-col items-center text-center py-12 md:py-20">
        <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent">
          Nathan Hadzariga
        </h1>
        <p className="text-xl md:text-2xl text-gray-300 mb-4">
          Staff Software Engineer at Experian
        </p>
        <p className="text-lg text-gray-400 max-w-2xl mb-12">
          Building scalable systems, leading technical initiatives, and
          delivering impactful solutions
        </p>

        {/* Quick Links */}
        <div className="flex flex-wrap gap-4 justify-center">
          <Link
            href="/portfolio"
            className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors font-medium"
          >
            View Portfolio
          </Link>
          <Link
            href="/blog"
            className="px-6 py-3 bg-gray-800 hover:bg-gray-700 text-white rounded-lg transition-colors font-medium border border-gray-700"
          >
            Read Blog
          </Link>
        </div>
      </div>

      <div className="mx-auto max-w-5xl">
        {recentPosts.length > 0 && (
          <HomeSection
            id="recent-posts"
            title="Recent posts"
            href="/blog"
            linkLabel="All posts"
          >
            <PostList posts={recentPosts} />
          </HomeSection>
        )}

        {featuredProjects.length > 0 && (
          <HomeSection
            id="featured-projects"
            title="Featured projects"
            href="/portfolio"
            linkLabel="All projects"
          >
            <ProjectList projects={featuredProjects} />
          </HomeSection>
        )}
      </div>
    </div>
  );
}
