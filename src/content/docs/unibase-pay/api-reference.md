---
title: "API Reference"
---

The Unibase Pay facilitator implements the [x402](https://x402.org) verify/settle
interface. A resource server declares a price, the client signs a payment
payload, and the facilitator checks it and settles it on-chain.

### Base URL

```
https://api.x402.unibase.com/v2
```

The bare base URL returns 404 — it is a prefix you append an endpoint to.

> **V1 is no longer served.** `https://api.x402.unibase.com/v1` returns 404 on
> every path. Migrate to V2; the `exact` scheme behaves the same.

### Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/verify` | Check a payment payload without settling it |
| POST | `/settle` | Settle a payment on-chain |
| GET | `/supported` | Scheme and network pairs this facilitator serves |
| GET | `/health` | Returns `{"status": "ok"}` when the service is up |

`/verify` and `/settle` are POST only — a GET returns 405. To check that
the service is up, use `GET /health`.

### GET /supported

Returns every scheme/network pair the facilitator accepts. This is the
authoritative list — prefer reading it at runtime over hardcoding the table
below.

```bash
curl https://api.x402.unibase.com/v2/supported
```

```json
{
  "kinds": [
    { "x402Version": 2, "scheme": "exact", "network": "eip155:56" },
    {
      "x402Version": 2,
      "scheme": "upto",
      "network": "eip155:56",
      "extra": { "facilitatorAddress": "0x2cFf062a030f148853aA1c8c12d680B9860Ef041" }
    },
    { "x402Version": 2, "scheme": "batch-settlement", "network": "eip155:56" }
  ]
}
```

Networks use [CAIP-2](https://chainagnostic.org/CAIPs/caip-2) identifiers
(`eip155:<chainId>`).

### POST /verify and POST /settle

Both take the same envelope:

```json
{
  "paymentPayload": {
    "x402Version": 2,
    "resource": { "url": "https://api.example.com/report" },
    "accepted": {
      "scheme": "exact",
      "network": "eip155:56",
      "asset": "0x…",
      "amount": "1000000",
      "payTo": "0x…",
      "maxTimeoutSeconds": 60
    },
    "payload": { }
  },
  "paymentRequirements": {
    "scheme": "exact",
    "network": "eip155:56",
    "asset": "0x…",
    "amount": "1000000",
    "payTo": "0x…",
    "maxTimeoutSeconds": 60
  }
}
```

`accepted` is the price the client agreed to, copied from your 402 response.
`amount` is a string in the token's smallest unit. V1 called this field
`maxAmountRequired`, which V2 does not read.

Note that `x402Version` belongs **inside** `paymentPayload`; a top-level
`x402Version` is ignored and the request fails version detection. The
facilitator routes on the `scheme` and `network` pair in `accepted`, so both must appear in
`GET /supported`. See [x402.org](https://x402.org) for the payload field
specification.

Errors come back as `{"error": "<code>: <detail>"}` with HTTP 400. The detail is
specific enough to debug against — an unroutable pair, for example, lists every
registered `scheme@network`.

### Supported Networks

Each network below exposes all three schemes.

| Network | CAIP-2 | Chain ID |
|---------|--------|----------|
| BNB Smart Chain | `eip155:56` | 56 |
| BSC Testnet | `eip155:97` | 97 |
| Base | `eip155:8453` | 8453 |
| Base Sepolia | `eip155:84532` | 84532 |
| Ethereum | `eip155:1` | 1 |
| Sepolia | `eip155:11155111` | 11155111 |

### Payment Schemes

| Scheme | Since | What it does |
|--------|-------|--------------|
| `exact` | V1 | Charge a fixed, known amount. The server declares a price, the client signs for exactly that amount. |
| `upto` | V2 | Authorize a ceiling, settle actual usage. For metered billing — per-token LLM calls, per-second compute — where the final price is unknown when the request starts. |
| `batch-settlement` | V2 | Aggregate many micropayments into one on-chain transaction. Gas is paid once instead of per call, which is what makes sub-cent agent-to-agent payments economical. |

The `upto` scheme advertises the facilitator address that holds the
authorization in `extra.facilitatorAddress`:

```
0x2cFf062a030f148853aA1c8c12d680B9860Ef041
```

### Assets

* **EIP-3009 tokens**, such as USDC on Base and Ethereum. The payer only signs.
* **Other ERC-20 tokens**, such as UB, through Permit2. The payer approves the token on-chain
  once, then only signs. Add `"extra": {"assetTransferMethod": "permit2"}` to the payment
  requirements.

[Charge in USDC or UB](/unibase-pay/tokens/) has the token addresses and code.

These contracts have the same address on BNB Smart Chain, Base and Ethereum:

| Contract | Address |
|---|---|
| Permit2, which the payer approves | `0x000000000022D473030F116dDEE9F6B43aC78BA3` |
| x402 proxy for `exact` | `0x402085c248EeA27D92E8b30b2C58ed07f9E20001` |
| x402 proxy for `upto` | `0x4020A4f3b7b90ccA423B9fabCc0CE57C6C240002` |
