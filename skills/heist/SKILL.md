---
name: heist
description: Point it at a competitor — a product name, a URL, or a GitHub repo — and get a ranked "steal brief": what to lift, what to leave, each mapped to your own product's edge. Triggered by the word "heist" (e.g. "heist cursor.com", "heist github.com/foo/bar"). Reverse-engineers a rival into an actionable decision menu, not a wall of notes.
---

# heist — reverse-engineer a competitor into a ranked steal brief

**Trigger:** the word `heist` + a target (a name, a URL, or a repo).

**Output:** one **steal brief** — a ranked menu of specific things to lift, each with a verdict (adopt / align / reference / reject), each mapped to *your* product's edge, plus an explicit list of the rival's wounds you deliberately won't copy.

## Core stance
Every competitor's moat is usually narrower than their marketing, and **their worst wound is often a thing your own structure already avoids.** The best steals are (a) cheap positioning wins that invert a rival's most-hated trait, and (b) mechanics that lower your cost or sharpen your edge. Don't just list features — invert wounds and map to your moat.

## Procedure
1. **Cheap priors first.** Check any local index / prior briefs before the web. Resolve the target (repo → read README + architecture; product → site + docs + pricing + reviews).
2. **Fan out the research** — one pass per angle (parallel if you can):
   - **Product / tech** — the core loop, genuine innovations vs table stakes, the onboarding "magic", what users complain about.
   - **Growth / GTM** — funding/traction (flag hype vs audited), the acquisition engine, positioning, emotional hooks, criticism.
   - **Pricing / business / moat** — tiers + prices, free-to-paid mechanics, unit economics (do they resell inference? margin exposure?), what's actually defensible.
   - **Architecture / security** *(infra/dev-tools only)* — how it works under the hood, transport, auth, durability.
   Cite sources inline `(source: domain)`; flag every unverified figure.
3. **Synthesize + rank.** For each steal: *what they do → your translation → why it fits → effort → verdict.* Rank by value × immediacy ÷ effort. Name a **reject list** (their wounds). No auto-promotion — the brief ships nothing; each steal is a proposal.
4. **Write the brief** to a markdown file: a one-paragraph plain-English summary, a "What X is" paragraph, the ranked table (`# | Steal | Fit | Effort | Verdict`), per-steal notes, sequencing, and a reliability-flags footer naming every hype figure.

## Pitfalls
- **Never fabricate figures** — no ARR, price, or valuation without a source; company-reported numbers are flagged as such.
- **Proposal only** — it does not build or commit anything. Promotion is a separate decision.
- **Map to a real edge** — an unmapped steal list is just notes. If you don't know the product's edge, ask for a one-paragraph "what we are / what we're NOT / our locked bets" first.

## Verify
The brief names concrete steals with verdicts, maps each to the user's product, and flags every unverified number. Its "done" is: the human picks which steals to promote.
