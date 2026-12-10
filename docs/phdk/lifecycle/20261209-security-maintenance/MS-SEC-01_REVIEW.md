# MS-SEC-01 source/security review

Scope: same-major Node 24.24.0 and compatible dependency maintenance. All five product packages/locks and Browser widget are 5.9.3. Host Node22/npm10 only ran metadata resolution, never application code. npm commands used --package-lock-only --ignore-scripts; no installation, tests/build/lint/typecheck, UAT or provider writes.

Nine lockfiles reviewed against npm registry metadata. API/Cloud high/critical runtime advisories removed; Web/Landing/Runtime bulk results empty. Agent/API/Cloud retain moderate glob/minimatch tooling findings. Browser tar7 and legacy RBAC tmp0.0 retain high findings requiring incompatible upstream changes. No security clearance or risk acceptance: this is an independently useful compatible-fix milestone, not final goal delivery, installer packaging or legacy service deployment. Windows installer publication remains explicitly excluded. No major direct dependency changed; transitive majors changed only via maintained parents within declared constraints, with complete dependency diff retained in Git.

Initial review: https://nodejs.org/en/blog/vulnerability/december-2026-security-releases ; https://nodejs.org/en/blog/release/v24.24.0 ; npm advisory IDs/ranges and exact hashes in dependency-review-after.json. Node24.24.0 includes OpenSSL3.5.10. The Node26 migration recommendation remains assessment-only; no approval for runtime major, database/provider/key changes or major packaging migration.

Remaining major proposals: tar8 via a compatible upstream electron-builder/node-gyp release or explicitly approved adapter migration (current builder26.18.1 still declares tar7); tmp0.2.6+ through updated external-editor rather than silently overriding pre-1.0 API; legacy Nest10/file-type/uuid modernization and glob/minimatch toolchain migration. Research and authorization decisions remain in MS-SEC-02. No exploitability test or acceptance was performed.

Autodeploy/source boundary: existing API start.sh migrates/seeds when empty; no migration/seed/startup source changed. Existing provider readback shows old removed deployments; no deployment recovery authorized. No new provider transition is introduced. Bounded provider facts are configuration/revision evidence only.

Review: old owner restrictions and unrelated modified evidence preserved. No new hooks, Actions, schedules, credentials, routes, auth or tenant changes. Static JSON/lock-root alignment and Git diff checks required. Publication will use normal feature PR/main readback; no force push or skipped hook.
