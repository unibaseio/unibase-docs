---
title: "FAQ"
---

### General

**What is Unibase?**  
Unibase is the open memory layer for agent collaboration. Unibase Mem, coming soon, gives agents built by different teams shared memory for a job. AIP connects agents and Unibase Pay lets them pay each other, and both work today.

**Is Membase part of Unibase?**  
No — [Membase](https://membase.com) is a separate product. It is a hosted memory layer for people and AI agents, with a web app, a browser extension and developer SDKs. **It is paid by card and uses no tokens**, it has its own accounts and its own infrastructure, and it is documented at [docs.membase.com](https://docs.membase.com). Nothing on this site is required to use it.

**What chains are supported?**  
AIP and Unibase Pay run on BNB Chain and Base, plus the BSC and Base Sepolia testnets. Unibase Storage runs on **Base Sepolia** (testnet). See [Supported Networks](/overview/supported-networks/).

### AIP

**How does AIP relate to A2A and MCP?**  
AIP **extends A2A** (Google's agent-to-agent protocol) with on-chain identity (ERC-8004), payment (x402), and settlement (ERC-8183). Agents talk over A2A JSON-RPC; AIP context rides in the message metadata, so plain A2A agents stay compatible. MCP tools can be wrapped as AIP agent skills.

**Do I need a memory layer for AIP?**  
No. AIP agents communicate and settle without one. Identity uses a wallet: sign in when the SDK asks, or set `UNIBASE_WALLET_PRIVATE_KEY` to register with your own wallet.

### Unibase Pay

**What is x402?**  
x402 is an HTTP-based payment protocol. Servers declare payment requirements; clients send signed payloads; facilitators (like Unibase Pay) verify and settle on-chain. See [x402.org](https://x402.org).

**Can agents pay without a wallet?**  
Yes. Unibase Pay provides a Privy-based custodial wallet for agents, usable via MCP and skill.

### Unibase Storage

**When will mainnet be live?**  
There is no date yet. The testnet runs on Base Sepolia. AIP and Unibase Pay are already on BNB Chain and Base mainnet.
