-- Manual diagnostic only. Bind $1 to one authorized team as text.
-- Confirm public.vendors and the teamId index before use. Never run at startup.
BEGIN READ ONLY;
SET LOCAL statement_timeout = '5000ms';
SET LOCAL lock_timeout = '1000ms';
SET LOCAL idle_in_transaction_session_timeout = '30000ms';
WITH bounded AS MATERIALIZED (
    SELECT username, password, "apiKey"
    FROM public.vendors
    WHERE "teamId" = $1::text AND length($1::text) > 0
    LIMIT 501
), totals AS (
    SELECT count(*) AS n FROM bounded
), classified AS (
    SELECT CASE
        WHEN secret IS NULL OR secret = '' THEN 'empty'
        WHEN octet_length(secret) > 16384 THEN 'oversized_unknown'
        WHEN secret COLLATE "C" ~ '^keledon:vendor:storage:v1:[A-Za-z0-9_-]{16}:[A-Za-z0-9_-]{21}[AQgw]:[A-Za-z0-9_-]{2,}$'
             AND length(split_part(secret, ':', 7)) % 4 <> 1 THEN 'gcm_shape'
        WHEN secret LIKE 'keledon:%' THEN 'reserved_unknown'
        WHEN secret COLLATE "C" ~ '^[0-9A-Fa-f]{32}:([0-9A-Fa-f]{32})+$' THEN 'cbc_candidate'
        ELSE 'unclassified'
    END AS kind
    FROM bounded CROSS JOIN totals
    CROSS JOIN LATERAL (VALUES (username), (password), ("apiKey")) AS fields(secret)
    WHERE totals.n <= 500
)
SELECT CASE WHEN n = 501 THEN 'limit_exceeded'
            WHEN n = 0 THEN 'no_visible_rows'
            ELSE 'visible_rows_only' END AS coverage,
       CASE WHEN n BETWEEN 1 AND 500 THEN n END AS visible_vendors,
       kind, count(kind) AS field_count
FROM totals LEFT JOIN classified ON true
GROUP BY n, kind;
ROLLBACK;
