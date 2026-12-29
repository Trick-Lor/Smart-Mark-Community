---
title: "Save a picture of part of a page to compare"
description: "A marker is the box you put around something. A baseline is a picture of that place taken while it is right, to see later what changed. Smart Mark is a free Chrome extension to mark and highlight any web page with keyboard shortcuts."
---

# Save a baseline picture of a marker's region

A marker is the box you put around something. A baseline is a picture of that place taken while it is right, to see later what changed.

<div class="sm-media">
<video class="sm-demo" src="/media/save-baseline.en.mp4" poster="/media/save-baseline-before.en.jpg" width="1280" height="720" aria-label="Save a baseline picture of a marker's region" muted loop playsinline controls preload="none"></video>
</div>

## How to use

1. Press `Alt + Z`, click the place to watch, press `Esc`. Keep the pointer on the red box.
2. Press `Alt + Y`. The command search opens. Type "save a baseline", press `Enter`.
3. Once the page has changed, compare it with [Visual Compare](/guide/visual-compare).

**You get:** 1 picture to compare with, kept on this computer only. Compare at the same zoom and window size.

**Use it to:** save a place before you edit a page, and compare it after.

::: warning * There is a faster key: `Ctrl + Shift + Alt + B`, off after the install.
Switch on: `Ctrl + Alt + ,` > `Keyboard Shortcuts` > tick "Save a baseline picture of a marker's region".
:::

[Add Smart Mark to Chrome](https://chromewebstore.google.com/detail/smart-mark/hpoalckkedhkjeanpkgjimcnljbddogl), it is free.

::: details Keys and full guide

### Quick use

| Keys | What it does |
| --- | --- |
| `Ctrl + Shift + Alt + B` * | save a baseline picture of the marker's region |

The combos above are the defaults; all except `Esc` can be rebound on the Options page (`Ctrl + ,` at chrome://extensions/shortcuts).

![The rows to tick in Options, section Keyboard Shortcuts](/media/keys-on/visual-compare.en.png)

Needs Smart Mark 1.1.0 or later.

### Before you start

- Smart Mark installed.
- A marker on the region you want to watch, ideally an Element marker.

### Step by step

1. Point at the marker (with the pointer on no marker, the newest one is used) and press `Ctrl + Shift + Alt + B`. A toast says the baseline is saved.

### Which region

- For an Element marker whose element is found, the region is that element's box. Otherwise it is the marker's own rectangle.
- A baseline finds its region again through the element: after a reload, on a new marker, it is still found. Without an element it matches the same marker rectangle on the same page (site and path).
- A region partly off screen is scrolled into view and the page is scrolled back. The whole region must lie inside the window: a larger one is refused with the toast Region too large - it must fit in the window.

### Where baselines are kept

- In Chrome's storage on this device only, with the page address and the region's element. Up to 50 baselines, 1 MB per picture and 4 MB together; the oldest go first. Saving again replaces the baseline of that region. A page whose address (site and path) is longer than 1 024 characters is refused.
- Baselines are not part of profiles and are not sent anywhere.
- Delete the baselines of the current page with the action Delete the baselines of this page (no default key; bind one in Options > `Keyboard Shortcuts` or use the command palette, `Alt + Y`), or all of them with Options > `Marker Slots` > `Saved pages` > `Delete all baselines`.

:::
