---
title: "Draw arrows on a web page"
description: "Drag to draw an arrow that points at the right place on a page. Smart Mark is a free Chrome extension to mark and highlight any web page with keyboard shortcuts."
---

# Arrow Mode

Drag to draw an arrow that points at the right place on a page.

<div class="sm-media">
<video class="sm-demo" src="/media/arrow-mode.en.mp4" poster="/media/arrow-mode-before.en.jpg" width="1280" height="720" aria-label="Arrow Mode" muted loop playsinline controls preload="none"></video>
<a class="sm-button sm-button--brand sm-watch" href="https://www.youtube.com/watch?v=zNSFNo7qDgM&amp;t=214s" data-video="zNSFNo7qDgM?start=214&amp;end=233">&#9654; Guide video</a>
</div>

## How to use

1. Press `Alt + Y`. The command search opens. Type "arrow", press `Enter`.
2. Hold the mouse where the arrow starts, drag to the place, let go. The arrow shows.
3. Press `Esc` to stop. The arrow stays.

**You get:** An arrow on the page, pointing at the place.

**Use it to:** point at one place on a picture of the Earth.

::: warning * There is a faster key: `Alt + R`, off after the install.
Switch on: `Ctrl + Alt + ,` > `Keyboard Shortcuts` > tick "Arrow mode on / off".
:::

[Add Smart Mark to Chrome](https://chromewebstore.google.com/detail/smart-mark/hpoalckkedhkjeanpkgjimcnljbddogl), it is free.

::: details Keys and full guide

### Quick use

| Keys | What it does |
| --- | --- |
| `Alt + R` * | turn Arrow mode on or off (drag to draw) |
| `Ctrl + Shift + X` | click to remove an arrow |
| `Esc` | drop the drag in progress and leave the mode |

The combos above are the defaults; all except `Esc` can be changed on the Options page (`Ctrl + Alt + ,`). The popup key `Ctrl + ,` is changed at chrome://extensions/shortcuts.

![The rows to tick in Options, section Keyboard Shortcuts](/media/keys-on/arrow-mode.en.png)

Needs Smart Mark 1.1.0 or later.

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
