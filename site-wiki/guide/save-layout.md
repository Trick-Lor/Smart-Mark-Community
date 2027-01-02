---
title: "Save the markers of a web page"
description: "Save the red boxes on a page, and use them again next time. Smart Mark is a free Chrome extension to mark and highlight any web page with keyboard shortcuts."
---

# Save Layouts

Save the red boxes on a page, and use them again next time.

<div class="sm-media">
<video class="sm-demo" src="/media/save-layout.en.mp4" poster="/media/save-layout-before.en.jpg" width="1280" height="720" aria-label="Save Layouts" muted loop playsinline controls preload="none"></video>
<a class="sm-button sm-button--brand sm-watch" href="https://www.youtube.com/watch?v=zNSFNo7qDgM&amp;t=994s" data-video="zNSFNo7qDgM?start=994&amp;end=1030">&#9654; Guide video</a>
</div>

## How to use

1. Press `Alt + Z`, click each place to mark, press `Esc`. Then press `Ctrl + Shift + Alt + 1` to save the boxes in slot 1.
2. To see the saved slots, press `Ctrl + Alt + ,` and open `Marker Slots`.
3. Save another set under another number, from `0` to `9`. Next time, get them back with [Load Layouts](/guide/load-layout).

**You get:** Close the page, and the boxes are still in their slot.

**Use it to:** prepare the boxes before you present.

[Add Smart Mark to Chrome](https://chromewebstore.google.com/detail/smart-mark/hpoalckkedhkjeanpkgjimcnljbddogl), it is free.

::: details Keys and full guide

### Quick use

| Keys | What it does |
| --- | --- |
| `Ctrl + Shift + Alt + 0-9` | save current markers to slot N |

The combos above are the defaults; all except `Esc` can be changed on the Options page (`Ctrl + Alt + ,`). The popup key `Ctrl + ,` is changed at chrome://extensions/shortcuts.

### Before you start

- Place some markers on a page first.

### Step by step

1. Press `Ctrl + Shift + Alt + 0-9` to save the current markers to slot 0 through 9.
2. The popup highlights which slots are occupied.
3. With no markers on the page, saving does nothing: a toast says No markers yet, and the slot keeps what it held.

### Manage slots

- Options > `Marker Slots`: the x on a slot tile deletes that slot, `Delete all slots` wipes every slot. Both ask first, because a slot does not come back.
- `Confirm overwrite` (off by default): saving into a slot that already holds markers needs a second press within 3 seconds; the first press only asks. Off: the slot is overwritten at once.
- `Slots shown` (1-10) sets how many tiles the popup and Options show. Hidden slots keep their shortcuts and their data.

### Tips

- Numpad number keys also work for the slot shortcuts.
- Slots stay on this device, in Chrome's own storage. Smart Mark sends them nowhere.

:::
