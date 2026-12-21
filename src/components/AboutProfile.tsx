import ContactLinks from "@/components/ContactLinks";
import type { About } from "@/content/about";
import type { SocialLink } from "@/content/social";

type Props = { about: About; links: SocialLink[] };

export default function AboutProfile({ about, links }: Props) {
  const { name, role, bio, highlights } = about;

  return (
    <>
      <p className="text-xl text-gray-300">{name}</p>
      <p className="text-gray-400 mb-8">{role}</p>

      <div className="space-y-4 text-gray-300">
        {bio.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>

      {highlights.length > 0 && (
        <section aria-labelledby="experience-heading" className="mt-12">
          <h2 id="experience-heading" className="text-2xl font-semibold mb-4">
            Experience
          </h2>
          <ul className="list-disc space-y-2 pl-5 text-gray-300">
            {highlights.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
        </section>
      )}

      {links.length > 0 && (
        <section aria-labelledby="contact-heading" className="mt-12">
          <h2 id="contact-heading" className="text-2xl font-semibold mb-4">
            Contact
          </h2>
          <ContactLinks links={links} />
        </section>
      )}
    </>
  );
}
