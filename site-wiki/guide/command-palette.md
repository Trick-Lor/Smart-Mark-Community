---
title: "Find any command with Alt+Y"
description: "Forgot a key? Press Alt+Y, type the command, press Enter. Smart Mark is a free Chrome extension to mark and highlight any web page with keyboard shortcuts."
---

# Command Palette

Forgot a key? Press Alt+Y, type the command, press Enter.

::: info
Available from Smart Mark 1.1.0. If your installed version is older, this feature arrives with the next Chrome Web Store update.
:::

<div class="sm-before-after">
  <figure>
    <img src="/media/command-palette-before.en.jpg" alt="Command Palette - Before" loading="lazy">
    <figcaption>Before</figcaption>
  </figure>
  <figure>
    <img src="/media/command-palette-after.en.jpg" alt="Command Palette - After" loading="lazy">
    <figcaption>After</figcaption>
  </figure>
</div>

<video class="sm-demo" src="/media/command-palette.en.mp4" poster="/media/command-palette-before.en.jpg" width="1280" height="720" aria-label="Command Palette" muted loop playsinline controls preload="none"></video>

## Quick use

| Keys | What it does |
| --- | --- |
| `Alt + Y` | open or close the command palette |
| `Enter` | run the chosen action |
| `Esc` | close the palette without running |

The combos above are the defaults; all except `Esc` can be rebound on the Options page (`Ctrl + ,` at chrome://extensions/shortcuts).

## Step by step and tips

::: details Show the full guide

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
- An action that cannot run right now is greyed out with the reason (Nothing to undo, No markers on this page, No recorded steps, and similar). The arrow keys skip it.
- The 20 slot rows appear only when your words match them.
- Left out: the popup key (it belongs to Chrome), `Esc`, the palette itself, and actions that need the pointer position to aim, such as marking the hovered element.

### Good to know

- While the box is open it takes every key and click: the page sees no typed key, and a click on a row, or the second click of a double click on it, never marks or hides what is under it. The current mode stays on.
- An action run from the palette goes through the same checks as its key. A site you switched off stays off, but a shortcut you switched off in Options still runs from the palette.
- Label, note, copy locator and the baselines use the pointer's place from before the box opened.
- The palette takes the colors of your Smart Mark theme. The list of recent actions is kept on this device only: which actions, nothing about the page. An incognito window adds nothing to it.

:::
