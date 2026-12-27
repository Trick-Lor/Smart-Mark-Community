---
title: "Arrow Mode"
description: "Point at something with an arrow: one drag from the start to the tip."
---

# Arrow Mode

Point at something with an arrow: one drag from the start to the tip. An arrow is an ordinary marker, so undo, slots and the screenshot export treat it like any other.

::: warning Keys off by default
1. Open Options (`Ctrl + Alt + ,`) > `Keyboard Shortcuts`.
2. Tick the box in front of each row ringed in the picture. It works at once, no reload. `Turn all on` above the list switches on every key at once.

![The rows to tick in Options, section Keyboard Shortcuts](/media/keys-on/arrow-mode.en.png)

Or skip the keys: open the command palette (`Alt + Y`), type the tool's name, press `Enter`.

Needs Smart Mark 1.1.0 or later.
:::

<div class="sm-before-after">
  <figure>
    <img src="/media/arrow-mode-before.en.jpg" alt="Arrow Mode - Before" loading="lazy">
    <figcaption>Before</figcaption>
  </figure>
  <figure>
    <img src="/media/arrow-mode-after.en.jpg" alt="Arrow Mode - After" loading="lazy">
    <figcaption>After</figcaption>
  </figure>
</div>

<video class="sm-demo" src="/media/arrow-mode.en.mp4" poster="/media/arrow-mode-before.en.jpg" width="1280" height="720" aria-label="Arrow Mode" muted loop playsinline controls preload="none"></video>

## Quick use

| Keys | What it does |
| --- | --- |
| `Alt + R` | turn Arrow mode on or off (drag to draw) |
| `Ctrl + Shift + X` | click to remove an arrow |
| `Esc` | drop the drag in progress and leave the mode |

The combos above are the defaults; all except `Esc` can be rebound on the Options page (`Ctrl + ,` at chrome://extensions/shortcuts).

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
5. The arrow takes the current marker color, line width and line style. `Arrow head` in Options > `Labels & Annotations` decides the head: `At the end` (default), `Both ends` or `None (line)`. An arrow keeps the look it was drawn with.

### Work with it like any marker

- `Ctrl + Z` undo, `Ctrl + Y` redo. `Ctrl + Shift + X`, then click, removes one; `Ctrl + Shift + Alt + X` removes all Free Draw markers, arrows and redactions included; `Ctrl + Shift + Alt + D` clears the page. With no Free Draw marker, arrow or redaction on the page, `Ctrl + Shift + X` and `Ctrl + Shift + Alt + X` do nothing and go to the page.
- Slots, profiles and the screenshot export include arrows.
- An arrow can carry a label (`Alt + L`); it takes no step number.
- Move, resize or re-aim it in Edit mode (see Edit Mode: Move and Resize).

:::
