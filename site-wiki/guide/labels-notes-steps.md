---
title: "Labels, Notes and Steps"
description: "Write a short label on a marker, attach a longer note to it, and number your markers 1, 2, 3 so a page reads as a list of steps."
---

# Labels, Notes and Steps

Write a short label on a marker, attach a longer note to it, and number your markers 1, 2, 3 so a page reads as a list of steps. Handy for bug reports and how-to pages.

::: warning Keys off by default
1. Open Options (`Ctrl + Alt + ,`) > `Keyboard Shortcuts`.
2. Tick the box in front of each row ringed in the picture. It works at once, no reload. `Turn all on` above the list switches on every key at once.

![The rows to tick in Options, section Keyboard Shortcuts](/media/keys-on/labels-notes-steps.en.png)

Or skip the keys: open the command palette (`Alt + Y`), type the tool's name, press `Enter`.

Needs Smart Mark 1.1.0 or later.
:::

<div class="sm-before-after">
  <figure>
    <img src="/media/labels-notes-steps-before.en.jpg" alt="Labels, Notes and Steps - Before" loading="lazy">
    <figcaption>Before</figcaption>
  </figure>
  <figure>
    <img src="/media/labels-notes-steps-after.en.jpg" alt="Labels, Notes and Steps - After" loading="lazy">
    <figcaption>After</figcaption>
  </figure>
</div>

<video class="sm-demo" src="/media/labels-notes-steps.en.mp4" poster="/media/labels-notes-steps-before.en.jpg" width="1280" height="720" aria-label="Labels, Notes and Steps" muted loop playsinline controls preload="none"></video>

## Quick use

| Keys | What it does |
| --- | --- |
| `Alt + L` | write a label on the marker under the pointer (or the newest marker) |
| `Alt + M` | write a note on the marker under the pointer (or the newest marker) |
| `Alt + N` | step numbers on or off |
| `Esc` | drop the label or note you are editing |

The combos above are the defaults; all except `Esc` can be rebound on the Options page (`Ctrl + ,` at chrome://extensions/shortcuts).

## Step by step and tips

::: details Show the full guide

### Before you start

- Smart Mark installed.
- At least one marker on the page, for example from Element mode (`Alt + Z`).

### Write a label

1. Point at a marker and press `Alt + L`. If the pointer is on no marker, the newest marker is used. A one-line box opens where the label will sit.
2. Type up to 80 characters.
3. Press `Enter` or click elsewhere on the page, also while a marking mode is on, to keep the text. `Esc` drops the edit. Keeping an empty text removes the label.
4. While the box has focus no Smart Mark shortcut fires and the page gets none of your keys.
5. With no marker on the page, `Alt + L` goes to the page as usual.

### Add a note

1. Point at a marker and press `Alt + M`. A text box opens under the marker's top-right corner.
2. Type up to 500 characters. `Enter` starts a new line; `Ctrl + Enter` or a click elsewhere keeps the note; `Esc` drops the edit. Keeping an empty note removes it.
3. A marker with a note shows a small round badge on its top-right corner. Point at the badge to read the note, click it to edit.
4. A note is not drawn into the screenshot export; it goes into the guide export (see Step-by-step Guide Export).

### Number the markers as steps

1. Press `Alt + N` to switch step numbers on. A toast says Step numbers: ON. It lasts for this page load.
2. Place markers in any marking mode. Each new marker gets the next number in a round badge on its top-left corner.
3. Remove a numbered marker and the numbers close the gap; undo opens it again.
4. Press `Alt + N` again to switch numbering off. Markers loaded from a slot keep what they had and are not numbered by the load. Arrows and redactions never take a number.

### Look and size

- Options > `Labels & Annotations`: `Label position` (`Above`, `Below` or `Inside`), `Label text size` (10-32 px) and `Step badge size` (16-40 px).
- A label keeps the place and size it was written with.
- The label box uses the marker's own color, with black or white text for contrast.

### Tips

- Labels, notes and numbers belong to the marker: they are saved in slots and profiles, and undo, redo and remove act on them with it. A label edit is one undo step.
- Labels and numbers are drawn into the screenshot export; notes are not.
- Change the marker color with `Alt + P` (see Marker Color Palette): new labels and step badges take it.

:::
