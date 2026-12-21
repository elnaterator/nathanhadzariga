---
roadmap_id: 006
issue: n/a
---

# Plan: 006 Replace "coming soon" home state

Branch: `feat/006-home-recent-content`

## Overview

`/`, `/blog`, `/portfolio`, `/about`, `/poc` now all exist, but the home page still shows a
"Portfolio coming soon..." badge. Drop it and make the home page surface real content.

- Keep the hero (name, role, tagline) and the two CTAs (View Portfolio, Read Blog).
- Remove the "coming soon" badge.
- Add a **Recent posts** section: latest 3 published posts (reuses `getAllPosts` +
  `PostList`), with an "All posts" link to `/blog`.
- Add a **Featured projects** section: first 2 entries of `projects` (reuses
  `ProjectList`/`ProjectCard`), with an "All projects" link to `/portfolio`.
- Update `AGENTS.md` pages note (no more "coming soon" / roadmap 006 mention).

## Acceptance criteria

- [x] `/` no longer renders "Portfolio coming soon" (badge markup removed).
- [x] Hero `h1` "Nathan Hadzariga", role, tagline, and CTAs (`/portfolio`, `/blog`) still render.
- [x] "Recent posts" section (`h2`) lists up to 3 posts, newest first, each linking to
      `/blog/<slug>`; "All posts" link points to `/blog`.
- [x] "Featured projects" section (`h2`) shows up to 2 project cards in data-file order;
      "All projects" link points to `/portfolio`.
- [x] A section with no content is omitted entirely (no empty heading, no "No posts yet.").
- [x] Hero no longer forces `min-h-[60vh]` so the new sections are reachable without a
      blank screen; layout responsive (sections stack on mobile).
- [x] `AGENTS.md` no longer says `/` shows a "coming soon" state.
- [x] Unit tests for the new `HomeSection` component; `e2e/homepage.spec.ts` updated (badge
      assertion replaced by section assertions). `npm run test:coverage` stays ≥70%.
- [x] `npm run lint`, `npm run format:check`, `npx tsc --noEmit`, `npm run build` pass.

## Open questions

- [x] What to surface — _proposed: 3 recent posts + 2 featured projects (first entries of
      `projects`); POCs skipped since `pocs` ships empty. Obvious default, taken._

## Design

Server component `src/app/page.tsx` reads data at build time (static, like `/blog`):

```tsx
const posts = getAllPosts().slice(0, 3);
const featured = projects.slice(0, 2);
```

`src/components/HomeSection.tsx` (new) — small presentational wrapper:

```tsx
type Props = {
  title: string;
  href: string;
  linkLabel: string;
  children: ReactNode;
};
// <section aria-labelledby=…><div flex justify-between><h2/>{<Link href>linkLabel →</Link>}</div>{children}</section>
```

Page renders a `HomeSection` only when its list is non-empty, so empty-state copy from
`PostList`/`ProjectList` never appears on home. Sections sit in a `max-w-5xl` container
below the hero, same dark palette as existing pages.

**Touches:**

- `src/app/page.tsx` (mod)
- `src/components/HomeSection.tsx` (new)
- `src/components/HomeSection.test.tsx` (new)
- `e2e/homepage.spec.ts` (mod)
- `AGENTS.md` (mod)

## Steps

- [x] Add `HomeSection` + unit tests (heading, link href/label, children, `aria-labelledby`).
- [x] Rewrite `src/app/page.tsx`: drop badge, relax hero height, add the two sections.
- [x] Update `e2e/homepage.spec.ts`: remove badge check; assert "Recent posts" heading, a
      post link to `/blog/hello-world`, "All posts" → `/blog`, "Featured projects" heading,
      "All projects" → `/portfolio`, and badge absent.
- [x] Update `AGENTS.md` pages note.
- [x] Scope the existing nav-link E2E assertions to the header `navigation` landmark: the
      featured project card has its own "Blog" link, which made `/^blog$/` ambiguous.
- [x] Run checks.

## Testing

```bash
npm run lint && npm run format:check && npx tsc --noEmit
npm run test:coverage
npm run build
npm run test:e2e
```

Manual: `npm run dev`, view `/` at desktop and mobile widths.

## Out of scope

- Featured flag on `Project` type (first-N is enough for now).
- POC section on home (no POCs yet).
- Hero copy/visual redesign beyond removing the badge.
