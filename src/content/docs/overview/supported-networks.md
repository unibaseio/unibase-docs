---
title: "Supported Networks"
---

> **Naming:** "BNB Chain" and "BSC" refer to the same network; we use **BNB Chain** in prose and **BSC + chain ID** in technical contexts.

### AIP

AIP runs on **Base and BSC** (mainnet and testnet). Default registration chain is BSC Testnet (97).

| Network | Chain ID | Status | Explorer |
|---------|----------|--------|----------|
| BNB Chain (BSC) Mainnet | 56 | ✅ Live | [bscscan.com](https://bscscan.com/) |
| BNB Chain (BSC) Testnet | 97 | ✅ Live | [testnet.bscscan.com](https://testnet.bscscan.com/) |
| Base Mainnet | 8453 | ✅ Live | [basescan.org](https://basescan.org/) |
| Base Sepolia | 84532 | ✅ Live | [sepolia.basescan.org](https://sepolia.basescan.org/) |

### Unibase Pay

| Network | Chain ID | Status | API |
|---------|----------|--------|-----|
| BNB Smart Chain | 56 | ✅ Live | [api.x402.unibase.com/v2](https://api.x402.unibase.com/v2) |
| BSC Testnet | 97 | ✅ Live | [api.x402.unibase.com/v2](https://api.x402.unibase.com/v2) |
| Base | 8453 | ✅ Live | [api.x402.unibase.com/v2](https://api.x402.unibase.com/v2) |
| Base Sepolia | 84532 | ✅ Live | [api.x402.unibase.com/v2](https://api.x402.unibase.com/v2) |
| Ethereum | 1 | ✅ Live | [api.x402.unibase.com/v2](https://api.x402.unibase.com/v2) |
| Sepolia | 11155111 | ✅ Live | [api.x402.unibase.com/v2](https://api.x402.unibase.com/v2) |

One endpoint serves all of them; the network is selected per request via its
CAIP-2 id (`eip155:<chainId>`). `GET /v2/supported` is the authoritative list.

### Unibase Storage

| Network | Chain ID | Status | Notes |
|---------|----------|--------|-------|
| Base Sepolia | 84532 | ✅ Live (testnet) | Current deployment (`CHAIN_TYPE=base-sepolia`) |

> Mainnet has no date yet. It does **not** deploy on BSC, which is used by Pay and AIP.

### Getting Tokens

* **Mainnet**: Use BNB on BNBChain Mainnet for production. [bscscan.com](https://bscscan.com/)
* **Testnet Faucet**: [https://www.bnbchain.org/en/testnet-faucet](https://www.bnbchain.org/en/testnet-faucet)
* Ensure your wallet has BNB for gas before running agents.
