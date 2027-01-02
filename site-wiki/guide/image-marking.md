---
title: "Find and mark the blocks on a web page"
description: "Smart Mark finds the boxes in a picture. You just pick one. Smart Mark is a free Chrome extension to mark and highlight any web page with keyboard shortcuts."
---

# Scan Image Mode

Smart Mark finds the boxes in a picture. You just pick one.

<div class="sm-media">
<video class="sm-demo" src="/media/image-marking.en.mp4" poster="/media/image-marking-before.en.jpg" width="1280" height="720" aria-label="Scan Image Mode" muted loop playsinline controls preload="none"></video>
<a class="sm-button sm-button--brand sm-watch" href="https://www.youtube.com/watch?v=zNSFNo7qDgM&amp;t=79s" data-video="zNSFNo7qDgM?start=79&amp;end=127">&#9654; Guide video</a>
</div>

## How to use

1. Press `Alt + S`. Smart Mark scans for a few seconds, a long page scrolls by itself, then frames show around the boxes.
2. Click the box you want, or type the key Smart Mark shows on its corner.
3. Press `Esc` to stop. Only the box you picked stays red.

**You get:** A red box that fits, with no dragging.

**Use it to:** show someone which button to press in a picture of a remote control.

[Add Smart Mark to Chrome](https://chromewebstore.google.com/detail/smart-mark/hpoalckkedhkjeanpkgjimcnljbddogl), it is free.

::: details Keys and full guide

### Quick use

| Keys | What it does |
| --- | --- |
| `Alt + S` | scan the page and show the labeled blocks (press again to leave) |
| `Esc` | leave the mode and remove the labeled boxes |

The combos above are the defaults; all except `Esc` can be changed on the Options page (`Ctrl + Alt + ,`). The popup key `Ctrl + ,` is changed at chrome://extensions/shortcuts.

Needs Smart Mark 1.1.0 or later.

### Before you start

- Install Smart Mark and pin its icon.
- Open any normal web page (it does not work on chrome:// internal pages).

### Step by step

1. Press `Alt + S`. With the Screenshot capture method, a toast shows Capturing 1/N while Smart Mark scrolls through a long page; then the page dims and a scan line sweeps the screen while it analyzes.
2. Every detected block gets a labeled violet box, and a toast tells you how many blocks were found. No blocks found or Scan failed means there is nothing to pick; try other detection settings.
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
- Leave Scan Image mode for more than 60 seconds and the next `Alt + S` loads OpenCV again, so the first scan after a pause is slower.

:::
