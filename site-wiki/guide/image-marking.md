---
title: "Image Mode"
description: "When a page is one big image, a video, an SVG, or a screenshot, there is no element to hover."
---

# Image Mode

When a page is one big image, a video, an SVG, or a screenshot, there is no element to hover. Image mode scans the page, finds the blocks you can see, and lets you pick them with a click or one key.

::: info
Available from Smart Mark 1.1.0. If your installed version is older, this feature arrives with the next Chrome Web Store update.
:::

<div class="sm-before-after">
  <figure>
    <img src="/media/image-marking-before.en.jpg" alt="Image Mode - Before" loading="lazy">
    <figcaption>Before</figcaption>
  </figure>
  <figure>
    <img src="/media/image-marking-after.en.jpg" alt="Image Mode - After" loading="lazy">
    <figcaption>After</figcaption>
  </figure>
</div>

<video class="sm-demo" src="/media/image-marking.en.mp4" poster="/media/image-marking-before.en.jpg" width="1280" height="720" aria-label="Image Mode" muted loop playsinline controls preload="none"></video>

## Quick use

| Keys | What it does |
| --- | --- |
| `Alt + S` | scan the page and show the labeled blocks (press again to leave) |
| `Esc` | leave the mode and remove the labeled boxes |

The combos above are the defaults; all except `Esc` can be rebound on the Options page (`Ctrl + ,` at chrome://extensions/shortcuts).

## Step by step and tips

::: details Show the full guide

### Before you start

- Install Smart Mark and pin its icon.
- Open any normal web page (it does not work on chrome:// internal pages).

### Step by step

1. Press `Alt + S`. With the Screenshot capture method, a toast shows Capturing page 1/N while Smart Mark scrolls through a long page; then the page dims and a scan line sweeps the screen while it analyzes.
2. Every detected block gets a labeled violet box, and a toast tells you how many blocks were found. No blocks found or Page analysis failed means there is nothing to pick; try other detection settings.
3. Click a block, or press its label key, to drop a marker on it. Pick as many blocks as you need; click a marked block again to remove its marker.
4. Press `Esc` to leave the mode. The labeled boxes disappear and your markers stay.

### Picking by key

- Blocks on the visible screen are labeled in reading order (top to bottom, then left to right) and relabeled when you scroll.
- By default the first nine blocks are `1`-`9` and the next ones `A`-`Z` (I and O are skipped). One key picks a block at once.
- Prefer plain numbers? Set `Label style` to `Numbers (1, 2 ... 10, 11)` on the Options page. Then, with more than 9 blocks on screen, type two digits quickly: `1` then `5` picks block 15; `0` alone picks block 10.

### Tuning the detection

- Open the Options page and expand `Image Detection`.
- The `Detail`, `Denoise`, and `Color sensitivity` sliders (1-5) and `Min block size` change what counts as a block. `Advanced parameters` expose the raw values; `Reset detection` undoes them all.
- `Capture method`: `Screenshot (exact, scrolls)` or `Render (html2canvas)`.
- `Detection animation`, `Scan speed`, `Reveal animation` (blocks appear as the scan passes, or all at once at the end), `Badge size`, `Hotkey labels`, and `Label style` change how the scan looks and how you pick.
- Test your settings on your own picture: in the live preview, use `Load image`, or drop or paste a screenshot.

### Tips

- Markers made here are normal markers: undo, redo, save slots, and clear all work on them.
- Layers you hid stay hidden in the scan, so hide a banner first if it covers what you want (see Hide Layer Mode).
- The analysis runs inside your browser. The page image is never uploaded.
- Leave Image mode for more than 60 seconds and the next `Alt + S` loads OpenCV again, so the first scan after a pause is slower.

:::
