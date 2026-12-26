# Developer Portal Design

**Status:** Active root project record
**Last updated:** 2026-12-25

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
3. Preserve existing peer-dependency and runtime boundaries where possible.
4. Require evidence for each security disposition and keep remote state
   distinct from local validation.
5. Update handoff and third-party attribution records whenever dependencies
   change.

## 3. Dependency-remediation design

### 3.1 Baseline and isolation

The owner's checkout contains unrelated work and is 29 commits behind the
GitHub primary repository. The candidate therefore uses a detached worktree at
GitHub `main` commit `eb9ce1101bd81a5bb3e0b2cce74b30b1962a673b`. No file in
the owner's dirty checkout is edited.

The live baseline has 62 open Dependabot alerts, all in
`backstage/yarn.lock`. A baseline Yarn audit independently reports 62
advisories, but its package and advisory coverage differs from Dependabot.
Verification therefore uses both scanners plus a direct advisory-range check.

### 3.2 Resolution strategy

Patched versions are pinned in the existing `resolutions` block. Existing
descriptor-scoped pins for minimatch, glob, postcss-selector-parser, parse5,
and semver preserve the required release-line boundaries. Other packages use a
single repository-wide pin because the previous remediation design already
used that control point.

The largest upgrades include tar 8.0.2, websocket-driver 0.8.3, domutils
4.1.0, css-what 8.1.0, glob 14.0.6, cron-parser 5.10.1, and koa 3.3.1. The
react-router pins advance from 7.18.4 to 7.18.5; the pre-existing Backstage
`^6.30.2` peer warning remains visible.

`elliptic` remains at 6.6.1 because the latest published release is still the
vulnerable version. It is the sole accepted residual advisory in this
candidate.

### 3.3 cron-parser compatibility

`node-schedule` 2.1.1 requests cron-parser `^4.2.0` and imports two legacy
APIs. Pinning cron-parser 5.10.1 without a compatibility change makes
`yarn build:all` fail on `cron-parser/lib/date`.

The candidate carries one Yarn patch,
`backstage/.yarn/patches/node-schedule-npm-2.1.1-cron-parser-5.patch`, which:

- imports `CronDate` from cron-parser's public export in `Job.js` and
  `Invocation.js`;
- replaces `parseExpression` with `CronExpressionParser.parse` in `Job.js`.

The failed unpatched build is the inverse proof. The patched build and a real
cron scheduling/cancellation smoke test provide the positive proof.

### 3.4 Scope boundaries

Dependency implementation is limited to:

- `backstage/package.json`
- `backstage/yarn.lock`
- `backstage/.yarn/patches/node-schedule-npm-2.1.1-cron-parser-5.patch`
- `backstage/.yarn/patches/@backstage-plugin-app-npm-0.4.2-33390d16e5.patch`
- `backstage/.yarn/patches/@material-table-core-npm-3.2.5-5a76f950c0.patch`
- `seed-repos/hello-m2/go.mod` and `seed-repos/hello-m2/go.sum` for the Go
  security upgrade required by the publication guard

Publication-gate repairs add exact direct declarations for Backstage APIs
already used by the app and backend, align the Jest DOM environment at 30.4.1,
and make behavior-preserving lint fixes in the affected app sources. The
remaining edits are the required security, root project, changelog, handoff,
and attribution records. No workflow, deployment, cluster, or repository-setting
change is included.

## 4. Verification design

Verification is layered:

1. Measure the failing baseline through both GitHub Dependabot and Yarn audit.
2. Install with Node 24 and Yarn 4.18.0, then require a clean immutable install.
3. Run the recursive low-and-above audit and require only the documented
   `elliptic` low advisory; require the high-and-above audit to exit cleanly.
4. Parse the final lockfile and evaluate every current GitHub advisory range,
   including advisories absent from Yarn's audit database.
5. Run `yarn tsc` and `yarn build:all` to exercise the upgraded dependency APIs.
6. Exercise cron parsing, next-invocation generation, and cancellation through
   the patched `node-schedule` package.
7. Run full lint and the full Jest set explicitly in non-watch mode. Align the
   Jest DOM environment and remediate all pre-existing lint errors before
   publication.
8. Run all four Playwright tests against the host development servers. Patch
   Backstage's i18next initialization and material-table's UUID named-export
   interop, add an explicit catalog root redirect, and use the local hello-m2
   seed entity so the browser suite is self-contained.
9. Regenerate group 5 attribution, validate counts and evidence references,
   and issue certificate r20 from the final file bytes.

## 5. Governance and release gates

Certificate r18 supersedes r17 and records fresh SHA-256 digests. The dated
`SESSION_HANDOFF.md` addendum records measured commands and outcomes. All
changes remain local and uncommitted in the isolated worktree.

Remote alert closure requires separately authorized publication and a
Dependabot rescan. Production boot and cluster readiness are not claimed by
this candidate. Full lint, both Jest suites, and all four browser tests pass.
