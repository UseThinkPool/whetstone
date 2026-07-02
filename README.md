# ▟ Whetstone

**Sharpen your coding agent.**

A free pack of [Claude Code](https://claude.com/claude-code) skills that make an agent **verify before it claims, diagnose before it guesses, and fix the root instead of the symptom** — the discipline a senior engineer has that an agent skips by default.

> A whetstone is the stone you sharpen a blade on. (Also: we're a pool company, so — a *wet stone*. We'll see ourselves out.)

`MIT` · free & open · 11 skills · zero config · works in any Claude Code project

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

| Skill | What it does |
|---|---|
| **`heist`** | Point it at a competitor — a name, URL, or GitHub repo — and it runs a research sweep, then hands you a **ranked "steal brief"**: exactly what to lift, what to leave, and why. A decision menu, not a wall of notes. Trigger: `heist cursor.com`. |

### 🔎 Verify — the judgment agents lack

| Skill | What it does |
|---|---|
| **`diagnose-first`** | After a failed fix, **stop** and re-diagnose with fresh evidence — never ship the same guess twice. |
| **`root-cause-fix`** | Bug in 2+ places? Read the whole data path and fix the **root once**, not each symptom. |
| **`verify-claims`** | Never say "done" or cite a number without runtime **evidence you produced**. A green build ≠ it runs. |
| **`verify-in-production`** | Reported broken *again*? Pull the **real failing artifact** before the next patch — not a synthetic repro. |
| **`use-existing-scripts`** | Check for a tool that already does it **before** reinventing curl/poll/grep mechanics inline. |
| **`reland-reverted`** | Before re-landing reverted code, **name the bug** that caused the revert — don't re-introduce it. |

### 📐 Craft & meta

| Skill | What it does |
|---|---|
| **`measure-first`** | On the 2nd CSS guess, **measure the pixels** — render, crop, or read the DOM. Then ship one real fix. |
| **`mockup-iterate`** | Render every design at **desktop AND mobile** by default. Mobile is never an afterthought. |
| **`forge`** | Re-engineer a vague request into a **sharp prompt** — task, constraints, output — before acting. Trigger: `forge <request>`. |
| **`research-tool`** | Check your **curated index first**, then the web. The cheap prior before the expensive dig. |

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
