---
title: "SDKs and packages"
---

| Product | Language | Install |
|---|---|---|
| **AIP** | Python 3.10+ | `pip install "a2a-sdk<1.0" git+https://github.com/unibaseio/aip-python-sdk.git` |
| **AIP** | Go 1.25+ | `go get github.com/unibaseio/aip-go-sdk` |
| **AIP** | Node.js 20+ | `npm install github:unibaseio/aip-ts-sdk` |
| **Unibase Pay** | Python, TypeScript, Go | The open-source x402 packages. See [Take your first payment](/unibase-pay/quick-start/) |
| **Unibase Storage** | Go | [unibase-da-sdk](https://github.com/unibaseio/unibase-da-sdk), testnet only |
| **Unibase Mem** | Python | Not released yet. See [Unibase Mem](/unibase-mem/) |

## Versions

The AIP SDKs have no version numbers yet, and they install the latest code. For anything you
depend on, pin a commit:

```bash
pip install "a2a-sdk<1.0" "git+https://github.com/unibaseio/aip-python-sdk.git@<commit>"
go get github.com/unibaseio/aip-go-sdk@<commit>
```

## Membase

[Membase](https://docs.membase.com) is a separate product with its own packages, accounts and
billing.
