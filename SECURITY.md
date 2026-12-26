# Security Policy

This document is the security policy for the **Developer Portal** repository
(`developer-portal`): the self-hosted Internal Developer Platform (IDP) for
Trade Momentum LLC.

It applies to source under this repository, including Backstage, lifecycle
scripts, policy guards, Score tooling, seed applications, and IaC modules.

## Supported surfaces

| Surface | Support |
|---------|---------|
| Current `main` branch | Security fixes accepted |
| Tagged releases (when published) | Security fixes for the latest tag |
| Historical commits / forks | Best-effort only |

Local k3d / laptop demos are not internet-facing production. Production
hardening still requires the publication and deployment controls described
below.

## Reporting a vulnerability

**Do not open a public GitHub Issue or pull request that discloses an
exploitable vulnerability.**

Report privately instead:

1. **Preferred:** GitHub Security Advisory for
   [trademomentum-llc/developer-portal](https://github.com/trademomentum-llc/developer-portal/security/advisories/new)
   (private report).
2. **Alternate:** email `security@trademomentumllc.com` with subject
   `SECURITY developer-portal` (if that mailbox is not yet provisioned, use the
   private GitHub advisory channel).

Include:

- Affected component and path (for example `backstage/`, `plugins/rr-policy-guards/`)
- Description and impact
- Reproduction steps or proof of concept
- Whether the issue is already public elsewhere
- Your preferred credit line (optional)

You should receive an acknowledgement within **5 business days**. We aim to
provide a remediation plan or status update within **14 days** for High and
Critical issues.

## Disclosure

We follow coordinated disclosure:

- Private report until a fix is available or the risk is accepted in writing
- Public advisory and changelog entry when a fix ships
- CVE assignment when appropriate for independently published packages

Do not discuss unfixed High/Critical issues in public channels.

## What we fix first

Priority order for inbound reports and scanner findings:

1. Authentication / authorization bypass (Backstage, Gitea OAuth, production
   config)
2. Remote code execution, path traversal, secret exposure
3. High/Critical dependency advisories in **production** dependency trees
4. Denial of service that is reachable from exposed network surfaces
5. Development-only toolchain issues (webpack-dev-server, test helpers)

Material UI v4 deprecation notices and similar non-CVE deprecations are tracked
as upgrade debt, not as security emergencies.

## Known residual advisories

Accepted residual risks, recorded with evidence and review dates:

- REMEDIATED 2026-12-25: Go advisories GO-2026-7051, GO-2026-6617, and
  GO-2026-6612 in `hello-m2` are resolved by upgrading `golang.org/x/net` from
  0.59.0 to 0.64.0. `govulncheck` is clean in all ten Go module roots, including
  the seed application. This was required by the publication guard before any
  remote write.
- REMEDIATED 2026-12-25: 61 of the 62 open GitHub Dependabot alerts measured
  in `backstage/yarn.lock` are outside their vulnerable ranges in the local
  candidate. This includes all critical, high, and medium findings, the two
  react-router 7.18.x highs, and the low koa finding. The final recursive Yarn
  audit has only the elliptic low below; a separate check of all 62 GitHub
  advisory ranges against the parsed lockfile also has only elliptic. The
  candidate includes a Yarn patch for `node-schedule` 2.1.1 so cron-parser
  5.10.1 uses its supported API. Immutable install, `yarn tsc`,
  `yarn build:all`, the high-and-above audit, and a real cron scheduling /
  cancellation smoke test pass. Full lint and both Jest suites with all six
  tests also pass after the test-environment alignment and behavior-preserving
  lint cleanup. All four Playwright tests pass after the i18next, material-table,
  and catalog-root compatibility fixes. Remote alert closure is not claimed
  until publication and Dependabot's rescan.
- REMEDIATED: the former **react-router / react-router-dom 6.30.4** accepted
  risk no longer applies. The candidate resolves both packages to 7.18.5.
  Yarn still reports the pre-existing YN0060 warning because Backstage
  declares `^6.30.2`; the successful build does not remove that peer-range
  compatibility debt.
- **elliptic <=6.6.1** -- GHSA-848j-6mx2-7j84, low (risky cryptographic
  primitive implementation), transitive dev-side dependency; no patched
  release exists. Accepted 2026-08-26; re-verified 2026-12-25 with
  `npm view elliptic version` -> 6.6.1 and as the sole remaining row in the
  candidate's low-and-above Yarn audit.
- REMEDIATED 2026-08-26: **urllib <=4.9.0** -- GHSA-hq3h-g68c-hp78 (high,
  CVSS 7.5, credential-bearing headers preserved across cross-origin
  redirects), transitive via `@backstage/backend-defaults` -> infinispan
  ^0.12.0 -> urllib ^3.23.0. Fixed by Yarn resolution pin `urllib: 4.9.1`
  (backstage/package.json); `yarn npm audit --severity high` clean, `yarn tsc`
  exit 0, infinispan loads against 4.9.1. The vulnerable code path was never
  exercised: no infinispan cache store is configured in any app-config.
- **@material-ui/core v4** deprecation -- tracked as upgrade debt, not a
  security emergency (see "What we fix first" above).

## Controls in this repository

### Publication gate (`rr-verify-guard`)

Every clean push MUST pass:

| Control | Tool |
|---------|------|
| Static security rules | Semgrep `p/security-audit` |
| Secret scanning | Gitleaks |
| Node SCA | `yarn npm audit --all --recursive --severity high --no-deprecations` (or `npm audit --audit-level=high`) |
| Go SCA | `govulncheck ./...` per `go.mod` root |
| Quality | Toolchain lint / test / build as detected |

There is no environment-variable or commit-message bypass for these guards.
Missing scanners when marker files exist is a blocking defect.

### Local git hooks

`plugins/rr-policy-guards/scripts/install-git-hooks.sh` installs `pre-commit`
and `commit-msg` hooks that run `rr-commit-guard` on staged content.

### Dependency governance

- Prefer fixing High/Critical findings via direct upgrades or Yarn
  `resolutions` with documented pins
- Re-run `yarn npm audit --all --recursive --severity high --no-deprecations`
  under `backstage/` after dependency changes
- Re-run `govulncheck ./...` under each Go module after module changes

### Secrets

- Never commit credentials, tokens, or private keys
- Local secrets live outside the repo (for example
  `~/.rational-reserve/` and gitignored `app-config.local.yaml`)
- Scripts MUST NOT place secrets in process arguments; prefer files with
  mode `0600` or environment injection by trusted lifecycle scripts

### Temporary files

Diagnostic artifacts from tests and smokes MUST use private temporary
directories (`fs.mkdtempSync` / `tempfile.mkdtemp` with mode `0700`), not
predictable world-writable paths such as fixed names under `/tmp`.

## Source of truth and mirrors

| Role | Location |
|------|----------|
| Primary source | Gitea (`gitea.com/trademomentum.net/developer-portal` and local org mirror) |
| GitHub mirror | `github.com/trademomentum-llc/developer-portal` (Vercel Git + Dependabot/CodeQL) |
| Vercel project | `trademomentumllcs-projects/developer-portal` (`devplatform.link`) |

Security fixes MUST land on the Gitea source of truth and propagate to GitHub
(via mirror sync) so automated GitHub scanning reflects the fixed tree.

## Related governance

Portfolio-level mandatory controls:

- `~/Projects/Sovereign/Structure/POLICIES.md`
- `~/Projects/Sovereign/Structure/Requirements.md` (RQ-006, RQ-013, RQ-016)
- `~/Projects/Sovereign/Structure/Tech-Spec.md` (publication security scanners)
- `~/Projects/Sovereign/procedural-mandates/02_SECURITY_AND_CRYPTO.md`
- `~/Projects/Sovereign/procedural-mandates/06_VERIFICATION_AND_RELEASE.md`

## Safe harbor

Good-faith research conducted without privacy violation, service disruption, or
data destruction is welcome under this policy when reported privately as above.
