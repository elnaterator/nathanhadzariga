import type { Metadata } from "next";
import AboutProfile from "@/components/AboutProfile";
import PageHeader from "@/components/PageHeader";
import { about } from "@/content/about";
import { socialLinks } from "@/content/social";

export const metadata: Metadata = {
  title: "About",
  description: "About Nathan Hadzariga: background, experience and contact.",
};

export default function AboutPage() {
  return (
    <div className="page-container pb-24">
      <PageHeader title="About" />
      <AboutProfile about={about} links={socialLinks} />
    </div>
  );
}
