# Developer Portal Technical Record

**Status:** Active root project record
**Last updated:** 2026-11-30
**Local baseline:** `d6a7e04dbd1df0340937dfaf5806dc67b21fcebc`

## 1. Technical sources of truth

| Concern | Source |
|---|---|
| Repository rules and validation conventions | `AGENTS.md` |
| Current operational snapshot | `SESSION_HANDOFF.md` |
| Portfolio and architecture snapshot | `PROJECT_SUMMARY.md` |
| Prioritized gates and follow-up work | `TODO.md` |
| Detailed feature and milestone specifications | `docs/specs/` |
| Backstage dependency declarations and resolutions | `backstage/package.json` |
| Backstage resolved dependency graph | `backstage/yarn.lock` |
| Live alert disposition | GitHub Dependabot alert #309, GHSA-pvh8-4vwp-j58p |

## 2. Alert #309 dependency contract

The live advisory covers `isomorphic-git < 1.38.8`; `1.38.8` is the first
patched release. PR #54's reviewed head resolves `1.38.7`, so it does not
remediate the alert.

The local candidate applies this exact manifest change:

```diff
-    "isomorphic-git@npm:^1.23.0": "1.38.7",
+    "isomorphic-git@npm:^1.23.0": "1.38.8",
```

The regenerated lockfile contains exactly one target entry:

```yaml
"isomorphic-git@npm:1.38.8":
  version: 1.38.8
  resolution: "isomorphic-git@npm:1.38.8"
```

Its checksum is:

```text
10c0/82641633a9c7b28a82b11f79c95e94d24ae02950494de0546e4581af8389fe45671dd8a6e4e5d1d9a7c74e15976324f87cd594fc923cd80c71a719d544a76bf9
```

No dependency fields within the package entry change. No
`isomorphic-git@npm:1.38.7` lock entry remains.

## 3. Candidate identity

The applied files are byte-identical to the validated isolated candidate:

| File | SHA-256 |
|---|---|
| `backstage/package.json` | `024e507ef80446d33f28f6038754b8620d467067271d4c9ec28186ecf860c4f8` |
| `backstage/yarn.lock` | `ad6dcd2432d65188b6194aefe575d4eaa0f4ff520015a3c7b8a184483e2b6144` |

The candidate was generated with Yarn 4.18.0 using
`yarn install --mode=update-lockfile`. A repeat regeneration was stable. Its
recursive audit contained two unrelated low security rows, zero
moderate/high/critical security rows, and 25 deprecation-only rows; no row
matched `isomorphic-git` or GHSA-pvh8-4vwp-j58p.

The coordinating agent independently reported passing immutable install and
`yarn tsc --noEmit` on this same isolated two-file candidate. Those checks were
not rerun during this local documentation follow-up.

## 4. Local final checks

The final completion evidence records the executed commands and raw measured
outcomes for:

```sh
git diff --check
git status --short
git diff --name-only
git ls-files --others --exclude-standard
git diff --cached --name-only
git rev-parse HEAD
scripts/check-handoff-fidelity.sh --offline
```

It also records existence, non-emptiness, and ignore checks for all six root
records:

```text
AGENTS.md
REQUIREMENTS.md
DESIGN.md
TECHNICAL.md
CHANGELOG.md
TODO.md
```

The final incremental scope is exactly 12 files:

```text
.gitignore
CHANGELOG.md
DESIGN.md
REQUIREMENTS.md
SESSION_HANDOFF.md
TECHNICAL.md
THIRD-PARTY-LICENSES.md
TODO.md
backstage/package.json
backstage/yarn.lock
provenance/PROVENANCE-RECOGNITION-CERTIFICATE.md
provenance/PROVENANCE.md
```

The original PR #54 head had seven files. Six of the 12 incremental paths
overlap that scope and six are new to it, so the expected total PR scope is 13
files. No additional repository path is authorized.

The r17 attribution update changes only group 5 row 135 for isomorphic-git.
It preserves 222 total components, 152 group 5 entries, 71 resolution rows,
104 resolution keys, 80 package names, and every validated evidence reference.
The certificate's fresh digests are computed after the final attribution bytes
are written. Package metadata comes from the validated 1.38.8 Yarn archive,
not from the clone's still-installed 1.38.7 copy.

## 5. Residual technical and operational gates

- Remote alert #309 is not closed by this local work. It requires an authorized
  PR update, merge, and subsequent Dependabot rescan.
- Low alerts #294 and #8 and 25 deprecation-only audit rows are not addressed.
- The pre-existing Jest module-mocker failure and 38 lint errors remain
  separately tracked; no claim of a fully green test/lint suite is made.
- No new production boot or end-to-end runtime result is claimed for this
  incremental candidate.
- The dated handoff addendum, regenerated attribution listing and license
  inventory, and certificate r17 are complete locally. Their measured digests
  and final check results are recorded in `SESSION_HANDOFF.md` addendum 0z and
  the completion evidence artifact.

## 6. Publication state

No commit, push, PR update, merge, Dependabot alert mutation, repository-setting
mutation, workspace-root program-record mutation, or telemetry mutation is part
of this follow-up. All repository edits remain local and uncommitted.
