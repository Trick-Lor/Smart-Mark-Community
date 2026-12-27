---
title: "Free Draw Mode"
description: "Draw a rectangular marker anywhere on the page, not tied to any element."
---

# Free Draw Mode

Draw a rectangular marker anywhere on the page, not tied to any element. Drag it out freely, or click two opposite corners for precision.

<div class="sm-before-after">
  <figure>
    <img src="/media/free-draw-before.en.jpg" alt="Free Draw Mode - Before" loading="lazy">
    <figcaption>Before</figcaption>
  </figure>
  <figure>
    <img src="/media/free-draw-after.en.jpg" alt="Free Draw Mode - After" loading="lazy">
    <figcaption>After</figcaption>
  </figure>
</div>

<video class="sm-demo" src="/media/free-draw.en.mp4" poster="/media/free-draw-before.en.jpg" width="1280" height="720" aria-label="Free Draw Mode" muted loop playsinline controls preload="none"></video>

## Quick use

| Keys | What it does |
| --- | --- |
| `Alt + X` | turn Free Draw mode on or off (drag to draw) |
| `Shift + X` | pin the first corner, then click the opposite one |
| `Ctrl + Shift + X` | click to remove Free Draw markers |
| `Ctrl + Shift + Alt + X` | remove all Free Draw markers |
| `Esc` | exit the mode |

The combos above are the defaults; all except `Esc` can be rebound on the Options page (`Ctrl + ,` at chrome://extensions/shortcuts).

## Step by step and tips

::: details Show the full guide

### Before you start

- Install Smart Mark and pin its icon.
- Open any normal web page.

### Step by step

1. Press `Alt + X` to turn on Free Draw mode.
2. Click and drag on the page to draw a rectangle, then release to place the marker.
3. For an exact box (optional): point at the first corner, press `Shift + X` to pin it, then click the opposite corner. After that marker you are back to dragging.
4. Repeat to draw more markers.
5. Press `Esc` to exit when you are done.

### Shape the marker (optional)

- `Alt + O` - change the shape: Rectangle, Oval, or Diamond.
- `Alt + W` - change the fit: Inscribe, Median, or Circumscribe.
- `Alt + =` / `Alt + -` - grow or shrink the box by 5 px.
- `Alt + ]` / `Alt + [` - round the corners 1 px more or less (Rectangle and Diamond).
- Open the Options page to set the Free Draw color.

### Undo and clean up

- `Ctrl + Z` undo the last marker, `Ctrl + Y` redo.
- `Ctrl + Shift + X`, then click a marker to remove just that one. Press `Ctrl + Shift + X` again, or `Esc`, to leave remove mode.
- `Ctrl + Shift + Alt + X` remove all Free Draw markers at once.
- With no Free Draw marker on the page these two keys do nothing and go to the page as usual.

### Save your work

- `Ctrl + Shift + Alt + 0-9` save the current markers to slot 0-9.
- `Alt + 0-9` load the markers back from a slot.

### Tips

- While dragging, a blue outline shows the raw box from your start point, so you can place it precisely. It hides itself when the preview already covers the same box (Rectangle with no offset).
- Two-corner clicks are handy when a clean drag is hard (for example across scrolling content). Press `Shift + X` again for each such box; it works only while Free Draw is on, otherwise the key goes to the page.

:::
