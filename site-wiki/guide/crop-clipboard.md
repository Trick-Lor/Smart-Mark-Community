---
title: "Crop, Clipboard and Capture Delay"
description: "Capture the page with its markers the way you need it: copy the picture to the clipboard, cut out only one region, or wait a few seconds first so you can open a menu."
---

# Crop, Clipboard and Capture Delay

Capture the page with its markers the way you need it: copy the picture to the clipboard, cut out only one region, or wait a few seconds first so you can open a menu.

::: warning Keys off by default
1. Open Options (`Ctrl + Alt + ,`) > `Keyboard Shortcuts`.
2. Tick the box in front of each row ringed in the picture. It works at once, no reload. `Turn all on` above the list switches on every key at once.

![The rows to tick in Options, section Keyboard Shortcuts](/media/keys-on/crop-clipboard.en.png)

Or skip the keys: open the command palette (`Alt + Y`), type the tool's name, press `Enter`.

Needs Smart Mark 1.1.0 or later.
:::

<div class="sm-before-after">
  <figure>
    <img src="/media/crop-clipboard-before.en.jpg" alt="Crop, Clipboard and Capture Delay - Before" loading="lazy">
    <figcaption>Before</figcaption>
  </figure>
  <figure>
    <img src="/media/crop-clipboard-after.en.jpg" alt="Crop, Clipboard and Capture Delay - After" loading="lazy">
    <figcaption>After</figcaption>
  </figure>
</div>

<video class="sm-demo" src="/media/crop-clipboard.en.mp4" poster="/media/crop-clipboard-before.en.jpg" width="1280" height="720" aria-label="Crop, Clipboard and Capture Delay" muted loop playsinline controls preload="none"></video>

## Quick use

| Keys | What it does |
| --- | --- |
| `Ctrl + Shift + Alt + C` | copy a picture of the page with its markers to the clipboard |
| `Alt + C` | turn Crop mode on or off (drag a box to capture it) |
| `Ctrl + Shift + Alt + S` | download the picture as a PNG file |
| `Esc` | cancel a countdown |

The combos above are the defaults; all except `Esc` can be rebound on the Options page (`Ctrl + ,` at chrome://extensions/shortcuts).

## Step by step and tips

::: details Show the full guide

### Before you start

- Smart Mark installed.
- A page with at least one marker on it.

### Copy to the clipboard

1. Mark what you want to point out.
2. Press `Ctrl + Shift + Alt + C`. A toast says Screenshot copied. On a page longer than the window, Rendering the page... comes first.
3. Paste the picture into a chat, a document or a bug report.
4. `Ctrl + Shift + Alt + S` downloads the same picture as a file instead (see Screenshot with Markers).

### When the clipboard says no

- A page or the browser can refuse the clipboard: a page that is not secure, a page policy that blocks it, a window that lost focus, or a picture that took too long to render after your key press.
- Then Smart Mark saves the picture as a file and the toast says Could not copy here - saved as a file instead. Look in your downloads.

### Crop one region

1. Press `Alt + C` to turn on Crop mode. A toast says Crop: ON.
2. Drag a box over the part you want and release. The picture is what you see in the box, with your markers on it and as sharp as your screen.
3. A box smaller than 8 px on a side exports nothing. After one capture the mode ends.
4. Where it goes: Options > `Capture & Export` > `Crop mode saves to`: `File` (default, a `...-region.png` download) or `Clipboard`.

### Wait before capturing

- Options > `Capture & Export` > `Capture delay`: `Off` (default), `3 seconds`, `5 seconds` or `10 seconds`.
- It applies to the screenshot download and the clipboard copy. Crop mode and the guide export do not wait.
- A toast counts Capturing in 3, 2, 1, then renders. Use the time to open a menu or hover something. `Esc` cancels (Capture canceled) and nothing is saved; switching Smart Mark off for the site cancels it too. A second press of the key during the countdown only shows the count again.
- Copying to the clipboard works with a delay of about 3 seconds. At 5 seconds or more the browser refuses and the picture is saved as a file, unless you click or press a key during the countdown.

### Tips

- A page longer than the window is drawn from a copy of it. A menu that opens only on mouse hover (CSS `:hover`) and a video or an embedded page of another site are not in it. Crop takes the screen as it is, videos and embedded pages included.
- The picture is made inside your browser and nothing is uploaded.
- A page whose rendered size is over 30 000 px on a side, or about 67 million pixels in all, cannot be captured: the toast says Screenshot export failed.
- A redaction is always covered in the picture, whatever mode is on.

:::
