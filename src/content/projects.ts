export type ProjectLink = {
  label: string;
  /** Absolute URL for external links, or a site path starting with "/". */
  href: string;
};

export type Project = {
  title: string;
  description: string;
  tech?: string[];
  links?: ProjectLink[];
};

/**
 * Portfolio entries, rendered in this order on /portfolio.
 *
 * Example:
 * {
 *   title: "Project name",
 *   description: "One or two sentences on what it does and why it matters.",
 *   tech: ["TypeScript", "AWS"],
 *   links: [
 *     { label: "Source", href: "https://github.com/..." },
 *     { label: "Write-up", href: "/blog/some-post" },
 *   ],
 * },
 */
export const projects: Project[] = [
  {
    title: "nathanhadzariga.com",
    description:
      "This site: a personal portfolio and MDX blog, statically generated and deployed on every push with E2E tests run against each preview deployment.",
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "MDX", "Vercel"],
    links: [
      {
        label: "Source",
        href: "https://github.com/elnaterator/nathanhadzariga",
      },
      { label: "Blog", href: "/blog" },
    ],
  },
];
