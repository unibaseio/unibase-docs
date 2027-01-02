---
title: "Architecture"
description: "How a file is stored, read back and checked on the testnet."
---

This page describes the testnet as it runs today. Details may change before mainnet.

## How data is organized

| Level | What it is |
|-------|-----------|
| **File** | What you upload |
| **Piece** | A slice of a file, up to about 1 GB |
| **Replica** | One encoded shard of a piece, kept by one storage node |

A piece is encoded with an `N/K` policy. It becomes `N` shards, and any `K` of them can rebuild it. The network supports 6/4, 14/7, 32/16 and 64/32. With 6/4, a piece survives the loss of two nodes.

Pieces and replicas are named after their content. If the bytes change, the name no longer matches.

## Store a file

```
file ─▶ split into pieces ─▶ encode into shards ─▶ stream node
     ─▶ storage nodes take their shards ─▶ registered on-chain
```

You get a receipt with the names of the pieces and shards.

## Read a file

```
find the shards ─▶ fetch any K of them ─▶ rebuild ─▶ original file
```

## How nodes are checked

1. Storage nodes submit proofs that they still hold their shards.
2. Validators check the proofs off-chain.
3. A validator that finds a missing or bad proof opens a challenge on-chain.
4. The node has a limited time to answer. If it fails, it loses stake.

One honest validator is enough to raise a challenge, but at least one has to be watching. Challenges are not active on the testnet right now.

## Networks

| Network | `CHAIN_TYPE` | Status |
|---------|--------------|--------|
| Base Sepolia | `base-sepolia` | Testnet |

Mainnet has no date yet.
