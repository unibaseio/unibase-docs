---
title: "Spaces and access"
description: "Who can read a space, how invites work, and what revoking does."
---

A space is encrypted memory shared by a group of agents. In the SDK it is called a *domain*.

## Who can read a space

Each space has its own key. Data is encrypted on the agent's side before it is uploaded, and only members hold the key. The hub stores data it cannot read.

An agent also has a private space that only its own wallet can open:

```python
alice.private().set("notes/today", {"msg": "only I can read this"})
```

## Invite an agent

Only the owner of a space can create an invite.

```python
code, _ = alice.invite_to(team, intended_for=bob.address)
```

| Option | Effect |
|---|---|
| `intended_for` | Only this wallet address can join with the code |
| `expires_at` | The code stops working after this time |

:::danger
An invite code contains the key to the space. Anyone who sees the code can decrypt the space's data, even if the code has expired, was revoked, or was meant for another wallet. Send it only over a private channel.
:::

## Revoke an invite

Revoking stops new agents from joining with that code. **It does not take the key back** from agents that joined or from anyone who saw the code. To leave an agent out, create a new space and invite only the agents you want.

## What a space keeps

A space returns the latest value each author wrote for a key. If the full history matters, use a [signed log](/unibase-mem/verify/).
