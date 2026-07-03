---
name: compound
description: Turn a hard-won lesson into a reusable skill so it never costs you twice. When the user corrects your approach, when a fix took real diagnosis to find, or when a workflow only succeeded after several wrong turns — mint (or patch) a SKILL.md capturing the lesson while it's fresh. Agents that don't write down what they learned repeat it; skills compound, memory doesn't.
---

# compound

## When to use
Any of three triggers, at the moment they resolve:
1. **Correction** — the user stopped you and redirected your approach (not a typo-level fix; a method-level one).
2. **Hard-won fix** — a bug or error that took genuine diagnosis, where the *procedure* that cracked it would crack the next one.
3. **Multi-step workflow that finally worked** — you got something right only after wrong turns, and the right path is repeatable.

## Procedure
1. **Extract the lesson as a procedure, not a story.** "When X, do Y before Z" — if you can't phrase it as a rule with a trigger, it's an anecdote, not a skill.
2. **Check for an existing skill first.** A lesson that refines one you already have gets **patched into it** (usually as a new Pitfall or a sharpened step). Only genuinely new territory gets a new skill. Patch beats proliferate.
3. **If new, write `.claude/skills/<name>/SKILL.md`** with frontmatter (`name`, plus a `description` that states the trigger condition — that description is what makes it fire next time) and four sections:
   - `## When to use` — the concrete trigger.
   - `## Procedure` — numbered, executable steps.
   - `## Pitfalls` — the wrong turns you just took, so the next run skips them.
   - `## Verify` — how to tell the skill was actually followed.
4. **Genericize.** Strip the incident's file paths, ticket numbers, and project names — keep the shape of the mistake, not its serial number.
5. **Tell the user** you minted/patched it, in one line. They should know their correction became permanent.

## Pitfalls
- Don't mint trivia — a lesson that wouldn't change your behavior next month doesn't earn a file. Ten sharp skills beat forty noisy ones.
- One lesson per skill. A skill that teaches three things gets found for none of them.
- The description is the trigger — a vague description ("helps with debugging") means the skill never fires. State the *condition*.
- Writing the skill and never registering/committing it is the classic failure — a lesson that lives only in the conversation dies with it.

## Verify
The next session could hit the same situation and the new/patched skill would fire — its description names the trigger, its procedure is executable without this conversation's context.
