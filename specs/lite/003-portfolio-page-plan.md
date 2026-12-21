---
roadmap_id: 003
issue: n/a
---

# Plan: 003 Portfolio page

Branch: `feat/003-portfolio-page`

## Overview

`/portfolio` is linked from the header and the home "View Portfolio" CTA but 404s. Build it
as a grid of project cards driven by a typed data file, not hardcoded JSX.

- `/portfolio` page: heading, short intro, grid of project cards.
- Each card: title, description, tech tags, links (repo / live demo / write-up), all
  optional except title + description.
- Content lives in `src/content/projects.ts` as a typed array.
- Empty state when no projects.
- Unit + E2E coverage.

## Acceptance criteria

- [x] `GET /portfolio` returns 200, `<title>` contains "Portfolio", `h1` "Portfolio".
- [x] Every entry in `src/content/projects.ts` renders as an `article` card showing title,
      description, each tech tag, and each provided link with an accessible name.
- [x] External links open in a new tab with `rel="noopener noreferrer"`; internal links
      (e.g. `/blog/...`) use `next/link` and open in place.
- [x] Cards with no links or no tech render cleanly (no empty list/wrapper).
- [x] Empty project list renders "No projects yet."
- [x] Projects render in data-file order (featured first is the author's call via order).
- [x] Header "Portfolio" link shows active state on `/portfolio`.
- [x] Layout is a responsive grid: 1 column mobile, 2 columns ≥ `md`.
- [x] Unit tests for `ProjectCard`/`ProjectList`; E2E spec for the page and a card's links.
      `npm run test:coverage` stays ≥70%.
- [x] `npm run lint`, `npm run format:check`, `npx tsc --noEmit`, `npm run build` pass.

## Open questions

- [x] Project content — _proposed: seed with one real entry (this site: Next.js 16, React
      19, Tailwind v4, MDX, Vercel; repo link + live link) and leave a commented example in
      the data file. Author fills in real work later; no invented projects._
- [x] Data file vs MDX — _proposed: typed TS data file (`Project[]`). Cards are structured
      data; MDX per project is overkill until a project needs a long-form page (a project
      can link to a blog post instead)._

## Design

**Data** `src/content/projects.ts`:

```ts
export type ProjectLink = { label: string; href: string };
export type Project = {
  title: string;
  description: string;
  tech?: string[];
  links?: ProjectLink[];
};
export const projects: Project[] = [ ... ];
```

Typed array so a malformed entry fails `tsc`/build — no runtime validation needed.

**Components.**

- `src/components/ProjectCard.tsx` — presentational, renders one `article`. Link helper:
  `href.startsWith("/")` → `next/link`; else `<a target="_blank" rel="noopener noreferrer">`.
  Tech as a `ul` of pill tags (`aria-label="Technologies"`).
- `src/components/ProjectList.tsx` — takes `Project[]`, grid
  (`grid gap-6 md:grid-cols-2`), empty state.

Styling matches existing dark theme: `bg-gray-900 border border-gray-800 rounded-lg`,
`text-gray-300` body, `hover:text-blue-400` links (same palette as `PostList`).

**Page** `src/app/portfolio/page.tsx` — static, exports `metadata` (title "Portfolio",
description), `container mx-auto max-w-5xl px-4 py-16`, `h1`, one-line intro, `ProjectList`.

**Touches:**

- `src/content/projects.ts` (new)
- `src/components/ProjectCard.tsx` (new), `src/components/ProjectCard.test.tsx` (new)
- `src/components/ProjectList.tsx` (new), `src/components/ProjectList.test.tsx` (new)
- `src/app/portfolio/page.tsx` (new)
- `e2e/portfolio.spec.ts` (new)
- `src/components/Header.test.tsx` (mod, only if `/portfolio` active state is untested)

## Steps

- [x] Write `src/content/projects.ts` with `Project` types and seed entry.
- [x] Build `ProjectCard` + unit tests (full card, no links, no tech, internal vs external
      link attributes).
- [x] Build `ProjectList` + unit tests (renders all in order, empty state).
- [x] Build `/portfolio` page with metadata.
- [x] Verify Header active state on `/portfolio`; add test if missing.
- [x] Write `e2e/portfolio.spec.ts` (200, title, h1, seed card visible, external link has
      `target=_blank` + `rel`; navigate from home "View Portfolio" CTA).
- [x] Run full check suite.

## Testing

```bash
npm run lint
npm run format:check
npx tsc --noEmit
npm run test:coverage
npm run build
npm run test:e2e
```

Manual: `npm run dev`, open `/portfolio`, check grid at mobile and desktop widths.

## Out of scope

- Per-project detail pages, filtering/search by tech, images/screenshots.
- Home page "recent projects" (item 006).
- Real portfolio content beyond the seed entry.

## Build notes

- Header already prefix-matches sections and `Header.test.tsx` already asserts the
  `/portfolio` active state, so no Header change was needed.
- Open questions taken with their proposed defaults: seed entry is this site only; typed TS
  data file.
- Lint shows 2 warnings, both in generated `coverage/` files (pre-existing, not from this
  change).
- Verified: lint (0 errors), format, tsc, 26 unit tests at 100% coverage, build
  (`/portfolio` static), E2E 10/10 on dev server.
