import type { ReactNode } from "react";
import ContactLinks from "@/components/ContactLinks";
import type { About } from "@/content/about";
import type { SocialLink } from "@/content/social";

type Props = { about: About; links: SocialLink[] };

function Band({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section
      aria-labelledby={`${id}-heading`}
      className="grid gap-4 border-t border-rule py-10 md:grid-cols-12 md:gap-10"
    >
      <h2
        id={`${id}-heading`}
        className="text-xl font-bold tracking-tight md:col-span-3"
      >
        {title}
      </h2>
      <div className="md:col-span-9">{children}</div>
    </section>
  );
}

export default function AboutProfile({ about, links }: Props) {
  const { name, role, bio, highlights } = about;

  return (
    <>
      <div className="grid gap-4 border-t border-rule py-10 md:grid-cols-12 md:gap-10">
        <div className="md:col-span-3">
          <p className="text-xl font-bold tracking-tight">{name}</p>
          <p className="mt-1 text-muted">{role}</p>
        </div>
        <div className="max-w-[65ch] space-y-4 text-lg md:col-span-9">
          {bio.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>

      {highlights.length > 0 && (
        <Band id="experience" title="Experience">
          <ul className="max-w-[65ch] divide-y divide-rule">
            {highlights.map((h) => (
              <li key={h} className="py-3 first:pt-0">
                {h}
              </li>
            ))}
          </ul>
        </Band>
      )}

      {links.length > 0 && (
        <Band id="contact" title="Contact">
          <ContactLinks links={links} />
        </Band>
      )}
    </>
  );
}
