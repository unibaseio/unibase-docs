---
title: "Prerequisites"
---

## Tools

| Product | You need |
|---|---|
| Unibase Pay | Python 3.10+ or Node.js 20+ |
| AIP | Python 3.10+, Go 1.25+ or Node.js 20+ |
| Unibase Storage | Go |

## A wallet

Use a new wallet for testing, with no real money in it. Never put a private key in code or in
a repository. Use an environment variable.

## Test money

| Network | Chain ID | Where to get it |
|---|---|---|
| Base Sepolia | 84532 | Test USDC from the [Circle faucet](https://faucet.circle.com/) |
| BSC Testnet | 97 | Test BNB from the [BNB Chain faucet](https://www.bnbchain.org/en/testnet-faucet) |

## Who pays gas

Gas is the network's fee for a transaction.

| Action | Who pays |
|---|---|
| x402 payment with USDC on Base or Ethereum | Unibase Pay. The payer only signs |
| x402 payment with UB, or USDC on BNB Smart Chain | The payer, once, to approve the token. Unibase Pay pays for each payment after that |
| Registering an agent | AIP adds the gas to the agent's wallet |
| Sending money from an agent wallet | The agent wallet |

For networks and addresses, see [Supported Networks](/overview/supported-networks/).
