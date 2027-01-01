---
title: "Move and resize markers on a web page"
description: "A red box is a bit off? Drag it into place, no need to draw it again. Smart Mark is a free Chrome extension to mark and highlight any web page with keyboard shortcuts."
---

# Edit Mode

A red box is a bit off? Drag it into place, no need to draw it again.

<div class="sm-media">
<video class="sm-demo" src="/media/edit-mode.en.mp4" poster="/media/edit-mode-before.en.jpg" width="1280" height="720" aria-label="Edit Mode" muted loop playsinline controls preload="none"></video>
<a class="sm-button sm-button--brand sm-watch" href="https://www.youtube.com/watch?v=qp7PZN3tBr0&amp;t=255s" data-video="qp7PZN3tBr0?start=255&amp;end=275">&#9654; Guide video</a>
</div>

## How to use

1. Press `Alt + Y`. The command search opens. Type "edit mode", press `Enter`.
2. Hold the mouse on the red box, drag it into place. Drag a small square on its side to resize it.
3. Press `Esc` to stop.

**You get:** The red box sits just right.

**Use it to:** fix a box drawn in a hurry beside a button.

::: warning * There is a faster key: `Alt + J`, off after the install.
Switch on: `Ctrl + Alt + ,` > `Keyboard Shortcuts` > tick "Edit mode on / off".
:::

[Add Smart Mark to Chrome](https://chromewebstore.google.com/detail/smart-mark/hpoalckkedhkjeanpkgjimcnljbddogl), it is free.

::: details Keys and full guide

### Quick use

| Keys | What it does |
| --- | --- |
| `Alt + J` * | turn Edit mode on or off |
| `Ctrl + Z` | undo the last move or resize |
| `Esc` | leave Edit mode |

The combos above are the defaults; all except `Esc` can be changed on the Options page (`Ctrl + Alt + ,`). The popup key `Ctrl + ,` is changed at chrome://extensions/shortcuts.

![The rows to tick in Options, section Keyboard Shortcuts](/media/keys-on/edit-mode.en.png)

Needs Smart Mark 1.1.0 or later.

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
