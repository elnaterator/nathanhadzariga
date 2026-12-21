import Link from "next/link";
import type { ProjectLink } from "@/content/projects";

const linkClass = "text-sm text-blue-400 hover:text-blue-300 transition-colors";

/** Site paths ("/...") stay in the tab via next/link; anything else opens in a new tab. */
export default function CardLink({ link }: { link: ProjectLink }) {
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
