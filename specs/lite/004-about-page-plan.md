---
roadmap_id: 004
issue: n/a
---

# Plan: 004 About page

Branch: `feat/004-about-page`

## Overview

`/about` is linked from the header but 404s. Build it from a typed content file, matching
the pattern used for `/portfolio`.

- `/about` page: `h1` "About", name + role, short bio paragraphs.
- Experience highlights as a list.
- Contact/social links (GitHub, LinkedIn, email), shared with the footer so there is one
  source of truth.
- Unit + E2E coverage.

## Acceptance criteria

- [x] `GET /about` returns 200, `<title>` contains "About", `h1` "About".
- [x] Page shows name and role ("Staff Software Engineer at Experian", same as home hero).
- [x] Every bio paragraph in `src/content/about.ts` renders as a `p`.
- [x] Every experience highlight renders as a list item under an "Experience" heading;
      section is omitted when the list is empty.
- [x] Contact links render with accessible names, open in a new tab with
      `rel="noopener noreferrer"` (except `mailto:`, which opens in place).
- [x] Footer and About page read social links from the same data module
      (`src/content/social.ts`); footer behavior unchanged.
- [x] Header "About" link shows active state on `/about`.
- [x] Unit tests for the new components; E2E spec for the page and navigation from header.
      `npm run test:coverage` stays ≥70%.
- [x] `npm run lint`, `npm run format:check`, `npx tsc --noEmit`, `npm run build` pass.

## Open questions

- [x] Bio/experience content — _proposed: seed only facts already on the site (name, role
      from home hero, tagline) plus a commented example; no invented history. Author fills
      in real bio/highlights later._
- [x] Social URLs — footer has placeholder URLs (`yourprofile`, `yourusername`,
      `your.email@example.com`). _proposed: set GitHub to the known repo owner
      `https://github.com/elnaterator`; keep LinkedIn/email as TODO placeholders in the
      shared module rather than guessing. Author updates later._

## Design

**Data**

- `src/content/social.ts` (new): `SocialLink = { name: "GitHub" | "LinkedIn" | "Email";
url: string }` and `socialLinks: SocialLink[]`. Icons stay in a component (data file
  stays JSX-free).
- `src/content/about.ts` (new):

  ```ts
  export type About = {
    name: string;
    role: string;
    bio: string[];
    highlights: string[];
  };
  export const about: About = { ... };
  ```

**Components**

- `src/components/SocialIcon.tsx` (new) — maps `name` → existing SVG paths moved out of
  `Footer.tsx`.
- `src/components/Footer.tsx` (mod) — consume `socialLinks` + `SocialIcon`; markup and
  classes unchanged.
- `src/components/ContactLinks.tsx` (new) — labeled links (icon + text) for the About page;
  `mailto:` without `target`.

**Page** `src/app/about/page.tsx` (new) — static, exports `metadata` (title "About",
description), `container mx-auto max-w-3xl px-4 py-16`, `h1`, role, bio, Experience section,
Contact section. Styling: dark theme palette as portfolio (`text-gray-300` body,
`text-gray-400` secondary, `hover:text-blue-400` links).

**Touches:**

- `src/content/social.ts` (new), `src/content/about.ts` (new)
- `src/components/SocialIcon.tsx` (new)
- `src/components/ContactLinks.tsx` (new), `src/components/ContactLinks.test.tsx` (new)
- `src/components/AboutProfile.tsx` (new), `src/components/AboutProfile.test.tsx` (new)
- `src/components/Footer.tsx` (mod), `src/components/Footer.test.tsx` (new)
- `src/app/about/page.tsx` (new)
- `e2e/about.spec.ts` (new)
- `src/components/Header.test.tsx` (mod, only if `/about` active state is untested)

## Steps

- [x] Extract social links to `src/content/social.ts` and icons to `SocialIcon`; refactor
      `Footer` onto them; add `Footer.test.tsx` (renders each link, new-tab attrs).
- [x] Write `src/content/about.ts` with type, seed content, commented example.
- [x] Build `ContactLinks` + unit tests (accessible names, external vs `mailto:` attrs).
- [x] Build `/about` page with metadata; omit Experience section when empty.
- [x] Verify Header active state on `/about`; add test if missing.
- [x] Write `e2e/about.spec.ts` (200, title, h1, role text, contact links; navigate via
      header "About").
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

Manual: `npm run dev`, open `/about` at mobile and desktop widths; check footer unchanged.

## Out of scope

- Real bio, experience history, headshot/photo, resume download.
- Contact form.
- Home page changes (item 006).

## Build notes

- Added `AboutProfile` (takes `about` + `links` props) so the page body, including the
  empty-Experience and empty-Contact cases, is unit-testable; the page just composes it.
- Open questions taken with proposed defaults: seed bio is the home tagline only;
  `highlights` is empty, so the Experience section is hidden on the live page until the
  author adds entries. GitHub set to `https://github.com/elnaterator`; LinkedIn/email remain
  TODO placeholders in `src/content/social.ts`.
- Added `Header.test.tsx` case for `/about` active state (was untested).
- SVG icons now `aria-hidden`; link accessible names unchanged (footer `aria-label`, about
  page visible text).
- Verified: lint (0 errors; 2 pre-existing warnings in generated `coverage/`), format, tsc,
  37 unit tests at 100% coverage, build (`/about` static), E2E 12/12 on dev server.
