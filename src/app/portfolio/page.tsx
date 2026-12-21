import type { Metadata } from "next";
import ProjectList from "@/components/ProjectList";
import { projects } from "@/content/projects";

export const metadata: Metadata = {
  title: "Portfolio",
  description: "Selected projects and work by Nathan Hadzariga.",
};

export default function PortfolioPage() {
  return (
    <div className="container mx-auto max-w-5xl px-4 py-16">
      <h1 className="text-4xl font-bold mb-4">Portfolio</h1>
      <p className="text-gray-400 mb-10">Selected projects and work.</p>
      <ProjectList projects={projects} />
    </div>
  );
}
