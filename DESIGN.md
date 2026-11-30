# Developer Portal Design

**Status:** Active root project record
**Last updated:** 2026-11-30

## 1. Design role

This file is the root design record for Developer Portal. It connects the
standing platform architecture to the current dependency-remediation design.
Feature-level and milestone-level designs remain in `docs/specs/`; this record
does not replace them.

## 2. Standing architecture

The portal uses Backstage as its user and software-catalog surface, Gitea for
source control, Gitea Actions for CI, Score and OpenChoreo for workload
rendering and reconciliation, OpenTofu for infrastructure, Flux for GitOps
delivery, and the in-cluster OCI registry for images. `PROJECT_SUMMARY.md`
provides the portfolio snapshot, `SESSION_HANDOFF.md` carries current session
state, and `TODO.md` carries prioritized work and gates.

The design follows these constraints:

1. Keep each subsystem's source of truth explicit.
2. Prefer deterministic transformations and descriptor-scoped dependency
   resolution over broad upgrades.
3. Preserve existing peer-dependency and runtime boundaries.
4. Require evidence for each security disposition and keep remote state
   distinct from local validation.
5. Update handoff and third-party attribution records whenever dependencies
   change.

## 3. Alert #309 remediation design

### 3.1 Dependency path

Backstage scaffolder packages request `isomorphic-git` through the descriptor
`npm:^1.23.0`. PR #54 already contains a descriptor-scoped Yarn resolution for
that request. At the reviewed PR head it forces `1.38.7`, and the lockfile has
one corresponding package entry.

The design changes that existing resolution to `1.38.8` and regenerates the
lockfile. Yarn then maps the same descriptor to one
`isomorphic-git@npm:1.38.8` entry. Dependency fields inside that package entry
remain unchanged; its version, resolution, and integrity checksum change.

### 3.2 Scope boundaries

The complete incremental design scope is exactly 12 files.

Dependency implementation files:

- `backstage/package.json`
- `backstage/yarn.lock`

Root project-record files:

- `CHANGELOG.md`
- `DESIGN.md`
- `REQUIREMENTS.md`
- `TECHNICAL.md`
- `TODO.md`

Repository visibility and mandatory governance files:

- `.gitignore` (repository-only negation for the globally ignored root
  `REQUIREMENTS.md`)
- `SESSION_HANDOFF.md`
- `THIRD-PARTY-LICENSES.md`
- `provenance/PROVENANCE.md`
- `provenance/PROVENANCE-RECOGNITION-CERTIFICATE.md`

No direct dependency is added to either Backstage workspace. No application
source, backend manifest, workflow, deployment, or repository setting changes
are part of this design.

### 3.3 Alternatives rejected

| Alternative | Reason rejected |
|---|---|
| Leave `1.38.7` because earlier PR #54 checks passed | The advisory was published after those checks and explicitly covers `< 1.38.8`. |
| Add a new direct application dependency | The package is transitive; the existing descriptor resolution is the smaller control point. |
| Apply a broad Backstage or dependency upgrade | It would expand compatibility and review risk beyond alert #309. |
| Edit only lockfile text without the manifest pin | Future resolution could reintroduce drift; the descriptor pin is the durable source of truth. |
| Dismiss or ignore the alert | A patched release exists and the local fix is minimal. |
| Modify the owner's global ignore file | A repository-local negation exposes the required record without changing external configuration. |
| Treat the clone's installed 1.38.7 package as patched metadata | The validated 1.38.8 Yarn cache archive is the actual metadata and license source for this regeneration. |

## 4. Verification design

Verification is layered:

1. Compare the applied files byte-for-byte with the previously validated
   candidate.
2. Confirm exactly one lock entry at `1.38.8` and no `1.38.7` target entry.
3. Use the existing recursive-audit result showing no target advisory and no
   high/critical security rows.
4. Carry forward the coordinating agent's independent immutable-install and
   `yarn tsc --noEmit` passes as supplied evidence.
5. Regenerate only group 5 attribution for the new pin, validate all group
   counts and resolution references, then issue certificate r17 from the final
   file bytes.
6. Run inexpensive final checks: `git diff --check`, exact 12-path incremental
   scope, six-root-record presence/non-emptiness, git ignore checks, unchanged
   HEAD, empty staging, and offline handoff fidelity.
7. Keep broad build, test, lint, boot, and end-to-end claims limited to what was
   actually run.

## 5. Governance and release gates

The mandatory handoff and provenance-triple work is complete locally in the
authorized 12-file scope. Certificate r17 supersedes r16 and records fresh
SHA-256 digests; the dated `SESSION_HANDOFF.md` addendum records measured
commands and results. Nothing is committed or published.

Remote alert closure still requires a separately authorized PR update, merge,
and Dependabot rescan. Low alerts #294/#8, 25 deprecation-only rows, the Jest
module-mocker mismatch, 38 lint errors, and new boot/end-to-end verification
remain explicit residual gates rather than hidden completion claims.
