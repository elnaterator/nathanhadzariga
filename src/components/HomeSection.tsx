import Link from "next/link";
import type { ReactNode } from "react";

type HomeSectionProps = {
  id: string;
  title: string;
  href: string;
  linkLabel: string;
  children: ReactNode;
};

/** Swiss two-column band: heading and index link on the left, content on the right. */
export default function HomeSection({
  id,
  title,
  href,
  linkLabel,
  children,
}: HomeSectionProps) {
  const headingId = `${id}-heading`;

  return (
    <section
      aria-labelledby={headingId}
      className="grid gap-6 border-t border-rule py-12 md:grid-cols-12 md:gap-10"
    >
      <div className="md:col-span-3">
        <h2
          id={headingId}
          className="text-xl font-bold tracking-tight md:text-2xl"
        >
          {title}
        </h2>
        <Link
          href={href}
          className="mt-2 inline-block text-sm text-muted underline decoration-rule underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
        >
          {linkLabel}
        </Link>
      </div>
      <div className="md:col-span-9">{children}</div>
    </section>
  );
}
