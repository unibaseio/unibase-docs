---
title: "Unibase Storage Quick Start"
---

### 1. Clone & Build

```bash
git clone https://github.com/unibaseio/unibase-da-sdk.git
cd unibase-da-sdk
```

### 2. Upload File

```bash
export CHAIN_TYPE=base-sepolia
cd example/upload
go build
./upload --path=./your-file --sk=<secret_key>
```

### 3. Download File

```bash
cd example/download
go build
./download --name=<file_name> --path=./save-dir --sk=<secret_key>
```

### Supported network

Base Sepolia (`base-sepolia`), a testnet. Mainnet has no date yet.

### Next Steps

* [Nodes Bootstrap](/unibase-storage/quick-start/nodes-bootstrap/) — Run Stream, Storage, or Validator nodes
* [Nodes Operations](/unibase-storage/quick-start/nodes-operations/)
