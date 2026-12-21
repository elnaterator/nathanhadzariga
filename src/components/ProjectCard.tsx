import Link from "next/link";
import type { Project, ProjectLink } from "@/content/projects";

const linkClass = "text-sm text-blue-400 hover:text-blue-300 transition-colors";

function CardLink({ link }: { link: ProjectLink }) {
  if (link.href.startsWith("/")) {
    return (
      <Link href={link.href} className={linkClass}>
        {link.label}
      </Link>
    );
  }
  return (
    <a
      href={link.href}
      target="_blank"
      rel="noopener noreferrer"
      className={linkClass}
    >
      {link.label}
    </a>
  );
}

export default function ProjectCard({ project }: { project: Project }) {
  const { title, description, tech, links } = project;

  return (
    <article className="flex h-full flex-col rounded-lg border border-gray-800 bg-gray-900 p-6">
      <h2 className="text-xl font-semibold">{title}</h2>
      <p className="mt-2 text-gray-300">{description}</p>
      {tech && tech.length > 0 && (
        <ul aria-label="Technologies" className="mt-4 flex flex-wrap gap-2">
          {tech.map((t) => (
            <li
              key={t}
              className="rounded-full border border-gray-700 bg-gray-800 px-3 py-1 text-xs text-gray-300"
            >
              {t}
            </li>
          ))}
        </ul>
      )}
      {links && links.length > 0 && (
        <ul aria-label="Links" className="mt-auto flex gap-4 pt-4">
          {links.map((link) => (
            <li key={link.href}>
              <CardLink link={link} />
            </li>
          ))}
        </ul>
      )}
    </article>
  );
}
