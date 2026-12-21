# Roadmap

Ordered list of work items. Each item has a stable id `<NNN>` (zero-padded, 3 digits,
sequential, never reused).

Status is encoded in the title suffix:

| Suffix       | Meaning                                     |
| ------------ | ------------------------------------------- |
| _(none)_     | backlog — not started                       |
| ` - PLANNED` | a plan exists in `specs/lite/`              |
| ` - WIP`     | implementation started (branch checked out) |
| ` - BUILT`   | code complete, ready to commit              |
| ` - SHIPPED` | committed, pushed, PR open                  |

<!-- Add items below. Example:

## 001 Example feature title

Issue: PROJ-123   (optional, when pulled from an issue store)

Short description of the work. Acceptance criteria, constraints, links.

-->

## 001 Restore E2E against Vercel preview deployments - SHIPPED

CI E2E job is hardcoded to production (`BASE_URL: https://nathanhadzariga.vercel.app` in
`.github/workflows/ci.yml`) since commit cff41ea ("Temporarily test E2E against production").
Point it back at the PR's preview deployment URL so changes are tested before they go live.
~~Keep the `VERCEL_AUTOMATION_BYPASS_SECRET` bypass working.~~ Dropped in 236f5e8: preview
deployments are public, so no bypass header is needed. Restore it if Vercel deployment
protection is turned back on.

## 002 Blog index and MDX posts - SHIPPED

Build `/blog` (currently 404, linked from header and home CTA). MDX is already wired via
`@next/mdx`; `gray-matter`, `reading-time`, `rehype-highlight`, `remark-gfm`, `date-fns` are
installed but unused. Index page lists posts (title, date, reading time, summary), newest
first. Post page `/blog/[slug]` renders MDX with syntax highlighting and GFM. At least one
seed post. Unit + E2E coverage.

## 003 Portfolio page - SHIPPED

Build `/portfolio` (currently 404, linked from header and home "View Portfolio" CTA).
Showcase projects/work as cards: title, description, tech, links. Content defined in a typed
data file or MDX, not hardcoded in JSX.

## 004 About page - SHIPPED

Build `/about` (currently 404, linked from header). Bio, role, experience highlights,
contact/social links.

## 005 POC page - SHIPPED

Build `/poc` (currently 404, linked from header). Index of proof-of-concept experiments with
short descriptions and links to demos or repos. Clarify scope with user during planning.

## 006 Replace "coming soon" home state - SHIPPED

Once 002–005 exist, drop the "Portfolio coming soon..." badge on `/` and update the hero to
surface recent posts/projects. Update `AGENTS.md` "Pages planned" note.
