---
title: "Record what you do on a web page"
description: "Smart Mark records each click you make on a page and numbers it 1, 2, 3. Smart Mark is a free Chrome extension to mark and highlight any web page with keyboard shortcuts."
---

# Record Mode

Smart Mark records each click you make on a page and numbers it 1, 2, 3.

<div class="sm-media">
<video class="sm-demo" src="/media/record-mode.en.mp4" poster="/media/record-mode-before.en.jpg" width="1280" height="720" aria-label="Record Mode" muted loop playsinline controls preload="none"></video>
<a class="sm-button sm-button--brand sm-watch" href="https://www.youtube.com/watch?v=zNSFNo7qDgM&amp;t=722s" data-video="zNSFNo7qDgM?start=722&amp;end=744">&#9654; Guide video</a>
</div>

## How to use

1. Press `Alt + Y`. The command search opens. Type "record mode", press `Enter`.
2. Use the page as usual. Each click or typed text is a step with a number.
3. Press `Esc` to stop. The numbers stay.

**You get:** The steps are on the page, in order. To get them as a file, see [Export the recorded steps as test files](/guide/test-file).

**Use it to:** record how to get large text and a dark page.

::: warning * There is a faster key: `Alt + U`, off after the install.
Switch on: `Ctrl + Alt + ,` > `Keyboard Shortcuts` > tick "Record mode on / off".
:::

[Add Smart Mark to Chrome](https://chromewebstore.google.com/detail/smart-mark/hpoalckkedhkjeanpkgjimcnljbddogl), it is free.

::: details Keys and full guide

### Quick use

| Keys | What it does |
| --- | --- |
| `Alt + U` * | turn Record mode on or off |
| `Esc` | stop recording |

The combos above are the defaults; all except `Esc` can be changed on the Options page (`Ctrl + Alt + ,`). The popup key `Ctrl + ,` is changed at chrome://extensions/shortcuts.

![The rows to tick in Options, section Keyboard Shortcuts](/media/keys-on/record-mode.en.png)

Needs Smart Mark 1.1.0 or later.

### Before you start

- Smart Mark installed.
- A normal web page. Loading a new page ends a recording, so plan to export before you leave the page.

### Record

1. Press `Alt + U` to turn on Record mode. Loading a new page ends the recording, so export it before you leave. A badge Recording - steps: N with a red dot stays in the top-right corner. The badge is not in screenshots and clicks pass through it.
2. Use the page as usual. Smart Mark only watches; the page gets every event untouched.
3. It records what you really do: clicks, the text in a field once it settles, list choices, checkboxes and radios, `Enter` in a one-line field (holding it down records one step), and address changes made in place (including back and forward).
4. Each step gets a numbered Element marker on its element. Several steps in a row on one element share a marker. Remove a marker and its step leaves the export; undo brings it back.
5. `Alt + U` again, `Esc`, or starting another mode stops recording. Stopping or exporting also records the field you are still typing in. A recording holds 200 steps at most and records only in the frame where you pressed the key.

### What is never written

- Password fields, and fields marked as a card number, a one-time code or a current or new password, or whose name, id, label or placeholder reads like a secret, or whose text is drawn as bullets, are never recorded: the step says `<secret>` instead.
- Other typed text is written as `<value>` unless you switch `Record typed values` on in Options > `Capture & Export` (off by default). Choices in a list and checkbox states are kept as they are.
- Without `Record typed values`, the typed text is also kept out of the element descriptions and page addresses of the later steps. A step whose every way of finding its element quotes the typed text is skipped, and a toast says Step not recorded.
- File fields and hidden fields are never recorded. Addresses are kept as site and path only.
- Steps live in memory for this page load only. A full page navigation ends the recording and it is lost, so export first.

:::
