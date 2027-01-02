---
title: "Agent wallet"
---

A wallet for an agent, approved by its owner in a browser. The agent never sees the private
key. It gets a sign-in token and asks the wallet service to act.

The wallet is **custodial**: the key is held through [Privy](https://privy.io), a wallet
provider. Keep only what the agent needs there.

## 1. Sign in

```bash
curl -X POST https://api.pay.unibase.com/v1/init --json true
```

The reply has an `authUrl`. The owner opens it, approves, and copies the token shown on the
page. Then:

```bash
export UNIBASE_PROXY_AUTH="<token>"
```

:::caution
Anyone with this token can spend from the wallet. Keep it out of code, logs and chats.
:::

## 2. Get the address

The wallet is created at the first sign-in.

```bash
curl https://api.pay.unibase.com/v1/wallets/me \
  -H "Authorization: Bearer $UNIBASE_PROXY_AUTH"
```

```json
{ "ethereum": "0x1234...", "solana": "..." }
```

The `ethereum` address is the same on BNB Smart Chain and Base.

## 3. Add money

Send tokens to that address, on the network where the agent will pay. The wallet also needs a
little BNB or ETH, because it pays gas for the transactions it sends.

## 4. Send a payment

`value` is in the smallest unit. This sends 0.001 ETH on Base:

```bash
curl -X POST https://api.pay.unibase.com/v1/wallets/me/rpc \
  -H "Authorization: Bearer $UNIBASE_PROXY_AUTH" \
  -H "Content-Type: application/json" \
  -d '{
    "method": "eth_sendTransaction",
    "caip2": "eip155:8453",
    "params": {
      "transaction": { "to": "0x...", "value": "1000000000000000" }
    }
  }'
```

The reply has the transaction ID in `data.hash`.

If a request fails or times out, look at the wallet's transactions before you send it again.
The first one may have gone through.

## Paying x402 requests

A ready-made way to pay x402 requests from this wallet is not released yet. For now, use a
wallet key the agent holds itself, as in [Take your first payment](/unibase-pay/quick-start/).

## Use it from an AI assistant

The Unibase Pay skill in [unibase-skills](https://github.com/unibaseio/unibase-skills) teaches an assistant to
sign in, check a balance and send a payment.
