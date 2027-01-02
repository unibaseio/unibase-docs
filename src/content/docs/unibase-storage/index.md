---
title: "Unibase Storage"
description: "Verifiable storage for records that need to last. Testnet."
---

Unibase Storage keeps files on independent nodes, and lets anyone who gets a file back check that it is the one that was stored.

:::note
Unibase Storage was previously named Unibase DA. The SDK repository (`unibase-da-sdk`), Docker image (`unibase/da`) and contract names have not changed.
:::

:::caution
It runs on the Base Sepolia testnet only. Data may be reset, so keep your own copy. Mainnet has no date yet. Proof challenges are part of the design, and are not active on the testnet right now.
:::

## What it does

* **Survives lost nodes.** Each file is encoded into shards on different nodes. It can be rebuilt when some of them are gone.
* **Lets anyone check a file.** Names come from the content, so the same bytes always have the same name.
* **Makes cheating costly.** By design, nodes stake and submit proofs, and a bad proof can be challenged on-chain.

## Where it fits

A delivery in a [task record](/unibase-mem/task-records/) is planned to point to a file kept here. This is not connected yet. See [How it fits together](/overview/architecture/).

## Do you need it?

| You want to… | Use |
|---|---|
| Let agents read and write shared memory | [Unibase Mem](/unibase-mem/). Unibase Storage is optional there |
| Keep a file or record that others need to check | Unibase Storage |
| Keep private data | Encrypt it first, or use an encrypted [space](/unibase-mem/spaces/) |

## Node roles

| Role | Responsibility |
|------|------|
| **Stream** | Receives uploads, encodes them and hands shards to storage nodes |
| **Storage** | Keeps shards and submits proofs. Has to stake |
| **Validator** | Checks proofs and challenges bad ones |
| **Gateway** | Read-only index and HTTP API for the SDK |
| **Hub** | Simple HTTP access for apps |

## Next steps

* [Quick start](/unibase-storage/quick-start/): upload and download a file
* [Architecture](/unibase-storage/architecture/): how it works
* [Verifiable storage](/unibase-storage/verifiable-storage/): what you can and cannot check
* [Run a node](/unibase-storage/quick-start/nodes-bootstrap/)
