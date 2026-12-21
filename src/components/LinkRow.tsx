import CardLink from "@/components/CardLink";
import type { ProjectLink } from "@/content/projects";

export default function LinkRow({ links }: { links?: ProjectLink[] }) {
  if (!links || links.length === 0) return null;
  return (
    <ul aria-label="Links" className="mt-auto flex gap-5 pt-5">
      {links.map((link) => (
        <li key={link.href}>
          <CardLink link={link} />
        </li>
      ))}
    </ul>
  );
}
