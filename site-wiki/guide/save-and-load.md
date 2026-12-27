---
title: "Save and Load Layouts"
description: "Save the markers on a page into a numbered slot, then restore them any time - 10 slots in total, shared by every page."
---

# Save and Load Layouts

Save the markers on a page into a numbered slot, then restore them any time - 10 slots in total, shared by every page. Great for reusable review checklists or coming back to a page later.

<div class="sm-before-after">
  <figure>
    <img src="/media/save-and-load-before.en.jpg" alt="Save and Load Layouts - Before" loading="lazy">
    <figcaption>Before</figcaption>
  </figure>
  <figure>
    <img src="/media/save-and-load-after.en.jpg" alt="Save and Load Layouts - After" loading="lazy">
    <figcaption>After</figcaption>
  </figure>
</div>

<video class="sm-demo" src="/media/save-and-load.en.mp4" poster="/media/save-and-load-before.en.jpg" width="1280" height="720" aria-label="Save and Load Layouts" muted loop playsinline controls preload="none"></video>

## Quick use

| Keys | What it does |
| --- | --- |
| `Ctrl + Shift + Alt + 0-9` | save current markers to slot N |
| `Alt + 0-9` | load markers from slot N (replaces current) |

The combos above are the defaults; all except `Esc` can be rebound on the Options page (`Ctrl + ,` at chrome://extensions/shortcuts).

## Step by step and tips

::: details Show the full guide

### Before you start

- Place some markers on a page first.

### Step by step

1. Press `Ctrl + Shift + Alt + 0-9` to save the current markers to slot 0 through 9.
2. Reload or come back to the page later.
3. Press `Alt + 0-9` to load the markers back from that slot (it replaces the current markers). The load is one undo step: `Ctrl + Z` removes the loaded markers, and a second `Ctrl + Z` brings back the ones they replaced.
4. The popup highlights which slots are occupied.
5. With no markers on the page, saving does nothing: a toast says No markers on this page, and the slot keeps what it held.

### Manage slots

- Options > `Marker Slots`: the x on a slot tile deletes that slot; `Delete all slots` wipes every slot after you confirm.
- `Confirm overwrite`: saving into a slot that already holds markers then needs a second press within 3 seconds; the first press only shows a toast.
- `Slots shown` (1-10) sets how many tiles the popup and Options show. Hidden slots keep their shortcuts and their data.

### When markers go away

- Markers you did not save disappear when you reload the page or leave it. Save to a slot first.
- Scrolling or a change on the page does not move or delete a marker; only Clear, undo, or a reload removes it.
- A slot loads on any page. If it was saved on another page, a toast names that page.

### Tips

- Numpad number keys also work for the slot shortcuts.
- Slots live in Chrome's own storage. With Chrome sync on, Chrome copies them to your other signed-in browsers; Smart Mark itself sends them nowhere.

:::
