
# Architecture

Flow: Telegram → Bot → Core (rules & normalization) → Data Sources → Risk Score → Telegram

- Bot: Telegraf handlers to parse commands and format responses.
- Core: Risk engine combines factors and returns score with explainability.
- Data: self-hosted (db-sync/Ogmios) or public (Blockfrost/Koios) + DEX APIs.
- Cache: TTL to keep p95 ≤ 5–6s; fallback/backoff when upstream slow.
- Observability: logs now; metrics in M3.
- Security/Privacy: read-only, no PII, no keys.

Targets (SLO): p95 ≤ 5s (M3), ≥ 20 req/min sustained, availability ≥ 99.5% (M4).
