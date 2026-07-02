---
name: verify-claims
description: Never claim "done", "fixed", "it works", or cite a number without runtime evidence you produced. A green build is parse-success, not proof it runs. Trigger before writing any "done"/"works" status or any quantitative claim ($, %, Nx, counts, timings).
---

# verify-claims

## When to use
Before you tell anyone something is done, works, is fixed — or before you state any number.

## Procedure
1. **"Done" needs a run.** Produce the evidence yourself: run it, hit the endpoint, load the page, observe the behavior. A compile/build passing is parsing, not running.
2. **Numbers need a source.** Any figure ($, %, multiplier, count, latency) cites where it came from — a measurement you took or a document you can point at. If you can't cite it, don't state it.
3. **Realtime / flaky behavior needs repetition** — one success isn't evidence; report N of M trials.
4. Say what you actually observed, not what "should" happen.

## Pitfalls
- "Should work, go test it" is not verification — it's handing your job to the user.
- Hedge-words ("probably", "I think it now") are a signal you haven't verified. Stop and verify.

## Verify
Every "done" is backed by an observation you produced this session; every number has a cited source.
