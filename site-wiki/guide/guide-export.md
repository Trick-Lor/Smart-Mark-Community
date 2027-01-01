---
title: "Make a step-by-step guide from a web page"
description: "Mark each step, and Smart Mark makes a guide with pictures. Smart Mark is a free Chrome extension to mark and highlight any web page with keyboard shortcuts."
---

# Step-by-step Guide Export

Mark each step, and Smart Mark makes a guide with pictures.

<div class="sm-media">
<video class="sm-demo" src="/media/guide-export.en.mp4" poster="/media/guide-export-before.en.jpg" width="1280" height="720" aria-label="Step-by-step Guide Export" muted loop playsinline controls preload="none"></video>
<a class="sm-button sm-button--brand sm-watch" href="https://www.youtube.com/watch?v=qp7PZN3tBr0&amp;t=645s" data-video="qp7PZN3tBr0?start=645&amp;end=677">&#9654; Guide video</a>
</div>

## How to use

1. Press `Alt + Y`. The command search opens. Type "step numbers", press `Enter`. Then press `Alt + Z`, click the things one after the other, press `Esc`.
2. Press `Alt + Y`. The command search opens. Type "step-by-step guide", press `Enter`. A ZIP file is downloaded.
3. Press `Ctrl + J`, open the ZIP, extract it. Open `guide.md` in [VS Code](https://code.visualstudio.com/), a free program, then press `Ctrl + Shift + V` to see the pictures.

**You get:** 1 guide with a picture for each step.

**Use it to:** show someone how to order a book.

::: warning * There is a faster key: `Ctrl + Shift + Alt + G`, off after the install.
Switch on: `Ctrl + Alt + ,` > `Keyboard Shortcuts` > tick "Export a step-by-step guide".
:::

[Add Smart Mark to Chrome](https://chromewebstore.google.com/detail/smart-mark/hpoalckkedhkjeanpkgjimcnljbddogl), it is free.

::: details Keys and full guide

### Quick use

| Keys | What it does |
| --- | --- |
| `Ctrl + Shift + Alt + G` * | download the step-by-step guide as a ZIP |
| `Alt + N` * | step numbers on or off |

The combos above are the defaults; all except `Esc` can be changed on the Options page (`Ctrl + Alt + ,`). The popup key `Ctrl + ,` is changed at chrome://extensions/shortcuts.

![The rows to tick in Options, section Keyboard Shortcuts](/media/keys-on/guide-export.en.png)

Needs Smart Mark 1.1.0 or later.

### Before you start

- Smart Mark installed.
- A page with markers, ideally numbered and with labels or notes (see Labels, Notes and Steps).

### Step by step

1. Press `Alt + N` to switch step numbers on, then mark the things in the order you want people to follow.
2. Optional: write a label (`Alt + L`) and a note (`Alt + M`) on each marker.
3. Press `Ctrl + Shift + Alt + G`.
4. Smart Mark downloads `smart-mark-guide-<site>-<date>.zip` and a toast says Guide saved.

### What is in the ZIP

- `guide.md`: a title, the page address without its query and hash, the date, the page picture, the numbered steps in order (each with its label, close-up and note), then the unnumbered markers that carry a label or a note.
- `page.png`: the page with its markers.
- `step-1.png`, `step-2.png` and so on: one close-up per step, the marker plus 60 px around it.
- Text from the page and text you typed is escaped, so it cannot break the Markdown.

### Tips

- With nothing to say on the page (no numbers, labels or notes), a toast says Nothing to export and nothing is downloaded.
- The ZIP is built inside your browser. Nothing is uploaded.
- A page whose rendered size is over 30 000 px on a side, or about 67 million pixels in all, is refused with the toast Screenshot failed. Redactions are always covered in the pictures.
- Capture delay and Crop mode do not apply to the guide export.

:::
