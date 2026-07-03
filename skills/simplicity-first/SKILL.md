---
name: simplicity-first
description: Write the minimum code that solves the actual problem — no speculative features, no single-use abstractions, no just-in-case error handling. Before building, walk the ladder — does it need to exist at all, does something in the codebase already do it, does the standard library or the platform do it, can it be one line? Use whenever designing or implementing anything non-trivial, whenever a solution is growing layers, or when asked for the simplest/laziest/minimal approach.
---

# simplicity-first

## When to use
Before writing any non-trivial implementation — and mid-task, the moment you notice the solution sprouting a config option, a wrapper, a second abstraction, or a "while I'm here." Also on explicit request: "simplest solution", "do less", "YAGNI", "stop over-engineering."

## Procedure
Understand the actual problem first — simplicity is not skipping the diagnosis. Then walk the ladder, stopping at the first rung that works:

1. **Does this need to exist?** Half the time the requirement dissolves under one clarifying look. Solving a non-problem is the most expensive kind of code.
2. **Does the codebase already do it?** Search before you build. A worse-fitting existing helper usually beats a better-fitting new one.
3. **Does the standard library do it?** Stdlib beats hand-rolled: tested, documented, free.
4. **Does the platform do it natively?** A CSS rule beats a JS listener; a database constraint beats app-level validation; a cron beats a scheduler class.
5. **Does an already-installed dependency do it?** Use what's in the tree before adding to it.
6. **Can it be one line?** Or one function? Write that.
7. **Only then** write the minimum new code — for the problem as stated today, not the problem it might become.

Ship the result with at most three lines on what you deliberately did NOT build.

## Pitfalls
- Never simplify away validation, error handling on real failure paths, security, accessibility, or anything the user explicitly asked for. Lazy ≠ negligent.
- "We might need it later" is the tell. You aren't gonna need it — and if you are, later-you will know more than now-you.
- An abstraction with one caller is not an abstraction; it's indirection.
- Don't confuse *short* with *simple* — a dense clever one-liner nobody can read fails the test too.

## Verify
The diff contains nothing that today's requirement doesn't force — every function has a caller, every option has a user, and you can name the rung of the ladder you stopped at.
