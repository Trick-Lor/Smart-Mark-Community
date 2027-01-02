---
title: "Put a box around text on a web page"
description: "Select some text, and a red box goes around it. Smart Mark is a free Chrome extension to mark and highlight any web page with keyboard shortcuts."
---

# Mark text: box

Select some text, and a red box goes around it.

<div class="sm-media">
<video class="sm-demo" src="/media/mark-text.en.mp4" poster="/media/mark-text-before.en.jpg" width="1280" height="720" aria-label="Mark text: box" muted loop playsinline controls preload="none"></video>
<a class="sm-button sm-button--brand sm-watch" href="https://www.youtube.com/watch?v=zNSFNo7qDgM&amp;t=149s" data-video="zNSFNo7qDgM?start=149&amp;end=175">&#9654; Guide video</a>
</div>

## How to use

1. Hold the mouse and drag over the text to select it.
2. Right-click the text, open `Smart Mark`.
3. Choose `Mark text: box`. A red box shows.

**You get:** A red box around just that text.

**Use it to:** show someone which sentence to read.

[Add Smart Mark to Chrome](https://chromewebstore.google.com/detail/smart-mark/hpoalckkedhkjeanpkgjimcnljbddogl), it is free.

::: details Keys and full guide

### Quick use

| Keys | What it does |
| --- | --- |
| `Ctrl + Z` | undo the last mark, a whole highlight included |
| `Ctrl + Alt + ,` | open the Options page to bind the shortcut |

The combos above are the defaults; all except `Esc` can be changed on the Options page (`Ctrl + Alt + ,`). The popup key `Ctrl + ,` is changed at chrome://extensions/shortcuts.

Needs Smart Mark 1.1.0 or later.

### Before you start

- Smart Mark installed.
- A page with text you want to point out.

### Step by step

1. Select the text with the mouse.
2. Right-click it and open Smart Mark.
3. Pick Mark text: box (one marker around the selection) or Mark text: highlight lines (one band per line).
4. The text is marked, the selection is cleared, and a toast confirms it.

### With a shortcut

- Mark selected text has no key at first. Give it one in Options > `Keyboard Shortcuts`, for example `Alt + I`.
- The shortcut marks in the default style: Options > `Marker Configuration` > `Selected text` > `Default text style` (`Box` or `Highlight lines`).
- Once bound, the right-click item of the default style shows the key, for example Mark text: box (Alt+I). Rebind the key or switch the language and the menu follows at once.

### Tips

- A highlight is one marker however many lines it covers: one `Ctrl + Z` removes it, and a slot saves it whole.
- The box style uses your current shape, fit, offset, and `Marker` color. The highlight uses `Text highlight` (Options > `Colors & Style`), yellow by default.
- Text inside an input or a text area cannot be marked; select text on the page itself.
- A selection of more than about 2 000 lines is not marked; a toast says Area too large.

:::
