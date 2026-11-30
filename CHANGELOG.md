# Changelog

All notable changes to this repository are tracked here.

## Unreleased

### Security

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

- Remote alert #309 remains open until an authorized PR update, merge, and
  Dependabot rescan; this local candidate does not claim remote closure.
- Low alerts #294 and #8 remain, along with 25 deprecation-only audit rows.
- The pre-existing Jest `clearMocksOnScope` failure, 36 app lint errors, and two
  backend lint errors remain separate gates. New production boot and end-to-end
  runtime behavior are unverified for this incremental candidate.
- `git push gitea-com main` reaches `gitea.com` but fails authentication until the cloud Gitea credential/PAT is refreshed. **Stale as of 2026-08-18:** `origin` and `gitea-com` now point at `https://gitea.com/trademomentum.net/developer-portal.git` (gitea.com SaaS), `github` is the trademomentum-llc mirror, local Gitea `localhost:3333` is not a configured remote, and HEAD `67a17f9` is fetch-verified in sync with `origin` (`git ls-remote`); push itself remains UNVERIFIED.
