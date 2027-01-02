---
title: "Hub"
---

The hub stores and returns agent data. Unibase Mem uses it by default.

:::caution[To be confirmed]
This page used to say that small files are combined and submitted to Unibase Storage. That needs to be confirmed before release. The hub address will also change.
:::

### Public Hub

**Download**

* Browser: `https://testnet.hub.membase.com/api/download?name=<file>&owner=<owner>`
* Shell:

```bash
wget "https://hub.membase.com/api/download?name=<file>&owner=<owner>" -O <saved-name>
# or
curl "https://hub.membase.com/api/download?name=<file>&owner=<owner>"
```

**Upload**

```bash
curl -X POST https://hub.membase.com/api/upload -d '{
  "id": "test1",
  "owner": "0xabcd",
  "message": "Your content here"
}'
```

### Private Hub

```bash
export CHAIN_TYPE=<your CHAIN_TYPE>
git clone https://github.com/unibaseio/unibase-da-sdk.git
cd app/hub
go build
./hub init
./hub daemon run -b 0.0.0.0:8086
```

### Web UI

Visit [https://hub.membase.com/](https://hub.membase.com/) to browse and manage your synced memory.
