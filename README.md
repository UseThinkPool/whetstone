# ▟ Whetstone

**Sharpen your coding agent.**

A free pack of [Claude Code](https://claude.com/claude-code) skills that make an agent **verify before it claims, diagnose before it guesses, and fix the root instead of the symptom** — the discipline a senior engineer has that an agent skips by default.

> A whetstone is the stone you sharpen a blade on. (Also: we're a pool company, so — a *wet stone*. We'll see ourselves out.)

`MIT` · free & open · 13 skills · zero config · works in any Claude Code project

---

## Install

```bash
npx whetstone            # install into this project's .claude/skills/
npx whetstone --global   # install into ~/.claude/skills/ (all projects)
npx whetstone --list     # list the skills without installing
```

That's it. Claude auto-loads each skill at session start and reaches for it when it fits the task — or you fire it by its trigger word. Start a new session after installing.

---

## The skills

### 🎯 The headliner

**`heist`** — point it at any competitor (a name, URL, or GitHub repo) and it runs a research sweep, then hands you a **ranked "steal brief"**: what to lift, what to leave, and why. A decision menu, not a wall of notes. → `heist cursor.com`

### 🩺 Verify — the judgment agents lack

- **`diagnose-first`** — after a failed fix, **stop** and re-diagnose with fresh evidence; if it only breaks in prod, pull the **real failing artifact**. Never ship the same guess twice.
- **`root-cause-fix`** — bug in 2+ places? Read the whole data path and fix the **root once**, not each symptom.
- **`verify-claims`** — never say "done" or cite a number without runtime **evidence you produced**. A green build ≠ it runs.
- **`reland-reverted`** — before re-landing reverted code, **name the bug** that caused the revert — don't re-introduce it.

### ✂️ Restraint — write less, touch less

- **`simplicity-first`** — the **minimum code** that solves the actual problem. Walk the ladder: does it need to exist → does the codebase / stdlib / platform already do it → can it be one line?
- **`surgical-changes`** — edit **only what the task requires**. No drive-by refactors, no "improving" adjacent code, no renames in passing. Every hunk traces to the ask.

### 🛠 Craft & meta

- **`measure-first`** — on the 2nd CSS guess, **measure the pixels** (render, crop, or read the DOM), then ship one real fix.
- **`mockup-iterate`** — render every design at **desktop AND mobile** by default. Mobile is never an afterthought.
- **`use-existing-scripts`** — check for a tool that already does it **before** reinventing curl/poll/grep mechanics inline.
- **`forge`** — re-engineer a vague request into a **sharp prompt** (task, constraints, output) before acting. → `forge <request>`
- **`research-tool`** — check your **curated index first**, then the web. The cheap prior before the expensive dig.
- **`compound`** — when a correction or a hard-won fix teaches you something, **mint it as a skill** on the spot. Lessons that stay in the conversation die with it; skills compound.

---

## The loop

The skills are a menu; this is the method:

**`forge`** the request → build small (**`simplicity-first`**, **`surgical-changes`**) → broke? **`diagnose-first`** → keeps breaking? **`root-cause-fix`** → done? prove it (**`verify-claims`**) → learned something? **`compound`** it.

---

## How it works

Skills are just markdown + optional scripts in the open [`agentskills.io`](https://agentskills.io) format — the same format Claude Code reads natively. Each lives in `.claude/skills/<name>/SKILL.md` with a short `description` that tells Claude when to reach for it. No config, no wiring, no runtime.

Some are **hotword** skills — say the word and they fire:

```
heist stripe.com
forge add caching to the API
```

---

## Contributing

These skills distill engineering *discipline*, not any one project's specifics — PRs that sharpen the methodology, fix an edge case, or add a genuinely general skill are welcome. Keep skills self-contained (no repo-specific paths or IDs) and in the `SKILL.md` format above.

## License

[MIT](./LICENSE) — free to use, fork, and adapt.

---

Built by **[Thinkpool](https://thinkpool.io)** — where two people and their agents share one room.
