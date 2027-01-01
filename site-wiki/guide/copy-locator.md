---
title: "Copy Playwright, CSS and XPath locators"
description: "For people who write tests: a locator is the line of code that finds one thing on a page. Click the thing to copy its line. Smart Mark is a free Chrome extension to mark and highlight any web page with keyboard shortcuts."
---

# Copy Locator

For people who write tests: a locator is the line of code that finds one thing on a page. Click the thing to copy its line.

<div class="sm-media">
<video class="sm-demo" src="/media/copy-locator.en.mp4" poster="/media/copy-locator-before.en.jpg" width="1280" height="720" aria-label="Copy Locator" muted loop playsinline controls preload="none"></video>
<a class="sm-button sm-button--brand sm-watch" href="https://www.youtube.com/watch?v=qp7PZN3tBr0&amp;t=678s" data-video="qp7PZN3tBr0?start=678&amp;end=721">&#9654; Guide video</a>
</div>

## How to use

1. Press `Alt + Y`. The command search opens. Type "locator", press `Enter`.
2. Point at the thing you want, it lights up. Click, and its line of code is copied.
3. Open the test file in your code editor, click an empty line, press `Ctrl + V`. The line of code shows.

**You get:** 1 line of code, for example `await expect(page.getByTestId('todo-title')).toBeVisible();`

**Use it to:** have the computer check that some text shows on the page.

::: warning * There is a faster key: `Ctrl + Shift + Alt + L`, off after the install.
Switch on: `Ctrl + Alt + ,` > `Keyboard Shortcuts` > tick "Copy a locator of a marker or element".
:::

[Add Smart Mark to Chrome](https://chromewebstore.google.com/detail/smart-mark/hpoalckkedhkjeanpkgjimcnljbddogl), it is free.

::: details Keys and full guide

### Quick use

| Keys | What it does |
| --- | --- |
| `Ctrl + Shift + Alt + L` * | copy a locator of the marker or element you click |

The combos above are the defaults; all except `Esc` can be changed on the Options page (`Ctrl + Alt + ,`). The popup key `Ctrl + ,` is changed at chrome://extensions/shortcuts.

![The rows to tick in Options, section Keyboard Shortcuts](/media/keys-on/copy-locator.en.png)

Needs Smart Mark 1.2.0 or later.

### Before you start

- Smart Mark installed.
- A page with an element you want to find from a test.

### Step by step

1. Press `Ctrl + Shift + Alt + L`.
2. Point at a marker or an element on the page, it lights up. Click it.
3. One line goes to your clipboard and a toast says Locator copied.
4. Paste it into your test.

### What it points at

- The smallest marker where you click, if it was made in Element mode, using the locators saved when the marker was made.
- Otherwise the page element where you click.
- No way to find just that one: a toast says No locator found.

### Pick the format

- Options > `Capture & Export` > `Locator format`: `Playwright assertion` (default), `Playwright locator`, `CSS selector` or `XPath`.
- The default line looks like `await expect(page.getByRole('button', { name: 'Save', exact: true })).toBeVisible();`. The locator format drops the `await expect(...)` part.
- Smart Mark picks the first way that matches only that element: a test id attribute (such as `data-testid`), the role with its name, the label, the placeholder, the alt text, the title, short own text (40 characters at most), then a CSS path. A way that matches nothing or several elements is skipped.
- Quotes and backslashes are escaped for the format you chose.

### Limits

- A CSS selector has no form for a role or a label, and an XPath has none for a role. The CSS text form `tag:text-is("x")` only works in Playwright.
- An element inside a shadow root gets no XPath: a toast says XPath not possible and nothing is copied.
- If the page or the browser refuses the clipboard, the toast says Could not copy.
- A line that would hold a line break or another control character is never copied: Smart Mark uses the next form it can write, and when none is left the toast says No locator found.

:::
