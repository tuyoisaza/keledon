---
doc_id: security-maintenance
version: v3
status: active
created_at: 2026-12-10
updated_at: 2026-12-10
authority: owner-request
---
# Cumulative security maintenance

This plan restores the complete v1 commitments and appends the v2 owner-approved extension; neither supersession nor publication removed the unfinished security assessment. Current owner resumed Auto Force after PHDK 5.1 upgrade and separately approved Node 26. No historical MVP mission resumes.

| Milestone | Commitment | State and delivery | Human baseline |
|---|---|---|---|
| MS-SEC-01 | SEC-01 compatible runtime/dependency patches | Complete; PR302 | 16h |
| MS-SEC-02 | SEC-02 six-category assessment, crypto inventory, supported remediation, Check/delivery | Active; prior source PR303, assessment still partial | 16h original |
| MS-SEC-03 | SEC-03 packaging/RBAC/AutoBrowse extension | Complete; PR305 | 24h added |
| MS-SEC-04 | SEC-04 approved Node 26.15.0 migration | Pending isolated commit and delivery | 8h added |

WIP is one coherent security source milestone, MS-SEC-02 with dependent approved runtime change MS-SEC-04 delivered in the same reviewed PR. Preserve all original IDs; AUTO_STATE records additive owner decisions. No custom reduced-scope completion label. Original baseline 32h/4 days retained; prior extension +24h/3 days retained; Node +8h/1 day. Current remaining assessment/remediation/publication estimate 16-32h (2-4 focused human days), low confidence due unknown external support. This is not an AI runtime estimate or acceptance claim.

Implement Google API native hybrid TLS using documented supplier support; update immutable API PHDK metadata. Apply Node26 declared engines/locks/images and supported alternate App Engine descriptors; preserve Debian bookworm. No implicit Prisma/WebRTC/Electron major, DB/schema/key change or provider operation. Review other moderate dependencies and build provenance for demonstrated compatible maintenance; retain exact unresolved requirements.

Static source/JSON/lock/diff and PHDK structural validation only under owner policy. No local application tests/build/lint. UAT Prep/UAT/Fix DEFERRED — OWNER OPT-IN; UAT NOT RUN. Source publication via branch/PR/main readback; production version may be UNVERIFIED. Outstanding provider capability/key decisions do not disappear when source merges.

Design NOT_APPLICABLE: no UI. SEO/AEO: unchanged public markup/routes, review preservation only. Reuse native maintained TLS, existing provider authority and budget controls. No new module publication, infrastructure or spending. Node rollback is independent source commit; Google strict transport rollback must retain explicit risk/exception handling.
