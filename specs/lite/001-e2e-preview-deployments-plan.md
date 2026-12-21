---
roadmap_id: 001
issue: n/a
---

# Plan: 001 Restore E2E against Vercel preview deployments

## Overview

Commit 236f5e8 already moved E2E off the hardcoded production URL: CI now runs Playwright on
`deployment_status` against each successful Vercel deployment's `environment_url`. The
protection-bypass header was dropped on purpose because preview deployments are now public.

The first run of the new job (Actions run 50718010336) failed before any test ran:
`ubuntu-latest` now resolves to Ubuntu 26.04, and Playwright 1.57.0 reports
"does not support chromium on ubuntu26.04-x64". So E2E is not working yet. Remaining work:

- Get the E2E job green: pin the runner and/or upgrade Playwright.
- Make the failure artifact useful: the CI reporter is `github` only, so `playwright-report/`
  is never written and the upload step finds nothing.
- Bump GitHub Actions still on the deprecated Node 20 runtime.
- Bring the roadmap text in line with the bypass decision.

## Acceptance criteria

Unchecked items can only be confirmed on the PR's CI runs (local equivalents pass: HTML report
written in CI mode; E2E 5/5 against localhost and the live deployment URL).

- [ ] E2E job installs Chromium and runs tests (no OS support error)
- [ ] E2E job passes against a PR preview deployment URL (`*.vercel.app`, not production)
- [ ] On failure, the `playwright-report` artifact contains an HTML report
- [ ] No "Node.js 20 is deprecated" annotations from the actions used in `ci.yml`
- [x] Checks job still green (lint, format, typecheck, unit + coverage, build)
- [x] Roadmap 001 text records that the bypass secret was dropped because previews are public

## Open questions

- [x] Keep preview deployments public (no Vercel deployment protection)? — _proposed: yes, as
      decided in 236f5e8; the site has no secrets. Revisit by restoring
      `x-vercel-protection-bypass` if protection is turned back on._

## Design

- **Runner:** pin both jobs to `ubuntu-24.04` instead of `ubuntu-latest`, so a runner image
  change can't break CI without notice. Also upgrade `@playwright/test` to the latest
  release; if it supports 26.04, the pin is still kept for determinism.
- **Reporter:** in CI use `[["github"], ["html", { open: "never" }]]`; locally keep `html`.
- **Actions:** bump `actions/checkout`, `actions/setup-node`, `actions/upload-artifact`,
  `codecov/codecov-action` to their current major versions (check each repo's latest
  release when building; don't guess).

**Touches:** `.github/workflows/ci.yml` (mod), `playwright.config.ts` (mod),
`package.json` + `package-lock.json` (mod), `specs/lite/roadmap.md` (mod).

## Steps

- [x] Look up current majors for the four actions; update `ci.yml`
- [x] Set `runs-on: ubuntu-24.04` for `checks` and `e2e`
- [x] Upgrade `@playwright/test` to latest (1.66.1; actions bumped to v7); `npm install`
- [x] Change CI reporter to github + html (open: never)
- [x] Update roadmap 001 text about the bypass secret
- [x] Run local checks and local E2E
- [ ] After shipping, confirm the PR's preview `deployment_status` E2E run is green

## Testing

```bash
npm run lint && npm run format:check && npx tsc --noEmit && npm run test:run && npm run build
npm run test:e2e
```

Then, on the PR: `gh run list --event deployment_status` and check the E2E run for the
preview deployment passes.

## Out of scope

- Re-enabling Vercel deployment protection
- New E2E specs or browsers beyond Chromium
- Making E2E a required status check (branch protection setting)
