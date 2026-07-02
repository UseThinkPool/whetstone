---
name: verify-in-production
description: When a bug is reported broken AGAIN after you shipped a fix — especially a device-only, environment-only, or cross-restart-only bug that passes your local test — STOP. Pull the actual production artifact that failed (the live record, the real event log, the specific instance) and locate the defect in it before shipping the next patch.
---

# verify-in-production

## When to use
The second "still broken / still happening" for the same symptom — or whenever you're about to ship a fix you could only verify against a synthetic reproduction.

## Procedure
1. **Stop shipping guesses.** "It tests clean in isolation" is not evidence the fix works — it's evidence your test doesn't cover the failing path.
2. **Pull the real failing artifact** — the actual production log, the specific record/session by name, the real event stream that failed. Not a fresh local repro.
3. **Locate the defect in that artifact.** Find the exact line/state where reality diverges from your model.
4. Fix that, then re-verify against the same real artifact.

## Pitfalls
- Environment-only bugs (device, prod config, timing, restart) live precisely where your local test can't see. A passing isolation test is the trap.
- One blind reship is the maximum; a second means go get the real artifact.

## Verify
You have the actual production artifact that failed, you found the defect in it, and your fix is validated against it.
