---
title: "Undo and Redo"
description: "Step backward and forward through your marking actions, so a mistake is never more than one keypress away."
---

# Undo and Redo

Step backward and forward through your marking actions, so a mistake is never more than one keypress away.

<div class="sm-before-after">
  <figure>
    <img src="/media/history-before.en.jpg" alt="Undo and Redo - Before" loading="lazy">
    <figcaption>Before</figcaption>
  </figure>
  <figure>
    <img src="/media/history-after.en.jpg" alt="Undo and Redo - After" loading="lazy">
    <figcaption>After</figcaption>
  </figure>
</div>

<video class="sm-demo" src="/media/history.en.mp4" poster="/media/history-before.en.jpg" width="1280" height="720" aria-label="Undo and Redo" muted loop playsinline controls preload="none"></video>

## Quick use

| Keys | What it does |
| --- | --- |
| `Ctrl + Z` | undo the last marker action |
| `Ctrl + Y` | redo the last undone action |

The combos above are the defaults; all except `Esc` can be rebound on the Options page (`Ctrl + ,` at chrome://extensions/shortcuts).

## Step by step and tips

::: details Show the full guide

### Before you start

- Place or remove a few markers first.

### Step by step

1. Press `Ctrl + Z` to undo the last marker action.
2. Press `Ctrl + Y` to redo it.
3. Undo and redo cover creating and deleting markers, loading a slot, and hiding a layer.

### Tips

- With nothing to undo, `Ctrl + Z` goes to the page as usual (for example to undo your typing).
- `Undo depth` (10-500 steps) is under Options > `Marking Behavior`.

:::
