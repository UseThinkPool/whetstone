---
name: diagnose-first
description: After ANY failed fix, STOP and re-diagnose with fresh evidence before retrying — never ship a second guess that's just "more of the same logic." And when a bug breaks AGAIN after you shipped a fix (especially device-only / environment-only / prod-only), pull the ACTUAL failing artifact before the next patch — "passes in isolation" is not "fixed." Trigger after a fix that didn't land, or on the second "still broken" for the same symptom.
---

# diagnose-first

## When to use
The moment a fix you applied did **not** work — before you write the next edit. Escalate on the *second* "still broken / still happening" for the same symptom, or whenever you're about to ship a fix you could only verify against a synthetic reproduction.

## Procedure
1. **Stop.** Do not write another fix yet. A second guess drawn from the same theory usually fails the same way.
2. **Get fresh evidence you produced** — read the actual artifact: the real error, the real log line, the real DOM/value, a full-res screenshot, the actual failing test output. Not your memory of it.
3. **If it only breaks in production / on-device / after a restart, go get the REAL failing artifact** — the live record, the specific instance by name, the actual event log that failed. "It tests clean in isolation" is not evidence the fix works; it's evidence your test doesn't cover the failing path.
4. **State the new diagnosis in one sentence** — what the evidence now says the cause is. If it's the same theory as last time, you don't have new evidence; go get some.
5. Only then write the fix, targeted at the confirmed cause — and re-verify against the same real artifact.

## Pitfalls
- A revert is a fix, not a probe — reverting to "see if it helps" burns attempts without producing evidence.
- Same symptom ≠ same bug. Don't assume the new failure has the old cause.
- Environment-only bugs (device, prod config, timing, restart) live precisely where your local test can't see — a passing isolation test is the trap. One blind reship is the maximum; a second means go get the real artifact.
- Re-tuning the same magic number twice is the tell that you're guessing, not diagnosing.

## Verify
You can point to a specific artifact you observed — the real one, from the environment that actually failed — and your fix targets the cause it revealed, not a re-run of the previous theory.
