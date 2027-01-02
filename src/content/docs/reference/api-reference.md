---
title: "API Overview"
---

Where the programmable surface of each module lives. Most integration is through the **SDKs** — the HTTP endpoints below are the low-level surface for direct calls and tooling.

| Module | Primary interface | Reference |
|--------|-------------------|-----------|
| **AIP** | Python, Go and TypeScript SDKs, or HTTP | [SDK](/reference/sdk/) · [AIP API Reference](/aip/api-reference/) |
| **Unibase Pay** | HTTP API (x402) — see below | [Pay API Reference](/unibase-pay/api-reference/) |
| **Unibase Storage** | Go SDK + Hub HTTP — see below | [SDK](/reference/sdk/) · [Storage docs](/unibase-storage/) |

### Unibase Pay (x402)

Base URL: `https://api.x402.unibase.com/v2`. V1 is no longer served — every
path under `/v1` returns 404.

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/verify` | Check a payment payload without settling it |
| POST | `/settle` | Settle a payment on-chain |
| GET | `/supported` | Scheme and network pairs served |
| GET | `/health` | Returns `{"status": "ok"}` when the service is up |

`/verify` and `/settle` are POST only.

See the [Unibase Pay API Reference](/unibase-pay/api-reference/) for request/response details.

### Memory Hub (HTTP)

The Hub is a wallet-scoped key-value store. The SDK wraps these; call them directly only for tooling or debugging.

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/upload` | POST | Store a value (`{owner, bucket, id, message}`) |
| `/api/download` | GET · POST | Fetch a value (`{owner, id}`) |
| `/api/conversation` | POST | List/get records under a prefix |

Base URL: `https://hub.membase.com` (mainnet) · `https://testnet.hub.membase.com` (testnet)

### Interactive API explorer (Swagger)

A Swagger UI for the Hub/SDK endpoints may be available at a development endpoint.

> ⚠️ The development Swagger URL is **not a stable endpoint** — its address can change and access may be restricted. For dependable integration use the SDKs and the documented endpoints above. Ask the team for the current Swagger URL if you need the interactive explorer.
