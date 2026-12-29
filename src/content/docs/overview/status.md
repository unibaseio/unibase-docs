---
title: "Status & Maturity"
---

What you can rely on today, per module. For chain IDs and explorers see [Supported Networks](/overview/supported-networks/).

**Legend** — 🟢 **Live** (usable now) · 🧪 **Testnet** (testnet only) · 🗺️ **Roadmap** (planned)

| Module | Status | Live on | Interface | Notes |
|--------|--------|---------|-----------|-------|
| **AIP** | 🟢 Live | Base + BNB Chain (BSC), mainnet + testnet | Python SDK (`unibase-aip-sdk`), Go SDK (`aip-go-sdk`) | ERC-8004 identity; x402 + ERC-8183 settlement. Endpoint: `api.aip.unibase.com`. |
| **Unibase Pay** | 🟢 Live | BNB Chain, Base + BSC/Base testnets | HTTP API (x402) | `api.x402.unibase.com/v2`. Schemes: `exact`, `upto`, `batch-settlement`. EIP-3009 / Permit2 gasless transfers. V1 retired. |
| **Unibase DA** | 🧪 Testnet | Base Sepolia (testnet) | Go SDK + Hub | Mainnet has no date yet. Do not rely on testnet data persistence. |
| **Governance** | 🧪 Early deployment | Ethereum mainnet + Base Sepolia (staking) | Snapshot, `cast` / Governor contracts | Snapshot signaling live; Tally front-end pending. Deployer still holds Timelock admin and no Guardian is seated — not production governance yet. |

### Stability notes

* **SDK versioning** — SDKs install from the `main` branch (HEAD). For reproducible/production builds, pin to a commit (and to a release tag once published). See [SDK](/reference/sdk/).
* **Testnet vs mainnet** — develop on testnet first; testnet state (especially Unibase DA) may be reset and is not durability-guaranteed.
* **Unibase DA mainnet** — DA is testnet-only (Base Sepolia). Mainnet has no date yet.
* **Breaking changes** — pre-1.0 SDKs may change between commits; watch each repo's releases/CHANGELOG.

> This page reflects the current public state. For specifics, each module's section is the source of truth; if something here disagrees with a module page, the module page wins.
