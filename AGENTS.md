# AGENTS.md

This file provides guidance to AI Agents when working with code in this repository.

## Commands

```bash
npm run dev          # Start development server at localhost:3000
npm run build        # Production build
npm run lint         # ESLint
npm run format       # Prettier (write)
npm run format:check # Prettier (check only)
npx tsc --noEmit     # TypeScript type check (no dedicated script)

# Unit tests (Vitest + React Testing Library)
npm run test         # Watch mode
npm run test:run     # Single run
npm run test:coverage # Run with coverage (70% threshold enforced)

# E2E tests (Playwright, Chromium only)
npm run test:e2e          # Against localhost:3000 (auto-starts dev server)
npm run test:e2e:debug    # With Playwright inspector
BASE_URL=https://... npm run test:e2e  # Against a deployed URL
```

Run a single unit test file: `npx vitest run src/components/Header.test.tsx`

## Architecture

This is a personal portfolio/blog site built with **Next.js 16 App Router**, **React 19**, and **Tailwind CSS v4**. It is deployed on Vercel.

**Pages:** `/blog` (+ `/blog/[slug]`), `/portfolio`, `/poc`, `/about` exist. `/` shows the hero plus recent posts and featured projects (first entries of `src/content/projects.ts`).

**MDX support** is configured via `@next/mdx` for future blog/content pages. Page extensions include `.md` and `.mdx`. Custom MDX component overrides live in `mdx-components.tsx` at the root.

**Routing layout:** `src/app/layout.tsx` wraps all pages with a sticky `Header` (client component using `usePathname` for active link highlighting), a `Footer`, and Vercel Analytics. The dark theme (`html.dark`, `bg-black text-white`) is applied at the root layout.

**Path alias:** `@` maps to `./src` (configured in both `tsconfig.json` and `vitest.config.ts`).

**CI/CD:** Vercel's Git integration deploys: every PR/branch push gets a public preview deployment, and a push to `main` deploys to production. `.github/workflows/ci.yml` only checks: on PRs and pushes to `main` it runs lint, format check, typecheck, unit tests with coverage, and build; on each successful Vercel deployment (`deployment_status` event) it runs Playwright E2E against that deployment's URL. A failing preview stays live for manual debugging.

**Test conventions:**

- Unit test files are colocated: `ComponentName.test.tsx` alongside `ComponentName.tsx`
- Next.js hooks (`usePathname`, etc.) must be mocked via `vi.mock("next/navigation", ...)` in unit tests
- E2E specs live in `e2e/` and use `@playwright/test`
