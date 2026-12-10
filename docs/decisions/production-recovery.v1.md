---
doc_id: production-recovery
version: v1
status: active
created_at: 2026-12-10
updated_at: 2026-12-10
authority: owner-request
---
# Production recovery proposal — not executed

Source milestone PR308 is merged, version5.10.0, Node26.15.0. One bounded GET to each known /health/version endpoint returned403. Authenticated Railway recent deployment lists (two records per service) show REMOVED builds from old source0d3d5905; describe-service instead reports older FAILED latestDeployment fields. These inconsistent metadata views do not establish a current build or explain the cause. No current source deployment is demonstrated.

Existing production targets: project ccc268b2-a167-4452-9932-ecc93d39e272, environment6bc7210b-8af9-410d-8400-ab23828d289c, API9329a257-3614-4d8c-9e39-9eeb147d87ee, Web293aa6eb-dd92-40fd-82da-e5ca21e851cb. Both source configs reference tuyoisaza/keledon main; API root/services/api, Web root/. No staged changes. API UI metadata says RAILPACK while services/api/railway.toml declares DOCKERFILE; effective precedence must be checked in the new build. Web uses services/web/Dockerfile and has an existing /app/data volume. No volume or database operation is proposed.

Recommended scope, requiring explicit provider approval: build and deploy the current main source on these two existing services using the existing authenticated path; reconcile only the API's Dockerfile/config path if the provider ignores repository configuration; preserve domains, variables, volumes, replicas and resource limits. Do not use redeploy of the old build as a way to install Node26. Diagnose only resulting build errors in this repository. No new service, paid plan, scaling, key rotation, DB migration file or UAT. Existing usage-based service costs can resume; no amount is assumed approved by source Auto.

The API's existing start.sh runs Prisma migrate deploy and empty-database seeds; source comparison with the last observed deployment confirms no changes to migrations/startup/seed files. Restoring this service still executes that existing startup behavior. No direct database operation or synthetic fixture provisioning is proposed. Do not claim a healthy data service without evidence.

Verification after authorization: inspect provider build/deploy state and one bounded version GET matching actual source/version, without browser journeys or acceptance calls. Rollback uses only an actually available verified prior build; the currently listed builds are removed, so rollback availability is UNVERIFIED, not promised. If no supported recovery is available, report the concrete failure and preserve source. UAT stays a separate opt-in.

Source: authenticated list_deployments and describe_service, 2026-12-10; sanitized evidence in session03 closeout. Reference: https://docs.railway.com/deployments/github-autodeploys describes disabled/missing-permission possibilities, not a proven cause here.

## Owner decision

Manual recovery DECLINED in the current conversation: "olo push to main, railway es autodeploy". Delivery is only through main. No connect/redeploy/configuration call is authorized or executed. Source is published in PR308; state proof PR309. The declared autodeploy arrangement is not evidence of an observed deployment. This declines only manual provider recovery, not the remaining security assessment.
