---
doc_id: pqc-google-transport
version: v1
status: active
created_at: 2026-12-10
updated_at: 2026-12-10
authority: owner-request
---
# Google API hybrid TLS transport

Decision: apply native TLS 1.3 X25519MLKEM768 to the actual API/Cloud Google text-generation boundary. Google's 2026-08-11 roadmap documents hybrid ML-KEM support at *.googleapis.com; this includes the fixed generativelanguage.googleapis.com peer. That is supplier capability evidence, not KELEDON negotiation evidence. Node 24/26 with OpenSSL 3.5 supports the standardized group. Authentication still uses the ordinary certificate chain; no PQ signature claim.

ADAPT existing LLM provider contract and native node:https. The legacy @google/generative-ai 0.24.1 SDK's public RequestOptions has no per-client fetch/agent injection. Use its documented generateContent REST protocol for this existing nonstreaming text-only call rather than patch global TLS/fetch or undocumented SDK internals. PHDK reusable catalog provides no accepted transport package for this boundary; no private module receipt/export. Both independent API/Cloud build roots carry identical small transport source.

The implementation fixes the host and validates model resource syntax, retains tenant credential lookup and existing AI budget/authority path, sends the key in a header, bounds duration to 30 seconds and response to 4 MiB. It preserves system/user content and token accounting, rejects provider safety/nontext failures and excludes thought parts. MAX_TOKENS maps to length; explicit temperature zero now remains zero. No redirects, fallback groups, pooled sessions, hidden retries, provider requests during development or credential/body logging. Certificate and hostname verification remain native and enabled. A peer/runtime incompatibility fails closed rather than retrying classical TLS. Existing trusted CA configuration is retained; no custom root or key introduced.

Scope: only API/Cloud Google text generation. OpenAI, Anthropic, database, media, OAuth, browser-edge, origin, artifacts and signatures retain separate inventory entries. Public documents found for OpenAI mTLS describe certificate authentication, not PQ key exchange, so they do not establish support. Cloudflare capability is not evidence that KELEDON uses Cloudflare. No environment flag silently weakens the profile.

Rollback: revert the isolated transport change through normal source review if necessary; any classical compatibility exception needs owner, demonstrated evidence, review date and remediation. Do not perform error-triggered downgrade. Native interoperability and exact negotiated group remain UNVERIFIED until authorized production evidence exists. UAT NOT RUN.

Sources reviewed 2026-12-10:
- https://cloud.google.com/blog/products/identity-security/pqc-in-plaintext-google-clouds-post-quantum-cryptography-roadmap
- https://aistudio.google.com/api-reference/generate-content
- https://docs.openssl.org/3.5/man3/SSL_CTX_set1_curves/
- https://nodejs.org/en/blog/release/v26.15.0
- services/api/node_modules/@google/generative-ai/dist/index.js (request and response semantics only; not executed)
