---
doc_id: phdk-upgrade-security-review
version: v1
status: active
created_at: 2026-12-09
updated_at: 2026-12-09
authority: owner-request
---

# PHDK 5.0.0 upgrade and bounded Stack Security Review

Request: `phdk upgrade force`. Reviewed product source: `5a79028b`, KELEDON 5.9.2, contained in fresh remote main `0d3d59058bd5573c79ef025f14643bb26d750e8a`. Canonical PHDK: `43646bfcd05f355c35d843689a39498dd73314a7`. Previous PHDK: 2.68.0.

STANDARDS_SYNC: VERIFIED locally; 158 exact manifest mappings, exact native managed block, static coherence PASS. Remote publication pending at report creation; final receipt follows merge without another commit.

STACK_REVIEW_COVERAGE: PARTIAL. STACK_SECURITY_STATUS: GAPS_FOUND. Standards publication is not application security clearance.

No application tests/build/lint, browser, dependency code, UAT, provider write or deployment command ran. UAT NOT RUN; DEFERRED — OWNER OPT-IN.

## Six-category review

| Category | Actual evidence and conclusion | Remaining action |
|---|---|---|
| runtime | `.node-version` and Dockerfiles declare Node 24.22.1; official December 9 security release fixes the 24.x line at 24.24.0. High findings include CVE-2026-143941 and CVE-2026-143943. Deployed patch unknown. | Recommend same-major 24.24.0 maintenance; assess Node 26 separately, never infer major-migration approval. |
| dependencies | Nine nonhistorical tracked locks queried through npm advisory bulk API using package/version metadata only. Critical/high advisories returned. Raw ranges, URLs, resolved versions and input hashes in the linked JSON. | Review per-occurrence applicability and dev/runtime reachability, then compatible fixes. No install/scripts or product remediation in this milestone. |
| frameworks_native | API/Cloud Nest 11.1.24, Prisma 5.22.0, bcrypt 6.0.0; API wrtc 0.10.0. Web/Landing React 19.2.3 and Vite 7.3.7. Browser Electron 44.9.3; legacy RBAC Nest 10.4.22. | Verify native binaries and old Prisma support before any major migration. Latest Prisma documentation does not establish Prisma 5 compatibility. |
| build_images | API node:24.22.1-slim, Cloud bookworm, web builders alpine and floating nginx:alpine. API Dockerfile uses npm install and downloads a model without a pinned checksum. | Assess deterministic installation and image/model pinning. Built/deployed digest and OS packages remain UNVERIFIED; no build/Docker execution. |
| data_engines | Prisma PostgreSQL declaration, pg 8.21.0 and Qdrant client are source evidence, not server-version evidence. | Obtain approved provider metadata for actual engine versions, then compare vendor support/minor floors. No DB connection or migration. |
| cryptography | Vendor-secret source uses AES-256-GCM with legacy CBC read compatibility. nginx enables upstream certificate verification and fixes the TLS peer name. | Key lifecycle, JWT signatures, DB/external-provider TLS and both-peer hybrid support remain incompletely reviewed. No PQC claim or risk acceptance; complete one boundary inventory before security clearance. |

## Compatibility recommendation

Preferred immediate target: Node 24.24.0, retaining existing major constraints and moving builder/runtime together. Nest 11 needs modern Node; native wrtc and Prisma/OpenSSL still need version-specific compatibility assessment and separately authorized production acceptance. Node 26.15.0 is a major proposal only: evaluate framework, ORM/native binaries, dependencies and host images first. Rollback uses reviewed prior source/image evidence; never silently roll back to a vulnerable runtime or administer a provider. No runtime migration was performed.

Manifests without locks (autobrowse variants, installer, launcher, Vosk helpers), alternate deployment manifests, OS packages and downloaded binaries are not cleared by the lock review. Historical snapshots were excluded. Deployed versions and exploitability remain unverified.

## Primary evidence consulted on 2026-12-09

- [Dependency review, nine lock hashes and advisory ranges](../phdk/upgrades/2026-12-09/dependency-review.json).
- [Node security release](https://nodejs.org/en/blog/vulnerability/december-2026-security-releases).
- [Node support schedule](https://github.com/nodejs/Release).
- [Prisma requirements](https://docs.prisma.io/docs/orm/reference/system-requirements) and [Prisma 5 upgrade](https://www.prisma.io/docs/guides/upgrade-prisma-orm/v5).
- [PostgreSQL support policy](https://www.postgresql.org/support/versioning/) and [current releases](https://www.postgresql.org/docs/current/release.html).
- npm registry advisory bulk endpoint; returned advisory URLs are retained in the JSON.

## Preservation and scoped commitments

UPG-1 canonical sync: verified locally. UPG-2 bounded review: performed, partial coverage and findings disclosed. UPG-3 PR/main publication: pending. UPG-4 central registry: pending. Final delivery receipt reconciles these after publication. Older product missions remain inactive.

39 unrelated modified/untracked files were preserved by SHA-256. Native owner text outside markers is byte-identical. Private backup, original dirty-path list and hashes: `C:/Users/tboar/.codex/phdk-keledon-20261209-backup`. All previously modified manifest-owned files were replaced, with their exact list retained in `replaced-paths.json` beside dependency evidence. Other worktrees remain untouched.

Product stays 5.9.2; PHDK 5.0.0 is the independently versioned standards release. No application security fix or acceptance is claimed. Refreshed PHDK_UPGRADE step 9d introduces an explicit boundary before optional Auto Force.
