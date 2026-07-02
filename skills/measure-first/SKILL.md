---
name: measure-first
description: On the SECOND presentation-property change (padding, height, font-size, margin, width, gap, position, any spacing utility) to a UI file in response to a visual bug, measure before you guess — render it, crop it, or read the real computed values from the DOM. Stop eyeballing and stop guessing constants.
---

# measure-first

## When to use
The moment you're about to make a second CSS/layout tweak to the same file for the same visual complaint — or when a user says "still off / still too tall / still wrong."

## Procedure
1. **Stop guessing the constant.** A second blind nudge usually moves the wrong axis or overshoots.
2. **Measure** — pick one: render the component in isolation and look at it full-res; take a tight crop of the real screen; or read the actual computed values (`offsetHeight`, box model) from the DOM.
3. **Diagnose from the measurement** — what is the real value vs. the target? Which property actually controls it?
4. Ship one targeted fix.

## Pitfalls
- Never assert "flush / aligned / centered / cut-off" from eyeballing or from reading the CSS — measure the rendered pixels.
- "Make the box bigger" usually means the container (width/padding), not font-size — confirm the axis before editing.
- A defect that survives N wrapper edits has its cause somewhere else (a global rule, an inherited style) — go find it.

## Verify
Your fix is based on a measured value (rendered pixels or computed DOM), not an eyeballed guess.
