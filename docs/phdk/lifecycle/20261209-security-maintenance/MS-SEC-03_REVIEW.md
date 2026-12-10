# Authorized toolchain modernization — 2026-12-10

Source 2bb63ceb45f0b24515984e8fd0f4803cd6d46aa8; coordinated product5.9.5, PHDK5.0.0. Owner scope extension: `si, autorizado`, followed by `termina phdk auto force`. This replaces only the previous prohibition on named packaging/RBAC/AutoBrowse major migrations. Plan v2 is controlling. Node major, provider/DB/key operations, installer publication, local application tests/build/lint and UAT remain excluded.

## Implemented migration and API review

- Browser and separate installer now pin electron-builder26.18.1. Reviewed scoped npm overrides select tar8.1.7, node-gyp13.2.0, asar4.3.4, universal3.0.6 and minimatch11.0.12. The upstream parent still declares older ranges; these are explicit owner-authorized downstream migrations, not upstream compatibility certification. `app-builder-lib` uses promise-based tar create/extract with file/cwd/prefix/portable/strip options, retained in tar8; it does not use the removed callback/stream form at these call sites. The rebuild worker uses node-gyp's factory, parseArgv, commands and todo interface, retained in13.2.0. Asar consumers use statFile/extractFile and package functions; these names/signatures remain. Node24.24.0 satisfies the new engine floors and supports require(ESM); no runtime or packaging execution was performed. Native ABI selection remains with Electron/rebuild, not host Node substitution. NSIS/Squirrel outputs and hooks retained; Forge labels now derive from package version.
- Legacy RBAC moved Nest10 to11.2.12, CLI11.0.24, config4.0.4 and Swagger11.4.8. Its modules use ordinary providers/controllers; no changed module-cycle, middleware wildcard or lifecycle-order customization was found. Express5 query parsing is explicitly kept extended to preserve existing nested-filter input. Duplicate bootstrap was removed, leaving one listener. Unused uuid9 and its types removed after source import search. Maintained inquirer editor replaces external-editor3/tmp0.0.33 in the resolved CLI graph. Jest30.5.2 and ts-jest29.4.15 are peer-compatible; TypeScript5.9.3 satisfies the Jest30 floor. No legacy matcher/deep-Jest import source or custom sequencer exists in this package. CLI13-era glob and coverage glob were migrated to14.0.9 after checking their sync/named-promise APIs; test-exclude's Minimatch use is preserved on11.
- Both AutoBrowse services moved Fastify4 to5.12.8 with new lockfiles and an explicit playwright-core dependency already imported by source. Existing full request handling uses no removed schema shorthand, custom logger, positional listen or redirect signatures. Startup now launches the executor inside the existing async start function, avoiding top-level await in NodeNext/CommonJS. CommonJS is deliberately retained: Runtime imports the pre-existing generated executor.js. No generated executor artifacts were removed or rewritten and no browser was launched.

## Verification

Fresh scoped advisory metadata: migration-advisories.json. Installer222, RBAC549 and each AutoBrowse82 package-name sets returned no advisories. Browser384 returned one moderate glob advisory covering its legacy7.2.3 branch. No Critical/High returned in these five migrated graphs. This is registry coverage, not exploitability or software certification. API/Cloud/Agent and other unchanged graphs retain the prior review, with known moderate findings and external/native/image unknowns.

The Browser residual chain is electron-winstaller/temp0.9.4/rimraf2.6.3/glob7.2.3. temp calls rimraf's callback API with maxBusyTries; modern rimraf exports a different interface, so overriding it blindly would break cleanup. Current electron-winstaller5.4.4 still includes temp. The remaining advisory is moderate; this run does not accept that risk or call it fixed. A future upstream replacement or reviewed temp/cleanup adapter requires its own implementation and permitted packaging verification; no installer is released here. This does not undo the delivered tar8/node-gyp13 migration. Keep this finding visible in security backlog.

PASS: all migrated lock roots match manifest dependencies/devDependencies/engines/versions; registry origins are npm HTTPS; resolved target versions inspected; source diff/whitespace reviewed; Forge syntax parsed without executing it; PHDK158 mappings coherent; documentation index coherent. Local Node22.23.2/npm10.9.8 only generated registry metadata with package-lock-only/ignore-scripts/no-audit/no-fund. npm engine warnings are disclosed; no Node24 execution compatibility is claimed. Fresh Browser/RBAC locks were resolved in isolated metadata directories to remove stale npm nested override entries, then root-validated before adoption. No lifecycle scripts or application tests/build/lint/typecheck ran. No new test framework added: RBAC's existing test toolchain was upgraded, not executed.

## Six-category checkpoint

| Category | Current result |
|---|---|
| runtime | Node24.24.0 target retained; Node26 proposal remains outside the named approval. Actual built/deployed runtimes unverified. |
| dependencies | Five migrated graphs freshly evaluated; former high tar/tmp findings absent; one Browser moderate glob finding retained. Other graphs unchanged except coordinated version fields. |
| frameworks_native | Nest11/Fastify5/packaging APIs assessed above; native binary/installer compatibility UNVERIFIED, no release performed. |
| build_images | No image/build command changes; previous floating OS/model provenance gaps unchanged and not concealed. |
| data_engines | No DB/provider change; prior PostgreSQL/Qdrant/Speaches image declarations remain observations, exact running revisions unverified. |
| cryptography | No new cryptographic code/protocol/peer change. Existing28-boundary inventory and23 unknown asymmetric boundaries retained; artifact dependency migration does not prove TLS/PQC negotiation. |

STANDARDS_SYNC=CURRENT. STACK_REVIEW_COVERAGE=PARTIAL across the whole product; migrated source/API compatibility review complete within static scope. STACK_SECURITY_STATUS=GAPS_FOUND. Authorized source milestone may finish independently; whole-product security certification is not claimed. UAT NOT RUN. Provider readback/acceptance are separate.

## SEO / AEO / design

No UI redesign, public content, schema or routing changes: design NOT_APPLICABLE; SEO and AEO/GEO unchanged-source preservation review complete. No ranking, crawl, model-visibility or browser metrics claimed.

## Rollback and remaining boundaries

Revert this milestone's source/locks to eee21f75844ae6277e2de0cdcf39837af9bf9251 and use the previous immutable artifact in an independently authorized release. No schema or data migration is included. Do not infer that merely reverting to old vulnerable dependencies is security remediation. Provider recovery, key/data migration, runtime acceptance and installer signing/publication remain outside current authority. No additional owner permission is needed to publish the reviewed source through normal PR/main.

Primary research: https://www.npmjs.com/package/tar?activeTab=readme ; https://github.com/nodejs/node-gyp/releases ; https://docs.nestjs.com/v11/migration-guide ; https://fastify.dev/docs/latest/Guides/Migration-Guide-V5/ ; https://jestjs.io/docs/upgrading-to-jest30 ; exact version metadata/tarball source read from registry.npmjs.org for app-builder-lib26.18.1, rebuild4.2.1, asar4.3.4, universal3.0.6, node-gyp13.2.0, test-exclude7.0.2 and temp0.9.4. These artifacts were inspected as text, not executed.
