
# Cardano Token Risk Analysis Bot (Telegram)

A Telegram bot for quick due diligence on **Cardano native tokens**: tokenomics, holder concentration, DEX liquidity, minting policy status, and a **transparent risk score** with explanations.  
**Open source (MIT)** · **Self-hosted** · **Read-only** (no keys, on-chain data only)

---

## ✨ Features
- Input `policy ID` / `asset ID` → get:
  - Supply & **minting policy lock/unlock** status
  - Holder distribution: top 1/5/10, concentration heuristics
  - Basic DEX liquidity info (if available)
  - Recent on-chain activity (mint/burn/large transfers)
  - **Risk score** (Low/Medium/High or 0–100) with rationale
- Friendly Telegram commands: `/scan`, `/score`, `/holders`, `/liquidity`, `/help`
- Modular architecture for new rules/data sources
- Choose your data source: self-hosted node/db-sync, or Blockfrost/Koios

---

## 🚀 Quick start (demo without secrets)
```bash
git clone https://github.com/your-org/cardano-token-risk-bot.git
cd cardano-token-risk-bot
npm install
npm run demo
```

Expected output:
```
Token Report
• Supply: 1,000,000
• Policy: Unlocked
• Holders: 253 (Top1 42.1%)
• Liquidity: LP small on DEX (est. $8,000)
• Risk: High (score 90/100)
```

---

## ▶️ Run the Telegram bot (optional)
1. Copy `.env.example` → `.env`, fill `TELEGRAM_BOT_TOKEN` (from BotFather).  
2. (Optional) add `BLOCKFROST_PROJECT_ID` or db-sync/Ogmios URLs for live data.  
3. Start the bot:
   ```bash
   npm run dev
   ```
4. In Telegram, message your bot:  
   `/scan <policy_or_asset_id>`

> Without API keys, the bot returns **mock data** for demonstration purposes.

---

## ⚙️ Configuration (`.env`)
```env
TELEGRAM_BOT_TOKEN=123456:abcdef...
BLOCKFROST_PROJECT_ID=your_blockfrost_key
KOIOS_URL=https://api.koios.rest/api/v1
CARDANO_DB_SYNC_URL=postgres://user:pass@host:5432/db
OGMIOS_URL=http://localhost:1337
CACHE_TTL_SECONDS=300
REDIS_URL=redis://localhost:6379
LOG_LEVEL=info
```

---

## 🧱 Architecture (overview)
- `bot/` – Telegram handlers, message formatting
- `core/` – rules & risk engine, data normalization
- `datasources/` – adapters (db-sync/Ogmios/Blockfrost/Koios/DEX)
- `cache/` – cache layer (placeholder)
- `observability/` – logging (minimal)

Flow: **Telegram** → `bot` → `core` (calls `datasources`) → compute risk → formatted response → **Telegram**.

Diagram: see `docs/screenshots/architecture.png`

---

## 🧮 Risk scoring (TL;DR)
- **Policy:** lock/unlock, timelock/conditions  
- **Distribution:** % top 1/5/10, holder count, concentration  
- **Liquidity:** basic LP/TVL, ownership dispersion, lock signals  
- **Activity:** mint/burn, whale flows, abnormal volume  
- **Aggregate:** weighted scoring → **Low/Med/High** or **0–100** with explanations  
> Disclaimer: Not investment advice. Users are responsible for their decisions.

---

## 🗺️ Roadmap (4 phases / 6 months)
1. **Research & Prototype**  
2. **Core MVP**  
3. **Closed Beta & Risk v2**  
4. **Public Release**

---

## 🤝 Contributing
PRs/issues welcome!

---

## 📄 License
MIT © Your
