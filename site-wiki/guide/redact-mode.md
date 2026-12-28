---
title: "Blur private details on a web page"
description: "Drag to blur or cover private details. Smart Mark is a free Chrome extension to mark and highlight any web page with keyboard shortcuts."
---

# Redact Mode

Drag to blur or cover private details.

::: warning Keys off by default
1. Open Options (`Ctrl + Alt + ,`) > `Keyboard Shortcuts`.
2. Tick the box in front of each row ringed in the picture. It works at once, no reload. `Turn all on` above the list switches on every key at once.

![The rows to tick in Options, section Keyboard Shortcuts](/media/keys-on/redact-mode.en.png)

Or skip the keys: open the command palette (`Alt + Y`), type the tool's name, press `Enter`.

Needs Smart Mark 1.1.0 or later.
:::

<div class="sm-before-after">
  <figure>
    <img src="/media/redact-mode-before.en.jpg" alt="Redact Mode - Before" loading="lazy">
    <figcaption>Before</figcaption>
  </figure>
  <figure>
    <img src="/media/redact-mode-after.en.jpg" alt="Redact Mode - After" loading="lazy">
    <figcaption>After</figcaption>
  </figure>
</div>

<video class="sm-demo" src="/media/redact-mode.en.mp4" poster="/media/redact-mode-before.en.jpg" width="1280" height="720" aria-label="Redact Mode" muted loop playsinline controls preload="none"></video>

## Quick use

| Keys | What it does |
| --- | --- |
| `Alt + B` | turn Redact mode on or off (drag to cover) |
| `Ctrl + Shift + X` | click to remove a redaction |
| `Esc` | drop the drag in progress and leave the mode |

The combos above are the defaults; all except `Esc` can be rebound on the Options page (`Ctrl + ,` at chrome://extensions/shortcuts).

## Step by step and tips

::: details Show the full guide

### Before you start

- Smart Mark installed.
- Open any normal web page.

### Hide with Redact

1. Press `Alt + B` to turn on Redact mode. A toast says Redact: ON.
2. Drag a box over what you want to hide and release. A drag shorter than 6 px draws nothing; `Esc` during a drag drops it and leaves the mode.
3. `Redact style` in Options > `Labels & Annotations`: `Blur` (default) or `Solid box`. A redaction keeps the style it was drawn with.
4. In every picture Smart Mark makes (screenshot download, clipboard copy, Crop, guide export) a redaction is always covered, whatever mode is on: a blur redaction is turned into coarse blocks and blurred, and a solid one is painted over; both are applied before marker frames, labels and badges are drawn.

### What a redaction does not do

- A redaction hides what is seen on the page and in the exported picture. The page's own text is still in the page underneath.
- So use it to keep a name or a number out of a screenshot, not as a way to protect it.

### Work with it like any marker

- `Ctrl + Z` undo, `Ctrl + Y` redo. `Ctrl + Shift + X`, then click, removes one; `Ctrl + Shift + Alt + X` removes all Free Draw markers, arrows and redactions included; `Ctrl + Shift + Alt + D` clears the page. With no Free Draw marker, arrow or redaction on the page, `Ctrl + Shift + X` and `Ctrl + Shift + Alt + X` do nothing and go to the page.
- Slots, profiles and the screenshot export include redactions.
- A redaction takes no step number.
- Move or resize it in Edit mode (see Edit Mode: Move and Resize).

:::
