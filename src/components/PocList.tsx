import PocCard from "@/components/PocCard";
import type { Poc } from "@/content/pocs";

export default function PocList({ pocs }: { pocs: Poc[] }) {
  if (pocs.length === 0) {
    return <p className="text-muted">No experiments yet.</p>;
  }

  return (
    <ul className="grid gap-x-10 md:grid-cols-2">
      {pocs.map((poc) => (
        <li
          key={poc.title}
          className="border-t border-rule pt-6 pb-10 first:border-t-0 first:pt-0 md:nth-2:border-t-0 md:nth-2:pt-0"
        >
          <PocCard poc={poc} />
        </li>
      ))}
    </ul>
  );
}
