---
name: surgical-changes
description: Edit only what the task requires — never "improve" adjacent code, reformat untouched lines, rename things in passing, or refactor working code nobody asked about. Remove only code your own change orphaned. Use during ANY edit to an existing codebase, and especially when you feel the pull to clean up something next to the actual change.
---

# surgical-changes

## When to use
Every edit to an existing codebase. Escalate to a deliberate check when the diff is growing beyond the files the task named, or when you catch yourself typing a change you'd describe as "while I'm here."

## Procedure
1. **Name the target before editing** — which behavior changes, which files that logically requires. That's the blast zone; everything else is off-limits.
2. **Make the change inside the zone.** Match the file's existing style, naming, and formatting exactly — even where you'd have chosen differently. Consistency beats preference.
3. **Orphan sweep, nothing more:** remove code that *your change* just made dead (the branch you replaced, the helper only you called). Pre-existing dead code, odd names, and "bad" patterns you merely walked past stay — note them in your summary if they matter; don't fix them.
4. **Diff review gate:** before presenting or committing, read your own diff hunk by hunk. Every hunk must trace to the ask. A hunk you can only justify with "it's better this way" gets reverted.

## Pitfalls
- Refactoring unbroken code is how "fix A" becomes "broke B" — the regression always lands in the code nobody asked you to touch.
- Reformatting untouched lines buries the real change in noise and makes review impossible.
- Renaming in passing breaks callers you didn't check — a rename is its own task with its own blast radius.
- Improvements you spotted are *findings*, not *edits*. Report them; let the owner decide.

## Verify
Someone reading only the diff can reconstruct the task from it — no hunk needs an explanation beyond the original request.
