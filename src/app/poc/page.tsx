import type { Metadata } from "next";
import PocList from "@/components/PocList";
import { pocs } from "@/content/pocs";

export const metadata: Metadata = {
  title: "POCs",
  description: "Proof-of-concept experiments by Nathan Hadzariga.",
};

export default function PocPage() {
  return (
    <div className="container mx-auto max-w-5xl px-4 py-16">
      <h1 className="text-4xl font-bold mb-4">Proofs of Concept</h1>
      <p className="text-gray-400 mb-10">
        Small experiments, spikes and prototypes.
      </p>
      <PocList pocs={pocs} />
    </div>
  );
}
