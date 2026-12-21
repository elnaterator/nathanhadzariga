---
roadmap_id: 002
issue: n/a
---

# Plan: 002 Blog index and MDX posts

Branch: `feat/002-blog-mdx-posts`

## Overview

`/blog` is linked from the header and the home "Read Blog" CTA but 404s. Build it on the
MDX stack that is already installed (`@next/mdx`, `gray-matter`, `reading-time`,
`rehype-highlight`, `remark-gfm`, `date-fns`).

- `/blog` index: lists posts with title, date, reading time, summary; newest first.
- `/blog/[slug]`: renders one MDX post with GFM (tables, task lists, strikethrough) and
  syntax-highlighted code blocks.
- Unknown slug → 404.
- At least one seed post.
- Unit + E2E coverage.

Finding: `next.config.ts` sets `pageExtensions` but never wraps the config with
`createMDX`, so MDX is not wired yet. This plan wires it.

## Acceptance criteria

- [x] `GET /blog` returns 200 and lists every post in `src/content/blog/`, newest first, each
      showing title, formatted date, reading time ("N min read") and summary, linking to
      `/blog/<slug>`.
- [x] `GET /blog/<seed-slug>` returns 200, shows the post title, date and reading time, and
      renders the MDX body: a GFM table renders as `<table>`, a fenced code block has
      `hljs` highlighting classes.
- [x] `GET /blog/does-not-exist` returns 404.
- [x] Frontmatter is never rendered as body text.
- [x] Post pages are statically generated (`generateStaticParams`, `dynamicParams = false`).
- [x] Header "Blog" link shows active state on `/blog` and `/blog/<slug>` (verify; fix if it
      only matches exact path).
- [x] Unit tests for post loading/sorting and the post list component; E2E spec for index,
      post and 404. `npm run test:coverage` stays ≥70%.
- [x] `npm run lint`, `npm run format:check`, `npx tsc --noEmit`, `npm run build` pass.

## Open questions

- [x] Content location and format — _proposed: `src/content/blog/<slug>.mdx` with YAML
      frontmatter (`title`, `date` ISO, `summary`, optional `draft: true` hidden in
      production). Slug = filename._
- [x] Extra deps — _proposed: add `remark-frontmatter` (strip frontmatter when the MDX
      loader compiles the post) and `highlight.js` as a direct dep (theme CSS
      `highlight.js/styles/github-dark.css`; today it is only transitive via lowlight)._

## Design

**Content.** `src/content/blog/*.mdx`, frontmatter parsed with `gray-matter`.

**Data layer** `src/lib/posts.ts` (server-only, `fs`):

```ts
type PostMeta = { slug: string; title: string; date: string; summary: string;
                  readingTime: string; draft?: boolean };
getAllPosts(dir = POSTS_DIR): PostMeta[]   // sorted date desc, drafts hidden in prod
getPostSlugs(dir = POSTS_DIR): string[]
getPostMeta(slug, dir = POSTS_DIR): PostMeta | null
```

`dir` param lets unit tests point at a fixture folder. Validate required frontmatter and
throw a clear error naming the file if missing, so a bad post fails the build.

**Rendering.** `next.config.ts` wraps config with `createMDX({ options: { remarkPlugins:
["remark-frontmatter", "remark-gfm"], rehypePlugins: ["rehype-highlight"] } })` — plugin
names as strings so Turbopack (Next 16 default) can serialize them (confirm against Next
16 docs via Context7 during build). The post page dynamically imports the compiled MDX:
`const { default: Post } = await import(\`@/content/blog/${slug}.mdx\`)`; metadata comes from
`getPostMeta`. `generateMetadata`sets`<title>` / description per post.

**Styling.** Reuse `mdx-components.tsx`. Its `code` override currently forces inline-code
styling onto fenced blocks too; change it to apply inline styling only when there is no
`className` (fenced blocks carry `language-*` / `hljs`). Add `table`/`th`/`td` overrides
for GFM tables. Import the highlight.js theme once in the post page.

**Components.** `src/components/PostList.tsx` (presentational: takes `PostMeta[]`, renders
list, empty state "No posts yet."). Date formatting with `date-fns` `format(parseISO(d),
"MMMM d, yyyy")`.

**Touches:**

- `next.config.ts` (mod) — wrap with `createMDX`
- `package.json`, `package-lock.json` (mod) — `remark-frontmatter`, `highlight.js`
- `mdx-components.tsx` (mod) — `code` fix, table overrides
- `src/lib/posts.ts` (new), `src/lib/posts.test.ts` (new)
- `src/lib/__fixtures__/posts/*.mdx` (new) — test fixtures
- `src/components/PostList.tsx` (new), `src/components/PostList.test.tsx` (new)
- `src/app/blog/page.tsx` (new)
- `src/app/blog/[slug]/page.tsx` (new)
- `src/content/blog/hello-world.mdx` (new) — seed post with table + code block
- `src/components/Header.tsx`, `Header.test.tsx` (mod) — prefix-match active state
- `src/app/page.tsx` (mod) — home CTAs `<a>` → `Link` (lint `no-html-link-for-pages` fires once `/blog` exists)
- `e2e/blog.spec.ts` (new)

## Steps

- [x] Add deps `remark-frontmatter`, `highlight.js`; wrap `next.config.ts` with `createMDX`.
- [x] Write `src/lib/posts.ts` + fixtures + unit tests (sorting, reading time, drafts,
      missing-frontmatter error, unknown slug → null).
- [x] Write seed post `hello-world.mdx` (frontmatter, heading, GFM table, TS code block).
- [x] Build `PostList` + unit test; build `/blog` page.
- [x] Build `/blog/[slug]` with `generateStaticParams`, `dynamicParams = false`,
      `generateMetadata`, dynamic MDX import, highlight theme.
- [x] Fix `mdx-components.tsx` code/table overrides.
- [x] Check Header active state on nested blog paths; adjust + test if needed.
- [x] Write `e2e/blog.spec.ts` (index lists seed post, click through, table + hljs present,
      404 on unknown slug).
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

Manual: `npm run dev`, open `/blog` and the seed post, eyeball highlighting and table.

## Out of scope

- Tags/categories, search, pagination, RSS, comments, OG images.
- Home page "recent posts" (item 006).
- Real blog content beyond one seed post.

## Build notes

- `*.mdx` module types already come from `@types/mdx`; no `src/types/mdx.d.ts` needed.
- Header only matched exact paths, so `/blog/<slug>` lost the active state. Now prefix
  match for sections, exact for `/`.
- A stale `.next` left by `npm run build` made the `next dev` server used by
  `npm run test:e2e` panic ("Next.js package not found"). `rm -rf .next` fixed it; not a code
  issue.
- Verified: lint (0 errors), format, tsc, 20 unit tests at 100% coverage, build
  (`/blog/hello-world` SSG), E2E 8/8 on both dev server and `next start`.
