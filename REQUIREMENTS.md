# Developer Portal Requirements

**Status:** Active root project record
**Last updated:** 2026-12-25
**Repository:** `trademomentum-llc/developer-portal`

## 1. Purpose

Developer Portal is the umbrella project for a self-hosted Internal Developer
Platform built around Gitea, Backstage, OpenChoreo, Score, OpenTofu, Gitea
Actions, Flux, and the in-cluster OCI registry. This root record defines the
standing project requirements and the acceptance requirements for the current
Backstage dependency-remediation candidate. Detailed milestone and feature
specifications remain under `docs/specs/`.

## 2. Standing requirements

| ID | Requirement |
|---|---|
| REQ-001 | Preserve the documented architecture and locked tool choices unless a separately approved specification changes them. |
| REQ-002 | Verify current repository, dependency, and alert state before claiming remediation; live evidence supersedes stale snapshots. |
| REQ-003 | Keep changes minimal, scoped, reproducible, and accompanied by command-level verification evidence. |
| REQ-004 | Keep requirements, design, technical, changelog, and action records current and available at the repository root. |
| REQ-005 | Follow `AGENTS.md` for session handoff, provenance attribution, certificate reissue, testing, and publication controls. |
| REQ-006 | Do not claim that a remote alert is fixed until an authorized remote change is merged and Dependabot has rescanned it. |
| REQ-007 | Leave pre-existing unrelated failures visible rather than hiding them behind a targeted security result. |

## 3. Dependency-remediation requirements

The measured GitHub baseline is commit
`eb9ce1101bd81a5bb3e0b2cce74b30b1962a673b`, with 62 open Dependabot alerts in
`backstage/yarn.lock`: two critical, 42 high, 13 medium, and five low.

| ID | Requirement | Acceptance condition |
|---|---|---|
| REQ-SEC-001 | Work from the current reviewed dependency state. | The isolated worktree starts at the measured GitHub `main` baseline; the owner's older dirty checkout is untouched. |
| REQ-SEC-002 | Use patched dependency releases. | Every one of the 62 alert ranges is absent from the final lockfile except GHSA-848j-6mx2-7j84 in `elliptic` 6.6.1, which has no patched release. |
| REQ-SEC-003 | Cover scanner blind spots. | A direct check evaluates all 62 GitHub advisory ranges against the parsed lockfile in addition to Yarn's recursive audit. |
| REQ-SEC-004 | Preserve build compatibility. | Descriptor-scoped pins remain where required, and `node-schedule` carries a minimal Yarn patch for cron-parser 5's supported API. |
| REQ-SEC-005 | Verify the final tree. | Immutable install, `yarn tsc`, `yarn build:all`, high-and-above audit, and a real cron scheduling/cancellation smoke test pass. |
| REQ-SEC-006 | Pass the publication quality gates. | Full lint, both Jest suites with all six tests, all four Playwright tests, typecheck, and the full build pass. The Jest environment is aligned at 30.4.1 and the 38 pre-existing lint errors are remediated without behavior changes. |
| REQ-SEC-007 | Regenerate attribution. | Groups 4 and 5 of the listing and license inventory reflect every new or changed dependency, and certificate r21 binds fresh SHA-256 digests. |
| REQ-SEC-008 | Publish the verified candidate. | Use a signed commit and ordinary non-force push to the configured remotes, read back the remote refs, and measure Dependabot after its rescan. |

## 4. Documentation acceptance requirements

The root records `AGENTS.md`, `REQUIREMENTS.md`, `DESIGN.md`, `TECHNICAL.md`,
`CHANGELOG.md`, and `TODO.md` must all exist, be nonempty, and not be ignored by
git. The final incremental scope must be enumerated explicitly, and
`git diff --check` must pass.

## 5. Residual gates and non-claims

- GHSA-848j-6mx2-7j84 remains an accepted low-risk advisory in `elliptic`
  6.6.1. `npm view elliptic version` returns 6.6.1 on 2026-12-25, so no patched
  release is available.
- The 62 GitHub alerts remain remotely open until publication and Dependabot's
  subsequent rescan. Local range validation is not remote closure.
- The successful build, cron smoke test, and four Playwright tests do not
  constitute a production Backstage boot or cluster smoke run.
