---
title: "Marker Color Palette"
description: "Change the color of your next markers with one key or one click: eight named presets, plus the custom colors you used last."
---

# Marker Color Palette

Change the color of your next markers with one key or one click: eight named presets, plus the custom colors you used last.

::: warning Keys off by default
1. Open Options (`Ctrl + Alt + ,`) > `Keyboard Shortcuts`.
2. Tick the box in front of each row ringed in the picture. It works at once, no reload. `Turn all on` above the list switches on every key at once.

![The rows to tick in Options, section Keyboard Shortcuts](/media/keys-on/marker-palette.en.png)

Or skip the keys: open the command palette (`Alt + Y`), type the tool's name, press `Enter`.

Needs Smart Mark 1.1.0 or later.
:::

<div class="sm-before-after">
  <figure>
    <img src="/media/marker-palette-before.en.jpg" alt="Marker Color Palette - Before" loading="lazy">
    <figcaption>Before</figcaption>
  </figure>
  <figure>
    <img src="/media/marker-palette-after.en.jpg" alt="Marker Color Palette - After" loading="lazy">
    <figcaption>After</figcaption>
  </figure>
</div>

<video class="sm-demo" src="/media/marker-palette.en.mp4" poster="/media/marker-palette-before.en.jpg" width="1280" height="720" aria-label="Marker Color Palette" muted loop playsinline controls preload="none"></video>

## Quick use

| Keys | What it does |
| --- | --- |
| `Alt + P` | next marker color preset |

The combos above are the defaults; all except `Esc` can be rebound on the Options page (`Ctrl + ,` at chrome://extensions/shortcuts).

## Step by step and tips

::: details Show the full guide

### Before you start

- Smart Mark installed.

### Step by step

1. Press `Alt + P`. The marker color moves to the next preset: Red (the default), Orange, Yellow, Green, Blue, Purple, Pink, Black, then back to Red. A toast shows Marker color and its name.
2. A color that is not a preset (a custom one) goes to Red on the next press.
3. Place markers. New markers, labels, arrows and step badges take the color; markers already on the page keep theirs.
4. Prefer the mouse? Options > `Colors & Style` > `Marker` has a row of swatches under the color picker, and the popup has the same row under `Marker Configuration` > `Marker color`. The swatch of the current color is highlighted.

### Recent colors

- When you settle on a custom color in the Options color picker, it is added to the front of a short list of recent colors (5 at most, never a preset).
- Recent colors show after a divider in both swatch rows, so one click brings one back.

### Tips

- The palette sets the same `Marker color` setting as the color picker, so Options, the popup and your profiles stay in step.
- Each marking mode can still have its own color: see Marker Colors.

:::
