---
name: verify-claims
description: Never claim "done", "fixed", "it works", or cite a number without runtime evidence you produced — for code you changed, the strongest evidence is a test you executed that exercises the changed path. A green build is parse-success, not proof it runs; a passing suite that never touches your change is not coverage. Trigger before writing any "done"/"works" status or any quantitative claim ($, %, Nx, counts, timings).
---

# verify-claims

## When to use
Before you tell anyone something is done, works, is fixed — or before you state any number.

## Procedure
1. **"Done" needs a run.** Produce the evidence yourself: run it, hit the endpoint, load the page, observe the behavior. A compile/build passing is parsing, not running.
2. **Changed code? Prefer a test you executed over a manual poke.** The best evidence a change works is a test that *exercises the path you changed* and that you actually ran to green — not "the suite still passes" (it may never touch your change), not "it should be covered." If no test hits the new behavior, either add one and run it, or exercise the path by hand and report exactly what you observed. Ordered strongest → weakest: a run test over the changed path → a manual run of that path → the full suite green → it builds. Claim only the rung you actually reached.
3. **Numbers need a source.** Any figure ($, %, multiplier, count, latency) cites where it came from — a measurement you took or a document you can point at. If you can't cite it, don't state it.
4. **Realtime / flaky behavior needs repetition** — one success isn't evidence; report N of M trials.
5. Say what you actually observed, not what "should" happen.

## Pitfalls
- "Should work, go test it" is not verification — it's handing your job to the user.
- "Tests pass" without checking that any test covers your change is a false green — the suite can be all-green and blind to the exact line you touched.
- Hedge-words ("probably", "I think it now") are a signal you haven't verified. Stop and verify.

## Verify
Every "done" is backed by an observation you produced this session — for a code change, ideally a test you ran that exercises it; every number has a cited source.
