---
title: "Make a marker follow its element"
description: "The page changes, and the red box moves along with its place. Smart Mark is a free Chrome extension to mark and highlight any web page with keyboard shortcuts."
---

# Follow the element

The page changes, and the red box moves along with its place.

<div class="sm-media">
<video class="sm-demo" src="/media/follow-element.en.mp4" poster="/media/follow-element-before.en.jpg" width="1280" height="720" aria-label="Follow the element" muted loop playsinline controls preload="none"></video>
<a class="sm-button sm-button--brand sm-watch" href="https://www.youtube.com/watch?v=qp7PZN3tBr0&amp;t=1049s" data-video="qp7PZN3tBr0?start=1049&amp;end=1098">&#9654; Guide video</a>
</div>

## How to use

1. Press `Ctrl + Alt + ,` to open Options, open `Marking Behavior`.
2. Tick `Follow the element`.
3. Go back to the page. Press `Alt + Z`, click the place to mark, press `Esc`. Where that place goes, the box goes.

**You get:** The box is always in the right place.

**Use it to:** mark the count under a task list, and the box moves along when you add a task.

[Add Smart Mark to Chrome](https://chromewebstore.google.com/detail/smart-mark/hpoalckkedhkjeanpkgjimcnljbddogl), it is free.

::: details Keys and full guide

### Quick use

| Keys | What it does |
| --- | --- |
| `Alt + Z` | Element mode, where the markers that follow their element, are kept per page or become a rule are made |

The combos above are the defaults; all except `Esc` can be changed on the Options page (`Ctrl + Alt + ,`). The popup key `Ctrl + ,` is changed at chrome://extensions/shortcuts.

Needs Smart Mark 1.1.0 or later.

### Before you start

- Smart Mark installed.
- Markers made in Element mode (`Alt + Z`).

### Follow the element

1. Open Options > `Marking Behavior` and switch `Follow the element` on (it is off by default).
2. A marker made in Element mode remembers which element it was made on. After the window is resized, a scroll settles, the page changes or an image finishes loading, the marker moves to the element's new box. Its label, badge and note move along.
3. If the element is gone, the marker stays where it was and Smart Mark looks for the element again after 2 to 16 seconds, not at once. Nothing is ever deleted.
4. Free Draw, Merge, Scan Image, text highlight, arrow and redaction markers belong to no element, so they never follow.
5. A follow move is not an undo step.

:::
