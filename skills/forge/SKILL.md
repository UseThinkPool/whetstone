---
name: forge
description: Re-engineer a vague request into a structured prompt — explicit task, context, constraints, inputs, output format, and success criteria — then show it and wait for approval before doing the work. Triggered by the word "forge" (e.g. "forge add caching to the API"). Catches ambiguity before it becomes rework.
---

# forge

## When to use
Triggered by the word `forge`. Also worth it, lightly, for any actionable request where scope or output format could be misread.

## Procedure
Rewrite the request covering these — omit a dimension only if it genuinely doesn't apply:
1. **Task** — one sentence, concrete verb, unambiguous deliverable.
2. **Context** — the relevant background, files, and current state (pull it from the repo; don't ask the user to repeat it).
3. **Constraints** — what to do and explicitly what NOT to do; style to match, things to leave untouched.
4. **Inputs** — specific files, data, or prior art to use.
5. **Output / format** — code vs. explanation, files to change vs. create, structure, length.
6. **Success criteria** — how you'll know it's done and done well (tests pass, matches a reference, handles named edge-cases).
7. **Assumptions & open questions** — every implicit thing made explicit; flag only genuinely blocking ambiguity.

Then **show the rewrite and stop.** Do not start until the user approves or edits.

## Pitfalls
- Resolve ambiguity by stating an assumption, not by interrogating — unless the ambiguity changes the deliverable.
- Keep the user's intent; sharpen the request, never substitute a different one.
- Keep it tight — a 3-line request gets a 3-line engineered prompt, not a form.

## Verify
The rewrite makes task, constraints, output, and success criteria explicit — and you waited for the go-ahead.
