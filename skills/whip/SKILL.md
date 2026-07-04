---
name: whip
description: The senior-engineer discipline pack in one skill — verify before claiming, diagnose before re-guessing, fix the root not the symptom, build the minimum, touch only what the task names, measure instead of eyeballing. Trigger on any "done / fixed / it works" claim, a fix that didn't land or a second "still broken", the same bug in 2+ places, re-landing reverted code, a second blind UI-constant tweak, a solution sprouting layers — or the word "whip".
---

# whip

Seven rules. Each one is a reflex a senior engineer has and an agent skips by
default. Apply whichever the moment calls for; they compose.

## 1. Prove it or don't say it

"Done" needs a run you performed. A green build is parse-success, not proof it
runs; a passing suite that never touches your change is a false green.

- Changed code? The strongest evidence is **a test you executed that exercises
  the changed path**. Ordered strongest → weakest: a run test over the changed
  path → a manual run of that path → the full suite green → it builds. Claim
  only the rung you actually reached.
- Numbers ($, %, Nx, counts, timings) cite a measurement you took or a source
  you can point at — or they don't ship.
- Flaky/realtime behavior: one success isn't evidence; report N of M trials.
- Hedge-words ("probably", "I think it now") mean you haven't verified. Stop
  and verify. "Should work, go test it" is handing your job to the user.

## 2. A failed fix means STOP

The moment a fix you applied did not work — before the next edit:

1. Do not write another fix. A second guess from the same theory fails the
   same way. Re-tuning the same constant twice is the tell.
2. Get **fresh evidence you produced**: the real error, the real log line, the
   real value, full-res pixels — not your memory of it.
3. If it only breaks in prod / on-device / after a restart, pull the ACTUAL
   failing artifact — the live record, the instance by name. "Passes in
   isolation" is evidence your test doesn't cover the failing path. One blind
   reship is the maximum.
4. State the new diagnosis in one sentence. Same theory as last time = you
   don't have new evidence; go get some.
5. A revert is a fix, not a probe. Same symptom ≠ same bug.

## 3. Fix the root once

Same bug in 2+ places, or reported broken twice? Stop patching instances.

- Read the whole data path / shared primitive in one pass; find where the
  single source of truth actually lives.
- Fix the shared cause so every instance is corrected by construction, then
  **grep for siblings** to confirm you got all of them.
- "It's just this one file" is how a bug becomes three. But don't refactor the
  world — fix the one root, verify, stop.

## 4. Name the bug before you re-land

Re-landing, restoring, or un-reverting previously reverted code:

- Read the revert's diff/message and name the specific bug that caused it —
  in one sentence. "It was probably collateral" is the assumption that
  re-introduces the exact bug.
- Prove it's addressed, re-land, then **reproduce the scenario that triggered
  the revert** — not just a green build. Shared state / realtime / concurrency
  gets a real end-to-end check.

## 5. Build the minimum

Understand the actual problem first — then walk the ladder, stopping at the
first rung that works:

1. Does this need to exist at all?
2. Does the codebase already do it? (Search before you build.)
3. Does the standard library do it?
4. Does the platform do it natively? (CSS rule > JS listener; DB constraint >
   app validation.)
5. Does an already-installed dependency do it?
6. Can it be one line?
7. Only then: the minimum new code, for the problem as stated today.

Never simplify away validation, real-failure error handling, security,
accessibility, or anything explicitly asked for. An abstraction with one
caller is indirection. "We might need it later" — you aren't gonna need it.

## 6. Cut only where the task points

- Name the blast zone before editing: which behavior changes, which files that
  logically requires. Everything else is off-limits.
- Match the file's existing style exactly, even where you'd have chosen
  differently. Remove only code *your change* orphaned — pre-existing mess you
  walked past is a *finding*, not an *edit*; report it, don't fix it.
- Diff gate before committing: every hunk must trace to the ask. A hunk you
  can only justify with "it's better this way" gets reverted. Renaming in
  passing is its own task with its own blast radius.

## 7. Measure, don't eyeball

On the SECOND presentation tweak (padding, height, margin, width, gap,
font-size, position) to the same file for the same visual complaint:

- Stop guessing the constant. Render it in isolation, take a tight crop, or
  read the real computed values (`offsetHeight`, box model) from the DOM.
- Diagnose from the measurement — real value vs target, and which property
  actually controls it. Then ship ONE targeted fix.
- Never assert "flush / aligned / centered" from reading the CSS. A defect
  that survives N wrapper edits has its cause somewhere else — a global rule,
  an inherited style. Go find it.

## Verify

Every claim in your summary is backed by an observation you produced this
session; every fix targets evidence, not a theory; the diff contains nothing
the task didn't force.
