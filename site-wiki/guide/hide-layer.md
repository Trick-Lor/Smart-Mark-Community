---
title: "Hide banners and popups on a web page"
description: "Something covers the page? One click hides it. Smart Mark is a free Chrome extension to mark and highlight any web page with keyboard shortcuts."
---

# Hide Layer Mode

Something covers the page? One click hides it.

<div class="sm-media">
<video class="sm-demo" src="/media/hide-layer.en.mp4" poster="/media/hide-layer-before.en.jpg" width="1280" height="720" aria-label="Hide Layer Mode" muted loop playsinline controls preload="none"></video>
<a class="sm-button sm-button--brand sm-watch" href="https://www.youtube.com/watch?v=zNSFNo7qDgM&amp;t=128s" data-video="zNSFNo7qDgM?start=128&amp;end=148">&#9654; Guide video</a>
</div>

## How to use

1. Press `Alt + A`.
2. Point at what is in the way. A red box shows around it. Click to hide it. If another layer is left, click again.
3. Press `Esc` to stop. To show it again, press `Ctrl + Shift + Alt + A`.

**You get:** It is gone, and you see what was under it.

**Use it to:** hide a notice before you take a screenshot.

[Add Smart Mark to Chrome](https://chromewebstore.google.com/detail/smart-mark/hpoalckkedhkjeanpkgjimcnljbddogl), it is free.

::: details Keys and full guide

### Quick use

| Keys | What it does |
| --- | --- |
| `Alt + A` | toggle Hide Layer mode, then click a layer to hide it |
| `Ctrl + Shift + Alt + A` | show every hidden layer again (one undo step) |
| `Ctrl + Z` | undo the last step, a hide included |
| `Esc` | leave Hide Layer mode |

The combos above are the defaults; all except `Esc` can be changed on the Options page (`Ctrl + Alt + ,`). The popup key `Ctrl + ,` is changed at chrome://extensions/shortcuts.

Needs Smart Mark 1.1.0 or later.

### Before you start

- Smart Mark installed.
- A page where something covers the part you want to mark.

### Step by step

1. Press `Alt + A` to turn on Hide Layer mode. The element under the mouse gets a red box with a big X.
2. Click to hide it. A toast says Layers hidden: 1, and the toolbar icon shows how many layers are hidden.
3. Mark what was underneath with any marking mode.
4. Press `Alt + A` again or `Esc` to leave Hide Layer mode. Hidden layers stay hidden.
5. `Ctrl + Z` undoes a hide like any marker step, and `Ctrl + Y` redoes it. `Ctrl + Shift + Alt + A` shows every hidden layer at once.

### Hide while you mark

- In Element mode (`Alt + Z`) or Merge mode (`Alt + Q`), hold `Alt`: after a short delay the preview turns red. `Alt` + click hides; a plain click marks as usual.
- Hit the wrong element? Keep the key held and roll the mouse wheel up to move to the parent element, down to go back. The page does not scroll meanwhile.
- In Hide Layer mode (`Alt + A`) the wheel climbs only while you hold `Alt` (or your hide modifier); without it the page scrolls as usual.

### Settings

- Options > `Marking Behavior` > `Hide Layer`: `Hide in Element and Merge` (on / off), `Hide modifier` (`Alt`, `Shift`, or `Ctrl`), `Climb to parent` (`Mouse wheel`, `Arrow up / down`, `Plus / minus`, or `Custom shortcuts`), and `Hide preview delay` (default 300 ms).
- Options > `Notifications`: `Hide Layer toast` and `Hidden count badge`. Options > `Colors & Style`: `Hide preview`.

### Tips

- The element stays in the page and keeps its space, so the layout and your markers do not move.
- Hidden layers stay hidden in Scan Image mode (`Alt + S`) and in the screenshot export.
- Clearing markers does not show hidden layers again. Reloading the page shows everything again.

:::
