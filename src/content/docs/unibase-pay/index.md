---
title: "Unibase Pay"
---

x402 payment facilitator for agent commerce — agents discover, pay, and access resources autonomously. **Verify** and **settle** payments via API; **Privy** for agent custodial wallets. It runs on BNB Smart Chain, Base and Ethereum.

:::note[Where it fits]
Unibase Pay settles payments per request. A payment's transaction ID is planned as part of the result in a [task record](/unibase-mem/task-records/) and is not connected yet. See [How it fits together](/overview/architecture/).
:::

### 30-Second Example

```bash
curl https://api.x402.unibase.com/v2/supported
# Endpoints: POST /verify, POST /settle, GET /supported
```

### Why Unibase Pay

| Feature | Benefit |
|---------|---------|
| **x402 V2** | Verify, settle, monitor; payment gating; micropayments |
| **EIP-3009 and Permit2** | With USDC on Base and Ethereum, the payer only signs. UB and other ERC-20 tokens need one on-chain approval first |
| **Privy Wallet** | A custodial wallet for an agent, approved once by its owner |
| **Networks** | BNB Smart Chain, Base and Ethereum, plus their testnets |
| **Three schemes** | `exact` fixed amounts, `upto` metered billing, `batch-settlement` aggregated micropayments |

### Flow

1. **Server** declares payment for a route (x402)
2. **Client** sends signed payment payload
3. **Unibase Pay** verifies and settles on-chain

### Next Steps

* [Take your first payment](/unibase-pay/quick-start/)
* [Charge in USDC or UB](/unibase-pay/tokens/)
* [Agent wallet](/unibase-pay/privy-wallet/)
* [API Reference](/unibase-pay/api-reference/)

### Resources

* [API V2](https://api.x402.unibase.com/v2) · [x402 Protocol](https://x402.org)
