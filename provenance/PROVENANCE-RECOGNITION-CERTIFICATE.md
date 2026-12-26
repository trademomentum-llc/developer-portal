# Provenance Recognition Certificate

**Certificate ID:** PRC-developer-portal-2026-12-25-r23

**Supersedes:** PRC-developer-portal-2026-12-25-r22 (local and uncommitted).
This r23 regeneration adds the review remediation and native OPA tool to the
same candidate. Group 5 grows from 152 to 166 entries and the component total from
222 to 237. The resolution inventory grows from 71 rows, 104 keys, and 80
package names to 82 rows, 124 keys, and 91 package names. Groups 1-4 and 6-8
are unchanged from r17 and were not re-measured. PRC-developer-portal-2026-11-30-r17
remains retained in git history at commit
eb9ce1101bd81a5bb3e0b2cce74b30b1962a673b, PR #54.

---

## Issuer

- **Issuing party:** developer-portal (self-hosted Internal Developer
  Platform), a project of the Sovereign portfolio.
- **Repository:** `trademomentum-llc/developer-portal`
- **Evidence worktree:** `/Users/admin/Projects/Sovereign/developer-portal/.worktrees/dependency-remediation`
- **Baseline:** `eb9ce1101bd81a5bb3e0b2cce74b30b1962a673b`
- **Issuance:** by the project maintainers. This certificate is
  project-issued (self-attested); see the Attestation block.

## Subject

The third-party works recognized by this certificate are the 237
components listed in `provenance/PROVENANCE.md`, grouped as follows:

| Group | Entries |
|---|---|
| 1. Platform and Infrastructure | 15 |
| 2. Helm Charts and Container Images | 16 |
| 3. IaC Providers | 5 |
| 4. Go Tooling and Modules | 22 |
| 5. Backstage and Node.js | 166 |
| 6. CI/CD Actions and Images | 10 |
| 7. Schemas and Specifications | 1 |
| 8. Documentation Tooling | 2 |
| **Total** | **237** |

The total includes one row retained with a REMOVED marker
(@backstage/plugin-scaffolder-backend-module-github, group 5 #68,
REMOVED 2026-08-19): a removal is recorded, not erased, per the
listing's convention. github/codeql-action (group 6 #9), REMOVED
2026-08-21, is restored to active as of 2026-11-18 (r14, PR #53); its
removal history is kept in the row.

In addition, 3 UNVERIFIED items and honest gaps are recorded in the
UNVERIFIED subsection of the listing (original U-numbers retained: U7,
U19, U25), one residual caveat carried forward from the closed U17 (the
ephemeral catthehacker CI job image), and one documented accepted
residual advisory: elliptic 6.6.1, GHSA-848j-6mx2-7j84, low. No patched
elliptic release exists as measured on 2026-12-25. The former
react-router 6.30.4 accepted advisories do not apply to the installed
7.18.5 packages. Yarn still reports the pre-existing Backstage `^6.30.2`
peer-range warning for react-router-dom; that compatibility debt is
recorded separately from the accepted elliptic advisory.

cert-manager and Argo Workflows are confirmed live as
sibling-openchoreo-managed components (v1.19.4 and v3.6.2, both
Apache-2.0) but remain outside this repo's component scope and are not
listed as components. Their live state was not re-measured for r23.

## Recognition statement

The issuer formally declares that:

1. Each work listed in `provenance/PROVENANCE.md` remains the property
   and achievement of its original authors and copyright holders, as
   recorded per entry in the listing.
2. This project claims no authorship over any of those works. Where this
   repository contains original work, it is identified as first-party in
   the listing's closing section and is not covered by this certificate.
3. Each listed work retains its original license, as recorded per entry;
   nothing in this project relicenses, regrants, or diminishes those
   licenses.
4. This certificate exists to make that recognition explicit, durable,
   and auditable: it binds the recognition to a specific generation of
   the license file and the provenance listing through the integrity
   digests below.

## Credential fields

Per-group summary of the recognized works. The full per-component listing
is `provenance/PROVENANCE.md`; this table is a summary, not a duplicate.

| Group | Entries | Licenses observed (SPDX) | Primary upstream URLs |
|---|---|---|---|
| 1. Platform and Infrastructure | 15 | MPL-2.0, Apache-2.0, MIT, BSD-2-Clause (deployed k3s server v1.32.9+k3s1; k3d host binary v5.9.0) | github.com/opentofu/opentofu; github.com/openchoreo/openchoreo; github.com/kubernetes/kubernetes |
| 2. Helm Charts and Container Images | 16 | Apache-2.0, MIT, BSD-3-Clause, PostgreSQL (Cilium userspace Apache-2.0 with eBPF objects dual GPL-2.0-only OR BSD-2-Clause); deployed versions firmed 2026-08-18: Gitea chart gitea-12.5.0 / app 1.25.4, Gatekeeper v3.17.1 (matches pin), Envoy gateway v1.3.1 with envoy distroless-v1.33.0, act_runner 0.3.1 with dind 29.4.0-dind | github.com/fluxcd/flux2; gitea.com/gitea/helm-chart; github.com/SigNoz/signoz; github.com/envoyproxy/gateway |
| 3. IaC Providers | 5 | MPL-2.0 | github.com/hashicorp/terraform-provider-kubernetes; github.com/alekc/terraform-provider-kubectl |
| 4. Go Tooling and Modules | 22 | BSD-3-Clause, Apache-2.0, MIT, LGPL-2.1, MIT AND Apache-2.0 (x/net v0.64.0, x/sys v0.50.0, x/text v0.44.0 as of 2026-08-18; govulncheck firmed to v1.7.0, host-installed via go install) | go.dev; github.com/go-yaml/yaml; github.com/open-telemetry/opentelemetry-go |
| 5. Backstage and Node.js | 166 | Apache-2.0, MIT, BSD-2-Clause, BSD-3-Clause, ISC, BlueOak-1.0.0, (MPL-2.0 OR Apache-2.0), (BSD-3-Clause OR GPL-2.0) (node-forge); 82 resolution override rows (124 resolution keys over 91 packages; 2026-12-25 patched pins and one project patch for node-schedule 2.1.1 / cron-parser 5.10.1); vendored Yarn 4.18.0 with npmMinimalAgeGate "7d"; exact direct declarations for core-app-api 1.19.6, plugin-catalog-react 2.1.1, backend-plugin-api 1.8.0 and Jest DOM environment 30.4.1; focused project patches for Backstage i18next 26 and material-table UUID 11 compatibility; plugin-permission-backend-module-allow-all-policy marked REMOVED (de1ac07, 2026-08-18) | github.com/backstage/backstage; github.com/facebook/react; github.com/yarnpkg/berry |
| 6. CI/CD Actions and Images | 10 | MIT, MPL-2.0, BSD-3-Clause, GPL-2.0-only, Apache-2.0, MPL-2.0 AND MIT, MIT AND BSD-2-Clause AND GPL-2.0-or-later, Zlib; actions SHA-pinned 2026-08-18 (checkout v4.4.0, setup-go v5.6.0, setup-opentofu v1.0.8) and 2026-11-18 (checkout v7.0.1 3d3c42e5, codeql-action v4.39.3 33d7b85d, both in .github/workflows/codeql.yml); codeql-action restored from REMOVED to active 2026-11-18 (CodeQL advanced setup, PR #53); Trivy 0.74.0 and OSV-Scanner v2.5.1 digest-pinned (registry-manifest verified); OPA v1.23.3 installed natively for Rego tests; base images floating-tag snapshots | github.com/actions/checkout; github.com/github/codeql-action; hub.docker.com/_/golang; hub.docker.com/_/alpine; hub.docker.com/_/node |
| 7. Schemas and Specifications | 1 | Apache-2.0 (vendored schema byte-identical to score-spec/spec commit 3ecb17d430c2bbf46d2dfc161fabc7d432d6d1f5) | github.com/score-spec/spec |
| 8. Documentation Tooling | 2 | BSD-2-Clause, Apache-2.0 | github.com/mkdocs/mkdocs; github.com/backstage/mkdocs-techdocs-core |

## Integrity

SHA-256 digests computed with `shasum -a 256` after the final content of
both files was written (2026-12-25, r23):

- `THIRD-PARTY-LICENSES.md`:
  `5ab25af5f55aacce9d6a1ad72c8cbb449d70626b7c1fcf115dff07615e8d95bf`
- `provenance/PROVENANCE.md`:
  `32e27c8c34a41c4b5e3c487e212e755adb40f1654b458e6a41e23a5b22d852d2`

Any change to either file invalidates the corresponding digest and
requires this certificate to be regenerated. Verify with:

```
shasum -a 256 THIRD-PARTY-LICENSES.md provenance/PROVENANCE.md
# or: sha256sum THIRD-PARTY-LICENSES.md provenance/PROVENANCE.md
```

and compare against the values above.

## Attestation

- **Date of issuance:** 2026-12-25 (America/New_York)
- **Issuer attestation:** Issued by the maintainers of developer-portal
  (Sovereign portfolio) on the date above, from the verified dependency
  inventory of the isolated evidence worktree at the baseline above. The
  candidate's manifest, regenerated lockfile, installed package metadata,
  and LICENSE files supplied the version, resolution, license, and
  copyright evidence. All 82 group 5 resolution rows and the three direct-dependency rows were
  mechanically validated, including their manifest evidence references. The
  r23 dependency and documentation changes are uncommitted and have not been
  pushed.
- **Nature of the credential:** This certificate is project-issued
  (self-attested). It contains no external cryptographic signatures and
  no third-party endorsements. Its evidentiary value rests on the
  repository's git history, the per-entry repo evidence paths in
  `provenance/PROVENANCE.md`, and the integrity digests above. Until r23
  is committed, its evidence is the local working tree rather than a git
  commit.

## Revocation and update rule

When dependencies change (dependency PRs, milestone installs, lockfile
updates, chart or provider bumps), the listing `provenance/PROVENANCE.md`
is regenerated together with `THIRD-PARTY-LICENSES.md`, and a new
certificate with a new certificate ID and fresh digests supersedes this
one. Superseded certificates are not edited or deleted; they remain in
git history so the chain of recognition is immutable and auditable.
