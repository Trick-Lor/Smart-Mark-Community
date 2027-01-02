---
title: "Capture part of a web page"
description: "Drag a box, and only what is inside it becomes a picture. Smart Mark is a free Chrome extension to mark and highlight any web page with keyboard shortcuts."
---

# Crop Mode

Drag a box, and only what is inside it becomes a picture.

<div class="sm-media">
<video class="sm-demo" src="/media/crop-mode.en.mp4" poster="/media/crop-mode-before.en.jpg" width="1280" height="720" aria-label="Crop Mode" muted loop playsinline controls preload="none"></video>
<a class="sm-button sm-button--brand sm-watch" href="https://www.youtube.com/watch?v=zNSFNo7qDgM&amp;t=620s" data-video="zNSFNo7qDgM?start=620&amp;end=644">&#9654; Guide video</a>
</div>

## How to use

1. Press `Alt + Y`. The command search opens. Type "crop", press `Enter`.
2. Hold the mouse, drag around the part you need, let go. The picture is downloaded.
3. Press `Ctrl + J` to see the downloaded file. Click the picture to open it.

**You get:** 1 PNG picture with only the part you chose.

**Use it to:** take just the photo of the bird out of an article.

::: warning * There is a faster key: `Alt + C`, off after the install.
Switch on: `Ctrl + Alt + ,` > `Keyboard Shortcuts` > tick "Crop mode on / off".
:::

[Add Smart Mark to Chrome](https://chromewebstore.google.com/detail/smart-mark/hpoalckkedhkjeanpkgjimcnljbddogl), it is free.

::: details Keys and full guide

### Quick use

| Keys | What it does |
| --- | --- |
| `Alt + C` * | turn Crop mode on or off (drag a box to capture it) |

The combos above are the defaults; all except `Esc` can be changed on the Options page (`Ctrl + Alt + ,`). The popup key `Ctrl + ,` is changed at chrome://extensions/shortcuts.

![The rows to tick in Options, section Keyboard Shortcuts](/media/keys-on/crop-clipboard.en.png)

Needs Smart Mark 1.1.0 or later.

### Before you start

- Smart Mark installed.
- A page with at least one marker on it.

### Crop one region

1. Press `Alt + C` to turn on Crop mode. A toast says Crop: ON.
2. Drag a box over the part you want and release. The picture is what you see in the box, with your markers on it and as sharp as your screen.
3. A box smaller than 8 px on a side exports nothing. After one capture the mode ends.
4. Where it goes: Options > `Capture & Export` > `Crop mode saves to`: `File` (default, a `...-region.png` download) or `Clipboard`.

### Tips

- A page longer than the window is drawn from a copy of it. A menu that opens only on mouse hover (CSS `:hover`) and a video or an embedded page of another site are not in it. Crop takes the screen as it is, videos and embedded pages included.
- The picture is made inside your browser and nothing is uploaded.
- A redaction is always covered in the picture, whatever mode is on.

:::
