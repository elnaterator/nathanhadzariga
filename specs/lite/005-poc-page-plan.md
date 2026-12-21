---
roadmap_id: 005
issue: n/a
---

# Plan: 005 POC page

Branch: `feat/005-poc-page`

## Overview

`/poc` is linked from the header ("POCs") but 404s. Build an index of proof-of-concept
experiments as cards driven by a typed data file. Demos and repos live elsewhere; cards link
out. Scope confirmed with user during planning.

- `/poc` page: heading, short intro, grid of POC cards.
- Each card: title, description, status badge, optional date, tech tags, links
  (demo / repo / write-up).
- Content lives in `src/content/pocs.ts` as a typed array. Ships **empty** with a commented
  example; author fills in real POCs later.
- Empty state: "No experiments yet."
- Unit + E2E coverage.

## Acceptance criteria

- [x] `GET /poc` returns 200, `<title>` contains "POCs", `h1` "Proofs of Concept".
- [x] With the shipped (empty) `pocs` array, page renders "No experiments yet."
- [x] Each `Poc` entry renders as an `article` card with title, description, a status badge
      with readable text (`Active` / `Paused` / `Archived`), formatted date when provided
      (`<time dateTime>`), each tech tag, and each provided link with an accessible name.
- [x] External links open in a new tab with `rel="noopener noreferrer"`; internal links
      (`/blog/...`) use `next/link` and open in place — same behavior as portfolio cards.
- [x] Cards with no links / tech / date render cleanly (no empty wrapper).
- [x] POCs render in data-file order.
- [x] Header "POCs" link shows active state on `/poc`.
- [x] Responsive grid: 1 column mobile, 2 columns ≥ `md`.
- [x] Portfolio cards unchanged in behavior after the shared-link extraction (existing
      `ProjectCard` tests still pass).
- [x] Unit tests for `PocCard`/`PocList`/`CardLink`; E2E spec for `/poc`.
      `npm run test:coverage` stays ≥70%.
- [x] `npm run lint`, `npm run format:check`, `npx tsc --noEmit`, `npm run build` pass.

## Open questions

- [x] Entry shape — _decided (user): cards that link out, typed data file, no in-site demos
      or MDX write-ups._
- [x] Seed content — _decided (user): empty state + commented example; no invented POCs._

## Design

**Data** `src/content/pocs.ts`:

```ts
import type { ProjectLink } from "@/content/projects";

export type PocStatus = "active" | "paused" | "archived";
export type Poc = {
  title: string;
  description: string;
  status: PocStatus;
  date?: string; // ISO yyyy-mm-dd, shown as "MMM yyyy"
  tech?: string[];
  links?: ProjectLink[];
};
export const pocs: Poc[] = [];
```

Typed so malformed entries fail `tsc`. Commented example in the file mirrors `projects.ts`.

**Components.**

- `src/components/CardLink.tsx` (new) — extracted from `ProjectCard`: `/`-prefixed href →
  `next/link`; else `<a target="_blank" rel="noopener noreferrer">`. `ProjectCard` imports it.
- `src/components/PocCard.tsx` (new) — `article` with `h2` title, status badge (pill, color by
  status: green/yellow/gray, text label so not color-only), optional `<time>` formatted via
  `date-fns` `format(parseISO(date), "MMM yyyy")`, description, tech `ul`
  (`aria-label="Technologies"`), links `ul` (`aria-label="Links"`). Same dark palette as
  `ProjectCard`.
- `src/components/PocList.tsx` (new) — grid (`grid gap-6 md:grid-cols-2`), key by title,
  empty state "No experiments yet."

**Page** `src/app/poc/page.tsx` — static, `metadata` (title "POCs", description),
`container mx-auto max-w-5xl px-4 py-16`, `h1` "Proofs of Concept", one-line intro, `PocList`.

**Touches:**

- `src/content/pocs.ts` (new)
- `src/components/CardLink.tsx` (new), `CardLink.test.tsx` (new)
- `src/components/ProjectCard.tsx` (mod — use `CardLink`)
- `src/components/PocCard.tsx` (new), `PocCard.test.tsx` (new)
- `src/components/PocList.tsx` (new), `PocList.test.tsx` (new)
- `src/app/poc/page.tsx` (new)
- `e2e/poc.spec.ts` (new)
- `AGENTS.md` (mod — drop `/poc` from "Pages planned")

## Steps

- [x] Extract `CardLink` from `ProjectCard`; add `CardLink.test.tsx`; confirm `ProjectCard`
      tests still pass.
- [x] Add `src/content/pocs.ts` with types, empty array, commented example.
- [x] Build `PocCard` + tests (all fields, optional fields absent, each status label, date
      formatting, internal vs external links).
- [x] Build `PocList` + tests (renders cards in order, empty state).
- [x] Add `src/app/poc/page.tsx`.
- [x] Add `e2e/poc.spec.ts`: 200, title, h1, empty-state text (or first card once
      `pocs` has entries, so the spec survives real content), header nav to `/poc`. Active
      link state relies on `Header`'s existing exact/prefix match, already unit-tested.
- [x] Update `AGENTS.md` pages note.
- [x] Run full check suite.

## Testing

```bash
npx vitest run src/components/CardLink.test.tsx src/components/ProjectCard.test.tsx src/components/PocCard.test.tsx src/components/PocList.test.tsx
npm run test:coverage
npm run lint && npm run format:check && npx tsc --noEmit && npm run build
npm run test:e2e -- e2e/poc.spec.ts
```

Manual: `npm run dev`, visit `/poc`, confirm empty state and header active state.

## Out of scope

- In-site interactive demos or `/poc/[slug]` detail pages.
- MDX write-ups per POC (link to a blog post instead).
- Real POC content (author adds later).
- Filtering/sorting by status or tech.
- Home page changes (item 006).
