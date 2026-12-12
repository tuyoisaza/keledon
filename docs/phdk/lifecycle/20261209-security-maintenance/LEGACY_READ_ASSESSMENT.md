# SEC-02 vendor credential retirement assessment | 2026-12-12

DIAGNOSTIC_BLOCKED. The owner limited this run to main publication. No database connection, query, data change or production test occurred. This assessment covers source 309e04a6 on main 2c3cc380.

Both Prisma Vendor models map to vendors with an indexed teamId. The API and Cloud writers now encrypt new literals directly. Device pairing still reads persisted secrets and Browser may hold older cached values. The legacy decoder tries CBC with a configured or historical development key and otherwise returns the original string. CBC padding cannot authenticate the secret or identify the correct key. Do not automatically re-encrypt ambiguous values.

## Scoped evidence

scripts/security/vendor-format-counts.sql is a manual template outside the migration and startup paths. With separate scope, confirm the intended environment, physical schema, indexed tenant predicate, complete authorized visibility and existing audited private read-only access. Bind one approved team through a parameterized client. Execute the statements separately on one connection. Roll back also on failure, close the client and verify tunnel cleanup. Never print parameters, identifiers, field contents or keys.

The query counts three fields per visible vendor. Reconcile their sum with three times the visible count. A 501st row suppresses classification. Stop on overflow, timeout, incomplete visibility, no rows or a failed reconciliation. Do not extrapolate a tenant result to others. GCM shape checks do not authenticate tags. CBC candidates can be ordinary strings. Reserved, oversized or ambiguous values require controlled recovery.

## Decision and rollback

Recommend retaining readers until every relevant tenant and offline client is accounted for. Before any separately approved cutover, confirm restorable backups and key custody, validate authenticated reads in the approved environment and have owners replace ambiguous credentials through existing encrypted writes. Refresh paired clients before disabling legacy pairing. Never use a successful padding check as migration proof. Revert the reader change if compatibility fails and preserve recovery keys through retention. No risk acceptance or permission for key or data operations follows from this report.
