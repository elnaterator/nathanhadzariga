import SocialIcon from "@/components/SocialIcon";
import type { SocialLink } from "@/content/social";

export default function ContactLinks({ links }: { links: SocialLink[] }) {
  return (
    <ul aria-label="Contact" className="flex flex-wrap gap-x-8 gap-y-3">
      {links.map((link) => {
        const external = !link.url.startsWith("mailto:");
        return (
          <li key={link.name}>
            <a
              href={link.url}
              {...(external
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
              className="inline-flex items-center gap-2 font-medium transition-colors hover:text-accent"
            >
              <SocialIcon name={link.name} />
              <span>{link.name}</span>
            </a>
          </li>
        );
      })}
    </ul>
  );
}
