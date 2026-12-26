# Changelog

All notable changes to this repository are tracked here.

## Unreleased

### Security

- Prepared a local dependency-remediation candidate for the 62 open GitHub
  Dependabot alerts measured on 2026-12-25. Updated the Backstage resolutions
  and lockfile so 61 alerts are outside their vulnerable ranges; only the
  unpatched low `elliptic` 6.6.1 advisory remains. All critical, high, and
  medium findings are cleared locally.
- Added a focused Yarn patch for `node-schedule` 2.1.1 to support cron-parser
  5.10.1. The unpatched full build failed on the removed legacy API; the final
  immutable install, typecheck, full build, and cron scheduling/cancellation
  smoke test pass.
- Aligned `@jest/environment-jsdom-abstract` at 30.4.1, declared three
  Backstage APIs already used by the app and backend, and completed the
  behavior-preserving lint cleanup required for publication. Full lint and
  both Jest suites with all six tests now pass.
- Patched Backstage's i18next initialization for the 26.x API, material-table's
  UUID 11 named-export interop, and the catalog root route. Registered the local
  hello-m2 seed entity and removed outdated test CORS interception; all four
  Playwright tests pass on the host without Docker.
- Upgraded `hello-m2` to `golang.org/x/net` 0.64.0, clearing GO-2026-7051,
  GO-2026-6617, and GO-2026-6612. All ten Go module roots pass `govulncheck`.
- Addressed all six review findings: removed the duplicated CostCard fallback,
  replaced the invalid OPA image with native OPA v1.23.3, and moved the hello-m2
  fixture into E2E-only `app-config.e2e.yaml` selected by `BACKSTAGE_ENV=e2e`.
- Fixed the publication guard to resolve 40-character action commit SHAs via
  each forge's commit API, with positive and negative regression coverage.
  Moved self-CI into native GitHub Actions and removed the retired Gitea
  workflow. GitHub is now the primary source and only publication target.
- Re-issued the attribution package as certificate
  `PRC-developer-portal-2026-12-25-r23`, covering 237 components, 166 group 5
  entries, 82 resolution rows, 124 resolution keys, and 91 package names.
- Prepared a local, uncommitted PR #54 follow-up for Dependabot alert #309
  (GHSA-pvh8-4vwp-j58p): raised the existing descriptor-scoped
  `isomorphic-git@npm:^1.23.0` resolution from `1.38.7` to the first patched
  release, `1.38.8`, and regenerated the single corresponding lockfile entry.
  The two dependency files match the independently validated candidate.
- The candidate audit has no target-advisory or high/critical security rows.
  The coordinating agent separately reported passing immutable install and
  `yarn tsc --noEmit`; broad suites were not rerun in this follow-up.

### Added

- Added root `REQUIREMENTS.md`, `DESIGN.md`, and `TECHNICAL.md` records with
  alert #309 scope, design, exact candidate identity, and residual gates.
- Added `docs/specs/m3-observability/` kickoff requirements, design, and technical specs for OpenTelemetry, SigNoz, and post-deploy Infracost visibility.
- Added a Backstage `Component` catalog entity for `developer-portal`.
- Added Backstage catalog smoke coverage for the local `developer-portal` and `hello-m2` component links.

### Changed

- Updated root `TODO.md` with the local alert #309 disposition, exact 12-file
  incremental scope, completed governance records, and residual release gates.
- Added a repository-only `.gitignore` negation so the required root
  `REQUIREMENTS.md` remains visible despite the owner's global ignore rule.
- Added the dated `SESSION_HANDOFF.md` addendum and regenerated group 5 of the
  attribution listing and license inventory for isomorphic-git 1.38.8.
  Certificate `PRC-developer-portal-2026-11-30-r17` supersedes r16 with fresh
  SHA-256 digests; component and resolution counts are unchanged.
- Updated Backstage app title to `Developer Portal`.
- Wired Backstage catalog locations to local `catalog-info.yaml` and `seed-repos/hello-m2/catalog-info.yaml`.
- Updated `scripts/start-backstage.sh` to default to `127.0.0.1:3001` with backend `127.0.0.1:7008` and to prefer Homebrew `node@24` when present.
- Updated project status docs to mark M2 locally validated and M3 active at the specification/preflight stage.

### Known Issues

- The 62 GitHub alerts remain open until authorized publication, merge, and a
  Dependabot rescan; this local candidate does not claim remote closure.
- Low alert #8 (`elliptic` 6.6.1) remains accepted because no patched release
  exists. Deprecation-only audit rows are separate upgrade debt.
- New production boot and cluster runtime behavior are unverified for this
  candidate. Full lint, both Jest suites with all six tests, and all four
  Playwright tests pass for the publication candidate.
- `git push gitea-com main` reaches `gitea.com` but fails authentication until the cloud Gitea credential/PAT is refreshed. **Stale as of 2026-08-18:** `origin` and `gitea-com` now point at `https://gitea.com/trademomentum.net/developer-portal.git` (gitea.com SaaS), `github` is the trademomentum-llc mirror, local Gitea `localhost:3333` is not a configured remote, and HEAD `67a17f9` is fetch-verified in sync with `origin` (`git ls-remote`); push itself remains UNVERIFIED.
