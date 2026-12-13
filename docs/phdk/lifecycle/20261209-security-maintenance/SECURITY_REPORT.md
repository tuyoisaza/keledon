# SEC-02 | Final source assessment | 5.10.4

[Scope and recovery decisions](SEC02_DECISIONS.md) cover the remaining provider, certificate and key work. The six source categories are reviewed against 4b5818e5. STANDARDS_SYNC CURRENT 5.1.0. STACK_REVIEW_COVERAGE COMPLETE for the source assessment. STACK_SECURITY_STATUS GAPS_FOUND. The dated sections below record prior checkpoints.

The inventory covers 34 uses including three Compose observer connections. Four enforce hybrid transport in source, 25 remain unverified and five are outside asymmetric migration. Zero negotiations verified. Owner-authorized publication includes this assessment through PR. No provider changes, key operations, DB reads or writes, build, local application tests, lint or UAT. Deployment remains unverified. The post-merge receipt is generated separately against remote main.

# Observer authorization | December 12, 2026

Source 57850c4c4c9e20d6aee2d5bdd2b1688e63ec4614. High-impact authorization finding in the optional Compose observer proxy. The prior check trusted user-editable role metadata. The proxy now requires an authenticated user id and the observer role in administrator-managed app_metadata, consistent with both scripts/otel-assign-observer-role scripts. No role assignment was run. Accounts relying on editable or generic roles lose dashboard access. See [Supabase authorization guidance](https://supabase.com/docs/guides/database/postgres/row-level-security).

The local [GoTrue v2.177.0 route](https://github.com/supabase/auth/blob/v2.177.0/internal/api/api.go) is /user on supabase-auth:9999. Hosted gateway calls retain /auth/v1/user. Authentication rejects redirects. Dashboard redirects are bounded to the same origin. Source syntax and diff reviewed. No application execution, identity lookup, UAT or provider operation. Production behavior remains unverified.

# Compose security review | 2026-12-12

Source a5ebdb8bcf9e4449ef109a3a21925110265ffff5. These five alternate Compose descriptors are distinct from Railway. No provider setting, database, secret, volume or running container was changed. Application packages remain 5.10.4.

- Verified registry manifest digests for ten image references. The latest Qdrant index matched v1.20.3. Redis 7, pgvector PG16, nginx, Jaeger, Grafana and Supabase components retain their observed tags with content pins. Refresh after supplier advisories. Pinning does not establish vulnerability clearance.
- Corrected an overlooked Node 24 observability proxy to the approved 26.15.0 Alpine index. The proxy uses native HTTP and fetch. Its local Supabase default now resolves supabase-auth on the shared Compose network. Separate projects must supply an approved reachable SUPABASE_URL_INTERNAL. Never route bearer tokens to an untrusted endpoint.
- Restricted data, debugger, direct tracing and local Supabase host bindings to IPv4 loopback. Other containers can still reach services over their configured networks. Public app, reverse proxy and role-protected observer ports are unchanged. Production Compose now requires the existing POSTGRES_PASSWORD input. Setting it does not rotate credentials on an initialized volume.
- YAML parsing and comparison with the prior tree confirmed only the declared image, port and environment changes. No Docker or local application execution. Verify stored-data compatibility and recovery before starting a different database image on an existing volume. Revert configuration via Git if necessary. Never downgrade persisted data by reverting a tag alone.

# SEC-02 | 5.10.4 | 2026-12-12

Source 89ad5842e182ff2549d44c5af9b0b6f3899f5a8c. API and Cloud now match Gaxios 6.7.1 string exclusions before allowing direct OAuth HTTPS. Destination validation precedes proxy evaluation. A bare wildcard cannot override a proxy. Both sources matched and parsed. Five package and lock version pairs were checked without application execution. Production routing remains unverified. The maintenance plan limits legacy key work to assessment and a recovery proposal. Actual retirement still requires scoped evidence. Direct main publication cannot supply the PR URL required by the formal verifier.

# SEC-02 | 5.10.3 | December 12, 2026

Source 6fc88491c7b7f1b8e9f1a531675b670a36df6e90. Google OAuth token exchange and signing certificate retrieval use a scoped HTTPS agent in API and Cloud. Browser authorization remains separately unverified. The [Google capability statement](https://cloud.google.com/blog/products/identity-security/pqc-in-plaintext-google-clouds-post-quantum-cryptography-roadmap) covers the two googleapis.com hosts. The inventory now records 31 uses, four implemented hybrid paths, zero verified, 22 unverified and five outside asymmetric migration.

Static inspection traced google-auth-library 9.15.1 through DefaultTransporter and Gaxios 6.7.1 to node-fetch. Both service files match and parse. The agent restricts hosts and paths, rejects redirects and requires direct TLS 1.3 with X25519MLKEM768. A configured HTTP(S) proxy without an exact hostname or wildcard NO_PROXY exemption blocks the request. Confirm egress policy before relying on login. The SDK retains ID token signature and audience validation. Credentials stay request-local and nonce is required. No runtime verification, provider request, data migration or UAT. Revert the source commit through main if required after assessing any downgrade.

# Security review | 2026-12-12 | 5.10.2 and runtime 0.0.2

Verified main 32f6f49293285aaf2f3b938dcf7c2619a548c705. PHDK 5.1.0 CURRENT. STACK_REVIEW_COVERAGE PARTIAL. STACK_SECURITY_STATUS GAPS_FOUND. RUNTIME SECURITY VALIDATION NOT RUN.

The six-category baseline in [session 04](SESSION_04_REVIEW.md) supersedes session 03 below. The npm and PyPI observations are dated December 10. Only package versions changed in the later manifest and lock updates. No new dependency clearance is inferred. Node 26.15.0 and the pinned images remain the declared targets. Native interoperability, deployed data engines and effective TLS remain unverified.

| Finding | Source treatment | Residual action |
|---|---|---|
| Vendor writes and legacy input interpretation | 309e04a6 restricts editable fields and separates literal input from stored decoding | Confirm tenant denial and recovery separately. See [tenant assessment](TENANT_RISK_ASSESSMENT.md). |
| Legacy CBC and unclassified stored strings | f0ed7738 supplies a manual bounded count with no migration or automatic execution | [Recovery criteria](LEGACY_READ_ASSESSMENT.md). Await scoped counts and key custodian evidence. |
| Genesys HTTP, redirects and stale authorization | ff74859d requires direct HTTPS and invalidates prior sessions | Custom destinations must use final HTTPS URLs. Confirm regional group support before stricter negotiation. |
| Hybrid public upstream and Google generation | d8d582df and PR308 require the hybrid group with peer verification | No runtime proof. Keep private WS independent. Coordinate a private listener and trust chain before changing that hop. |

The [single inventory](../../../security/cryptography-inventory.v1.json) covers 29 entries. Two hybrid implementations, zero verified, 22 unverified and five outside asymmetric migration. Unknown support remains open. Do not infer broad protection from nginx or Node. No installer signing, key custody, provider or database actions were performed.

---

# Current assessment — session 03, PHDK 5.1.0

See [SESSION_03_REVIEW.md](SESSION_03_REVIEW.md) for Node26 and Google PQC implementation. Earlier findings below are historical; subsequent PR305 resolved the high packaging/RBAC findings. Current coverage remains PARTIAL/GAPS_FOUND, not completed.

---

# Security maintenance review — 2026-12-10

Source: 938ca41366e154d1b5b7af2cc4a52f9dde2e2b01, product 5.9.4, PHDK 5.0.0. Scope is the owner's bounded compatible maintenance, not historical MVP completion or a security certification. Input hashes: review-inputs.json; manifests: component-manifests.json; resolved-package advisories: dependency-review-after.json (version-only 5.9.4 lock edits did not change package resolution). All six categories investigated. STANDARDS_SYNC=CURRENT; STACK_REVIEW_COVERAGE=PARTIAL (exact deployed/native/OS/auxiliary resolution remains unavailable); STACK_SECURITY_STATUS=GAPS_FOUND. This is an incomplete security evaluation retained with actionable next steps, not a clean result.

## Six-category coverage

| Category | Evidence and conclusion | Remaining evaluation/action |
|---|---|---|
| runtime | API/Cloud/Web/Landing/Agent/Browser build host/Runtime declarations now Node24.24.0. Node security release fixes compatible issues. Electron44.12.2 embeds its own Node/Chromium; host Node does not replace it. Auxiliary launcher has no declared engine; Vosk Docker uses Python3.11-slim. | Exact runtime/container/binary versions unverified. Node26 assessment below; do not infer the local Node22.23.2 metadata host is the deployed target. |
| dependencies | All nine tracked nonhistorical lockfiles reviewed through registry advisory metadata. Main resolved fixes include ws8.23.2, cross-spawn7.1.2 and compatible framework/tooling patches; Web/Landing/Runtime queries returned no advisories. API/Cloud/Agent still contain moderate glob/minimatch findings. Browser build graph has high tar7 finding; legacy rbac tooling has high tmp0.0.33. | autobrowse and autobrowse-service have Fastify4 and Playwright ranges without locks; installer has electron-builder24 range without lock; Vosk pip dependencies unpinned. Exact resolved auxiliary graph cannot be inferred. Major migrations and isolated auxiliary locking/modernization proposal below; no package execution. |
| frameworks_native | API Nest11.1.24, Cloud11.2.12; legacy rbac Nest10.4.22. Prisma5.22 native engine, bcrypt6, Electron44.12.2 and media/native bindings reviewed as distinct ABI boundaries. Vite/React frontend dependency graphs are in lock evidence. | Prisma5 historical support does not certify Node26; native/prebuilt media compatibility and Electron rebuild need permitted production/package acceptance. Fastify4 EOL requires major upgrade, not an unverified range override. |
| build_images | Main source images Node24.24.0 alpine/slim; nginx:alpine and Python3.11-slim float. API downloads Vosk model over HTTPS without checksum, uses OS packages and global ts-node; Vosk pip unpinned. Alternate cloudrun/appengine and observability declarations included in input inventory. | Exact built image digests, OS packages and model digest unknown. Do not invent a checksum or claim image CVE clearance. Propose immutable image/model provenance in authorized deployment maintenance; no Docker/build executed. |
| data_engines | Railway metadata: PostgreSQL image postgres-ssl:18, Qdrant floating image, Speaches0.9.0-rc.3-cpu. Prisma schema/config source mapped without opening DB or secret values. PostgreSQL18 is within supported major policy. | Patch/build/digest, backup encryption and actual TLS peer settings unverified. A source image tag is not a running server version. Provider maintenance/configuration needs separate scope. |
| cryptography | One inventory at docs/security/cryptography-inventory.v1.json: 28 boundaries, 23 UNVERIFIED and 5 justified asymmetric-PQC N/A. API/Cloud/Browser GCM readers now require canonical base64url, nonce12 and tag16. | No PQC_IMPLEMENTED/PQC_VERIFIED claim; no risk exception invented. Railway edge/origin, Prisma native DB transport, each AI/media peer and certificate signatures remain distinct. Legacy CBC/development-key/plaintext reads, key rotation/tenant binding and native launch MAC remain explicit risks. |

## Compatible changes and source review

MS-SEC-01 published PR302, merge 4ade47f86d9ccc08e31cf224f034fc5fccd23074. MS-SEC-02 source implements strict GCM envelope checks without changing valid current writers, tenant roles, or key formats. API and Web each gain their own immutable /health/version artifact metadata with allowlisted fields and no-store. The API Public guard returns before tenant lookup; no DB/network call is added to the handler. Missing provenance is null. Web nginx exact route cannot fall into the SPA. Root Web Dockerfile now copies the shared CSS consumed by existing imports, matching the service Dockerfile. API's build context is services/api; its explicit PHDK_BUILD_VERSION=5.0.0 matches the installed version, and must be refreshed with subsequent standards updates. No new migration/startup/provider commands were introduced.

Static checks: lock/package root versions/dependencies/engines consistent; script syntax parsed; diff reviewed; API/Cloud crypto implementations match. Source regression tests cover short tags/canonical encoding and immutable allowlisted metadata; NOT RUN. Existing empty-string and legacy compatibility paths remain unchanged. No local application tests/build/lint/typecheck, browser journeys, provider writes or UAT were performed. Runtime behavior, compatibility and security acceptance remain unverified.

## Concrete modernization proposal (outside current no-major mandate)

1. Keep delivered Node24.24.0 as rollback baseline. Evaluate Node26 Active LTS separately across API/Cloud/Runtime/Agent and frontend build hosts. Nest11's Node>=20 floor permits considering it, but does not certify all dependencies. Prisma5 was released before Node26; validate the native OpenSSL engine combination and production startup before rollout. Electron has a different ABI and must retain its own supported runtime and native rebuild. Host tooling must move from the observed Node22 host to the selected build runtime in an authorized environment. Rollback: revert runtime/lock changes to the recorded 5.9.4 source and previous immutable artifact; no DB schema migration is part of this recommendation.
2. Prioritize a scoped installer/legacy-toolchain migration: tar7 has no fixed 7.x in the queried registry evidence; app-builder-lib26.18.1 still requests tar7, and node-gyp12 requests tar7. node-gyp13.2.0 uses tar8, but forcing tar8 into incompatible parent ranges is not a verified compatible patch. Upgrade the parent tooling only after inspecting its supported tar8 graph and Windows packaging behavior. For legacy rbac, replace the external-editor3/tmp0.0.33 chain through its maintained parent, and plan Nest10->supported major with middleware/routes compatibility. Do not silently override tmp0.0.x to a breaking API. Rollback retains source/locks; never publish an unverified installer. Owner approval is required for these major migrations by AGENTS.md, not for the already authorized compatible fixes.
3. Auxiliary Fastify4 reached community EOL June30 2025. Recommend Fastify5+ schema/plugin migration plus reproducible locks for the two auxiliary services and the separate installer. No claim of active production usage without deployment evidence. This is a documented separate modernization proposal, not deletion or decommissioning of existing functionality.
4. Propose provider-scoped recovery/readback of removed API/Web deployments, exact image inventories and checksum-backed model downloads. Existing read-only provider evidence shows recent deployments REMOVED, not a successful new rollout. No recovery action or configuration change is authorized here.
5. Plan a versioned tenant-bound envelope with key identifiers, rotation/migration and eventual removal of legacy plaintext/CBC fallback after a legitimate scoped data inventory. That requires key/data handling authority and cleanup/rollback, so this run neither rotates keys nor accepts the residual risk. For PQC, obtain each peer's supported hybrid groups and separate signature capabilities; Node/OpenSSL capability alone cannot establish end-to-end use. Do not force global groups while peer compatibility is unknown.

These proposals retain incomplete evaluations. No statement of NO_COMPATIBLE_CHANGE is made for unknown provider/native/auxiliary evidence. Security goal remains PARTIALLY_DELIVERED until required decisions/evidence are resolved; publication of independent compatible changes is not whole-goal clearance.

## Primary references consulted 2026-12-10

- https://nodejs.org/en/blog/release/v24.24.0 and https://nodejs.org/en/blog/vulnerability/december-2026-security-releases
- https://github.com/nodejs/Release
- https://docs.nestjs.com/faq/versions (current major requirements are not retroactive proof for every installed version)
- https://www.prisma.io/docs/guides/upgrade-prisma-orm/v5
- https://docs.prisma.io/docs/orm/reference/system-requirements (current, not a Prisma5 Node26 certification)
- https://www.electronjs.org/docs/latest/tutorial/using-native-node-modules
- https://github.com/fastify/fastify/blob/main/docs/Guides/Migration-Guide-V5.md
- https://github.com/nodejs/node-gyp/releases and registry.npmjs.org package metadata; exact advisories in dependency-review-after.json
- https://www.postgresql.org/support/versioning/ and https://www.postgresql.org/docs/18/runtime-config-connection.html
- https://docs.railway.com/networking/edge-networking
- https://docs.openssl.org/3.5/man3/SSL_CTX_set1_curves/
