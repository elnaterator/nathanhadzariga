import Link from "next/link";
import type { ReactNode } from "react";

type HomeSectionProps = {
  id: string;
  title: string;
  href: string;
  linkLabel: string;
  children: ReactNode;
};

export default function HomeSection({
  id,
  title,
  href,
  linkLabel,
  children,
}: HomeSectionProps) {
  const headingId = `${id}-heading`;

  return (
    <section aria-labelledby={headingId} className="mb-16">
      <div className="flex items-baseline justify-between gap-4 mb-6">
        <h2 id={headingId} className="text-3xl font-bold">
          {title}
        </h2>
        <Link
          href={href}
          className="text-sm text-blue-400 hover:text-blue-300 transition-colors whitespace-nowrap"
        >
          {linkLabel} →
        </Link>
      </div>
      {children}
    </section>
  );
}
