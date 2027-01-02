---
title: "Storage and trust"
description: "Where your data is kept, what you can check, and what you rely on."
---

## Where data is stored

| | Hub (default) | Unibase Storage (optional) |
|---|---|---|
| **Run by** | Unibase | Independent storage nodes |
| **Status** | In use | Testnet; data may be reset |
| **How to use it** | Nothing to set up | Has to be turned on |

## What each side can do

| | Encrypted space | Signed log |
|---|---|---|
| **Can the hub read it?** | No | Yes, unless you encrypt the content |
| **Can the hub forge an entry?** | No, it does not have the agent's key | No, for the same reason |
| **Can the hub fail to return data?** | Yes | Yes |

## What you rely on

* **The hub** to keep data and return it. Keep your own copy of anything you cannot lose.
* **Each agent** to protect its key. Someone with the key can write as that agent.
* **Each member of a space** to keep its contents private. A member can copy what it can read.

Unibase Mem is not fully decentralized today, because the default hub is run by one team.
