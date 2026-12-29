---
title: "Turn Smart Mark off on the sites you choose"
description: "A web page needs the same keys? Turn Smart Mark off on that site only. Smart Mark is a free Chrome extension to mark and highlight any web page with keyboard shortcuts."
---

# Site Access

A web page needs the same keys? Turn Smart Mark off on that site only.

<div class="sm-media">
<video class="sm-demo" src="/media/site-control.en.mp4" poster="/media/site-control-before.en.jpg" width="1280" height="720" aria-label="Site Access" muted loop playsinline controls preload="none"></video>
</div>

## How to use

1. Press `Ctrl + Alt + ,` to open Options, open `Site Access`.
2. Type the name of the site, for example `excalidraw.com`, click `Add`.
3. Go back to that site. The keys work as if Smart Mark were not installed.

**You get:** Smart Mark is off on that site and works on all others.

**Use it to:** switch it off on the drawing board Excalidraw, where `Alt + Z` hides the buttons.

[Add Smart Mark to Chrome](https://chromewebstore.google.com/detail/smart-mark/hpoalckkedhkjeanpkgjimcnljbddogl), it is free.

::: details Keys and full guide

### Quick use

| Keys | What it does |
| --- | --- |
| `Ctrl + ,` | open the popup (`Disable on this site` is in its footer) |
| `Ctrl + Alt + ,` | open the Options page (`Site Access` section) |

The combos above are the defaults; all except `Esc` can be rebound on the Options page (`Ctrl + ,` at chrome://extensions/shortcuts).

Needs Smart Mark 1.1.0 or later.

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

### Turn Smart Mark off on a site

1. Open the popup and use `Disable on this site` in the footer, or
2. open the Options page, expand `Site Access`, type a domain, and press `Add`. Remove a site from the same list.
3. On a listed site and its subdomains every shortcut is off. Markers already on the page stay visible, and the change applies without a reload.

### Switch off a single shortcut

- In Options > `Keyboard Shortcuts`, untick the checkbox of a shortcut to switch only that one off. Its key combo is kept for later and shown struck through.

:::
