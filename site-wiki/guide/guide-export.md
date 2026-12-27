---
title: "Step-by-step Guide Export"
description: "Turn a marked page into a small how-to: one key downloads a ZIP with a Markdown guide, a picture of the page and a close-up picture of every numbered step."
---

# Step-by-step Guide Export

Turn a marked page into a small how-to: one key downloads a ZIP with a Markdown guide, a picture of the page and a close-up picture of every numbered step.

::: warning Keys off by default
1. Open Options (`Ctrl + Alt + ,`) > `Keyboard Shortcuts`.
2. Tick the box in front of each row ringed in the picture. It works at once, no reload. `Turn all on` above the list switches on every key at once.

![The rows to tick in Options, section Keyboard Shortcuts](/media/keys-on/guide-export.en.png)

Or skip the keys: open the command palette (`Alt + Y`), type the tool's name, press `Enter`.

Needs Smart Mark 1.1.0 or later.
:::

<div class="sm-before-after">
  <figure>
    <img src="/media/guide-export-before.en.jpg" alt="Step-by-step Guide Export - Before" loading="lazy">
    <figcaption>Before</figcaption>
  </figure>
  <figure>
    <img src="/media/guide-export-after.en.jpg" alt="Step-by-step Guide Export - After" loading="lazy">
    <figcaption>After</figcaption>
  </figure>
</div>

<video class="sm-demo" src="/media/guide-export.en.mp4" poster="/media/guide-export-before.en.jpg" width="1280" height="720" aria-label="Step-by-step Guide Export" muted loop playsinline controls preload="none"></video>

## Quick use

| Keys | What it does |
| --- | --- |
| `Ctrl + Shift + Alt + G` | download the step-by-step guide as a ZIP |
| `Alt + N` | step numbers on or off |

The combos above are the defaults; all except `Esc` can be rebound on the Options page (`Ctrl + ,` at chrome://extensions/shortcuts).

## Step by step and tips

::: details Show the full guide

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

- With nothing to say on the page (no numbers, labels or notes), a toast tells you and nothing is downloaded.
- The ZIP is built inside your browser. Nothing is uploaded.
- A page whose rendered size is over 30 000 px on a side, or about 67 million pixels in all, is refused with the Screenshot export failed toast. Redactions are always covered in the pictures.
- Capture delay and Crop mode do not apply to the guide export.

:::
