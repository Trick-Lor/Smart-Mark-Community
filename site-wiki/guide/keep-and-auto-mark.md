---
title: "Follow, Keep and Auto-mark"
description: "Make markers outlast the page: let them follow their element when the layout shifts, keep a page's markers for your next visit, or save a rule that marks the same elements every time a page opens."
---

# Follow, Keep and Auto-mark

Make markers outlast the page: let them follow their element when the layout shifts, keep a page's markers for your next visit, or save a rule that marks the same elements every time a page opens.

::: info
Available from Smart Mark 1.1.0. If your installed version is older, this feature arrives with the next Chrome Web Store update.
:::

<div class="sm-before-after">
  <figure>
    <img src="/media/keep-and-auto-mark-before.en.jpg" alt="Follow, Keep and Auto-mark - Before" loading="lazy">
    <figcaption>Before</figcaption>
  </figure>
  <figure>
    <img src="/media/keep-and-auto-mark-after.en.jpg" alt="Follow, Keep and Auto-mark - After" loading="lazy">
    <figcaption>After</figcaption>
  </figure>
</div>

<video class="sm-demo" src="/media/keep-and-auto-mark.en.mp4" poster="/media/keep-and-auto-mark-before.en.jpg" width="1280" height="720" aria-label="Follow, Keep and Auto-mark" muted loop playsinline controls preload="none"></video>

## Quick use

| Keys | What it does |
| --- | --- |
| `Alt + Z` | Element mode, where the markers that follow their element, are kept per page or become a rule are made |
| `Alt + Y` | open the command palette to run Forget the saved markers of this page or Save as auto-mark rule (neither has a default key) |

The combos above are the defaults; all except `Esc` can be rebound on the Options page (`Ctrl + ,` at chrome://extensions/shortcuts).

## Step by step and tips

::: details Show the full guide

### Before you start

- Smart Mark installed.
- Markers made in Element mode (`Alt + Z`); the three features below work best with those.

### Follow the element

1. Open Options > `Marking Behavior` and switch `Follow the element` on (it is off by default).
2. A marker made in Element mode remembers which element it was made on. After the window is resized, a scroll settles, the page changes or an image finishes loading, the marker moves to the element's new box. Its label, badge and note move along.
3. If the element is gone, the marker stays where it was and Smart Mark looks for the element again after 2 to 16 seconds, not at once. Nothing is ever deleted.
4. Free Draw, Merge, Image, text highlight, arrow and redaction markers belong to no element, so they never follow.
5. A follow move is not an undo step.

### Keep markers per page

1. Open Options > `Marker Slots` > `Saved pages` and switch `Keep markers per page` on (off by default).
2. From then on a page's markers are saved after every change, about half a second later, and once more when you leave the page. Switching the setting on first brings back what is already stored for the page. Open the same page again and they come back, with a toast Saved markers back on this page.
3. "Same page" means the same site and path; the query and the hash after them are ignored.
4. The restored markers are the page's starting state: they add no undo steps, so `Ctrl + Z` right after the load still goes to the page. An Element marker goes to where its element is now.
5. To forget one page, run the action Forget the saved markers of this page. It has no default key: give it one in Options > `Keyboard Shortcuts`, or run it from the command palette (`Alt + Y`). `Clear all saved pages` forgets every page.
6. Limits: a page that needs more than about 256 000 characters of marker data is not saved (a toast says so); at most 200 pages and 2 000 000 characters in all, and the pages saved longest ago are dropped first. A page whose address (site and path) is longer than 1 024 characters is not kept.
7. In an incognito window nothing is kept or restored. Slots and visual-compare baselines you save yourself are stored there as in a normal window.

### Auto-mark rules

1. Mark the elements you want in Element mode.
2. Run the action Save the Element markers as an auto-mark rule. It has no default key: bind one in Options > `Keyboard Shortcuts`, or run it from the command palette (`Alt + Y`).
3. A toast says how many markers went into the rule and how many were left out. Drawn boxes, arrows, redactions, text highlights, Merge and Image markers belong to no element, so they are left out. A rule holds 30 markers at most.
4. From now on a page whose address matches the rule gets those markers on those elements without a key press, with a toast Auto-mark rule markers placed. An element that shows up later is marked when it appears (Smart Mark watches for about 30 seconds).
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
- Keep markers per page stores the page addresses (site and path) with the markers in Chrome's storage on this device only. Delete them with the actions above whenever you like.
- Keep markers per page never keeps a rule's markers, so they do not come back twice.

:::
