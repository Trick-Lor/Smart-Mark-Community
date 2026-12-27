---
title: "Screenshot with Markers"
description: "Download a PNG of the page with your markers drawn on it - ready to paste into a bug report, a document, or a chat."
---

# Screenshot with Markers

Download a PNG of the page with your markers drawn on it - ready to paste into a bug report, a document, or a chat.

::: warning Keys off by default
1. Open Options (`Ctrl + Alt + ,`) > `Keyboard Shortcuts`.
2. Tick the box in front of each row ringed in the picture. It works at once, no reload. `Turn all on` above the list switches on every key at once.

![The rows to tick in Options, section Keyboard Shortcuts](/media/keys-on/screenshot-export.en.png)

Or skip the keys: open the command palette (`Alt + Y`), type the tool's name, press `Enter`.

Needs Smart Mark 1.1.0 or later.
:::

<div class="sm-before-after">
  <figure>
    <img src="/media/screenshot-export-before.en.jpg" alt="Screenshot with Markers - Before" loading="lazy">
    <figcaption>Before</figcaption>
  </figure>
  <figure>
    <img src="/media/screenshot-export-after.en.jpg" alt="Screenshot with Markers - After" loading="lazy">
    <figcaption>After</figcaption>
  </figure>
</div>

<video class="sm-demo" src="/media/screenshot-export.en.mp4" poster="/media/screenshot-export-before.en.jpg" width="1280" height="720" aria-label="Screenshot with Markers" muted loop playsinline controls preload="none"></video>

## Quick use

| Keys | What it does |
| --- | --- |
| `Ctrl + Shift + Alt + S` | download a PNG of the page with its markers |

The combos above are the defaults; all except `Esc` can be rebound on the Options page (`Ctrl + ,` at chrome://extensions/shortcuts).

## Step by step and tips

::: details Show the full guide

### Before you start

- Smart Mark installed.
- A page with at least one marker on it.

### Step by step

1. Mark what you want to point out.
2. Press `Ctrl + Shift + Alt + S`.
3. Smart Mark takes a picture of the whole page together with its markers and downloads `smart-mark-<site>-<date>.png`.
4. A toast confirms the download, or tells you when there is no picture (Screenshot export failed).

### Tips

- A page longer than the window is drawn for the picture: a video or an embedded page of another site is missing. Crop (`Alt + C`) takes what is on the screen exactly as it is.
- A page whose rendered size is over 30 000 px on a side, or about 67 million pixels in all, is refused with the Screenshot export failed toast.
- A redaction is always covered in the picture, whatever mode is on.
- Toasts and the labeled Image mode boxes are left out of the picture.
- Layers you hid stay hidden in the picture (see Hide Layer Mode).
- The image is made inside your browser. Nothing is uploaded.

:::
