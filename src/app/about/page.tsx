import type { Metadata } from "next";
import AboutProfile from "@/components/AboutProfile";
import { about } from "@/content/about";
import { socialLinks } from "@/content/social";

export const metadata: Metadata = {
  title: "About",
  description: "About Nathan Hadzariga: background, experience and contact.",
};

export default function AboutPage() {
  return (
    <div className="container mx-auto max-w-3xl px-4 py-16">
      <h1 className="text-4xl font-bold mb-4">About</h1>
      <AboutProfile about={about} links={socialLinks} />
    </div>
  );
}
