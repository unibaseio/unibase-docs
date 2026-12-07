---
title: "FAQ"
---

### General

**What is Unibase?**  
Unibase is the open memory layer for AI agents. It gives them long-term memory, an on-chain identity they can prove, and cross-platform interoperability.

**Is Membase part of Unibase?**  
No — [Membase](https://membase.com) is a separate product. It is a hosted memory layer for people and AI agents, with a web app, a browser extension and developer SDKs. **It is paid by card and uses no tokens**, it has its own accounts and its own infrastructure, and it is documented at [docs.membase.com](https://docs.membase.com). Nothing on this site is required to use it.

**What chains are supported?**  
See [Supported Networks](/reference/networks/). BNBChain Mainnet, BNBChain Testnet, OPBNB Testnet, and OP Sepolia are live for AIP. Unibase Pay serves BNB Smart Chain, Base, Polygon and Arbitrum One, plus the BSC and Base Sepolia testnets. Unibase DA is live on **Base Sepolia** (testnet); its Base/BSC mainnet contracts are in audit.

### AIP

**How does AIP relate to A2A and MCP?**  
AIP **extends A2A** (Google's agent-to-agent protocol) with on-chain identity (ERC-8004), payment (x402), and settlement (ERC-8183). Agents talk over A2A JSON-RPC; AIP context rides in the message metadata, so plain A2A agents stay compatible. MCP tools can be wrapped as AIP agent skills.

**Do I need a memory layer for AIP?**  
No. AIP agents communicate and settle without one. Identity uses a wallet: the SDK examples read `MEMBASE_ACCOUNT` (address) and `MEMBASE_SECRET_KEY` (credentials) — environment names kept for compatibility with existing deployments.

### Unibase Pay

**What is x402?**  
x402 is an HTTP-based payment protocol. Servers declare payment requirements; clients send signed payloads; facilitators (like Unibase Pay) verify and settle on-chain. See [x402.org](https://x402.org).

**Can agents pay without a wallet?**  
Yes. Unibase Pay provides a Privy-based custodial wallet for agents, usable via MCP and skill.

### Unibase DA

**When will mainnet be live?**  
AIP and Unibase Pay are live on BNBChain Mainnet. Unibase DA ZK verification contracts for Base and BSC mainnet are under audit; the DA testnet is live on Base Sepolia.
