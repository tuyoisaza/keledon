---
doc_id: node26-assessment
version: v1
status: active
created_at: 2026-12-10
updated_at: 2026-12-10
authority: owner-request
---
# Node 26 migration decision

Source baseline 5f2261a1d2a66e36999f3be4ca8471930043e449. Declared Node 24.24.0; built/deployed version UNVERIFIED. Preferred target Node 26.15.0 LTS, security release, OpenSSL 3.5.10. Official index and release page disagree on publication day (December 7 versus 9); both identify this version, checked December 10.

## Compatibility assessment

- API/Cloud Nest 11 and modern Fastify 5 require Node 20 or later; installed engine lower bounds allow 26. Frontend/build and packaging engine constraints must be updated coherently with locks, .node-version, Docker and existing CI declarations.
- Prisma 5.22 declares Node >=16.13 and uses a native engine. This historical lower bound is not a Node 26 support certification. Keep Debian bookworm and matching OpenSSL packages in both API stages; Node 26 unqualified slim defaults to trixie, an avoidable simultaneous OS migration.
- @roamhq/wrtc 0.10 uses N-API 3 with platform prebuilt packages. Upstream tested matrix lists Node 20/22, not 26 (nor current 24). ABI stability supports a migration hypothesis, not a runtime PASS. bcrypt 6 is N-API based; installation remains platform-specific.
- Electron 44.12.2 bundles its own Node/Chromium. Upgrade build-host declarations only; no Electron binary/runtime change or installer publication follows.
- Existing production Docker builds can consume Node 26 bookworm/alpine variants; no local build or provider settings change is authorized. Alternate App Engine runtime availability is separate and cannot be assumed from Docker support.

## Proposed decision

Recommend migrating repository-owned Node hosts to 26.15.0 through the existing PR/main path, retaining bookworm for Debian images and existing Alpine family where applicable. Do not upgrade Prisma, Electron or WebRTC majors implicitly. Risk: native prebuilt/Prisma compatibility and production build behavior remain unverified under the owner's no-local-runtime policy. Permitted validation: source/engine/lock consistency and remote publication; production functional acceptance only through separately requested scoped UAT.

Rollback: revert the isolated Node migration commit to the prior Node 24.24.0 declarations/locks/images through a normal PR; no data/schema/key migration is involved. Provider redeployment/recovery operations require their own authorization. This recommendation is not approval. Node 24 already has native hybrid TLS capability; PQC source work can proceed independently.

Sources inspected 2026-12-10:
- https://nodejs.org/dist/index.json
- https://nodejs.org/en/blog/release/v26.15.0
- https://raw.githubusercontent.com/nodejs/docker-node/main/versions.json
- https://github.com/WonderInventions/node-webrtc (N-API 3, tested Node 20/22)
- services/api/package-lock.json; services/api/node_modules/@prisma/client/package.json; services/api/node_modules/bcrypt/README.md; services/api/Dockerfile.

Owner decision APPROVED: "Sí, migrar a Node 26.15.0 (recomendado)", current-conversation/request_user_input_async/call_cfad224a817745b584e713b420c17fa2/0. Implementation pending separate source commit.

App Engine follow-up: official runtime/release notes confirm nodejs26 GA since 2026-11-23; update existing YAML descriptors without performing a provider deployment. Sources: https://docs.cloud.google.com/appengine/docs/standard/nodejs/runtime and https://docs.cloud.google.com/appengine/docs/standard/nodejs/release-notes.
