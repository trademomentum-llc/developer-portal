# Developer Portal Technical Record

**Status:** Active root project record
**Last updated:** 2026-12-25
**Local baseline:** `eb9ce1101bd81a5bb3e0b2cce74b30b1962a673b`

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
| Live alert disposition | GitHub Dependabot API for `trademomentum-llc/developer-portal` |
| cron-parser compatibility | `backstage/.yarn/patches/node-schedule-npm-2.1.1-cron-parser-5.patch` |

## 2. Baseline and final security contract

The GitHub API measures 62 open Dependabot alerts at the baseline: two
critical, 42 high, 13 medium, and five low, all in `backstage/yarn.lock`. The
largest groups are 23 `tar` advisories and eight `websocket-driver`
advisories. CodeQL has zero open alerts.

The final manifest has 82 resolution rows, 124 resolution keys, and 91 package
names. Group 5 attribution grows from 152 to 166 entries and the total from
222 to 236. The newly listed resolution packages are cron-parser, cross-spawn,
css-what, domutils, http-cache-semantics, node-schedule, parse5, semver, and
terser. Publication-gate direct declarations add @backstage/core-app-api
1.19.6, @backstage/plugin-catalog-react 2.1.1, and
@backstage/backend-plugin-api 1.8.0. The Jest DOM environment is pinned at
30.4.1 to match the runtime API.

The final recursive Yarn audit at low severity and above contains exactly one
security row: GHSA-848j-6mx2-7j84 in `elliptic` 6.6.1. The high-and-above audit
exits successfully with `No audit suggestions`. `npm view elliptic version`
returns 6.6.1; no patched release exists.

A separate lockfile assertion evaluates every current GitHub advisory range
with Node's `semver` implementation. Its measured result is:

```json
{
  "alerts_checked": 62,
  "vulnerable": [
    {
      "number": 8,
      "name": "elliptic",
      "version": "6.6.1",
      "range": "<= 6.6.1",
      "ghsa": "GHSA-848j-6mx2-7j84"
    }
  ],
  "missing": []
}
```

## 3. Compatibility implementation

The cron-parser 5.10.1 upgrade initially makes `yarn build:all` fail because
`node-schedule` imports `cron-parser/lib/date`. The final Yarn patch updates
three call sites:

```diff
-const CronDate = require('cron-parser/lib/date')
+const CronDate = require('cron-parser').CronDate
```

```diff
-const CronDate = require('cron-parser/lib/date')
+const CronDate = cronParser.CronDate
```

```diff
-const res = cronParser.parseExpression(spec, {currentDate: start, tz: tz});
+const res = cronParser.CronExpressionParser.parse(spec, {currentDate: start, tz: tz});
```

The patch is flattened into one file and referenced by one exact
`node-schedule@npm:2.1.1` resolution. Nested patch output was removed before
the final immutable-install check.

## 4. Executed verification

The final dependency tree passes:

```sh
npx --yes node@24 .yarn/releases/yarn-4.18.0.cjs install --immutable
npx --yes node@24 .yarn/releases/yarn-4.18.0.cjs tsc
npx --yes node@24 .yarn/releases/yarn-4.18.0.cjs build:all
npx --yes node@24 .yarn/releases/yarn-4.18.0.cjs npm audit --all --recursive --severity high --no-deprecations
```

Measured outcomes: immutable install exits 0 with the existing peer warnings;
TypeScript exits 0; the frontend and backend build exits 0; the high-and-above
audit prints `No audit suggestions` and exits 0.

A direct `node-schedule` smoke schedules `*/5 * * * * *`, obtains a valid next
invocation, and cancels the job successfully. This exercises the patched
cron-parser API rather than only importing the package.

The full test invocation is:

```sh
CI=true npx --yes node@24 .yarn/releases/yarn-4.18.0.cjs test --all --watch=false
```

Both suites and all six tests pass. The prior `clearMocksOnScope` failure is
resolved by pinning `@jest/environment-jsdom-abstract` to 30.4.1. Full
`yarn lint:all` also passes after the exact Backstage API declarations and
behavior-preserving cleanup of the 36 app and two backend errors.

All four Playwright tests pass against the host development servers. The
runtime fixes are a one-option Backstage i18next `initAsync` patch, a
named-export UUID patch for material-table, and an explicit `/` to `/catalog`
redirect. The existing local hello-m2 seed entity makes the catalog assertions
self-contained, and removing outdated port-3100 CORS interception restores
guest authentication. No Docker daemon or container image is used.

The publication guard additionally identified GO-2026-7051, GO-2026-6617, and
GO-2026-6612 in `hello-m2`'s `golang.org/x/net` 0.59.0. Upgrading to 0.64.0
clears all three advisories. The associated x/sys and x/text versions are
0.50.0 and 0.44.0. `go test` passes and all ten Go module roots, including the
seed application, report `No vulnerabilities found` from `govulncheck`.

The publication guard's action resolver now handles 40-character commit SHAs
through each forge's commit API instead of looking them up as branches or tags.
Regression tests cover both a valid checkout pin and a missing SHA. This keeps
SHA-pinned workflows verifiable without downgrading them to mutable tags.

Native GitHub Actions self-CI now runs the Go, OPA, shell, Trivy, and OSV jobs
on every push to `main`. The retired `.gitea/workflows/self-ci.yaml` is removed,
so publication verification has no Gitea workflow dependency. OPA v1.23.3 is
installed natively with `go install`, avoiding any malformed image reference.

Review remediation also removes the duplicated CostCard totalCost fallback and
moves hello-m2 into `app-config.e2e.yaml`, loaded only when `BACKSTAGE_ENV=e2e`.
The shared app config no longer registers the seed entity, while all four
Playwright tests still pass with the isolated fixture.

## 5. Attribution and records

Group 5 license and copyright fields for new and upgraded packages are read
from the installed package metadata and LICENSE files under Node 24. Groups
1-4 and 6-8 are not re-measured. Certificate
`PRC-developer-portal-2026-12-25-r23` supersedes the local r20 candidate and
binds the final `THIRD-PARTY-LICENSES.md` and `provenance/PROVENANCE.md` bytes
with fresh SHA-256 digests.

`SECURITY.md`, `PROJECT_SUMMARY.md`, `CHANGELOG.md`, `TODO.md`, and
`SESSION_HANDOFF.md` record the same local-only state. The root requirements,
design, and technical records replace the completed alert #309 follow-up with
the current remediation contract.

## 6. Publication and operational boundary

Signed commit and ordinary non-force publication to the configured remotes is
authorized. Actual commit IDs and remote refs will be recorded after the push.
Dependabot alert mutation, repository-setting mutation, cluster operation, and
production Backstage boot are outside this change. Host browser end-to-end
verification passes.
