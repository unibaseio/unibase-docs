---
title: "Unibase Storage Quick Start"
---

Upload and verify data with the Unibase Storage SDK in 5 minutes.

### 1. Clone SDK

```bash
git clone https://github.com/unibaseio/unibase-da-sdk.git
cd unibase-da-sdk
```

### 2. Set Environment

```bash
export CHAIN_TYPE=base-sepolia
```

### 3. Upload a File

```bash
cd example/upload
go build
./upload --path=./your-file --sk=<your-secret-key>
```

### 4. Supported Networks

| Network | `CHAIN_TYPE` | Status |
|---------|-------------|--------|
| Base Sepolia | `base-sepolia` | ✅ Testnet |

Mainnet has no date yet.

---

### Next Steps

* [Full Quick Start](/unibase-storage/quick-start/)
* [Node Operations](/unibase-storage/quick-start/nodes-bootstrap/) — Run Storage, Validator, or Stream nodes
* [Docker](/unibase-storage/quick-start/nodes-bootstrap/docker/)
