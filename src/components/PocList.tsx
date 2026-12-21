import PocCard from "@/components/PocCard";
import type { Poc } from "@/content/pocs";

export default function PocList({ pocs }: { pocs: Poc[] }) {
  if (pocs.length === 0) {
    return <p className="text-gray-400">No experiments yet.</p>;
  }

  return (
    <ul className="grid gap-6 md:grid-cols-2">
      {pocs.map((poc) => (
        <li key={poc.title}>
          <PocCard poc={poc} />
        </li>
      ))}
    </ul>
  );
}
