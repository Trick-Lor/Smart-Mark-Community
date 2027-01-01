---
title: "Copy a screenshot of a web page"
description: "Take a picture of the page with its red box, and paste it right into a chat, a document or a drawing board. Smart Mark is a free Chrome extension to mark and highlight any web page with keyboard shortcuts."
---

# Copy screenshot with markers

Take a picture of the page with its red box, and paste it right into a chat, a document or a drawing board.

<div class="sm-media">
<video class="sm-demo" src="/media/copy-screenshot.en.mp4" poster="/media/copy-screenshot-before.en.jpg" width="1280" height="720" aria-label="Copy screenshot with markers" muted loop playsinline controls preload="none"></video>
<a class="sm-button sm-button--brand sm-watch" href="https://www.youtube.com/watch?v=qp7PZN3tBr0&amp;t=583s" data-video="qp7PZN3tBr0?start=583&amp;end=619">&#9654; Guide video</a>
</div>

## How to use

1. Press `Alt + Z`, click what you want to show, press `Esc`.
2. Press `Alt + Y`. The command search opens. Type "copy screenshot", press `Enter`.
3. Go to where you want it, press `Ctrl + V`. The picture shows.

**You get:** The picture is right where you pasted it, with no file to look for.

**Use it to:** send a quick picture of a mistake to your team.

::: warning * There is a faster key: `Ctrl + Shift + Alt + C`, off after the install.
Switch on: `Ctrl + Alt + ,` > `Keyboard Shortcuts` > tick "Copy screenshot with markers".
:::

[Add Smart Mark to Chrome](https://chromewebstore.google.com/detail/smart-mark/hpoalckkedhkjeanpkgjimcnljbddogl), it is free.

::: details Keys and full guide

### Quick use

| Keys | What it does |
| --- | --- |
| `Ctrl + Shift + Alt + C` * | copy a picture of the page with its markers to the clipboard |

The combos above are the defaults; all except `Esc` can be changed on the Options page (`Ctrl + Alt + ,`). The popup key `Ctrl + ,` is changed at chrome://extensions/shortcuts.

![The rows to tick in Options, section Keyboard Shortcuts](/media/keys-on/crop-clipboard.en.png)

Needs Smart Mark 1.1.0 or later.

### Before you start

- Smart Mark installed.
- A page with at least one marker on it.

### Copy to the clipboard

1. Mark what you want to point out.
2. Press `Ctrl + Shift + Alt + C`. A toast says Screenshot copied. On a page longer than the window, Taking screenshot comes first.
3. Paste the picture into a chat, a document or a bug report.
4. `Ctrl + Shift + Alt + S` downloads the same picture as a file instead (see Screenshot with Markers).

### When the clipboard says no

- A page or the browser can refuse the clipboard: a page that is not secure, a page policy that blocks it, a window that lost focus, or a picture that took too long to render after your key press.
- Then Smart Mark saves the picture as a file and the toast says Saved as file. Look in your downloads.

### Tips

- A page longer than the window is drawn from a copy of it. A menu that opens only on mouse hover (CSS `:hover`) and a video or an embedded page of another site are not in it. Crop takes the screen as it is, videos and embedded pages included.
- The picture is made inside your browser and nothing is uploaded.
- A page whose rendered size is over 30 000 px on a side, or about 67 million pixels in all, cannot be captured: the toast says Screenshot failed.
- A redaction is always covered in the picture, whatever mode is on.

:::
