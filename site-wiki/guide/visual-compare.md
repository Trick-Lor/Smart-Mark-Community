---
title: "See what changed on a web page"
description: "Compare the page with the picture you saved, and what changed turns pink. Smart Mark is a free Chrome extension to mark and highlight any web page with keyboard shortcuts."
---

# Visual Compare

Compare the page with the picture you saved, and what changed turns pink.

<div class="sm-media">
<video class="sm-demo" src="/media/visual-compare.en.mp4" poster="/media/visual-compare-before.en.jpg" width="1280" height="720" aria-label="Visual Compare" muted loop playsinline controls preload="none"></video>
</div>

## How to use

1. Save the picture first with [Save a baseline picture of a marker's region](/guide/save-baseline).
2. Once the page has changed, point at that red box. If you reloaded the page, mark it again first: press `Alt + Z`, click the same place, press `Esc`.
3. Press `Alt + Y`. The command search opens. Type "compare a marker", press `Enter`. What changed turns pink.

**You get:** You see what changed, and how much in percent.

**Use it to:** see if anything changed by accident after you edit a page.

::: warning * There is a faster key: `Ctrl + Shift + Alt + V`, off after the install.
Switch on: `Ctrl + Alt + ,` > `Keyboard Shortcuts` > tick "Compare a marker's region with its baseline".
:::

[Add Smart Mark to Chrome](https://chromewebstore.google.com/detail/smart-mark/hpoalckkedhkjeanpkgjimcnljbddogl), it is free.

::: details Keys and full guide

### Quick use

| Keys | What it does |
| --- | --- |
| `Ctrl + Shift + Alt + V` * | compare the region with its baseline |
| `Esc` | remove the tint of a comparison |

The combos above are the defaults; all except `Esc` can be rebound on the Options page (`Ctrl + ,` at chrome://extensions/shortcuts).

![The rows to tick in Options, section Keyboard Shortcuts](/media/keys-on/visual-compare.en.png)

Needs Smart Mark 1.1.0 or later.

### Before you start

- Smart Mark installed.
- A marker on the region you want to watch, ideally an Element marker.

### Step by step

1. Later, on the same page, point at the marker and press `Ctrl + Shift + Alt + V`.
2. A toast gives the result: No change; Changed with the share of the region and the number of changed areas; Size changed with the old and new size; or No baseline for this marker - save one first.
3. When something changed, a click-through layer tints the changed pixels and draws a box around each changed area. Press `Esc` to remove it; deleting a marker or clearing all markers removes it too.

### Read this before you trust it

- A baseline is valid only on the same machine, with the same fonts, the same zoom level and the same window size. Compare on another computer or at another zoom and you will see differences that are not changes; Smart Mark tells you when the zoom is not the one of the baseline or the size changed.
- The comparison is plain per pixel: a color channel that differs by more than 16 of 255 counts as changed. Anything that shifts pixels counts, including a different font rendering.
- The picture is Chrome's picture of the visible tab. Keep that tab in front. Smart Mark's own markers are hidden for it; redactions stay, and a region under a blur redaction is stored with the same strong blur as the screenshot export. It works on http:// and https:// pages, not in frames.

:::
