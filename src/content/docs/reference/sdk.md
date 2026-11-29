---
title: "SDK"
---

### Memory

For memory, see **[docs.membase.com](https://docs.membase.com)** — one memory across ChatGPT,
Claude and your own agents, with containers, documents, REST and MCP. It is a separate product
with its own packages, accounts and billing.

### AIP

| SDK | Link | Language |
|-----|------|----------|
| Go | [github.com/unibaseio/aip-go-sdk](https://github.com/unibaseio/aip-go-sdk) | Go |
| Python | [github.com/unibaseio/unibase-aip-sdk](https://github.com/unibaseio/unibase-aip-sdk) (`aip_sdk`) | Python |

**Install:**
```bash
go get github.com/unibaseio/aip-go-sdk
# Python:
pip install git+https://github.com/unibaseio/unibase-aip-sdk.git
```

### Unibase DA

| SDK | Link | Language |
|-----|------|----------|
| Go | [github.com/unibaseio/unibase-da-sdk](https://github.com/unibaseio/unibase-da-sdk) | Go |

**Usage:**
```bash
git clone https://github.com/unibaseio/unibase-da-sdk.git
cd unibase-da-sdk
export CHAIN_TYPE=base-sepolia
cd example/upload && go build && ./upload --path=./file --sk=<secret_key>
```

### Unibase Pay

Unibase Pay is HTTP API-based. No SDK required.

* **Base URL**: `https://api.x402.unibase.com/v2`
* **Protocol**: [x402.org](https://x402.org)
