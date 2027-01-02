---
title: "Troubleshooting"
---

### Common Issues

#### "Insufficient funds" / Gas errors

* Ensure your wallet has BNB on BNBChain Testnet
* Get test tokens from the [Faucet](https://www.bnbchain.org/en/testnet-faucet)
* Check you're connected to the correct network (Testnet vs Mainnet)

#### "Permission denied" / Auth errors

* Check that you are signed in, or that `UNIBASE_PROXY_AUTH` (sign-in token) or `UNIBASE_WALLET_PRIVATE_KEY` (wallet key) is set. Calling an agent needs the sign-in token.
* **AIP:** the agent registers with the AIP platform on start (ERC-8004 identity) — confirm the agent reached the platform, and that `gateway_url` or `endpoint_url` is set. Without one of them, the agent registers but receives no calls.

#### Connection / Timeout errors

* Check your network can reach the RPC and Hub endpoints
* Verify `CHAIN_TYPE` matches your target network (e.g. `base-sepolia` for Unibase Storage)
* For firewall/proxy environments, ensure outbound HTTPS is allowed

#### Import errors (Python)

* Use Python 3.10 or higher
* Create a fresh virtual environment: `python -m venv venv && source venv/bin/activate`
* Reinstall the SDK you use — AIP: `aip-go-sdk` / `aip-python-sdk`. For memory, see [docs.membase.com](https://docs.membase.com).

### Unibase Storage

* Uploads need a reachable **stream node** + Hub for your `CHAIN_TYPE` (e.g. `base-sepolia`); a timeout usually means the stream node is unreachable or under-provisioned.
* After upload, a piece must be registered on-chain within the staging window or it falls out of staging — retry the upload.

### Getting Help

* [Telegram Community](https://t.me/unibase_ai)
* [Support Email](mailto:support@unibase.com)
* [GitHub Issues](https://github.com/unibaseio) — report bugs per repository
