---
title: "Mark a web page again every time it opens"
description: "Mark once, and the box is there each time the page opens. Smart Mark is a free Chrome extension to mark and highlight any web page with keyboard shortcuts."
---

# Auto-mark rules

Mark once, and the box is there each time the page opens.

<div class="sm-media">
<video class="sm-demo" src="/media/auto-mark.en.mp4" poster="/media/auto-mark-before.en.jpg" width="1280" height="720" aria-label="Auto-mark rules" muted loop playsinline controls preload="none"></video>
<a class="sm-button sm-button--brand sm-watch" href="https://www.youtube.com/watch?v=zNSFNo7qDgM&amp;t=1143s" data-video="zNSFNo7qDgM?start=1143&amp;end=1180">&#9654; Guide video</a>
</div>

## How to use

1. Press `Alt + Z`, click what you look at every day, press `Esc`.
2. Press `Alt + Y`. The command search opens. Type "auto-mark rule", press `Enter`.
3. Reload the page. The box shows by itself.

**You get:** The box is there each time you open the page.

**Use it to:** have the price of a book you look at every day marked already.

[Add Smart Mark to Chrome](https://chromewebstore.google.com/detail/smart-mark/hpoalckkedhkjeanpkgjimcnljbddogl), it is free.

::: details Keys and full guide

### Quick use

| Keys | What it does |
| --- | --- |
| `Alt + Z` | Element mode, where the markers that follow their element, are kept per page or become a rule are made |
| `Alt + Y` | open the command palette to run Forget the saved markers of this page or Save as auto-mark rule (neither has a default key) |

The combos above are the defaults; all except `Esc` can be changed on the Options page (`Ctrl + Alt + ,`). The popup key `Ctrl + ,` is changed at chrome://extensions/shortcuts.

Needs Smart Mark 1.1.0 or later.

### Before you start

- Smart Mark installed.
- Markers made in Element mode (`Alt + Z`).

### Auto-mark rules

1. Mark the elements you want in Element mode.
2. Run the action Save the Element markers as an auto-mark rule. It has no default key: bind one in Options > `Keyboard Shortcuts`, or run it from the command palette (`Alt + Y`).
3. A toast says Rule saved and the number of markers in it. Drawn boxes, arrows, redactions, text highlights, Merge and Scan Image markers belong to no element, so they are left out. A rule holds 30 markers at most.
4. From now on a page whose address matches the rule gets those markers on those elements without a key press, with a toast Rule applied. An element that shows up later is marked when it appears (Smart Mark watches for about 30 seconds).
5. Placing a rule's markers adds no undo steps. A marker you remove stays removed until the page is reloaded.
6. Manage the rules in Options > `Site Access` > `Auto-mark rules`: one row per rule with its name, address pattern and marker count, a switch (`On`), `Edit` and `Delete`, plus `Delete all rules`, which also removes rule items this version cannot read (they are otherwise kept untouched).

### Address patterns

- A pattern is an address without `?` or `#`, for example `https://example.com/docs/*`.
- A `*` alone in the path matches one segment; a `*` at the end matches the rest; `*.` before the host matches the site and its subdomains. There are no regular expressions.
- A pattern is tidied when it is saved: a default port such as `:443` is dropped and a path with non-ASCII characters is written the way the browser writes it. A path with a `..` segment is refused.
- A site you switched off in Site access stays off, rules included.

### What is stored

- A marker made in Element mode remembers how to find its element again. That can include short pieces of the element's own text (40 characters at most), its role and name, or a test id. A rule stores these together with its address pattern and the labels and notes you wrote.
- Rules live in Chrome's synced storage (about 8 KB for all rules, 20 rules at most), so with Chrome sync on, Chrome copies them to your other signed-in browsers. Smart Mark itself sends nothing anywhere.
- Keep markers per page never keeps a rule's markers, so they do not come back twice.

:::
