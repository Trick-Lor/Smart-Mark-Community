---
title: "Find any command with Alt+Y"
description: "Forgot a key? Type the name of the command, and Smart Mark does it. Smart Mark is a free Chrome extension to mark and highlight any web page with keyboard shortcuts."
---

# Search commands

Forgot a key? Type the name of the command, and Smart Mark does it.

<div class="sm-media">
<video class="sm-demo" src="/media/command-palette.en.mp4" poster="/media/command-palette-before.en.jpg" width="1280" height="720" aria-label="Search commands" muted loop playsinline controls preload="none"></video>
<a class="sm-button sm-button--brand sm-watch" href="https://www.youtube.com/watch?v=qp7PZN3tBr0&amp;t=1268s" data-video="qp7PZN3tBr0?start=1268&amp;end=1290">&#9654; Guide video</a>
</div>

## How to use

1. Press `Alt + Y`. The command search opens.
2. Type the name of a command, a part is enough. For example type "Free Draw".
3. Press `Enter` to run it. With Free Draw, now drag to draw a box, then press `Esc`.

**You get:** The command runs at once, with no key to remember.

**Use it to:** draw a box when you forgot `Alt + X`.

[Add Smart Mark to Chrome](https://chromewebstore.google.com/detail/smart-mark/hpoalckkedhkjeanpkgjimcnljbddogl), it is free.

::: details Keys and full guide

### Quick use

| Keys | What it does |
| --- | --- |
| `Alt + Y` | open or close the command palette |
| `Enter` | run the chosen action |
| `Esc` | close the palette without running |

The combos above are the defaults; all except `Esc` can be changed on the Options page (`Ctrl + Alt + ,`). The popup key `Ctrl + ,` is changed at chrome://extensions/shortcuts.

Needs Smart Mark 1.1.0 or later.

### Before you start

- Smart Mark installed.
- Open any normal web page.

### Step by step

1. Press `Alt + Y`. A search box opens near the top of the page.
2. Type part of an action's name or group, or a key such as `alt+z`. Names appear in your Smart Mark language.
3. Move with the arrow keys and press `Enter` to run the action, or click a row. The box closes.
4. `Esc`, a click outside the box, or `Alt + Y` again closes it without running anything. When nothing matches, it says No command matches.

### What the list shows

- Every action that works on a page, with its group and its current key. Actions with no key are in the list too; this is the easy way to run Save as auto-mark rule, Forget saved markers and Discard recording.
- With an empty box, the five actions you last ran from the palette come first under `Recently used`, the rest under `Other commands`. The newest one is selected, so `Alt + Y` then `Enter` repeats it. An action you run by its key is not added.
- An action that cannot run right now is greyed out with the reason (Nothing to undo, No markers yet, No recorded steps, and similar). The arrow keys skip it.
- The 20 slot rows appear only when your words match them.
- Left out: the popup key (it belongs to Chrome), `Esc`, the palette itself, and actions that need the pointer position to aim, such as marking the hovered element.

### Good to know

- While the box is open it takes every key and click: the page sees no typed key, and a click on a row, or the second click of a double click on it, never marks or hides what is under it. The current mode stays on.
- An action run from the palette goes through the same checks as its key. A site you switched off stays off, but a shortcut you switched off in Options still runs from the palette.
- Label, note, copy locator and the baselines use the pointer's place from before the box opened.
- The palette takes the colors of your Smart Mark theme. The list of recent actions is kept on this device only: which actions, nothing about the page. An incognito window adds nothing to it.

:::
