import ProjectCard from "@/components/ProjectCard";
import type { Project } from "@/content/projects";

export default function ProjectList({ projects }: { projects: Project[] }) {
  if (projects.length === 0) {
    return <p className="text-gray-400">No projects yet.</p>;
  }

  return (
    <ul className="grid gap-6 md:grid-cols-2">
      {projects.map((project) => (
        <li key={project.title}>
          <ProjectCard project={project} />
        </li>
      ))}
    </ul>
  );
}
