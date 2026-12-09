# Developer Portal Requirements

**Status:** Active root project record
**Last updated:** 2026-11-30
**Repository:** `trademomentum-llc/developer-portal`

## 1. Purpose

Developer Portal is the umbrella project for a self-hosted Internal Developer
Platform built around Gitea, Backstage, OpenChoreo, Score, OpenTofu, Gitea
Actions, Flux, and the in-cluster OCI registry. This root record defines the
standing project requirements and the acceptance requirements for the current
Dependabot alert #309 follow-up. Detailed milestone and feature specifications
remain under `docs/specs/`.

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

## 3. Alert #309 functional requirements

Alert #309 is GHSA-pvh8-4vwp-j58p, a high-severity arbitrary-file-write advisory
for `isomorphic-git` versions before `1.38.8`, observed in
`backstage/yarn.lock`.

| ID | Requirement | Acceptance condition |
|---|---|---|
| REQ-309-001 | Use the first patched release. | The resolved package is exactly `isomorphic-git` `1.38.8`. |
| REQ-309-002 | Preserve the existing dependency shape. | Update the existing `isomorphic-git@npm:^1.23.0` resolution; do not add a direct application dependency or change the backend manifest. |
| REQ-309-003 | Keep dependency changes minimal. | Only `backstage/package.json` and `backstage/yarn.lock` contain dependency changes. |
| REQ-309-004 | Produce a coherent lockfile. | Yarn resolves one `isomorphic-git@npm:1.38.8` entry with its current checksum and no remaining `1.38.7` entry. |
| REQ-309-005 | Verify the target advisory is removed locally. | Recursive audit output contains no `isomorphic-git` or GHSA-pvh8-4vwp-j58p security row and no high/critical security row. |
| REQ-309-006 | Preserve independent validation. | Record the coordinating agent's passed immutable install and `yarn tsc --noEmit` as supplied evidence without rerunning broad suites in this documentation follow-up. |
| REQ-309-007 | Keep the change unpublished in this follow-up. | No commit, push, PR update, merge, alert mutation, or settings mutation occurs. |

## 4. Documentation acceptance requirements

The root records `AGENTS.md`, `REQUIREMENTS.md`, `DESIGN.md`, `TECHNICAL.md`,
`CHANGELOG.md`, and `TODO.md` must all exist, be nonempty, and not be ignored by
git. The final incremental scope must be enumerated explicitly, and
`git diff --check` must pass.

## 5. Residual gates and non-claims

- Remote alert #309 remains open until a separately authorized PR update,
  merge, and Dependabot rescan. Local remediation is not remote closure.
- Low alerts #294 (`fast-xml-parser`) and #8 (`elliptic`) remain outside this
  targeted update. The candidate audit also retains 25 deprecation-only rows.
- The pre-existing Jest `clearMocksOnScope` failure, 36 app lint errors, and two
  backend lint errors remain separate engineering gates.
- No new Backstage production boot or end-to-end runtime validation is claimed
  for this incremental candidate.
- The authorized local governance scope is complete: a repository-only
  `.gitignore` negation exposes `REQUIREMENTS.md`; `SESSION_HANDOFF.md` carries
  the dated evidence addendum; the attribution listing and license inventory
  are regenerated; and certificate r17 binds their fresh SHA-256 digests.
  These changes remain local and uncommitted. Commit, push, PR update, merge,
  alert mutation, and settings changes still require separate authorization.
