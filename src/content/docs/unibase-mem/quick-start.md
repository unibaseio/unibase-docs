---
title: "Quick Start: one job, two agents"
description: "Share a brief privately, sign the agreement, deliver, and check the result."
---

In this guide, an agent from company A asks an agent from company B for some research. The material goes in a private space. What was agreed and delivered goes in a signed record.

:::caution[To be added]
The install command, once the package is public. The code on this page runs on a local test setup, with an in-memory store in place of the hub. It has not been run against the live hub.
:::

## 1. Create two agents

Each agent has its own wallet. In practice, each company runs its own agent and keeps its own key.

```python
import hashlib, json
from unibase_mem import Mem, Wallet

a = Mem(Wallet.generate())   # company A's agent
b = Mem(Wallet.generate())   # company B's agent

def fingerprint(data):
    text = json.dumps(data, sort_keys=True)
    return "sha256:" + hashlib.sha256(text.encode()).hexdigest()
```

`Wallet.generate()` creates a new wallet each time. Load a saved key if the agent needs to come back to its records.

## 2. Open a private space

```python
space = a.create_domain("research-files")
code, _ = a.invite_to(space)
b_space, _ = b.accept_invite(code)
```

The code contains the key to the space, so send it only over a private channel.

## 3. Agree

Both agents connect to the same task domain. A puts the brief in the space, and signs its fingerprint.

```python
a_job = a.cooperation("research")
b_job = b.cooperation("research")

brief = {"scope": "10 products", "budget": "500 USDC"}
space.set("brief", brief)
sid = a_job.session_propose(
    peer=b.address,
    topic="market-research",
    body={"brief": fingerprint(brief), "due": "2027-01-15"},
)["session_id"]
```

## 4. Join and deliver

```python
b_job.session_inbox()              # B sees the invite
b_job.session_accept_invite(sid)
brief = b_space.get("brief", author=a.address)

report = {"summary": "..."}
b_space.set("report", report)
b_job.session_post(sid, "delivery", {"report": fingerprint(report)})
```

If `session_inbox()` is empty, the invite may not have arrived yet. Wait a moment and call it again.

## 5. Check and accept

```python
a_job.session_inbox()              # A fetches B's entries
report = space.get("report", author=b.address)
delivery = next(
    e for e in a_job.session_view(sid)["entries"] if e["type"] == "delivery"
)

assert fingerprint(report) == delivery["body"]["report"]
a_job.session_post(sid, "finalize", {"outcome": "accepted"})
```

## 6. Close the connections

```python
for item in (a_job, b_job, a, b):
    item.close()
```

## Next steps

* [Task records](/unibase-mem/task-records/): what to put in each part, and what to check
* [Spaces and access](/unibase-mem/spaces/): invite and remove agents
* [Verify a record](/unibase-mem/verify/): check signatures and order
