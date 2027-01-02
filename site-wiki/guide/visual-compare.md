---
title: "See what changed on a web page"
description: "Save a picture of one place on a web page, and check later what changed. Changes turn pink. Smart Mark is a free Chrome extension to mark and highlight any web page with keyboard shortcuts."
---

# Visual Compare

Save a picture of one place on a web page, and check later what changed. Changes turn pink.

<div class="sm-media">
<video class="sm-demo" src="/media/visual-compare.en.mp4" poster="/media/visual-compare-before.en.jpg" width="1280" height="720" aria-label="Visual Compare" muted loop playsinline controls preload="none"></video>
<a class="sm-button sm-button--brand sm-watch" href="https://www.youtube.com/watch?v=zNSFNo7qDgM&amp;t=835s" data-video="zNSFNo7qDgM?start=835&amp;end=897">&#9654; Guide video</a>
</div>

## How to use

1. Press `Alt + Z`, click the place to watch, a red box shows. Press `Esc`. Press `Alt + Y`. The command search opens. Type "save a baseline", press `Enter`. Click the red box, the picture is saved.
2. Later, come back or reload the page. If the red box is gone, mark the same place again: press `Alt + Z`, click it, press `Esc`. Press `Alt + Y`. The command search opens. Type "compare a marker", press `Enter`. Click the red box.
3. Changes turn pink. Press `Esc` to remove the pink.

**You get:** Changes stand out at once. Keep the same zoom and window size both times.

**Use it to:** see if a price changed.

::: warning * There are faster keys: `Ctrl + Shift + Alt + B`, `Ctrl + Shift + Alt + V`, off after the install.
Switch on: `Ctrl + Alt + ,` > `Keyboard Shortcuts` > tick "Save a baseline picture of a marker's region", "Compare a marker's region with its baseline".
:::

[Add Smart Mark to Chrome](https://chromewebstore.google.com/detail/smart-mark/hpoalckkedhkjeanpkgjimcnljbddogl), it is free.

::: details Keys and full guide

### Quick use

| Keys | What it does |
| --- | --- |
| `Ctrl + Shift + Alt + B` * | save a baseline picture of the marker's region |
| `Ctrl + Shift + Alt + V` * | compare the region with its baseline |
| `Esc` | remove the tint of a comparison |

The combos above are the defaults; all except `Esc` can be changed on the Options page (`Ctrl + Alt + ,`). The popup key `Ctrl + ,` is changed at chrome://extensions/shortcuts.

![The rows to tick in Options, section Keyboard Shortcuts](/media/keys-on/visual-compare.en.png)

Needs Smart Mark 1.2.0 or later.

### Before you start

- Smart Mark installed.
- A marker on the region you want to watch, ideally an Element marker.

### Step by step

1. Press `Ctrl + Shift + Alt + B`, then click the marker that lights up. A toast says Baseline saved. If the region has a baseline already, the toast says Press again to overwrite: click once more to replace the old picture.
2. Later, on the same page, press `Ctrl + Shift + Alt + V` and click the marker.
3. A toast gives the result: No change; Changed with the share of the region and the number of areas; Size changed with both sizes; Zoom changed; or No baseline yet.
4. When something changed, a click-through layer tints the changed pixels and draws a box around each changed area. Press `Esc` to remove it; deleting a marker or clearing all markers removes it too.

### Which region

- For an Element marker whose element is found, the region is that element's box. Otherwise it is the marker's own rectangle.
- A baseline finds its region again through the element: after a reload, on a new marker, it is still found. Without an element it matches the same marker rectangle on the same page (site and path).
- A region partly off screen is scrolled into view and the page is scrolled back. The whole region must lie inside the window: a larger one is refused with the toast Area too large.

### Read this before you trust it

- A baseline is valid only on the same machine, with the same fonts, the same zoom level and the same window size. Compare on another computer or at another zoom and you will see differences that are not changes; Smart Mark tells you when the zoom is not the one of the baseline or the size changed.
- The comparison is plain per pixel: a color channel that differs by more than 16 of 255 counts as changed. Anything that shifts pixels counts, including a different font rendering.
- The picture is Chrome's picture of the visible tab. Keep that tab in front. Smart Mark's own markers are hidden for it; redactions stay, and a region under a blur redaction is stored with the same strong blur as the screenshot export. It works on http:// and https:// pages, not in frames.

### Where baselines are kept

- In Chrome's storage on this device only, with the page address and the region's element. Up to 50 baselines, 1 MB per picture and 4 MB together; the oldest go first. A page whose address (site and path) is longer than 1 024 characters is refused.
- Baselines are not part of profiles and are not sent anywhere.
- Delete the baselines of the current page with the action Delete the baselines of this page (no default key; bind one in Options > `Keyboard Shortcuts` or use the command palette, `Alt + Y`), or all of them with Options > `Marker Slots` > `Saved pages` > `Delete all baselines`.

:::
