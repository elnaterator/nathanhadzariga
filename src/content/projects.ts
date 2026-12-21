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
    title: "pktx",
    description:
      "Career data for your AI assistant: resumes, job applications, accomplishments, notes and contacts in one place. Use it through a web app, or connect Claude, ChatGPT or Cursor over MCP to tailor resumes and track a job search.",
    tech: [
      "Python",
      "FastAPI",
      "FastMCP",
      "React",
      "PostgreSQL",
      "Typst",
      "AWS",
    ],
    links: [
      { label: "Live", href: "https://pktx.nathanhadzariga.com" },
      { label: "Source", href: "https://github.com/elnaterator/pktx" },
    ],
  },
  {
    title: "speclite",
    description:
      "Spec-driven development for AI coding agents, without the ceremony: a roadmap of one-line items, a short plan per item and one branch and PR per item, with a human checkpoint at each gate. Just markdown skills and git. This site is built with it.",
    tech: ["Claude Code skills", "Markdown", "Git", "npm"],
    links: [
      { label: "Source", href: "https://github.com/elnaterator/speclite" },
      {
        label: "npm",
        href: "https://www.npmjs.com/package/@elnaterator/speclite",
      },
    ],
  },
  {
    title: "ripple",
    description:
      "Run only the CI jobs whose files actually changed. ripple hashes each part of a repo and skips a CI step when that exact content already passed it, so a docs typo doesn't rebuild every service in a monorepo.",
    tech: ["Go", "GitHub Actions", "S3"],
    links: [{ label: "Source", href: "https://github.com/elnaterator/ripple" }],
  },
  {
    title: "pgpcrypto",
    description:
      "PGP encryption and decryption for AWS Lambda: a Python library and Lambda layer that bundles a compatible GnuPG binary behind a simple API for key management, encryption and decryption.",
    tech: ["Python", "GnuPG", "AWS Lambda"],
    links: [
      { label: "Source", href: "https://github.com/elnaterator/pgpcrypto" },
    ],
  },
];
