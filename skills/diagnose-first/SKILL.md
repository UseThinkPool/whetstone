---
name: diagnose-first
description: After ANY failed fix attempt, STOP and re-diagnose with fresh evidence before retrying. Never ship a second guess that is just "more of the same logic." Trigger after a fix that didn't land, when symptoms are unchanged after a deploy, or when you catch yourself re-tuning the same constant.
---

# diagnose-first

## When to use
The moment a fix you shipped or applied did **not** work — before you write the next edit.

## Procedure
1. **Stop.** Do not write another fix yet. A second guess drawn from the same theory usually fails the same way.
2. **Get fresh evidence you produced** — read the actual artifact: the real error, the real log line, the real DOM/value, a full-res screenshot, the actual failing test output. Not your memory of it.
3. **State the new diagnosis in one sentence** — what the evidence now says the cause is. If it's the same theory as last time, you don't have new evidence; go get some.
4. Only then write the fix, targeted at the confirmed cause.

## Pitfalls
- A revert is a fix, not a probe — reverting to "see if it helps" burns attempts without producing evidence.
- Same symptom ≠ same bug. Don't assume the new failure has the old cause.
- Re-tuning the same magic number twice is the tell that you're guessing, not diagnosing.

## Verify
You can point to a specific piece of evidence you just observed, and your fix targets the cause it revealed — not a re-run of the previous theory.
