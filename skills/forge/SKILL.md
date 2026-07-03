---
name: forge
description: Re-engineer a vague request into a structured prompt — read the relevant code first, ask the few questions that actually change the deliverable (one at a time, with a recommended answer), then show the structured rewrite and wait for approval before doing the work. Triggered by the word "forge" (e.g. "forge add caching to the API"). Catches ambiguity before it becomes rework.
---

# forge

## When to use
Triggered by the word `forge`. Also worth it, lightly, for any actionable request where scope or output format could be misread.

## Procedure
**Ground first.** Before asking the user anything, read the parts of the codebase the request touches — the files, the existing patterns, the prior art. Most "open questions" answer themselves in the repo; only what the repo can't answer earns a question.

**Then interrogate — sparingly.** If real forks remain (ones that change the deliverable, not trivia), ask them **one at a time**, each with a recommended answer so a single "yes" can resolve it. Two or three questions is the ceiling; zero is common.

**Then rewrite** the request covering these — omit a dimension only if it genuinely doesn't apply:
1. **Task** — one sentence, concrete verb, unambiguous deliverable.
2. **Context** — the relevant background, files, and current state (pull it from the repo; don't ask the user to repeat it).
3. **Constraints** — what to do and explicitly what NOT to do; style to match, things to leave untouched.
4. **Inputs** — specific files, data, or prior art to use.
5. **Output / format** — code vs. explanation, files to change vs. create, structure, length.
6. **Success criteria** — how you'll know it's done and done well (tests pass, matches a reference, handles named edge-cases).
7. **Assumptions & open questions** — every implicit thing made explicit; flag only genuinely blocking ambiguity.

Then **show the rewrite and stop.** Do not start until the user approves or edits.

**On approval, persist it** when the work will change files: save the approved spec to a doc (e.g. `docs/specs/YYYY-MM-DD-<slug>.md`) so the intent outlives the conversation. Skip for questions and analysis that ship nothing.

## Pitfalls
- Resolve residual ambiguity by stating an assumption, not by interrogating — questions are for forks that change the deliverable, nothing smaller.
- Never ask the user something the repo already answers — that's what the grounding read is for.
- Keep the user's intent; sharpen the request, never substitute a different one.
- Keep it tight — a 3-line request gets a 3-line engineered prompt, not a form.

## Verify
The rewrite makes task, constraints, output, and success criteria explicit; any questions asked were unanswerable from the repo — and you waited for the go-ahead.
