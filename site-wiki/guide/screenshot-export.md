---
title: "Screenshot a web page with your markers"
description: "Put a red box around what matters on a web page, then save the page as a picture to send. Smart Mark is a free Chrome extension to mark and highlight any web page with keyboard shortcuts."
---

# Screenshot with Markers

Put a red box around what matters on a web page, then save the page as a picture to send.

<div class="sm-media">
<video class="sm-demo" src="/media/screenshot-export.en.mp4" poster="/media/screenshot-export-before.en.jpg" width="1280" height="720" aria-label="Screenshot with Markers" muted loop playsinline controls preload="none"></video>
<a class="sm-button sm-button--brand sm-watch" href="https://www.youtube.com/watch?v=qp7PZN3tBr0&amp;t=500s" data-video="qp7PZN3tBr0?start=500&amp;end=529">&#9654; Guide video</a>
</div>

## How to use

1. Press `Alt + Z`, click what you want to show. A red box shows. Press `Esc`, the box stays.
2. Press `Alt + Y`. The command search opens. Type "export screenshot", press `Enter`.
3. Press `Ctrl + J` to see the downloaded file. Click the picture to open it.

**You get:** 1 PNG picture of the whole page, with the red box in it.

**Use it to:** send a picture of a bug, and the person who fixes it sees it at once.

::: warning * There is a faster key: `Ctrl + Shift + Alt + S`, off after the install.
Switch on: `Ctrl + Alt + ,` > `Keyboard Shortcuts` > tick "Export screenshot with markers".
:::

[Add Smart Mark to Chrome](https://chromewebstore.google.com/detail/smart-mark/hpoalckkedhkjeanpkgjimcnljbddogl), it is free.

::: details Keys and full guide

### Quick use

| Keys | What it does |
| --- | --- |
| `Ctrl + Shift + Alt + S` * | download a PNG of the page with its markers |

The combos above are the defaults; all except `Esc` can be changed on the Options page (`Ctrl + Alt + ,`). The popup key `Ctrl + ,` is changed at chrome://extensions/shortcuts.

![The rows to tick in Options, section Keyboard Shortcuts](/media/keys-on/screenshot-export.en.png)

Needs Smart Mark 1.1.0 or later.

### Before you start

- Smart Mark installed.
- A page with at least one marker on it.

### Step by step

1. Mark what you want to point out.
2. Press `Ctrl + Shift + Alt + S`.
3. Smart Mark takes a picture of the whole page together with its markers and downloads `smart-mark-<site>-<date>.png`.
4. A toast confirms the download, or tells you when there is no picture (Screenshot failed).

### Tips

- A page longer than the window is drawn for the picture: a video or an embedded page of another site is missing. Crop (`Alt + C`) takes what is on the screen exactly as it is.
- A page whose rendered size is over 30 000 px on a side, or about 67 million pixels in all, is refused with the toast Screenshot failed.
- A redaction is always covered in the picture, whatever mode is on.
- Toasts and the labeled Scan Image mode boxes are left out of the picture.
- Layers you hid stay hidden in the picture (see Hide Layer Mode).
- The image is made inside your browser. Nothing is uploaded.

:::
