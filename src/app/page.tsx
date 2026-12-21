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
    <div className="page-container">
      {/* Hero: the name, set large, is the one loud element on the site. */}
      <section className="pt-16 pb-16 md:pt-28 md:pb-24">
        <h1 className="text-[clamp(3.5rem,13vw,10.5rem)] font-extrabold leading-[0.86] tracking-[-0.05em]">
          <span className="block">Nathan</span>{" "}
          <span className="block">Hadzariga</span>
        </h1>

        <div className="mt-12 grid md:mt-16 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-6 md:col-start-7">
            <p className="text-xl font-medium md:text-2xl">
              Staff Software Engineer at Experian
            </p>
            <p className="mt-3 max-w-[48ch] text-lg text-muted">
              Building scalable systems, leading technical initiatives, and
              delivering impactful solutions
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/portfolio"
                className="bg-foreground px-5 py-3 font-medium text-background transition-colors hover:bg-accent"
              >
                View portfolio
              </Link>
              <Link
                href="/blog"
                className="border border-foreground px-5 py-3 font-medium transition-colors hover:border-accent hover:text-accent"
              >
                Read blog
              </Link>
            </div>
          </div>
        </div>
      </section>

      <div className="pb-12">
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
