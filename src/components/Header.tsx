"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import ThemeToggle from "@/components/ThemeToggle";

const navItems = [
  { name: "Home", path: "/" },
  { name: "Portfolio", path: "/portfolio" },
  { name: "Blog", path: "/blog" },
  { name: "POCs", path: "/poc" },
  { name: "About", path: "/about" },
];

export default function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  // Exact match for "/", prefix match for sections so /blog/post stays active.
  const isActive = (path: string) =>
    path === "/"
      ? pathname === "/"
      : pathname === path || pathname.startsWith(`${path}/`);

  const linkClass = (path: string) =>
    `text-[0.95rem] underline-offset-[6px] decoration-2 transition-colors hover:text-foreground ${
      isActive(path)
        ? "text-foreground underline decoration-accent"
        : "text-muted"
    }`;

  return (
    <header className="sticky top-0 z-50 w-full border-b border-rule bg-background/90 backdrop-blur">
      <nav className="page-container">
        <div className="flex h-16 items-center justify-between">
          <Link
            href="/"
            className="font-bold tracking-tight text-foreground"
            onClick={() => setMenuOpen(false)}
          >
            Nathan Hadzariga
          </Link>

          <div className="flex items-center gap-1 md:gap-6">
            <ul className="hidden md:flex items-center gap-8">
              {navItems.map((item) => (
                <li key={item.path}>
                  <Link
                    href={item.path}
                    aria-current={isActive(item.path) ? "page" : undefined}
                    className={linkClass(item.path)}
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>

            <ThemeToggle />

            <button
              type="button"
              className="md:hidden -mr-2 p-2 text-muted hover:text-foreground"
              aria-label="Toggle menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              onClick={() => setMenuOpen((open) => !open)}
            >
              <svg
                className="h-6 w-6"
                fill="none"
                strokeWidth="2"
                viewBox="0 0 24 24"
                stroke="currentColor"
                aria-hidden="true"
              >
                {menuOpen ? (
                  <path d="M6 6l12 12M18 6L6 18" />
                ) : (
                  <path d="M4 8h16M4 16h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {menuOpen && (
          <ul
            id="mobile-nav"
            className="md:hidden flex flex-col gap-4 border-t border-rule py-6"
          >
            {navItems.map((item) => (
              <li key={item.path}>
                <Link
                  href={item.path}
                  aria-current={isActive(item.path) ? "page" : undefined}
                  className={`text-2xl font-bold tracking-tight ${
                    isActive(item.path) ? "text-foreground" : "text-muted"
                  }`}
                  onClick={() => setMenuOpen(false)}
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </nav>
    </header>
  );
}
