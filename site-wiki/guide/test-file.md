---
title: "Record what you do as a Playwright test"
description: "Turn the steps you recorded into a file for Playwright, a tool that clicks through web pages for you. Smart Mark is a free Chrome extension to mark and highlight any web page with keyboard shortcuts."
---

# Export the recorded steps as test files

Turn the steps you recorded into a file for Playwright, a tool that clicks through web pages for you.

<div class="sm-media">
<video class="sm-demo" src="/media/test-file.en.mp4" poster="/media/test-file-before.en.jpg" width="1280" height="720" aria-label="Export the recorded steps as test files" muted loop playsinline controls preload="none"></video>
<a class="sm-button sm-button--brand sm-watch" href="https://www.youtube.com/watch?v=zNSFNo7qDgM&amp;t=745s" data-video="zNSFNo7qDgM?start=745&amp;end=801">&#9654; Guide video</a>
</div>

## How to use

1. Record the steps with [Record Mode](/guide/record-mode). Press `Esc`, then click an empty spot on the page.
2. Press `Alt + Y`. The command search opens. Type "export the recorded", press `Enter`. A ZIP file is downloaded.
3. Press `Ctrl + J`, extract the ZIP, copy `recording.spec.ts` into your test folder. Run `npx playwright test recording.spec.ts --headed`.

**You get:** The computer opens the page and repeats the steps. What you typed is replaced by `<value>`: fill it in before you run it.

**Use it to:** check a page again and again without clicking it yourself.

::: warning * There is a faster key: `Ctrl + Shift + Alt + R`, off after the install.
Switch on: `Ctrl + Alt + ,` > `Keyboard Shortcuts` > tick "Export the recorded steps as test files".
:::

[Add Smart Mark to Chrome](https://chromewebstore.google.com/detail/smart-mark/hpoalckkedhkjeanpkgjimcnljbddogl), it is free.

::: details Keys and full guide

### Quick use

| Keys | What it does |
| --- | --- |
| `Ctrl + Shift + Alt + R` * | export the recording as a ZIP (recording.json and recording.spec.ts) |

The combos above are the defaults; all except `Esc` can be changed on the Options page (`Ctrl + Alt + ,`). The popup key `Ctrl + ,` is changed at chrome://extensions/shortcuts.

![The rows to tick in Options, section Keyboard Shortcuts](/media/keys-on/record-mode.en.png)

Needs Smart Mark 1.1.0 or later.

### Before you start

- Smart Mark installed.
- A normal web page. Loading a new page ends a recording, so plan to export before you leave the page.

### Export

1. Press `Ctrl + Shift + Alt + R`, while recording or after you stopped.
2. Smart Mark downloads `smart-mark-recording-<site>-<date>.zip` with two files: `recording.json`, written in the @puppeteer/replay format (setViewport, navigate, click, change and key presses, with ARIA, CSS and XPath selectors), and `recording.spec.ts`, a Playwright test (goto, click, fill, selectOption, check, uncheck and press, with a check of the address after an in-place address change). The recording's title, and the name of the test, is `Smart Mark recording - ` followed by the site's host name.
3. With no steps recorded, only a toast appears.
4. Exporting runs nothing and sends nothing. The exported files have not been checked against Chrome's DevTools Recorder, so do not count on them opening there; they are written in the @puppeteer/replay format.
5. To drop a recording instead, run the action Discard the recorded steps (no default key; bind one in Options > `Keyboard Shortcuts` or use the command palette, `Alt + Y`). It stops, forgets the steps and removes their markers.

### What is never written

- Password fields, and fields marked as a card number, a one-time code or a current or new password, or whose name, id, label or placeholder reads like a secret, or whose text is drawn as bullets, are never recorded: the step says `<secret>` instead.
- Other typed text is written as `<value>` unless you switch `Record typed values` on in Options > `Capture & Export` (off by default). Choices in a list and checkbox states are kept as they are.
- Without `Record typed values`, the typed text is also kept out of the element descriptions and page addresses of the later steps. A step whose every way of finding its element quotes the typed text is skipped, and a toast says Step not recorded.
- File fields and hidden fields are never recorded. Addresses are kept as site and path only.
- Steps live in memory for this page load only. A full page navigation ends the recording and it is lost, so export first.

:::
