---
name: root-cause-fix
description: When the same bug appears in 2+ places, or has been reported broken twice, STOP patching instance-by-instance. Read the whole data path / shared primitive in one pass, find the root, and fix it once. Triggers when a fix resembles one from earlier, when the same anti-pattern shows up across N files, or when asked to "fix the core issue."
---

# root-cause-fix

## When to use
The same class of bug shows up in more than one place, or the same thing has been reported broken twice.

## Procedure
1. **Resist the instance fix.** Patching the one symptom in front of you leaves N-1 copies live.
2. **Read the whole path** — the shared function, the data flow, the primitive every instance goes through. Find where the copies diverge or where the single source of truth actually lives.
3. **Fix the root once.** Change the shared cause so every instance is corrected by construction.
4. **Grep for siblings.** Search the codebase for the same pattern to confirm you got all of them.

## Pitfalls
- "It's just this one file" is how a bug becomes three. If it rhymes with an earlier fix, it's probably the same root.
- Don't refactor the world — fix the one root, verify, stop.

## Verify
A single change resolves every observed instance, and a grep for the pattern comes back clean.
