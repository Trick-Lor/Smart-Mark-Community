---
title: "See what changed on a web page"
description: "Save a picture of a region, compare later to see what changed. Smart Mark is a free Chrome extension to mark and highlight any web page with keyboard shortcuts."
---

# Visual Compare

Save a picture of a region, compare later to see what changed.

::: warning Keys off by default
1. Open Options (`Ctrl + Alt + ,`) > `Keyboard Shortcuts`.
2. Tick the box in front of each row ringed in the picture. It works at once, no reload. `Turn all on` above the list switches on every key at once.

![The rows to tick in Options, section Keyboard Shortcuts](/media/keys-on/visual-compare.en.png)

Or skip the keys: open the command palette (`Alt + Y`), type the tool's name, press `Enter`.

Needs Smart Mark 1.1.0 or later.
:::

<div class="sm-before-after">
  <figure>
    <img src="/media/visual-compare-before.en.jpg" alt="Visual Compare - Before" loading="lazy">
    <figcaption>Before</figcaption>
  </figure>
  <figure>
    <img src="/media/visual-compare-after.en.jpg" alt="Visual Compare - After" loading="lazy">
    <figcaption>After</figcaption>
  </figure>
</div>

<video class="sm-demo" src="/media/visual-compare.en.mp4" poster="/media/visual-compare-before.en.jpg" width="1280" height="720" aria-label="Visual Compare" muted loop playsinline controls preload="none"></video>

## Quick use

| Keys | What it does |
| --- | --- |
| `Ctrl + Shift + Alt + B` | save a baseline picture of the marker's region |
| `Ctrl + Shift + Alt + V` | compare the region with its baseline |
| `Esc` | remove the tint of a comparison |

The combos above are the defaults; all except `Esc` can be rebound on the Options page (`Ctrl + ,` at chrome://extensions/shortcuts).

## Step by step and tips

::: details Show the full guide

### Before you start

- Smart Mark installed.
- A marker on the region you want to watch, ideally an Element marker.

### Step by step

1. Point at the marker (with the pointer on no marker, the newest one is used) and press `Ctrl + Shift + Alt + B`. A toast says the baseline is saved.
2. Later, on the same page, point at the marker and press `Ctrl + Shift + Alt + V`.
3. A toast gives the result: No change; Changed with the share of the region and the number of changed areas; Size changed with the old and new size; or No baseline for this marker - save one first.
4. When something changed, a click-through layer tints the changed pixels and draws a box around each changed area. Press `Esc` to remove it; deleting a marker or clearing all markers removes it too.

### Which region

- For an Element marker whose element is found, the region is that element's box. Otherwise it is the marker's own rectangle.
- A baseline finds its region again through the element: after a reload, on a new marker, it is still found. Without an element it matches the same marker rectangle on the same page (site and path).
- A region partly off screen is scrolled into view and the page is scrolled back. The whole region must lie inside the window: a larger one is refused with the toast Region too large - it must fit in the window.

### Read this before you trust it

- A baseline is valid only on the same machine, with the same fonts, the same zoom level and the same window size. Compare on another computer or at another zoom and you will see differences that are not changes; Smart Mark tells you when the zoom is not the one of the baseline or the size changed.
- The comparison is plain per pixel: a color channel that differs by more than 16 of 255 counts as changed. Anything that shifts pixels counts, including a different font rendering.
- The picture is Chrome's picture of the visible tab. Keep that tab in front. Smart Mark's own markers are hidden for it; redactions stay, and a region under a blur redaction is stored with the same strong blur as the screenshot export. It works on http:// and https:// pages, not in frames.

### Where baselines are kept

- In Chrome's storage on this device only, with the page address and the region's element. Up to 50 baselines, 1 MB per picture and 4 MB together; the oldest go first. Saving again replaces the baseline of that region. A page whose address (site and path) is longer than 1 024 characters is refused.
- Baselines are not part of profiles and are not sent anywhere.
- Delete the baselines of the current page with the action Delete the baselines of this page (no default key; bind one in Options > `Keyboard Shortcuts` or use the command palette, `Alt + Y`), or all of them with Options > `Marker Slots` > `Saved pages` > `Delete all baselines`.

:::
