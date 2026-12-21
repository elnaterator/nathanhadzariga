import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import ProjectList from "@/components/ProjectList";
import { projects } from "@/content/projects";

export const metadata: Metadata = {
  title: "Portfolio",
  description: "Selected projects and work by Nathan Hadzariga.",
};

export default function PortfolioPage() {
  return (
    <div className="page-container pb-24">
      <PageHeader title="Portfolio">Selected projects and work.</PageHeader>
      <div className="border-t border-rule pt-8">
        <ProjectList projects={projects} />
      </div>
    </div>
  );
}
