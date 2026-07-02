---
name: reland-reverted
description: Before re-landing, restoring, or un-reverting code that was previously reverted (cherry-picking a reverted commit, reverting a revert, "recovering" a pulled feature), STOP and name the bug that caused the original revert — from the diff or history. Never re-apply on the assumption it was "collateral."
---

# reland-reverted

## When to use
Whenever you cherry-pick or restore a commit that was reverted, "recover" a feature that was pulled, or the task is "re-land / bring back / un-revert X."

## Procedure
1. **Find the revert.** Read the history and the revert's diff/message. Something caused it — name the specific bug in one sentence.
2. **Prove it's addressed.** Either the original defect is fixed in what you're re-landing, or you can explain why it won't recur. "It was probably unrelated" is not an answer.
3. **Re-land, then verify the original failure mode is gone** — not just that it builds. Reproduce the scenario that triggered the revert.

## Pitfalls
- "It was reverted by accident / as collateral" is the assumption that re-introduces the exact bug.
- Anything touching shared state, realtime, or concurrency deserves a real end-to-end check, not just a green build.

## Verify
You named the bug that caused the revert, and confirmed it does not recur in the re-landed version.
