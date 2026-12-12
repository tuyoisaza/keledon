---
doc_id: sec02-dependencies
version: v1
status: active
created_at: 2026-12-10
updated_at: 2026-12-10
authority: owner-request
---
# SEC-02 dependency remediation assessment

Current API/Cloud/Agent graphs resolve glob10/13 and minimatch9/10, with five moderate advisory candidates from the registry review. Browser temp0.9.4 uses rimraf2/glob7. Node26 migration is already approved and published; it does not silently authorize another dependency major.

Recommended scope: pin glob14.0.9 for the specific Nest CLI, Jest and test-exclude callers and rimraf5 descendant; pin minimatch11.0.12 for test-exclude. Preserve unrelated minimatch3/5 consumers because their APIs differ and current advisory ranges do not identify them. Do not change application framework, Prisma, media, Electron or packaging versions. Limit overrides by ancestor, never force all glob majors globally.

Static compatibility evidence: official registry tarballs read as text, not executed, on2026-12-10. glob14.0.9 still exposes CommonJS glob, sync and glob.sync and Promise calls used by Nest CLI11.0.24, Jest30 and test-exclude; minimatch11 retains named minimatch used by test-exclude. Engine floors permit Node26.15.0. rimraf5 uses modern glob APIs; its actual adapter passes absolute/withFileTypes/signal options supported by glob14. No build/test compatibility PASS is claimed.

For Browser temp0.9.4, a blind glob14 override under rimraf2 would break the callback API. Replace only temp's cleanup dependency with a project-owned tiny adapter to native fs.rm/fs.rmSync preserving callback/sync signatures, force/recursive behavior and maxBusyTries-to-maxRetries mapping. Use literal paths (no wildcard expansion), retain temp file generation/tracking and existing installer maker. Vendor no unrelated package code and execute no file cleanup in this session. Packaging binary publication remains excluded.

Impact: changes transitive major packages and packaging cleanup implementation. Verification: lock metadata/resolution, audited package call-site source, syntax/static review and advisory metadata only. Native/runtime/package acceptance remains NOT RUN by owner instruction. Rollback: isolated source/manifest/lock commit through main; no schema, secrets, provider or persistent-data change.

Sources: https://registry.npmjs.org/glob/14.0.9 ; https://registry.npmjs.org/minimatch/11.0.12 ; https://registry.npmjs.org/temp/0.9.4 ; https://registry.npmjs.org/rimraf/5.0.10 ; https://registry.npmjs.org/@nestjs/cli/11.0.24 ; https://github.com/bruce/node-temp ; existing twelve lockfiles. Downloaded source-text snapshots retained outside the repository; only evidence metadata is published.

Owner choice: APPROVED in this conversation on 2026-12-10: "Sí, aplicar estas correcciones (recomendado)" in response to the exact scoped glob14/minimatch11/temp-adapter proposal. No framework, Prisma, Electron or provider change is authorized by this answer.
