import { format, parseISO } from "date-fns";
import CardLink from "@/components/CardLink";
import type { Poc, PocStatus } from "@/content/pocs";

const statusStyles: Record<PocStatus, { label: string; className: string }> = {
  active: {
    label: "Active",
    className: "border-green-800 bg-green-950 text-green-300",
  },
  paused: {
    label: "Paused",
    className: "border-yellow-800 bg-yellow-950 text-yellow-300",
  },
  archived: {
    label: "Archived",
    className: "border-gray-700 bg-gray-800 text-gray-400",
  },
};

export default function PocCard({ poc }: { poc: Poc }) {
  const { title, description, status, date, tech, links } = poc;
  const badge = statusStyles[status];

  return (
    <article className="flex h-full flex-col rounded-lg border border-gray-800 bg-gray-900 p-6">
      <div className="flex items-start justify-between gap-4">
        <h2 className="text-xl font-semibold">{title}</h2>
        <span
          className={`shrink-0 rounded-full border px-3 py-1 text-xs ${badge.className}`}
        >
          {badge.label}
        </span>
      </div>
      {date && (
        <time dateTime={date} className="mt-1 text-sm text-gray-500">
          {format(parseISO(date), "MMM yyyy")}
        </time>
      )}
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
