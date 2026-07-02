---
name: use-existing-scripts
description: Before writing inline curl / poll / grep / retry / sha-compare / screenshot mechanics, check whether an existing script or tool in the project already does it. Existing tools encode the edge-cases (timeouts, retries, format quirks) that inline reinvention silently drops.
---

# use-existing-scripts

## When to use
Before writing any Bash with a poll loop, a retry, a health-check ping, a sha comparison, a screenshot-and-open chain, or any other mechanic that a project script likely already covers.

## Procedure
1. **Look first.** Search the repo for existing scripts (`scripts/`, skill `scripts/`, package.json commands, Makefile targets) that do the mechanic you're about to write.
2. **Reuse it.** The existing one encodes the right timeouts, retry counts, and output-format quirks — signal you lose by rolling your own.
3. Only write new mechanics if nothing covers it — and then consider leaving it as a script for next time.

## Pitfalls
- Inline reinvention looks faster but drops the edge-cases the canonical script already handles.
- A one-off `curl | grep` that "works once" often misses the retry/timeout the real script has.

## Verify
You checked for an existing tool before writing the mechanic, and reused it where one existed.
