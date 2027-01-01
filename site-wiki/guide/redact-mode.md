---
title: "Blur private details on a web page"
description: "Drag over private details, and that part is blurred. Smart Mark is a free Chrome extension to mark and highlight any web page with keyboard shortcuts."
---

# Redact Mode

Drag over private details, and that part is blurred.

<div class="sm-media">
<video class="sm-demo" src="/media/redact-mode.en.mp4" poster="/media/redact-mode-before.en.jpg" width="1280" height="720" aria-label="Redact Mode" muted loop playsinline controls preload="none"></video>
<a class="sm-button sm-button--brand sm-watch" href="https://www.youtube.com/watch?v=qp7PZN3tBr0&amp;t=234s" data-video="qp7PZN3tBr0?start=234&amp;end=254">&#9654; Guide video</a>
</div>

## How to use

1. Press `Alt + Y`. The command search opens. Type "redact", press `Enter`.
2. Hold the mouse, drag over what must be covered, let go. It turns blurry.
3. Press `Esc` to stop. The cover stays.

**You get:** That part is blurred on the page itself, so a picture of it is blurred too.

**Use it to:** cover the email column before you send a picture.

::: warning * There is a faster key: `Alt + B`, off after the install.
Switch on: `Ctrl + Alt + ,` > `Keyboard Shortcuts` > tick "Redact mode on / off".
:::

[Add Smart Mark to Chrome](https://chromewebstore.google.com/detail/smart-mark/hpoalckkedhkjeanpkgjimcnljbddogl), it is free.

::: details Keys and full guide

### Quick use

| Keys | What it does |
| --- | --- |
| `Alt + B` * | turn Redact mode on or off (drag to cover) |
| `Ctrl + Shift + X` | click to remove a redaction |
| `Esc` | drop the drag in progress and leave the mode |

The combos above are the defaults; all except `Esc` can be changed on the Options page (`Ctrl + Alt + ,`). The popup key `Ctrl + ,` is changed at chrome://extensions/shortcuts.

![The rows to tick in Options, section Keyboard Shortcuts](/media/keys-on/redact-mode.en.png)

Needs Smart Mark 1.1.0 or later.

### Before you start

- Smart Mark installed.
- Open any normal web page.

### Hide with Redact

1. Press `Alt + B` to turn on Redact mode. A toast says Redact: ON.
2. Drag a box over what you want to hide and release. A drag shorter than 6 px draws nothing; `Esc` during a drag drops it and leaves the mode.
3. `Redact style` in Options > `Labels & Annotations`: `Blur` (default) or `Solid box`. `Blur strength` in the same place sets the blur on the page, 5 to 100 px, 10 by default; large letters need more. A redaction keeps the style and strength it was drawn with.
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
