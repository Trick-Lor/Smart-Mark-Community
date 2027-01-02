---
title: "Shortcut conflict between Smart Mark and a website"
description: "Some websites use the same keys as Smart Mark, and then the website gets them. Here you change that for each site, or turn Smart Mark off there. Smart Mark is a free Chrome extension to mark and highlight any web page with keyboard shortcuts."
---

# Site Access

Some websites use the same keys as Smart Mark, and then the website gets them. Here you change that for each site, or turn Smart Mark off there.

<div class="sm-media">
<video class="sm-demo" src="/media/site-control.en.mp4" poster="/media/site-control-before.en.jpg" width="1280" height="720" aria-label="Site Access" muted loop playsinline controls preload="none"></video>
<a class="sm-button sm-button--brand sm-watch" href="https://www.youtube.com/watch?v=zNSFNo7qDgM&amp;t=1181s" data-video="zNSFNo7qDgM?start=1181&amp;end=1268">&#9654; Guide video</a>
</div>

## How to use

1. Press `Ctrl + Alt + ,` to open Options, open `Site Access`.
2. Type only the site name, like `excalidraw.com`, and click `Add`. It starts as `Shortcuts off here`: Smart Mark ignores all keys there. If you only want it off, you are done.
3. Still want Smart Mark there? Change `Shortcuts off here` to `Same key: Smart Mark wins`. Go back to the site, press `Alt + Z`, click what you want to mark, press `Esc`.

**You get:** Only that site changes, all others stay the same.

**Use it to:** mark a button on the drawing site Excalidraw, where `Alt + Z` hides the buttons.

[Add Smart Mark to Chrome](https://chromewebstore.google.com/detail/smart-mark/hpoalckkedhkjeanpkgjimcnljbddogl), it is free.

::: details Keys and full guide

### Quick use

| Keys | What it does |
| --- | --- |
| `Ctrl + ,` | open the popup (`Disable on this site` is in its footer) |
| `Ctrl + Alt + ,` | open the Options page (`Site Access` section) |

The combos above are the defaults; all except `Esc` can be changed on the Options page (`Ctrl + Alt + ,`). The popup key `Ctrl + ,` is changed at chrome://extensions/shortcuts.

Needs Smart Mark 1.2.0 or later.

### Before you start

- Smart Mark installed.

### While you type

- When the cursor is in a text box, a text area, or an editor, every Smart Mark shortcut passes through to the page. `Ctrl + Z` undoes your text as usual.
- `Esc` still leaves a marking mode.

### Only when there is work

- `Ctrl + Z` and `Ctrl + Y` are taken only when there is marker history to undo or redo.
- The clear-all shortcuts are taken only when the page has matching markers.
- The same holds for the remove-mode keys (`Ctrl + Shift + D`, `Ctrl + Shift + Z`, `Ctrl + Shift + X`; they are still taken to leave their mode once it is on) and for `Shift + X`, which acts only while Free Draw is on. In the command palette the remove-mode actions are greyed out with the reason; `Shift + X` is not listed there.
- Otherwise the page receives the key as usual and no toast appears.

### Keys a website uses too, and turning a site off

- Options > `Site Access` > `Keys a website also uses` holds for every site. `Same key: website wins` (default): a key the website uses is the website's, any other key runs Smart Mark. `Same key: Smart Mark wins`: the website does not get the key. `Same key: both run`: the website first, then Smart Mark, so `Ctrl + Z` may undo in both.
- A choice for one site: type its domain, press `Add`, then choose in its row: `Shortcuts off here` or one of the three above. It holds for the subdomains too.
- `Shortcuts off here`: every shortcut is off on that site. `Disable on this site` in the footer of the popup does the same.
- While a mode of Smart Mark is on, its keys are always Smart Mark's, except in Record mode.
- Markers already on the page stay visible, and the change applies without a reload. Some websites use a key without telling the browser: there both run, so choose for that site.

### Switch off a single shortcut

- In Options > `Keyboard Shortcuts`, untick the checkbox of a shortcut to switch only that one off. Its key combo is kept for later and shown struck through.

:::
