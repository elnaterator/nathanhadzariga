import type { ProjectLink } from "@/content/projects";

export type PocStatus = "active" | "paused" | "archived";

export type Poc = {
  title: string;
  description: string;
  status: PocStatus;
  /** ISO date (yyyy-mm-dd) the experiment started; shown as "MMM yyyy". */
  date?: string;
  tech?: string[];
  links?: ProjectLink[];
};

/**
 * Proof-of-concept experiments, rendered in this order on /poc.
 *
 * Example:
 * {
 *   title: "Experiment name",
 *   description: "What question it set out to answer and what came of it.",
 *   status: "active",
 *   date: "2026-11-01",
 *   tech: ["TypeScript", "Claude API"],
 *   links: [
 *     { label: "Demo", href: "https://example.vercel.app" },
 *     { label: "Source", href: "https://github.com/..." },
 *     { label: "Write-up", href: "/blog/some-post" },
 *   ],
 * },
 */
export const pocs: Poc[] = [];
