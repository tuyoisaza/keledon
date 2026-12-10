# Session 03 — Node 26 and Google hybrid TLS source review

PHDK 5.1.0; candidate product 5.10.0. Cumulative goal remains PARTIALLY_DELIVERED. SEC-01 and SEC-03 retain their delivered source; SEC-02 is not removed, and SEC-04 is explicitly added by the owner's Node migration answer. Baseline continuity commit is c2cc9fc9 (full SHA retained in delivery evidence). Source publication is pending at this checkpoint.

## Node check

41 runtime declaration/lock/image files changed in isolated f6d396fe. All tracked nonhistorical package hosts now declare >=26.15.0 <27; 12 locks inspected, 11 have corresponding manifests; zero declared dependency engine conflicts. Native installation/runtime compatibility remains unverified, especially Prisma5.22 and WebRTC0.10. Node Docker tags use explicit 26.15.0; Debian Bookworm retained, alternate App Engine descriptors use documented nodejs26. No host Node installation, Electron ABI migration or binary publication. Product metadata is separately 5.10.0. Root VERSION.txt is a historical launcher version and was not relabeled.

## Post-quantum check

One real boundary is implemented: both LLMService Google paths call the native strict hybrid transport. TLS1.3 only, X25519MLKEM768 only, default hostname/CA validation and explicit rejectUnauthorized, fixed peer, resource allowlist, header credentials, no redirect/retry/classical fallback, bounded deadline and body. Google capability source and exact scope are in the versioned ADR. Native TLS is reused, not a custom cryptosystem. No remote requests were made by this implementation work. 1 PQC_IMPLEMENTED, 0 PQC_VERIFIED, 22 UNVERIFIED, 5 asymmetric-transition NOT_APPLICABLE. This does not certify the product or PQ signatures.

## Six-category coverage

| Category | Current source result | Remaining work/evidence |
|---|---|---|
| runtime | Node26.15.0 approved/implemented; Electron44.12.2 independent; Vosk Python3.11 images inspected | Actual deployed binaries/native interoperability unverified |
| dependencies | Twelve current lock metadata graphs reviewed; dependency versions unchanged since fresh 5.1 upgrade advisory query. No High/Critical candidate returned there; five unique moderate candidates remain | glob/minimatch major remediation assessment/decision remains; Browser temp/rimraf callback compatibility prevents blind modern glob override; unpinned Python graph still incomplete |
| frameworks_native | Nest11, Fastify5, Prisma5.22, bcrypt6, WebRTC0.10, Electron44 and frontend build graphs retained | Native/prebuilt supplier matrices do not establish Node26 acceptance; do not infer incompatibility from absent matrix row |
| build_images | Node images updated with OS family preserved; API PHDK metadata5.1 fixed; existing nginx/Python/model fetch audited | Floating nginx/Python, OS digests and Vosk model checksum provenance remain unresolved; no Docker or download execution |
| data_engines | Prior authenticated sanitized provider metadata identifies PostgreSQL18, floating Qdrant and Speaches0.9 RC image declarations | Actual patch/digest/TLS/backup chain requires scoped provider evidence; no DB or secret access performed |
| cryptography | Single 28-boundary inventory updated; Google supported path implemented; existing AES256GCM validation retained | Other peer capabilities, TLS hops, signatures and backup/key custody remain unknown; legacy secret compatibility still needs a key/data migration decision |

STANDARDS_SYNC=CURRENT 5.1.0; STACK_REVIEW_COVERAGE=PARTIAL; STACK_SECURITY_STATUS=GAPS_FOUND. None of the unknown peers is assigned a fabricated exception or NO_COMPATIBLE_CHANGE conclusion. Researching Google demonstrated why an earlier all-unknown inventory was not completion.

## Permitted checks and publication controls

SESSION_03_STATIC.json records source parsing and engine/lock metadata only, not application tests/typechecking. Both transport files are byte-identical; the runtime paths are wired, not an unused helper. Inventory consistency and documentation audit PASS; scoped git diff whitespace check PASS. No local application tests, builds or lint. UAT NOT RUN; Prep/UAT/Fix DEFERRED — OWNER OPT-IN.

Assistant source review checked TLS peer binding/cert validation, no fallback, timeout/size failure handling, error redaction, model path restriction, safety-result rejection, preserved tenant credential selection/AI budget control, and response compatibility. No public UI/markup/routes changed: SEO/AEO applicability reviewed as source preservation only. API start.sh already runs migrations and empty-database seeds; this PR adds no migration, seeder or startup change, and no provider command is invoked. Automatic deployment behavior remains external and unverified.

Restriction reconciliation: owner no-local-tests/build/lint is permanent until owner changes it; explicit-only UAT/provider/key/spending boundaries remain. Previous major prohibition is superseded only for named owner-approved Node migration and earlier packaging/RBAC/AutoBrowse. Old custom completed status was an assistant interpretation, corrected rather than preserved as owner scope reduction. PR/main publication is authorized; real hooks/security controls remain effective.

## Remaining priority and retrospective

Publish this coherent source milestone before expanding to dependency majors or provider changes. Next source work is to finish moderate transitive dependency and build provenance assessments, propose scoped incompatible changes where necessary, and obtain missing peer evidence without probing production. Whole-goal closure remains pending. Do not label the next action NONE.

Lesson: a published source milestone does not close cumulative security commitments. Preserve owner choices in state and distinguish the implemented TLS profile from observed negotiated protection. Reuse signal: native per-peer transport pattern is local only; no module export or cross-project rollout authorized.
