---
title: "Keep markers after a page reload"
description: "A marker is the box you put around something. Reload the page, and the boxes are still there. Smart Mark is a free Chrome extension to mark and highlight any web page with keyboard shortcuts."
---

# Keep markers per page

A marker is the box you put around something. Reload the page, and the boxes are still there.

<div class="sm-media">
<video class="sm-demo" src="/media/keep-markers.en.mp4" poster="/media/keep-markers-before.en.jpg" width="1280" height="720" aria-label="Keep markers per page" muted loop playsinline controls preload="none"></video>
<a class="sm-button sm-button--brand sm-watch" href="https://www.youtube.com/watch?v=zNSFNo7qDgM&amp;t=1099s" data-video="zNSFNo7qDgM?start=1099&amp;end=1142">&#9654; Guide video</a>
</div>

## How to use

1. Press `Ctrl + Alt + ,` to open Options, open `Marker Slots`.
2. Tick `Keep markers per page`.
3. Go back to the page. Press `Alt + Z`, click the place to mark, press `Esc`. Reload the page: the box is still there.

**You get:** Open that page again and the boxes are there. Kept on this computer only.

**Use it to:** stop in the middle of a long page and read on tomorrow.

[Add Smart Mark to Chrome](https://chromewebstore.google.com/detail/smart-mark/hpoalckkedhkjeanpkgjimcnljbddogl), it is free.

::: details Keys and full guide

### Quick use

| Keys | What it does |
| --- | --- |
| `Alt + Y` | open the command palette to run Forget the saved markers of this page or Save as auto-mark rule (neither has a default key) |

The combos above are the defaults; all except `Esc` can be changed on the Options page (`Ctrl + Alt + ,`). The popup key `Ctrl + ,` is changed at chrome://extensions/shortcuts.

Needs Smart Mark 1.1.0 or later.

### Before you start

- Smart Mark installed.
- Markers made in Element mode (`Alt + Z`).

### Keep markers per page

1. Open Options > `Marker Slots` > `Saved pages` and switch `Keep markers per page` on (off by default).
2. From then on a page's markers are saved after every change, about half a second later, and once more when you leave the page. Switching the setting on first brings back what is already stored for the page. Open the same page again and they come back, with a toast Markers restored.
3. "Same page" means the same site and path; the query and the hash after them are ignored.
4. The restored markers are the page's starting state: they add no undo steps, so `Ctrl + Z` right after the load still goes to the page. An Element marker goes to where its element is now.
5. To forget one page, run the action Forget the saved markers of this page. It has no default key: give it one in Options > `Keyboard Shortcuts`, or run it from the command palette (`Alt + Y`). `Clear all saved pages` forgets every page.
6. Limits: a page that needs more than about 256 000 characters of marker data is not saved (a toast says so); at most 200 pages and 2 000 000 characters in all, and the pages saved longest ago are dropped first. A page whose address (site and path) is longer than 1 024 characters is not kept.
7. In an incognito window nothing is kept or restored. Slots and visual-compare baselines you save yourself are stored there as in a normal window.

### What is stored

- Keep markers per page stores the page addresses (site and path) with the markers in Chrome's storage on this device only. Delete them with the actions above whenever you like.
- Keep markers per page never keeps a rule's markers, so they do not come back twice.

:::
