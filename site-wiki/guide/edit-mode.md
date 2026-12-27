---
title: "Edit Mode: Move and Resize"
description: "Placed a marker a little off?"
---

# Edit Mode: Move and Resize

Placed a marker a little off? Switch on Edit mode, then drag the marker to move it or drag a handle to resize it, with no need to remove it and draw it again.

::: warning Keys off by default
1. Open Options (`Ctrl + Alt + ,`) > `Keyboard Shortcuts`.
2. Tick the box in front of each row ringed in the picture. It works at once, no reload. `Turn all on` above the list switches on every key at once.

![The rows to tick in Options, section Keyboard Shortcuts](/media/keys-on/edit-mode.en.png)

Or skip the keys: open the command palette (`Alt + Y`), type the tool's name, press `Enter`.

Needs Smart Mark 1.1.0 or later.
:::

<div class="sm-before-after">
  <figure>
    <img src="/media/edit-mode-before.en.jpg" alt="Edit Mode: Move and Resize - Before" loading="lazy">
    <figcaption>Before</figcaption>
  </figure>
  <figure>
    <img src="/media/edit-mode-after.en.jpg" alt="Edit Mode: Move and Resize - After" loading="lazy">
    <figcaption>After</figcaption>
  </figure>
</div>

<video class="sm-demo" src="/media/edit-mode.en.mp4" poster="/media/edit-mode-before.en.jpg" width="1280" height="720" aria-label="Edit Mode: Move and Resize" muted loop playsinline controls preload="none"></video>

## Quick use

| Keys | What it does |
| --- | --- |
| `Alt + J` | turn Edit mode on or off |
| `Ctrl + Z` | undo the last move or resize |
| `Esc` | leave Edit mode |

The combos above are the defaults; all except `Esc` can be rebound on the Options page (`Ctrl + ,` at chrome://extensions/shortcuts).

## Step by step and tips

::: details Show the full guide

### Before you start

- Smart Mark installed.
- At least one marker on the page.

### Step by step

1. Press `Alt + J` to turn on Edit mode. A toast says Edit: ON. With no marker on the page the key goes to the page.
2. Point at a marker. The smallest marker under the pointer shows a dashed frame and handles.
3. Drag the marker's body to move it.
4. Drag a handle to resize it. A box or a redaction has 8 handles; the opposite edge stays where it is, and a side cannot get shorter than 12 px.
5. An arrow has a round handle on each end: drag one to re-aim the arrow (at least 8 px long). Point close to the line to select an arrow.
6. Press `Esc` or `Alt + J` to leave the mode.

### Good to know

- A highlight made with Mark Selected Text (one band per line) has no handles; it can only be moved.
- The label, step badge and note follow the marker, and the marker is redrawn at its new size with its own shape and style.
- The page receives none of the mouse presses while Edit mode is on.
- If you press `Esc` while still dragging, the drag is dropped and the marker goes back to where it was.

### Tips

- Each finished drag is one undo step: `Ctrl + Z` puts the marker back where it was.
- Slots, profiles and the screenshot export use the marker's new place and size.
- With Follow the element on (see Follow, Keep and Auto-mark), a move in Edit mode counts: the marker keeps the place you gave it.

:::
