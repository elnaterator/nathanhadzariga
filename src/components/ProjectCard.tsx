import LinkRow from "@/components/LinkRow";
import TechList from "@/components/TechList";
import type { Project } from "@/content/projects";

export default function ProjectCard({ project }: { project: Project }) {
  const { title, description, tech, links } = project;

  return (
    <article className="flex h-full flex-col">
      <h2 className="text-xl font-bold tracking-tight">{title}</h2>
      <p className="mt-2 max-w-[60ch] text-foreground/80">{description}</p>
      <TechList tech={tech} />
      <LinkRow links={links} />
    </article>
  );
}
