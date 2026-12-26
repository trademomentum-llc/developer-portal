# TODO

> Action list ordered by priority and dependency.

**Snapshot date:** 2026-12-25 (local dependency-remediation candidate prepended)

---

## 2026-12-25 Backstage dependency remediation -- LOCAL CANDIDATE, UNPUBLISHED

GitHub reports 62 open Dependabot alerts at baseline commit `eb9ce11`: two
critical, 42 high, 13 medium, and five low, all in `backstage/yarn.lock`. The
candidate is isolated from the owner's older dirty checkout and makes no
remote mutation.

| Item | Status | Evidence or next action |
|---|---|---|
| Patched dependency tree | LOCAL PASS | `backstage/package.json`, `backstage/yarn.lock`, and one cron-parser compatibility patch; direct evaluation of all 62 alert ranges leaves only low GHSA-848j-6mx2-7j84 in `elliptic` 6.6.1 |
| Yarn audits | LOCAL PASS WITH ONE ACCEPTED LOW | High-and-above audit exits 0 with `No audit suggestions`; low-and-above audit has exactly one security row, `elliptic` 6.6.1, whose latest published version is still 6.6.1 |
| Install and compatibility | LOCAL PASS | Node 24 / Yarn 4.18.0 immutable install, `yarn tsc`, and `yarn build:all` exit 0; a real cron scheduling/cancellation smoke passes after the `node-schedule` patch |
| Full Jest invocation | PASS | Both suites and all six tests pass after `@jest/environment-jsdom-abstract` is aligned at 30.4.1 |
| Full lint | PASS | `yarn lint:all` passes after exact Backstage API declarations and behavior-preserving cleanup of the 38 pre-existing errors |
| Browser end-to-end | PASS | All four Playwright tests pass on host dev servers after the i18next, material-table, and catalog-root compatibility fixes; no Docker used |
| Native policy and security checks | PASS | Native OPA 6/6, Semgrep zero findings, current-tree Gitleaks clean, all nine Go test modules and all nine govulncheck roots pass |
| Root and security records | LOCAL, UNCOMMITTED | `REQUIREMENTS.md`, `DESIGN.md`, `TECHNICAL.md`, `SECURITY.md`, `CHANGELOG.md`, `PROJECT_SUMMARY.md`, this file, and `SESSION_HANDOFF.md` updated for the measured candidate |
| Go dependency remediation | PASS | `golang.org/x/net` 0.64.0 clears GO-2026-7051, GO-2026-6617, and GO-2026-6612; all ten Go module roots pass `govulncheck` |
| Publication guard SHA resolution | PASS | Commit-SHA action pins resolve through forge commit APIs; positive and negative regression tests pass |
| GitHub self-CI migration | PASS | Native GitHub Actions covers Go, OPA, shell, Trivy, and OSV jobs; the retired Gitea workflow is removed |
| Review-thread remediation | PASS | All six findings addressed: CostCard fallback simplified, native OPA replaces the invalid image, hello-m2 fixture isolated to E2E config |
| Provenance triple | LOCAL, UNCOMMITTED | Group 5 grows to 166 entries and 82 resolution rows; totals are 237 components, 124 resolution keys, and 91 package names; certificate r23 binds fresh digests |
| Remote disposition | OPEN | No commit, push, PR update, merge, alert mutation, or settings change; publication and Dependabot rescan require separate authorization |

Residual gates: low `elliptic` GHSA-848j-6mx2-7j84 and unverified
production-boot/cluster behavior. The local result does not close remote alerts
until the authorized commit and push complete.

---

## 2026-11-30 PR #54 alert #309 follow-up -- LOCAL CANDIDATE COMPLETE, UNPUBLISHED

Dependabot alert #309 (GHSA-pvh8-4vwp-j58p) is a newly observed high advisory
for `isomorphic-git < 1.38.8`. The reviewed PR #54 head still resolves `1.38.7`.
The local candidate raises the existing descriptor-scoped resolution to
`1.38.8` and regenerates the corresponding lockfile entry.

| Item | Status | Evidence or next action |
|---|---|---|
| Two-file dependency candidate | LOCAL, UNCOMMITTED | `backstage/package.json` and `backstage/yarn.lock` match the validated candidate; one lock entry at `1.38.8`, no target `1.38.7` entry |
| Candidate security audit | PASS FOR #309 | No target-advisory or moderate/high/critical security rows; two unrelated low security rows and 25 deprecation-only rows remain |
| Independent candidate checks | SUPPLIED PASS | Coordinating agent reported immutable install and `yarn tsc --noEmit` passes; not rerun in this follow-up |
| Root project records | LOCAL, UNCOMMITTED | `REQUIREMENTS.md`, `DESIGN.md`, and `TECHNICAL.md` added; `CHANGELOG.md` and this file updated; repository-local `.gitignore` negation exposes `REQUIREMENTS.md` |
| Exact scope and whitespace | PASS | `git status --short` exposes exactly the authorized 12 incremental paths; `git diff --check` exits 0; staging is empty and HEAD remains `d6a7e04dbd1df0340937dfaf5806dc67b21fcebc` |
| Six root records | PASS | `AGENTS.md`, `REQUIREMENTS.md`, `DESIGN.md`, `TECHNICAL.md`, `CHANGELOG.md`, and `TODO.md` are nonempty and not ignored |
| Handoff addendum | COMPLETE LOCALLY | `SESSION_HANDOFF.md` addendum 0z records command-level evidence; `scripts/check-handoff-fidelity.sh --offline` passes all lanes |
| Provenance triple | COMPLETE LOCALLY | Attribution and license records regenerated for group 5 row 135; certificate r17 supersedes r16 with fresh digests and unchanged totals of 222 components and 152 group 5 entries |
| Remote disposition | OPEN | No commit, push, PR update, merge, alert mutation, or settings change; alert #309 needs authorized publication, merge, and Dependabot rescan |

Residual gates remain explicit: low alerts #294 and #8, 25 deprecation-only
rows, the pre-existing Jest `clearMocksOnScope` failure, 36 app lint errors,
two backend lint errors, and unverified new production-boot/end-to-end
behavior. Do not convert the targeted #309 result into a claim that the whole
repository is green.

The authorized local 12-path scope is complete. Six paths overlap the original
seven-file PR #54 scope and six are new to it, so the expected total PR scope is
13 files. Publication remains a separate action; no additional repository path,
commit, push, or remote mutation is authorized here.

---

## 2026-08-24 Gap register -- VERIFIED OPEN ITEMS (user directive: close gates before advancing)

User ruling 2026-08-24: completion was conveyed while gates stood open
(pattern on record: OSV vacuous pass pre-`3f27f0c`, silent catalog death
pre-`48960a5`, unnoticed smoke failures pre-`dbd79de`). No phase
advances while items below stand open. Statuses verified live today
unless marked UNVERIFIED.

| ID | Item | Status verified 2026-08-24 | Closure action |
|---|---|---|---|
| G1 | Dirty working tree: 42 modified + 20 untracked | **DONE** -- 8 signed commits `c08b4ba..a22f33f` (all %G?=G); tree clean except intentional `.claude/`; verify: tsc exit 0, go test OK, bash -n clean, YAML 12/12 | Remaining: push decision (remotes 8 behind; fidelity gate correctly FAILs remote-sync) |
| G2 | Stash `wip-non-security-20260730`: 68 files, 925+/514-, overlaps live files (hello-m2 main.go +95) | **DONE** 2026-08-24 -- stash dropped; `git stash list` empty | Patch preserved at `~/.rational-reserve/backups/wip-non-security-20260730.patch` (3,357 lines, 68/68 diff headers, stat matches 925+/514-) for any future apply/split |
| G3 | Cluster k3d-openchoreo degraded: kine Slow SQL 14-29 s, server-0 CPU 1241%, API handler timeouts | **DONE** -- rolling restart of server-0 (user-approved); node Ready, 72 pods Running / 1 PodInitializing, openbao-0 1/1 after reseed (`seed-openbao-m2-paths.sh` + `smoke-openbao.sh` PASS) | Full smoke-all re-run recommended when settled |
| G4 | Cluster-plane agent cert pins stale at renewal; current certs expire 2026-09-24 | **DONE** 2026-08-26 -- proactive renewal executed: cluster-agent-tls Secrets deleted 19:06Z, cert-manager re-issued in <=10s (new expiry 2026-11-24); inverse proof captured (--check FAILed DRIFT on all 3 planes with old/new fingerprints verbatim); re-pin applied, --check PASS; agents reconnected to gateway in 2-3s ("connected to control plane"); pins survived the Colima cold restart | Recurs ~2026-11-24 -- rerun repin on renewal (smoke check fails loudly); structural fix (real CA) deferred upstream |
| G5 | m2i-6 OpenBao dev-mode inmem loses secrets on restart | **DONE** 2026-08-26 -- live migration + ALL acceptance lanes closed: lane B Colima cold restart PASSED (auto-unseal ~35s after container start, zero human steps; all 4 FR-4 keys hash-identical across the bounce); final `smoke-all.sh --with-openbao-restart` exit 0, all six suites, FR-4 at 29s | None -- fully closed |
| G6 | react-router 6.30.4 moderates | ACCEPTED RISK (SECURITY.md) | Upstream Backstage v7 support |
| G7 | User actions: gitea.com branch protection (OQ-06); .env.local Vercel OIDC token rotation | PARTIAL 2026-08-26 -- OQ-06 VERIFIED CLOSED: gitea.com rule for `main` exists since 2026-08-18 (API-verified: enable_force_push=false, require_signed_commits=true, required_approvals=1, push whitelist trademonentumllc; wire-level force-push test not run -- local pre-push hook IN-H-002 blocks it by design). REMAINING: Vercel OIDC rotation only if the token was ever shared (needs user's Vercel login) | User (Vercel only, conditional) |
| G8 | Phase 3 residual/friction tracker over real event sources (CI runs, smoke results, guard audit chains) | OPEN, gated | Spec triad required per POLICIES.md |
| G14 | Dependabot open alerts went 3 -> 7 on the pushed series: urllib <=4.9.0 HIGH (GHSA-hq3h-g68c-hp78, CVSS 7.5, credential leak via cross-origin redirects) via infinispan ^0.12.0 -> urllib ^3.23.0 (patched 4.9.1, major bump -> yarn resolution needed); new react-router mediums beyond the 3 documented in SECURITY.md; elliptic low | **DONE** 2026-08-26 -- yarn resolution `urllib: 4.9.1` (backstage/package.json); `yarn why urllib` -> 4.9.1 via infinispan; `yarn npm audit --severity high` clean; `yarn tsc` exit 0; infinispan loads against 4.9.1; vulnerable path unexercised (no infinispan cache store configured). react-router mediums = same 3 GHSAs already accepted in SECURITY.md (no fixed 6.x; re-verified); elliptic low accepted (no patch). SECURITY.md + provenance updated; certificate re-issued r12 | Dependabot server-side alert closure follows on its next scan of the pushed fix |
| G15 | Publication gate failed open on 2026-08-26: verify-guard produced ZERO audit entries for the day's 6 commits + pushes while commit-guard logged all of them. Root cause: under Kimi Code NO PreToolUse guards were registered (config.toml had no [[hooks]]); the commit-guard blocks seen in-session came from the harness-independent `.git/hooks/commit-msg` git layer. Second layer: the guard's SCA sensor is blind to the GHSA class -- pre-fix lockfile (urllib 3.27.3, vulnerable) audits CLEAN under `yarn npm audit --severity high` (measured vs HEAD~1 lockfile, exit 0); only GitHub dependabot saw it | PARTIAL 2026-08-26 -- layer (a) fixed: all 8 portfolio hooks registered in `~/.kimi-code/config.toml` (kimi doctor validated; active next session / after /reload; verify-guard timeout capped at Kimi's 600s max vs Claude's 1200); `.claude/` added to .gitignore so the clean-tree push gate is usable. OPEN remainders: (b) SCA sensor swap to a GHSA-covering scanner (OSV, already in CI) -- needs spec triad; (c) guard defect: verify-guard run from repo ROOT blocks commits with `toolchain-fail / go-vet ./...` (no go.mod at root; measured) -- multi-module awareness fix needed | Verify next session: a commit from repo root must produce a verify-guard audit entry; then spec the (b)+(c) fixes |
| G16 | Cluster ports exposed on 0.0.0.0 (k3s API 6550, LB 8080/8443/10081-2/11080-2/11085/19080/19443 reachable from LAN) | **DONE** 2026-08-29 -- serverlb (stateless) recreated with HostIp 127.0.0.1 on all 11 PortBindings; lima override.yaml pins wildcard auto-forwards to hostIP 127.0.0.1 (verified effective post-bounce); inverse proof: all 11 ports REFUSE on LAN IP 192.168.1.12, OK on 127.0.0.1, before AND after a colima stop/start (persistence proven, serverlb same container, server-0 never recreated); smoke-all exit 0 post-bounce incl. SECURITY 61/0/1 with the wildcard-listener lane. Runbook: docs/runbooks/2026-08-29-loopback-binding.md | Residual, not cluster-owned: limactl `*:53` (lima user-v2 DNS, drops non-local queries app-layer, no rebind knob -- pf firewall or upstream lima issue if wanted); macOS apps (ControlCenter, rapportd, Logic Pro) out of scope |
| G9 | `scripts/residual_ranking.py` (248 lines, carrier-derived, created 2026-08-24 09:27, NOT by Kimi) sits untracked in scripts/ | **DONE** -- relocated to `assessments/residual_ranking.py`, committed `754a72e` as parked external artifact | None |
| G13 | self-CI run 288 unwatched | **DONE** -- run 288 (`1337215`) all three jobs success | None |
| G10 | GitHub dependabot reports 6 advisories (5 moderate + 1 low) vs 3 documented moderates in SECURITY.md | **DISSOLVED** -- `gh api .../dependabot/alerts` shows exactly 3 open, all react-router/react-router-dom medium, matching SECURITY.md; the push banner counted non-open alerts | None |
| G11 | smoke-all + self-CI rerun after the 2026-08-24 commit series and cluster restart | **DONE** -- ALL SMOKE SUITES PASSED (AUTH, M2, M3, M4, SECURITY, BACKSTAGE-PRODUCTION); self-CI run 287 (`516f85b`) go-tests + policy-tests + security-gates all success | None |
| G12 | FR-08 "dashboards missing" | **DISSOLVED** -- dashboards existed since 08-22; lane parse bug (SigNoz v2 nests list under data.dashboards) caused false FAIL; fixed in smoke-m3.sh and install-m3.sh (idempotency verified: no duplicate creation) | None |

---

## 2026-08-18 Attribution and provenance package -- DONE

Standing directive: every project with third-party software keeps a
license file + provenance listing + provenance recognition certificate.
Delivered and critic-approved:

- `THIRD-PARTY-LICENSES.md` -- full third-party inventory, 8 groups.
- `provenance/PROVENANCE.md` -- 189 evidenced entries + 25 openly
  recorded UNVERIFIED gaps (U1-U25).
- `provenance/PROVENANCE-RECOGNITION-CERTIFICATE.md` --
  `PRC-developer-portal-2026-08-18-r2`, self-attested, SHA-256 digests
  embedded; regenerate listing + re-issue certificate on any dependency
  change.
- `AGENTS.md` Conventions -- attribution triple recorded as portfolio
  practice.
- All uncommitted in the working tree.
- 2026-08-18 resolution pass: the 25 UNVERIFIED rows (U1-U25) were
  worked through with hard evidence. 15 fully resolved, 4 narrowed (U7,
  U11, U19, U25), 6 blocked by the stopped cluster (U8, U9, U12, U13,
  U16, U17 -- re-run when Colima/k3d is up). Certificate re-issued as
  `PRC-developer-portal-2026-08-18-r3`. Critic-approved, zero defects.

## 2026-08-18 Tier-1/Tier-2 execution -- DONE

The user approved the decision batch (Tier 1 with backup + staged-commit
+ zero-medium+ condition; Tier 2 blessed; Tier 3 = security plane pulled
forward). Outcome:

- Backup catalogue: `~/Projects/Sovereign/backups/developer-portal/
  2026-08-18/` (verified, sha256-recorded).
- 7 cluster-blocked U-rows resolved live; provenance at 192 entries, 3
  U-rows (U7/U19/U25); certificate r6.
- Repo-local SSH signing on user-designated `~/.ssh/id_ed25519_pqc`.
- 12 signed commits on main (d85e568..82783ee, all %G?=G), per-stage
  full-spectrum checks; the final sweep initially failed the zero-medium+
  gate, was remediated (19/22 advisories eliminated, vm2 eradicated,
  yarn 4.18.0 + npmMinimalAgeGate, 6 CI actions SHA-pinned, .gitleaksignore,
  govulncheck clean in all 8 Go roots), and closed with S11/S12.
- First signed checkpoint tag `checkpoint-2026-08` pushed to origin
  (gitea.com) AND github -- immutable-record anchoring live; gitea.com
  push auth proven working (old blocker resolved).
- Gate caveat: 3 react-router 6.30.4 moderates remain as a documented
  accepted risk (no fixed 6.x; v7 outside all @backstage peer ranges;
  remediation = upstream Backstage v7 support). See SECURITY.md "Known
  residual advisories".
- User actions remaining: branch protection on gitea.com (OQ-06);
  rotate .env.local Vercel OIDC token if ever shared (local-only,
  gitignored).

## 2026-08-18 Tier-3 kickoff: security plane pull-forward -- REQ DONE

`docs/specs/2026-08-18-Security-Plane-Pull-Forward-Requirements.md`
(commit fbbd26d): decision-complete requirements, 15 FRs / 10 NFRs /
6 decisions, all 15 SEC-G gaps dispositioned; critic-approved. Wave 0
(now, 2 vCPU/3.9 GB): digest-pinned Trivy + OSV-Scanner in CI,
Gatekeeper violation visibility, custom Security tab, RBAC policy
module, TLS via Certificate resources, dependabot/code scanning,
guard-log chaining. Wave 1 (after Colima resize to >=6c/12GB, user
step): Falco + Falcosidekick -> SigNoz, Trivy Operator, MISP slim as
the TIP of record. Wave 2 (scale-out docs): TheHive disqualified
(proprietary), Wazuh/OpenCTI/Velociraptor/Custodian deferred. Wave-0
technical specification DONE (commit 8ff505a): SEC-PLANE-WAVE0-TECH-001,
implementation-grade for all 11 Wave-0 FRs, digests byte-exact and
critic-re-resolved, five lanes mapped. Wave-0 IMPLEMENTATION in tree
2026-08-18: all five lanes critic-approved (Lane A gate proven with the
exact CVE fixture; Lane C fixed 2 spec errors with evidence; Lane E
chaining verified end-to-end); smoke-security.sh 40 pass / 0 fail /
9 skip. Remaining: provenance r7 regeneration, Wave-0 commit series,
acceptance (lifecycle re-runs + live CI + smoke-all integration).

- 2026-08-19 remediation: tofu state healed (M3 releases imported via
  scripts/import-cluster-state.sh, commit 73ab4ce; collector pin
  aligned to live 0.159.2). M4 + networking applies SUCCESS (TLS certs
  Ready, gatekeeper scrape live). M3 apply waits on CPU (helm wait on
  unschedulable ClickHouse; manifests landed). smoke-all now includes
  the security suite (aea351d). smoke-security.sh: 43/0/6. Cluster
  repair note: kine DB node-IP patch after the Colima restart
  (backup at ~/.rational-reserve/backups/). NEXT USER STEP: Colima
  resize to >= 6 CPU / 12 GB, then the M3 re-run + live CI acceptance.
- 2026-08-20 acceptance -- DONE: user resized Colima (6c/12GiB);
  install-m3.sh re-run SUCCESS; smoke-all GREEN incl. security suite
  (45/0/4); live CI gates proven (runs #39-#41 exposed and fixed the
  dind --volumes-from mount bug, 6964ca9; stale local-Gitea mirror
  synced through dbd79de); Engagement slice (CiRunsCard + tab) landed
  e82f2bc; linkify-it re-pinned 5.0.2 for build:all (ea29c84, cert r9);
  partial dist / 404 regression fixed (both backends rebuilt and 200).
  Run #46 (59b8c8d) GREEN end-to-end: artifacts committed, Flux applied,
  pod rolled to :59b8c8d. Rollout was blocked by a platform fault: all
  three cluster-plane agents disconnected since 06-30 because the
  Cluster*Plane CRs pin the install-time agent cert as clientCA and the
  self-signed certs renewed 06-26 -- re-pinned to current certs (renews
  break it again; next expiry 2026-09-24 -- needs an upstream fix).
  New reliability debt: Trivy DB re-downloaded 4x per run (add a named
  cache volume); seed Dockerfile alpine:3.20 EOL per Trivy; dev server
  :3001 does not proxy /api to :7008 (pre-existing, all proxy cards
  affected).
- 2026-08-21 ops debt sweep -- DONE: cert re-pin tool + smoke drift
  check (c035211; verify-guard.jsonl two-writer race with a concurrent
  Codex harness recorded, log archived as .race-2026-08-20, fresh chain
  started; structural fix = cross-harness file locking in guard
  writers); Trivy named cache volume on all four steps + runtime base
  alpine:3.24 + template re-synced to the live seed byte-for-byte
  (e7f42f1, closes OQ-18/FR-33); dev /api proxy fixed and live-verified
  (f0d10f6); Phase 1 leftovers closed (db25615: platform-config/
  platform-addons catalog entities, dead example template removed,
  OQ-11/OQ-12); provenance cert r10 (d0fddbc). Publication: origin +
  github + local mirror all synced; Gitea->GitHub sync workflow repaired
  (refs/pull rejection + mirror-flag conflict, 5ec7c5a/6b682a4) and
  guarded GitHub-only (8fea437); stale chore/main-forward-2026-08-19
  branch deleted everywhere.
  CORRECTION same day: the OQ-12 half of db25615 was wrong -- the
  roadmap's 'dead example-nodejs-template' note predates the 08-19
  publish:gitea slice that made examples/template the LIVE project-
  creation path; deleting it zeroed the catalog's Template entities.
  Restored + re-registered (ee46a96). The github-module half of OQ-12
  stays done.
- 2026-08-21 Phase 2 -- LIVE-PROVEN: self-CI (FR-17/OQ-27) run 278/279
  GREEN; scaffolder test-stage inheritance (FR-38/OQ-31) live-proven on
  scaffold-e2e-20260821 run 2 after OSV empty-tree 128 was handled
  fail-closed. Promotion stays manual (OQ-14).
- 2026-08-21 loopback bind -- LANDED: Backstage :3001/:7008/:7009 bind
  127.0.0.1 only; smoke-security fails on wildcard portal ports; Cilium
  rebuild path records `k3d --api-port 127.0.0.1:6550`.

## 2026-08-18 Active goal: five-plane collaborative portal

Goal-mode directive now in progress. Required planes: observation
(telemetry), control (project files), orchestration (toolsets), security
(threat intelligence), engagement (execution testing) -- plus record
immutability for all project documents. Execution rule: break work into
manageable tasks, assign to single-task subagents, critic review,
correct, re-review; no agent drift, no assumptions, no fabrication.

Next slices (in order):
1. Five-plane portal roadmap -- **DONE 2026-08-18** --
   `docs/specs/2026-08-18-Five-Plane-Collaborative-Portal-Requirements.md`:
   evidence-backed current state for all five planes, 53 gap registers,
   5x5 traversal matrix (12 breakdowns), 40 FRs + 10 NFRs, 45 PROPOSED
   components (locked-stack boundary restated; nothing decided), 4
   RECOMMENDED phases, 31 open questions (OQ-19 security vertical slice =
   explicit user decision). Critic-approved after correction pass.
2. Record-immutability mechanism for project documents -- **TRIAD DONE
   2026-08-18** -- `docs/specs/2026-08-18-Record-Immutability-
   {Requirements,Design-Specification,Technical-Specification}.md`
   (12 FRs, 7 NFRs, 8 OQs incl. OQ-08 proposed-amendment; 10 design
   elements; 12-section implementation-grade tech spec; critic-approved
   round 2). Mechanism: git history + no-rewrite policy enforced by
   guards (IN-H-001 amend block, --pre-push non-ff block) + commit
   signing + signed checkpoint tags to a second remote + ADRs +
   append-only JOURNAL.md. REMAINING: implementation per the tech spec's
   12-step rollout, gated on user decisions OQ-01..OQ-08 (signing key
   choice/generation, checkpoint cadence, OTS on/off, guard-log chaining
   scope, git-fix-*.sh disposition, gitea.com branch protection, baseline
   commit approval, emergency-rewrite proposal).
3. Anomaly cleanup (from the provenance/immutability passes) -- **DONE
   2026-08-18** (critic-approved, 3 rounds): marketplace.json six-guard
   truth, rr-policy-guards README (phantom files, rotation, bypass
   reality at :16), dead minimatch pins removed, namespace-predictor
   comment typo, stale remote-topology entries annotated (history
   preserved), root README guard count; certificate re-issued r4.
   Deferred: SigNoz localhost:8080 links (gated on OQ-03); pre-existing
   TODO.md em-dashes (cosmetic).
4. Guard enforcement implementation per RECORD-IMMUTABILITY-TECH-001
   (IN-H-001 amend block + --pre-push force-push block + tests) --
   **DONE 2026-08-18** (critic-approved; 63/63 tests; e2e vs real git;
   installer updated but NOT run -- activation is a user action;
   compound-hidden-amend residual accepted and documented).
5. Rationale-layer instantiation per TECH-001 s6/s7 -- **DONE
   2026-08-18** (critic-approved): docs/adr/ (TEMPLATE.md, ADR-0001
   accepted, index) + docs/JOURNAL.md (13 [seed] entries, all facts
   line-checked by the critic). Checkpoint script done earlier same day
   (10/10 tests). UNGATED WORK EXHAUSTED -- everything below is gated.
6. Plane build-out per roadmap phases, gated on the 31 open questions.
   NOTE: ungated code slices are now exhausted -- remaining work needs
   the user's decision batch (immutability OQ-01..08, roadmap OQs,
   Colima start for the 6 cluster-blocked provenance rows).
   UPDATE 2026-08-19: the batch was answered (Tier 1 conditional
   approval, Tier 2 blessed, Tier 3 pull-security-forward); immutability
   mechanism fully implemented and committed; Wave-0 security plane
   code-complete and committed; control-plane project creation now works
   (publish:gitea, live-proven; d46934b). The serious latent
   serviceLocatorMethod bug (catalog ingestion silently dead since the
   Lane B commit) was found by going live and fixed (48960a5).

---

## Production Multi-Angle Visibility Model (new phase initiated 2026-05-28)

Building on M2 validation and the M3 observability kickoff specs, the focus is now evolving the local IDP into a realistic "working production model." The objective is comprehensive visibility into a project's full lifecycle and health from multiple angles (delivery pipeline, runtime, cost, policy, AI/agent activity), with developer-portal serving as a strong, cohesive extension of OpenChoreo (Option C interim work).

New dedicated requirements spec created: `docs/specs/2026-05-28-M3-Production-Multi-Angle-Visibility-Requirements.md`.

Immediate priorities for this phase:
- Complete M3 core (SigNoz + OTEL instrumentation for hello-m2 and key platform components, with proper coexistence against openchoreo-observability-plane).
- Implement Backstage catalog enhancements for multi-angle views (tabs/sections for traces, metrics, logs, cost, policy).
- Strengthen Option C cohesion improvements (namespace strategy, entity modeling, translation layer reliability) — sub-agent is actively working this.
- Script-driven, repeatable production-like local environment (install/teardown, preflight, smoke tests).
- Post-deploy cost visibility tied to actual OpenChoreo deployments.
- Foundation for M4+ (deeper rational-reserve integration, advanced analytics, production hardening).

---

## M2 IaC + CD Loop -- where we actually are

M2 is **validated end-to-end locally** through a fresh `hello-m2` pipeline run:

**2026-05-28 Update:** Option C sub-agent completed successfully (general-purpose, 577s, 99 tool calls). Delivered:
- Top 5 cohesion problems with evidence.
- Quick-win edits + full Option C cohesion extension triad.
- Deterministic namespace predictor (with math proof).
- Automation quantification.

These form the interim Option C foundation.

**Production Multi-Angle Visibility Model — All Six Workstreams Launched (2026-05-28):**
1. Preflight execution — advanced (predictor verification section live)
2. Script suite — substantially implemented (real install-m3.sh + teardown-m3.sh + smoke-m3.sh as executable full-spectrum test harness)
3. hello-m2 OTEL instrumentation — skeleton ready; hardening contract defined in M3 Tech Spec
4. M3 Design + Technical (production extensions) — COMPLETE (full Technical Specification created 2026-05-28)
5. Backstage multi-angle entity pages — COMPLETE (five cards + full cards triad)
6. Namespace predictor integration + cost/policy surfaces — COMPLETE across cards + scripts (full cross-language verification in harness)

See new requirements: docs/specs/2026-05-28-M3-Production-Multi-Angle-Visibility-Requirements.md

All work is being executed in tandem.

**2026-05-28 Cards + Predictor Completion:** The three requested cards (Cost, Policy, Deployment) plus full wiring of the namespace predictor into all five cards and the M3 Design Spec update are done. New OpenChoreo Entity Cards triad created per governance mandate. Existing cards refactored to eliminate wildcard placeholders. Module index updated; App.tsx already correct.
- Top 5 cohesion problems with deterministic evidence across developer-portal + openchoreo trees.
- Quick-win edits (app-config port consistency, enriched catalog-info with openchoreo.dev annotations, namespace predictor sketch, README).
- Full Option C cohesion extension triad created (Requirements/Design/Technical).
- Mathematical validation for deterministic namespace prediction.
- Automation quantification and prioritized roadmap.

These are now the foundation for the interim cohesive extension layer while the sovereign Option D path matures.

**New Phase — Production Multi-Angle Visibility Model (initiated 2026-05-28):** Evolving the local IDP into a realistic working production model for comprehensive visibility into any project's development and working parts from multiple angles (delivery, runtime health, cost, policy, agents). Builds directly on M3 kickoff + the new Option C cohesion triad. See new dedicated requirements: docs/specs/2026-05-28-M3-Production-Multi-Angle-Visibility-Requirements.md.

**M3 Implementation + Full Spectrum Tests Status (2026-05-29):** 
- Both mandated Technical Specifications created (M3 Production Multi-Angle Visibility TS + OpenChoreo Entity Cards TS with full source + proof procedure).
- Values files + real executable install/teardown/smoke scripts delivered.
- Full-spectrum test harness (`smoke-m3.sh --offline`) executed successfully: 8/8 checks passed, canonical predictor vector + additional vectors + angle coverage + cohesion validated.
- All new artifacts pass syntax, emoji compliance, and persona rules (triads complete, deterministic emphasis, no emojis, cross-refs to Option C/D).

**Session Pause (2026-05-29):** User has directed a pause after outstanding results. The M3 core implementation and full-spectrum testing objectives for this phase are complete. Documents are current. Clean resumption point established.

**Current Concrete Next Items (in priority order, for resumption):**
1. Harden hello-m2 OTEL with full M3 resource attributes (openchoreo.*, predicted ns, git SHA) per the Technical Specification contract. **DONE 2026-06-30** -- implemented in `seed-repos/hello-m2/main.go`; `score2openchoreo` gained `--extra-env KEY=VALUE` for deployment-time injection; CI workflow computes the predicted namespace and injects all required variables.
2. Execute the full install + smoke-m3.sh --cluster cycle on a live k3d-openchoreo environment (when available) to generate real traces and validate cards against live data. **DONE 2026-06-30** -- SigNoz + standalone OTEL collector installed; hello-m2 run #27 succeeded; trace verified in ClickHouse with `openchoreo.runtime_namespace=dp-default-default-development-f8e58905` and `git.commit.sha=a6eaf5a`; `smoke-m3.sh` passes 22/22.
3. Add a live trace-ingestion assertion to `smoke-m3.sh` (query ClickHouse `signoz_traces.signoz_index_v3` for `service.name='hello-m2'` after generating an HTTP request). **DONE 2026-06-30** -- `smoke-m3.sh` now queries ClickHouse via the `signoz-clickhouse` pod and asserts at least one trace exists for the latest `git.commit.sha`.
4. Begin iac/modules/observability/ after the first successful end-to-end run. **DONE 2026-06-30** -- `iac/modules/observability/` created with Helm releases for SigNoz and the standalone OTEL collector plus a patch to disable the bundled SigNoz collector OpAMP manager; `install-m3.sh` and `teardown-m3.sh` now flow through OpenTofu; `tofu plan -target=module.observability` is clean.
5. Update the older m3-observability/ kickoff docs to reference the production M3 triad. **DONE 2026-06-30** -- all three kickoff docs now carry a superseded notice pointing to `docs/specs/2026-05-28-M3-Production-Multi-Angle-Visibility-*`.
6. Wire Backstage app-config to register `hello-m2` from the local Gitea catalog-info.yaml and verify the five OpenChoreo cards render live data. **DONE 2026-06-30** -- `hello-m2` catalog imported from local Gitea; all five OpenChoreo entity cards render on the Component page using `EntityCardBlueprint.make`.

**New Production-Model TODOs (not yet created until now):**
7. Persist post-deploy Infracost cost artifact on every `hello-m2` push and wire the CostCard to the real artifact (FR-VIS-3). **DONE 2026-06-30** -- CI run #30 succeeded; artifact committed to `platform-config/cost-artifacts/hello-m2/development/latest.json`; CostCard links to the real artifact; `smoke-m3.sh` validates it (22/22 pass).
8. Create a dedicated Backstage multi-angle entity page layout that groups the existing OpenChoreo cards into deliberate tabs/sections (Overview, Deployment, Observability, Cost, Policy, Platform) rather than rendering all cards on the default overview grid (FR-VIS-1). **DONE 2026-06-30** -- new `openchoreo-entity-page` module adds Deployment, Policy, Observability, Cost, and Platform tabs; verified via Playwright on the `hello-m2` Component page. The dedicated-tab cards are no longer duplicated on the Overview grid (only the OpenChoreo Context overview card remains there). Also fixed the recurring guest sign-in / catalog failure by allowing both `localhost:3001` and `127.0.0.1:3001` in backend CORS and by hardening `start-backstage.sh` with `nohup`/`disown` and Node 24 path pinning. Added the missing `group:default/openchoreo` catalog entity to eliminate the entity-relations warning.
9. Enable Backstage catalog discovery from the local Gitea `openchoreo` org and ensure the required port-forwards are managed automatically. **DONE 2026-06-30** -- configured `@backstage/plugin-catalog-backend-module-gitea` provider in `app-config.yaml`; added Gitea integrations for both `localhost:3333` (API/listing) and `localhost:3002` (raw file URLs returned by Gitea); `scripts/start-backstage.sh` now ensures both port-forwards are active before the dev server starts; `hello-m2` and `developer-portal` components are imported automatically and `smoke-m3.sh` passes 22/22.
10. Make Backstage dev state survive restarts with a persistent SQLite database. **DONE 2026-06-30** -- `app-config.local.yaml` now uses a file-backed `better-sqlite3` database directory at `~/.rational-reserve/backstage-db` instead of `:memory:`, so catalog/search/auth data persists across dev-server restarts; `smoke-m3.sh` still passes 22/22.
11. Seed `app-config.local.yaml` automatically for new dev environments. **DONE 2026-06-30** -- `scripts/start-backstage.sh` copies `backstage/app-config.local.yaml.example` to `backstage/app-config.local.yaml` when the file is missing, so a fresh checkout gets the required guest auth, permission, and persistent database overrides on first start.
12. Harden Backstage local auth by removing dangerous bypass flags. **DONE 2026-06-30** -- `smoke-m3.sh` now authenticates as guest via the `/api/auth/guest/refresh` endpoint before calling catalog APIs, so the dev server can run with the default auth policy enabled. Removed `dangerouslyDisableDefaultAuthPolicy` and `dangerouslyAllowOutsideDevelopment` from `app-config.local.yaml.example`; `yarn tsc`, `smoke-m3.sh` (22/22), and the Playwright guest-sign-in test all pass.
13. Add a production-safe Backstage config template. **DONE 2026-06-30** -- created `backstage/app-config.production.yaml` with env-var-driven PostgreSQL, backend auth secret, disabled guest provider, and enabled permission framework.
14. Make Gitea OAuth app creation reproducible. **DONE 2026-06-30** -- added `scripts/setup-gitea-oauth.sh` to create the Backstage OAuth application in local Gitea and store client credentials under `~/.rational-reserve/backstage-oauth-client-{id,secret}` with restrictive permissions.
15. Deploy M4 cost visibility plane (OpenCost + Prometheus) and wire it into the Backstage CostCard. **DONE 2026-06-30** -- created the M4 cost visibility spec triad (`docs/specs/2026-06-30-M4-Cost-Visibility-*`), added `iac/modules/cost/`, `observability/cost/values*.yaml`, `scripts/install-m4.sh`, `scripts/teardown-m4.sh`, and `scripts/smoke-m4.sh`; deployed Prometheus 29.13.0 + OpenCost 2.5.25 in namespace `opencost`; added `/api/proxy/opencost` to Backstage and updated the CostCard to fetch and display the live allocation total for the predicted runtime namespace; `scripts/start-backstage.sh` now keeps the OpenCost port-forward (29003:9090) active; `smoke-m4.sh` passes and `smoke-m3.sh` still passes 22/22.
16. Unify smoke validation across M2/M3/M4. **DONE 2026-06-30** -- added `scripts/smoke-all.sh` to run the full M2, M3, and M4 smoke suites; made `scripts/smoke-infracost.sh` skip gracefully when no local Infracost API key is available; reseeded OpenBao so `scripts/smoke-openbao.sh` passes; `scripts/smoke-all.sh` now reports `ALL SMOKE SUITES PASSED (M2, M3, M4)`.

This work directly implements the user's request to "implement M3 and test it with full spectrum tests" while maintaining the dual-track (Option C cohesion surface while Option D sovereign kernel matures).

- `score2openchoreo` renders schema-valid OpenChoreo `Component` + `SecretReference` + `Workload` multi-document YAML.
- k3d/containerd registry trust is configured through a NodePort-backed local registry mirror.
- Gitea Actions run #24 on `hello-m2` commit `5d88625` completed successfully on 2026-05-22.
- CI built and pushed `registry.local-registry.svc.cluster.local:5000/hello-m2:5d88625`.
- CI committed the rendered OpenChoreo resources to `platform-config`, Flux applied them, and OpenChoreo reconciled `releasebinding.openchoreo.dev/hello-m2-development` to `Ready=True`.
- The live data-plane deployment `hello-m2-development-95297084` is `1/1` available and pod `hello-m2-development-95297084-85c9fd7bcc-hd5qt` is `1/1 Running`.

The final live issue during closeout was OpenChoreo's generated runtime ExternalSecret reading the data plane's `default` ClusterSecretStore (`secret/apps/hello-m2/dev/example-secret`) while the original M2 seed helper only populated the `kv/` mount. `scripts/seed-openbao-m2-paths.sh` now seeds the live `secret/` path and keeps `kv/apps/hello-m2/dev/example-secret` as a compatibility mirror. `scripts/smoke-openbao.sh` passes again, and the runner ExternalSecret is back to `SecretSynced=True`.

What was proved on 2026-05-02: a push to `openchoreo/hello-m2` triggers CI, CI builds + pushes image, CI renders + commits the Component to `platform-config/environments/dev/`, **Flux pulls platform-config**, **Flux applies the (manually-corrected) Component+Workload+Project triplet**, **OpenChoreo creates a ComponentRelease, then a Deployment, then a Pod** in an auto-named per-environment data-plane namespace (`dp-default-default-development-<hash>`). On 2026-05-17, the renderer output and registry-trust configuration were fixed. On 2026-05-22, run #24 proved the full automated path without hand-corrected manifests.

### Outstanding M2 work

| Task | Status | Notes |
|------|--------|-------|
| T21 install-m2.sh end-to-end | DONE 2026-05-02 | Cluster healthy with all M2 namespaces; tofu apply ran successfully; m2i-1..m2i-6 closed |
| T22 first pipeline run on hello-m2 | DONE 2026-05-22 | Run #24 succeeded from push through image build, platform-config commit, Flux apply, OpenChoreo Ready ReleaseBinding, and Running data-plane pod |
| Score2openchoreo renderer rewrite | DONE 2026-05-17 | Emits Component + SecretReference + Workload multi-doc YAML; Go tests, score smoke, and live server-side dry-run passed |
| Push to gitea-com | BLOCKED 2026-05-23 | 2026-05-21 push could not connect to `gitea.com:443`; 2026-05-23 retry reached `gitea.com` but failed authentication. Refresh the cloud Gitea credential/PAT before retrying. **Updated 2026-08-18:** `origin`/`gitea-com` = `https://gitea.com/trademomentum.net/developer-portal.git` (gitea.com SaaS), local Gitea `localhost:3333` is not a configured remote, HEAD `67a17f9` fetch-verified in sync with `origin`, push UNVERIFIED; see "Push / remote resolution -- update". |
| Push to local Gitea origin | DONE 2026-05-21 | Created `openchoreo/developer-portal` in local Gitea and pushed `main` through the localhost:3333 port-forward |

---

## M2 install blockers (status as of 2026-05-02)

| ID | Item | Status |
|---|---|---|
| m2i-1 | OpenChoreo CRD group drift -- `core.choreo.dev` -> `openchoreo.dev` | **DONE 2026-05-02 commit 42b2231** -- score2openchoreo, gatekeeper constraints (both `policies/` and the `seed-repos/` mirror), and the technical-spec doc all migrated. Earlier commit 692f200 had only fixed the Environment module |
| m2i-2 | k3d cluster CPU exhausted | **DONE** -- archive memory: colima upgrade (6 CPU / 10 GB) addressed |
| m2i-3 | Stale `tofu-state` ns from 2026-04-21 | **DONE** -- imported during the successful tofu apply |
| m2i-4 | ExternalSecret cache misses under cluster pressure | **DONE** (resolved with m2i-2) |
| m2i-5 | Deprecated `k3d-m1-substrate` cluster | **DONE** -- archive memory: torn down |
| m2i-6 | OpenBao dev-mode `inmem` storage loses kv on restart | **OPEN, low-priority** -- production-readiness item, not M2 closeout. The seed helper now restores missing M2 kv paths, can recover the runner token from the existing Kubernetes Secret, and seeds the OpenChoreo runtime app-secret path |
| **m2i-7** | **k3d/containerd does not trust in-cluster local-registry** | **DONE 2026-05-17** -- `scripts/install-m1.sh` writes `/etc/rancher/k3s/registries.yaml`; local-registry Service is NodePort `30082`; k3s mirror maps `registry.local-registry.svc.cluster.local:5000` to `http://127.0.0.1:30082`. Run #24 proved the pod can pull the fresh `5d88625` image |

---

## m2-renderer-rewrite -- the score2openchoreo redesign

**Status:** DONE 2026-05-17.

**Why it mattered:** the old `tools/score2openchoreo/convert.go` emitted a single Component CRD with `spec.workloadTemplate`, `spec.environment`, and `spec.owner.project`. The actual `openchoreo.dev/v1alpha1/Component` schema rejects all three -- it expects `spec.componentType` (a ref to a ClusterComponentType like `deployment/service`), `spec.owner.projectName`, and stores the workload definition in a separate `Workload` CRD. The renderer was written against an outdated conception of Component.

**Reference shape** (validated by hand this session against the cluster's CRD schema):

```yaml
apiVersion: openchoreo.dev/v1alpha1
kind: Component
metadata: {name, namespace}
spec:
  owner: {projectName: <project>}
  autoDeploy: true
  componentType: {kind: ClusterComponentType, name: deployment/<service|web-application|worker|scheduled-task>}
---
apiVersion: openchoreo.dev/v1alpha1
kind: Workload
metadata: {name: <component>-workload, namespace}
spec:
  owner: {componentName: <component>, projectName: <project>}
  endpoints: {http: {type: HTTP, port: <port>, visibility: [external]}}
  container:
    image: <oci-ref>
    env: [{key, value | valueFrom.secretKeyRef}]
```

**Completion evidence:**

- `go test ./...` passed in `tools/score2openchoreo`.
- `go build -o bin/score2openchoreo .` passed.
- `./scripts/smoke-score.sh` passed.
- `kubectl --context k3d-openchoreo apply --dry-run=server -f /private/tmp/hello-m2-rendered.yaml` accepted the generated `Component` and `Workload`.

**Completed work:**

| ID | Item |
|---|---|
| score-6a | DONE -- types now include Component, Workload, optional Project, and optional SecretReference shapes matching openchoreo.dev/v1alpha1 |
| score-6b | DONE -- Convert returns `[]OpenChoreoResource` and CLI writes multi-document YAML |
| score-6c | DONE -- heuristic: Score service ports -> `deployment/service`, otherwise `deployment/worker`; `pipeline.m2/component-type` annotation overrides |
| score-6d | DONE -- default namespace and project are `default`, matching the local cluster Project and DeploymentPipeline |
| score-6e | DONE -- golden fixtures are multi-document YAML |
| score-6f | DONE -- convert and CLI/golden tests updated for new shape |
| score-6g | DONE -- README and M2 specs updated in the M2 closeout commit |
| score-6h | DONE -- hello-m2 CI render step no longer passes stale namespace/project flags |

---

## M2 done backlog (chronological closeout this session)

| Item | Commit | Date |
|---|---|---|
| Track CLAUDE.md, document Gitea port migration in plan | a99d97e | 2026-05-02 |
| **Complete CRD-group migration: score2openchoreo + gatekeeper + flux platform-config watch** | **42b2231** | **2026-05-02** |
| Implement score2openchoreo Component+Workload renderer rewrite | M2 closeout commit | 2026-05-17 |
| Implement k3d/containerd local-registry trust via NodePort mirror | M2 closeout commit | 2026-05-17 |
| Wire Backstage catalog to local developer-portal and hello-m2 entities | pending commit | 2026-05-22 |

---

## Post-M2 tech debt -- closed before this session

(Carried forward for reference; all DONE before 2026-04-30.)

### Guards (rr-policy-guards)

guard-1 through guard-6 -- DONE 2026-04-23. See git log for commit-level detail.

### score2openchoreo

score-1 through score-5 -- DONE 2026-04-23. (Note: score-6 above is a NEW item from this session, distinct from those.)

### Gatekeeper / Install

gk-1, inst-1, inst-2 -- DONE.

---

## Push / remote resolution -- update

The 2026-04-21 entry suggested gitea.com URL had embedded credentials. As of 2026-05-02:
- `.git/config` has clean URLs (no embedded creds)
- gitea-com auth uses ephemeral PATs minted per-push and immediately revoked
- osxkeychain caches credentials but expires when PATs are revoked

origin (local Gitea) now points at `http://localhost:3333/openchoreo/developer-portal.git` and has received `main`. gitea-com push is blocked by cloud authentication as of 2026-05-23; the remote is reachable but rejected the cached credential.

**2026-08-18 verified current state (supersedes the 2026-05-02 and 2026-05-23 notes above):**

- `origin` = `https://gitea.com/trademomentum.net/developer-portal.git` (gitea.com SaaS, not local Gitea); the `gitea-com` remote carries the same URL
- `github` = `https://github.com/trademomentum-llc/developer-portal.git` (trademomentum-llc mirror)
- local Gitea `localhost:3333` is NOT a configured remote today
- HEAD `67a17f9` fetch-verified in sync with `origin` (`git ls-remote`); push NOT tested (UNVERIFIED)

---

## Open dependency/security backlog

| Item | Status | Notes |
|---|---|---|
| Backstage dependency audit remediation | DONE 2026-06-30 | Resolved all high/critical advisories via Yarn resolutions (`@grpc/grpc-js ^1.14.4`, `ws ^8.21.0`, `axios ^1.18.1`, `undici ^7.28.0`, `react-router ^6.30.4`). Moved dev-only flags (`dangerouslyDisableDefaultAuthPolicy`, `dangerouslyAllowOutsideDevelopment`, `permission.enabled=false`) from `app-config.yaml` to `app-config.local.yaml` so production config stays secure. The only remaining finding is the moderate deprecation warning for `@material-ui/core` v4, which Backstage itself still depends on; resolving it requires a coordinated Backstage version upgrade and is out of scope for this pass. |

---

## M3 Observability -- kickoff

M3 core observability is **implemented and validated live on k3d-openchoreo**. The kickoff triad in `docs/specs/m3-observability/` is superseded by the Production Multi-Angle Visibility triad in `docs/specs/2026-05-28-M3-Production-Multi-Angle-Visibility-*`; the kickoff docs remain for historical context only.

| Task | Status | Notes |
|---|---|---|
| M3 spec package | DONE 2026-05-23 | Added `docs/specs/m3-observability/{requirements,design-specification,technical-specification}.md`; superseded by 2026-05-28 production triad |
| M3 preflight script | DONE 2026-06-30 | `scripts/preflight-m3.sh` inventories cluster headroom, storage classes, existing OpenChoreo observability-plane resources, and verifies the namespace predictor |
| M3 chart/version inventory | DONE 2026-06-30 | Pinned versions recorded in `iac/modules/observability/variables.tf` and `observability/{signoz,otel}/values.local.yaml` |
| M3 install/teardown scripts | DONE 2026-06-30 | `scripts/install-m3.sh` and `scripts/teardown-m3.sh` flow through OpenTofu module `iac/modules/observability/` |
| M3 smoke suite | DONE 2026-06-30 | `scripts/smoke-m3.sh` validates SigNoz health, OTLP collector, Backstage cards + live catalog entities, `hello-m2` telemetry, live trace ingestion in ClickHouse, and post-deploy cost artifact (22/22 pass) |
| M3 Backstage dependency audit | DONE 2026-06-30 | All high/critical advisories resolved via Yarn resolutions; only the `@material-ui/core` v4 deprecation warning remains (requires Backstage upstream upgrade) |

**Remaining production-model work:** items 7 and 8 are DONE 2026-06-30. Next production-model priorities are TBD with the user.

---

## 2026-05-28 Option C: Cohesive Extension of OpenChoreo (Interim)

**Mission:** Make developer-portal a first-class, intentional extension of OpenChoreo (not layered Frankenstein) while sovereign Jasterish/NeuroDiOS (Option D) matures. See gap analysis in docs/specs/2026-05-28-Gap-Analysis-OpenChoreo-vs-Jasterish-NeuroDiOS-Foundation.md.

**Top 5 Cohesion Problems Identified (deterministic cross-ref):**
1. Namespace/Placement Impedance: hardcoded "default" in score2openchoreo/cli + convert; runtime dp- ns generated via sha256 in openchoreo/internal/dataplane/kubernetes/name.go + releasebinding/controller.go. Components must colocate with Project in control ns.
2. Translation Tax: score2openchoreo is ad-hoc Go binary cloned wholesale in Gitea CI (ci.yaml:21); no plugin/extension point, incomplete fidelity (no Traits/Workflows).
3. Catalog/Entity Disconnect: ~~purely static file locations in app-config.yaml; no provider for OpenChoreo CRs~~ -- resolved for Gitea-hosted entities via `@backstage/plugin-catalog-backend-module-gitea` auto-discovery of the `openchoreo` org; ownership strings now map to `group:default/openchoreo` for `hello-m2`.
4. Ownership/Tenancy Boundary Drift: Gitea orgs + Backstage owners + OpenChoreo Projects + label-injected dp- ns have no synchronized model or provenance.
5. Config/Integration Inconsistencies: Gitea port drift (3002 in some scripts/app-config vs 3333 in M2 docs/hand-off); missing Backstage OpenChoreo plugin surface; Flux only for handoff.

**Implemented Small Cohesion Changes (this pass, edits only to existing artifacts per quality rules):**
- Aligned Gitea integration/proxy in `backstage/app-config.yaml` to `localhost:3333` for API access and added a second integration for `localhost:3002` because Gitea returns raw catalog-info URLs on its internal ROOT_URL port; `start-backstage.sh` now ensures both port-forwards are active.
- Enhanced catalog-info.yaml (root + hello-m2) with openchoreo.dev/* annotations, links to API, runtime-ns template note, and openchoreo-platform entity. Catalog now surfaces the Option C model.
- Extended tools/score2openchoreo/README.md with full "Namespace and ownership placement" section + mathematical determinism proof for the dp- hash + automation note (pure function, collision bound, safe 100% automation for validators).

**Prioritization (weighed for efficiency / UX / features):**
Quick wins (done + next 1-2 days): port alignment (done), catalog annotations (done), add deterministic ns predictor helper script (pure Go, reuses hash logic, test against golden), update all remaining 3002 refs in scripts/ via follow-up pass.
Structural (M4+ or dedicated spike): Backstage custom OpenChoreo catalog entity provider plugin (would require full Req/Design/TechSpec triad per AGENTS.md); extract namegen to shared Go module consumable by both repos; contribute Score adapter surface upstream to OpenChoreo; unified identity provider mapping Gitea->OpenChoreo owners.

**Automation Opportunities (per project rule):**
- Namespace prediction validator: 100% deterministic/safe. Implement as `tools/score2openchoreo/validate-namespaces.go` or standalone; CI can assert rendered Component ns matches Project ns and predicted runtime ns exists post-ReleaseBinding Ready.
- Golden fixture expansion + CRD schema sync: can be driven by `kubectl get crd components.openchoreo.dev -o yaml` piped to generator.
- Full CI clone of developer-portal for score2openchoreo is replaceable by `go install` or OCI image once versioned -- high value, low risk.
Level: full for pure computation layers; guarded (human review on CRD schema changes) for any OpenChoreo API coupling.

See final subagent report for complete proposals, code examples, and 3-spec triad outline for any new Cohesion Adapter module. Update snapshot after review.

---

## M4-M7

| Milestone | Scope | Status |
|---|---|---|
| M4 | OpenCost cost visibility | **DONE 2026-06-30** |
| M4 | Cilium + Envoy Gateway networking | deferred |
| M5 | RabbitMQ or Kafka + OpenResty front-door | deferred |
| M6 | OPA/Gatekeeper runtime policies + MISP + TheHive + Cortex + Velociraptor + Cloud Custodian | deferred |
| M7 | MCP plugin surfacing Backstage + RR to OpenChoreo + per-agent Gitea tokens | deferred |

**Next candidate priorities (after this session):**
- M4 networking: Envoy Gateway ingress on k3d-openchoreo.
  - **DONE 2026-06-30** -- `iac/modules/networking/` added to root `iac/main.tf`; Envoy Gateway deploys HTTPRoutes for `gitea.local`, `signoz.local`, and `opencost.local`; `scripts/install-m4-networking.sh`, `scripts/teardown-m4-networking.sh`, `scripts/smoke-m4-networking.sh`, and `scripts/update-local-hosts.sh` added; `smoke-m4-networking.sh` passes 3/3 routes.
  - Cilium as the CNI remains a documented fresh-cluster rebuild path (`docs/specs/2026-06-30-M4-Networking-Technical-Specification.md`) rather than an in-place Flannel swap.
- Backstage non-guest auth: custom Gitea OAuth provider module (generic OAuth2/OIDC modules are blocked by Gitea's userinfo behavior / session requirements).
- Backstage non-guest auth: custom Gitea OAuth provider module (generic OAuth2/OIDC modules are blocked by Gitea's userinfo behavior / session requirements).
  - **DONE 2026-06-30** -- backend module `packages/backend/src/modules/giteaAuth.ts`, frontend module `packages/app/src/modules/giteaSignIn.tsx`, `scripts/smoke-auth.sh`, and `scripts/smoke-all.sh` added; `yarn tsc` passes and `smoke-auth.sh` confirms `/api/auth/gitea/start` redirects to Gitea.
  - Guest provider remains available in local dev; production config uses Gitea only.
- Production hardening: move Backstage from SQLite to PostgreSQL, deploy behind a reverse proxy, and switch off the guest provider.
  - **DONE 2026-06-30 (partial)** -- PostgreSQL deployed in `backstage` namespace via `iac/modules/postgres/`; `scripts/install-backstage-production.sh`, `scripts/start-backstage-production.sh`, `scripts/stop-backstage-production.sh`, and `scripts/smoke-backstage-production.sh` added; production config now validated end-to-end with `NODE_ENV=production`, guest disabled, Gitea auth enabled, and permissions enabled. Containerizing Backstage and adding a reverse proxy remain for a future milestone.
