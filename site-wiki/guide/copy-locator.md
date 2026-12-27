---
title: "Copy Locator"
description: "Point at a marker or an element and copy one line that a test can use to find it again: a Playwright assertion, a Playwright locator, a CSS selector or an XPath."
---

# Copy Locator

Point at a marker or an element and copy one line that a test can use to find it again: a Playwright assertion, a Playwright locator, a CSS selector or an XPath.

::: warning Keys off by default
1. Open Options (`Ctrl + Alt + ,`) > `Keyboard Shortcuts`.
2. Tick the box in front of each row ringed in the picture. It works at once, no reload. `Turn all on` above the list switches on every key at once.

![The rows to tick in Options, section Keyboard Shortcuts](/media/keys-on/copy-locator.en.png)

Or skip the keys: open the command palette (`Alt + Y`), type the tool's name, press `Enter`.

Needs Smart Mark 1.1.0 or later.
:::

<div class="sm-before-after">
  <figure>
    <img src="/media/copy-locator-before.en.jpg" alt="Copy Locator - Before" loading="lazy">
    <figcaption>Before</figcaption>
  </figure>
  <figure>
    <img src="/media/copy-locator-after.en.jpg" alt="Copy Locator - After" loading="lazy">
    <figcaption>After</figcaption>
  </figure>
</div>

<video class="sm-demo" src="/media/copy-locator.en.mp4" poster="/media/copy-locator-before.en.jpg" width="1280" height="720" aria-label="Copy Locator" muted loop playsinline controls preload="none"></video>

## Quick use

| Keys | What it does |
| --- | --- |
| `Ctrl + Shift + Alt + L` | copy a locator for the marker or element under the pointer |

The combos above are the defaults; all except `Esc` can be rebound on the Options page (`Ctrl + ,` at chrome://extensions/shortcuts).

## Step by step and tips

::: details Show the full guide

### Before you start

- Smart Mark installed.
- A page with an element you want to find from a test.

### Step by step

1. Point the mouse at a marker or at an element on the page.
2. Press `Ctrl + Shift + Alt + L`.
3. One line goes to your clipboard and a toast shows it (cut at 80 characters).
4. Paste it into your test.

### What it points at

- The smallest marker under the pointer that was made in Element mode, using the locators saved when the marker was made.
- Otherwise the page element under the pointer.
- Nothing to point at: a toast says No locator found.

### Pick the format

- Options > `Capture & Export` > `Locator format`: `Playwright assertion` (default), `Playwright locator`, `CSS selector` or `XPath`.
- The default line looks like `await expect(page.getByRole('button', { name: 'Save', exact: true })).toBeVisible();`. The locator format drops the `await expect(...)` part.
- Smart Mark picks the first way that matches only that element: a test id attribute (such as `data-testid`), the role with its name, the label, the placeholder, the alt text, the title, short own text (40 characters at most), then a CSS path. A way that matches nothing or several elements is skipped.
- Quotes and backslashes are escaped for the format you chose.

### Limits

- A CSS selector has no form for a role or a label, and an XPath has none for a role. The CSS text form `tag:text-is("x")` only works in Playwright.
- An element inside a shadow root gets no XPath: a toast says so and nothing is copied.
- If the page or the browser refuses the clipboard, the toast shows the line (cut at 240 characters) so you can select and copy it by hand.
- A line that would hold a line break or another control character is never copied: Smart Mark uses the next form it can write, and when none is left the toast says No locator found.

:::
