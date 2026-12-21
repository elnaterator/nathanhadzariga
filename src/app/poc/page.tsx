import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import PocList from "@/components/PocList";
import { pocs } from "@/content/pocs";

export const metadata: Metadata = {
  title: "POCs",
  description: "Proof-of-concept experiments by Nathan Hadzariga.",
};

export default function PocPage() {
  return (
    <div className="page-container pb-24">
      <PageHeader title="Proofs of Concept">
        Small experiments, spikes and prototypes.
      </PageHeader>
      <div className="border-t border-rule pt-8">
        <PocList pocs={pocs} />
      </div>
    </div>
  );
}
