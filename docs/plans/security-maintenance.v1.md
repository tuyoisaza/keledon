---
doc_id: security-maintenance
version: v1
status: superseded
created_at: 2026-12-09
updated_at: 2026-12-09
authority: owner-request
---
# KELEDON compatible security maintenance

Current owner affirmative Auto Force request follows the bounded maintenance proposal. Baseline main b84f68dd, product 5.9.2, PHDK 5.0.0 canonical 1dc48ec. PROJECT_INTENT, PROJECT_BRIEF, PRD, FEATURES and traceability reviewed against API/Cloud/Web/Browser manifests and security source. Preserve Windows interaction authority, tenant denial, write-only secrets and existing UI. Historical four-front/MVP work is not resumed.

## Milestones and commitments
- MS-SEC-01: patched supported Node 24 and compatible dependency fixes across active/legacy repository packages, without major migration. Users gain a maintained dependency/runtime baseline. PATCH version at delivery; acceptance not claimed. Permit static lock/engine/source checks and registry advisory metadata only. Re-audit resolved locks, review full diff, PR/merge/remote readback. Initial estimate 16 human hours.
- MS-SEC-02: complete six-category source assessment and one crypto boundary inventory; implement demonstrated compatible repository-owned gaps, record concrete out-of-scope major/provider/key proposals and remaining external evidence; integrated Check/SEO/AEO applicability and publication. Initial estimate 16 human hours.

One milestone WIP. Total 32 human hours / 4 days, medium-low confidence. No UI change planned: Design NOT_APPLICABLE. SEO/AEO source preservation review applies; no content or routing changes planned. Runtime acceptance UAT NOT RUN, explicit-only. Existing installer publication, backups and material tenant architecture remain excluded.

## Controls and architecture
Owner policy prohibits local application tests/build/lint; no new servers, Docker, databases, scans/probes, providers, secrets, spend or major migrations. Branch/PR/main delivery authorized by current request. Preserve auth, tenant checks, certificate validation and key formats. Assess API startup/autodeploy before publication; do not add migrations. Existing source and dependencies are ADAPT/REUSE; PHDK catalog specifications do not justify a new module or framework. Current multi-tenant threat tier provisionally high (internet-facing tenant secrets and business data); no new isolation/risk acceptance decision is invented.

## Traceability
[Run](../phdk/lifecycle/20261209-security-maintenance/AUTO_STATE.json) · [Upgrade review](../evidence/phdk-upgrade-security-review.v1.md) · [Current task](../../TASK.md).
