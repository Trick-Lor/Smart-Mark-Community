---
title: "Arrow and Redact Modes"
description: "Point at something with an arrow, or hide something with a blur or a solid box."
---

# Arrow and Redact Modes

Point at something with an arrow, or hide something with a blur or a solid box. Both are drawn with one drag and are ordinary markers: undo, slots and the screenshot export treat them like any other.

::: info
Available from Smart Mark 1.1.0. If your installed version is older, this feature arrives with the next Chrome Web Store update.
:::

<div class="sm-before-after">
  <figure>
    <img src="/media/arrow-redact-before.jpg" alt="Arrow and Redact Modes - Before" loading="lazy">
    <figcaption>Before</figcaption>
  </figure>
  <figure>
    <img src="/media/arrow-redact-after.jpg" alt="Arrow and Redact Modes - After" loading="lazy">
    <figcaption>After</figcaption>
  </figure>
</div>

![Arrow and Redact Modes](/media/arrow-redact.gif)

## Quick use

| Keys | What it does |
| --- | --- |
| `Alt + R` | turn Arrow mode on or off (drag to draw) |
| `Alt + B` | turn Redact mode on or off (drag to cover) |
| `Ctrl + Shift + X` | click to remove an arrow or a redaction |
| `Esc` | drop the drag in progress and leave the mode |

These keys start switched off. Switch them on in Options > `Keyboard Shortcuts`, or run the tool from the command palette (`Alt + Y`).

## Step by step and tips

::: details Show the full guide

### Before you start

- Smart Mark installed.
- Open any normal web page.

### Draw an arrow

1. Press `Alt + R` to turn on Arrow mode. A toast says Arrow: ON.
2. Press where the arrow starts, drag, and release where the tip should be. The drag shows the arrow as it will be.
3. A drag shorter than 8 px draws nothing. `Esc` during a drag drops it and leaves the mode.
4. The page receives none of these mouse presses while the mode is on.
5. The arrow takes the current marker color, line width and line style. `Arrow head` in Options > `Marker Configuration` decides the head: `At the end` (default), `Both ends` or `None (line)`. An arrow keeps the look it was drawn with.

### Hide with Redact

1. Press `Alt + B` to turn on Redact mode. A toast says Redact: ON.
2. Drag a box over what you want to hide and release. A drag shorter than 6 px draws nothing; `Esc` during a drag drops it and leaves the mode.
3. `Redact style` in Options > `Marker Configuration`: `Blur` (default) or `Solid box`. A redaction keeps the style it was drawn with.
4. In every picture Smart Mark makes (screenshot download, clipboard copy, Crop, guide export) a redaction is always covered, whatever mode is on: a blur redaction is turned into coarse blocks and blurred, and a solid one is painted over; both are applied before marker frames, labels and badges are drawn.

### What a redaction does not do

- A redaction hides what is seen on the page and in the exported picture. The page's own text is still in the page underneath.
- So use it to keep a name or a number out of a screenshot, not as a way to protect it.

### Work with them like any marker

- `Ctrl + Z` undo, `Ctrl + Y` redo. `Ctrl + Shift + X`, then click, removes one; `Ctrl + Shift + Alt + X` removes all Free Draw markers, arrows and redactions included; `Ctrl + Shift + Alt + D` clears the page. With no Free Draw marker, arrow or redaction on the page, `Ctrl + Shift + X` and `Ctrl + Shift + Alt + X` do nothing and go to the page.
- Slots, profiles and the screenshot export include them.
- An arrow can carry a label (`Alt + L`); neither an arrow nor a redaction takes a step number.
- Move, resize or re-aim them in Edit mode (see Edit Mode: Move and Resize).

:::
