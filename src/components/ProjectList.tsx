import ProjectCard from "@/components/ProjectCard";
import type { Project } from "@/content/projects";

export default function ProjectList({ projects }: { projects: Project[] }) {
  if (projects.length === 0) {
    return <p className="text-muted">No projects yet.</p>;
  }

  return (
    <ul className="grid gap-x-10 md:grid-cols-2">
      {projects.map((project) => (
        <li
          key={project.title}
          className="border-t border-rule pt-6 pb-10 first:border-t-0 first:pt-0 md:nth-2:border-t-0 md:nth-2:pt-0"
        >
          <ProjectCard project={project} />
        </li>
      ))}
    </ul>
  );
}
