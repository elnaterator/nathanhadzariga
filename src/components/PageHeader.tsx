import type { ReactNode } from "react";

type PageHeaderProps = { title: string; children?: ReactNode };

/** Large flush-left page title with an optional one-line intro. */
export default function PageHeader({ title, children }: PageHeaderProps) {
  return (
    <header className="pt-16 pb-12 md:pt-24 md:pb-16">
      <h1 className="text-5xl font-extrabold leading-none tracking-[-0.04em] md:text-7xl">
        {title}
      </h1>
      {children && (
        <div className="mt-5 max-w-xl text-lg text-muted">{children}</div>
      )}
    </header>
  );
}
