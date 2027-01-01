---
title: "Take a screenshot of a web page after a few seconds"
description: "Wait a few seconds before the picture, so you have time to open a menu. Smart Mark is a free Chrome extension to mark and highlight any web page with keyboard shortcuts."
---

# Capture delay

Wait a few seconds before the picture, so you have time to open a menu.

<div class="sm-media">
<video class="sm-demo" src="/media/capture-delay.en.mp4" poster="/media/capture-delay-before.en.jpg" width="1280" height="720" aria-label="Capture delay" muted loop playsinline controls preload="none"></video>
<a class="sm-button sm-button--brand sm-watch" href="https://www.youtube.com/watch?v=qp7PZN3tBr0&amp;t=530s" data-video="qp7PZN3tBr0?start=530&amp;end=582">&#9654; Guide video</a>
</div>

## How to use

1. Press `Ctrl + Alt + ,` to open Options. Open `Capture & Export`, set `Capture delay` to `5 seconds`.
2. Go back to the page. Press `Alt + Y`. The command search opens. Type "export screenshot", press `Enter`.
3. Open the menu during the countdown. The picture is taken at the end. Press `Ctrl + J`, then click the picture to open it.

**You get:** A picture with the open menu in it.

**Use it to:** capture a menu that closes when you click elsewhere.

::: warning * There is a faster key: `Ctrl + Shift + Alt + S`, off after the install.
Switch on: `Ctrl + Alt + ,` > `Keyboard Shortcuts` > tick "Export screenshot with markers".
:::

[Add Smart Mark to Chrome](https://chromewebstore.google.com/detail/smart-mark/hpoalckkedhkjeanpkgjimcnljbddogl), it is free.

::: details Keys and full guide

### Quick use

| Keys | What it does |
| --- | --- |
| `Ctrl + Shift + Alt + S` * | download the picture as a PNG file |
| `Esc` | cancel a countdown |

The combos above are the defaults; all except `Esc` can be changed on the Options page (`Ctrl + Alt + ,`). The popup key `Ctrl + ,` is changed at chrome://extensions/shortcuts.

![The rows to tick in Options, section Keyboard Shortcuts](/media/keys-on/crop-clipboard.en.png)

Needs Smart Mark 1.1.0 or later.

### Before you start

- Smart Mark installed.
- A page with at least one marker on it.

### Wait before capturing

- Options > `Capture & Export` > `Capture delay`: `Off` (default), `3 seconds`, `5 seconds` or `10 seconds`.
- It applies to the screenshot download and the clipboard copy. Crop mode and the guide export do not wait.
- A toast counts Capturing in 3, 2, 1, then renders. Use the time to open a menu or hover something. `Esc` cancels (Capture canceled) and nothing is saved; switching Smart Mark off for the site cancels it too. A second press of the key during the countdown only shows the count again.
- Copying to the clipboard works with a delay of about 3 seconds. At 5 seconds or more the browser refuses and the picture is saved as a file, unless you click or press a key during the countdown.

### Tips

- A page longer than the window is drawn from a copy of it. A menu that opens only on mouse hover (CSS `:hover`) and a video or an embedded page of another site are not in it. Crop takes the screen as it is, videos and embedded pages included.

:::
