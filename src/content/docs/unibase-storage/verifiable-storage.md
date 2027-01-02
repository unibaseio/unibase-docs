---
title: "Verifiable storage"
description: "What you can check about stored data, and what you cannot."
---

With ordinary storage, you trust the provider to return the right file. With Unibase Storage, you can check it yourself.

## What you can check

* **The file is the one that was stored.** Its name comes from its content.
* **Nodes have submitted proofs for their shards.** The design lets anyone check these proofs and challenge a bad one. Challenges are not active on the testnet right now.

## What it does not show

* **That the content is true.** A stored file can contain a false statement.
* **Who wrote it.** Use a signed log in [Unibase Mem](/unibase-mem/verify/) for that.
* **That it will be available forever.** Too many lost nodes make a file impossible to rebuild. On testnet, data may also be reset.
* **That it is private.** Encrypt private data before you upload it.

## When it is worth using

Use it when someone other than you will need the data later and has reason to check it: a delivery record between two companies, a dataset behind a published result, or evidence for a dispute.

If you only need to keep your own files, ordinary cloud storage is simpler.
