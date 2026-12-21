import { format, parseISO } from "date-fns";
import LinkRow from "@/components/LinkRow";
import TechList from "@/components/TechList";
import type { Poc, PocStatus } from "@/content/pocs";

// Status is the one place color carries meaning: only live work gets the accent.
const statusStyles: Record<PocStatus, { label: string; dot: string }> = {
  active: { label: "Active", dot: "bg-accent" },
  paused: { label: "Paused", dot: "bg-muted" },
  archived: { label: "Archived", dot: "border border-muted" },
};

export default function PocCard({ poc }: { poc: Poc }) {
  const { title, description, status, date, tech, links } = poc;
  const badge = statusStyles[status];

  return (
    <article className="flex h-full flex-col">
      <h2 className="text-xl font-bold tracking-tight">{title}</h2>
      <div className="mt-1 flex flex-wrap items-center gap-x-5 text-sm text-muted">
        <span className="inline-flex items-center gap-2">
          <span
            aria-hidden="true"
            className={`inline-block h-2 w-2 rounded-full ${badge.dot}`}
          />
          <span>{badge.label}</span>
        </span>
        {date && (
          <time dateTime={date}>{format(parseISO(date), "MMM yyyy")}</time>
        )}
      </div>
      <p className="mt-3 max-w-[60ch] text-foreground/80">{description}</p>
      <TechList tech={tech} />
      <LinkRow links={links} />
    </article>
  );
}
