---
title: "Copy Playwright, CSS and XPath locators"
description: "A locator is the line of code that finds one place on a page. Copy it here, paste it into an automatic test. Smart Mark is a free Chrome extension to mark and highlight any web page with keyboard shortcuts."
---

# Copy Locator

A locator is the line of code that finds one place on a page. Copy it here, paste it into an automatic test.

<div class="sm-media">
<video class="sm-demo" src="/media/copy-locator.en.mp4" poster="/media/copy-locator-before.en.jpg" width="1280" height="720" aria-label="Copy Locator" muted loop playsinline controls preload="none"></video>
</div>

## How to use

1. Point at the place you want.
2. Press `Alt + Y`. The command search opens. Type "locator", press `Enter`.
3. Open your test, press `Ctrl + V`. The line of code shows.

**You get:** 1 line of code, for example `await expect(page.getByTestId('todo-title')).toBeVisible();`

**Use it to:** let the computer check that a line shows on the page.

::: warning * There is a faster key: `Ctrl + Shift + Alt + L`, off after the install.
Switch on: `Ctrl + Alt + ,` > `Keyboard Shortcuts` > tick "Copy a locator for the marker or element under the pointer".
:::

[Add Smart Mark to Chrome](https://chromewebstore.google.com/detail/smart-mark/hpoalckkedhkjeanpkgjimcnljbddogl), it is free.

::: details Keys and full guide

### Quick use

| Keys | What it does |
| --- | --- |
| `Ctrl + Shift + Alt + L` * | copy a locator for the marker or element under the pointer |

The combos above are the defaults; all except `Esc` can be rebound on the Options page (`Ctrl + ,` at chrome://extensions/shortcuts).

![The rows to tick in Options, section Keyboard Shortcuts](/media/keys-on/copy-locator.en.png)

Needs Smart Mark 1.1.0 or later.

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
