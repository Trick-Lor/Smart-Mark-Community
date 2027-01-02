---
title: "Mark an area of a web page"
description: "Click 2 things, and 1 red box goes around the whole group. Smart Mark is a free Chrome extension to mark and highlight any web page with keyboard shortcuts."
---

# Merge Mode

Click 2 things, and 1 red box goes around the whole group.

<div class="sm-media">
<video class="sm-demo" src="/media/element-merge.en.mp4" poster="/media/element-merge-before.en.jpg" width="1280" height="720" aria-label="Merge Mode" muted loop playsinline controls preload="none"></video>
<a class="sm-button sm-button--brand sm-watch" href="https://www.youtube.com/watch?v=zNSFNo7qDgM&amp;t=56s" data-video="zNSFNo7qDgM?start=56&amp;end=78">&#9654; Guide video</a>
</div>

## How to use

1. Press `Alt + Q`.
2. Click the first thing, then the last one. 1 red box covers everything between them.
3. The mode switches itself off. For another group, press `Alt + Q` again.

**You get:** 1 red box around the group.

**Use it to:** mark 2 cards next to each other in a long list.

[Add Smart Mark to Chrome](https://chromewebstore.google.com/detail/smart-mark/hpoalckkedhkjeanpkgjimcnljbddogl), it is free.

::: details Keys and full guide

### Quick use

| Keys | What it does |
| --- | --- |
| `Alt + Q` | turn Merge mode on or off; press again after the first click to cancel |
| `Ctrl + Shift + D` | click to remove any marker |
| `Ctrl + Shift + Alt + D` | remove all markers on the page |
| `Esc` | exit the mode |

The combos above are the defaults; all except `Esc` can be changed on the Options page (`Ctrl + Alt + ,`). The popup key `Ctrl + ,` is changed at chrome://extensions/shortcuts.

### Before you start

- Install Smart Mark and pin its icon.
- Open any normal web page.

### Step by step

1. Press `Alt + Q` to turn on Merge mode.
2. Click the first element. Smart Mark records its top-left corner and starts a live box.
3. Move to a second element. An orange outline shows the span that will be marked.
4. Click the second element. The marker now covers the area from element one's top-left to element two's bottom-right.
5. Changed your mind after the first click? Press `Alt + Q` again, or `Esc`, to cancel it.
6. Once the marker is placed, Merge mode switches itself off. Press `Alt + Q` again for another one.

### Adjust (optional)

- `Alt + O` shape, `Alt + W` fit, `Alt + =` / `Alt + -` grow or shrink the box by 5 px, `Alt + ]` / `Alt + [` round the corners (see Shape and Fit).
- Open the Options page to set the Merge color.

### Undo and clean up

- `Ctrl + Z` undo the last marker, `Ctrl + Y` redo.
- `Ctrl + Shift + D`, then click a marker to remove just that one. Press `Ctrl + Shift + D` again, or `Esc`, to leave remove mode.
- `Ctrl + Shift + Alt + D` remove all markers on the page.
- With no marker on the page these two keys do nothing and go to the page as usual.

### Save your work

- `Ctrl + Shift + Alt + 0-9` save the current markers to slot 0-9.
- `Alt + 0-9` load the markers back from a slot.

### Tips

- Use this when one element box is too small - pick a start element and an end element to wrap the whole region.
- The orange outline on the second pick shows the exact span before you commit.
- A merge marker counts as an element marker: `Ctrl + Shift + Z` and `Ctrl + Shift + Alt + Z` remove it too.
- Something covers the element you need? Hold `Alt` and click it to hide it first, exactly as in Element Mode (Hide what is in the way).

:::
