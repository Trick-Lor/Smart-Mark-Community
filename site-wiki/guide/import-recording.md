---
title: "Show recorded steps on a web page"
description: "A coworker recorded the steps on a web page and sent you the file. Open it, and the page shows a number at each place to click. Smart Mark is a free Chrome extension to mark and highlight any web page with keyboard shortcuts."
---

# Import a recording file

A coworker recorded the steps on a web page and sent you the file. Open it, and the page shows a number at each place to click.

<div class="sm-media">
<video class="sm-demo" src="/media/import-recording.en.mp4" poster="/media/import-recording-before.en.jpg" width="1280" height="720" aria-label="Import a recording file" muted loop playsinline controls preload="none"></video>
<a class="sm-button sm-button--brand sm-watch" href="https://www.youtube.com/watch?v=zNSFNo7qDgM&amp;t=802s" data-video="zNSFNo7qDgM?start=802&amp;end=834">&#9654; Guide video</a>
</div>

## How to use

1. Extract the ZIP you got. Open the web page the sender recorded.
2. Press `Alt + Y`. The command search opens. Type "import a recording", press `Enter`. Choose the file `recording.json`.
3. Click the numbers in order, from 1 on.

**You get:** A number at each place to click.

**Use it to:** follow a coworker without asking about every step.

::: warning * There is a faster key: `Ctrl + Shift + Alt + I`, off after the install.
Switch on: `Ctrl + Alt + ,` > `Keyboard Shortcuts` > tick "Import a recording file".
:::

[Add Smart Mark to Chrome](https://chromewebstore.google.com/detail/smart-mark/hpoalckkedhkjeanpkgjimcnljbddogl), it is free.

::: details Keys and full guide

### Quick use

| Keys | What it does |
| --- | --- |
| `Ctrl + Shift + Alt + I` * | import a recording file; its steps become numbered markers |

The combos above are the defaults; all except `Esc` can be changed on the Options page (`Ctrl + Alt + ,`). The popup key `Ctrl + ,` is changed at chrome://extensions/shortcuts.

![The rows to tick in Options, section Keyboard Shortcuts](/media/keys-on/record-mode.en.png)

Needs Smart Mark 1.1.0 or later.

### Before you start

- Smart Mark installed.
- A normal web page. Loading a new page ends a recording, so plan to export before you leave the page.

### Import a recording

1. Press `Ctrl + Shift + Alt + I`. A file picker opens for a local `.json` file: a DevTools Recorder export, a @puppeteer/replay user flow, or the `recording.json` from Smart Mark's own ZIP. If the browser does not allow the picker, a toast asks you to press the key again.
2. Each step that points at an element, and finds exactly one match on this page, gets a numbered marker and a label with the action (Click, Type, Select, Check, Press Enter). The typed text in the file is never shown.
3. Steps that could not be placed are listed in a panel at the top right with their place in the file, the action and the reason. `Esc` or the close button closes it.
4. One `Ctrl + Z` removes every marker of the import; `Ctrl + Y` brings them back.

### Import limits

- The file is treated as untrusted: 1 MB and 300 steps at most, and an entry that is not a known kind of step is skipped.
- Navigate and viewport steps do nothing. Steps in another frame or tab, and steps whose element is not found or is found twice, go to the panel.
- Of the XPath selectors only the plain path shape the DevTools Recorder writes (for example `//*[@id="main"]/div/a` or `/html/body/div[2]`) is read; the ARIA, CSS and text selectors of a step are used as before.
- A file cannot point at Smart Mark's own panels: an element inside them is never found.
- Nothing from the file is stored and nothing is sent anywhere.

### Export from Chrome DevTools Recorder

1. Record a flow in the Recorder panel of Chrome DevTools as usual.
2. Smart Mark adds an export entry to the Recorder panel: open the recording's Export menu and choose Smart Mark walkthrough. It saves `<recording title>.json`. There is no key and no setting for it.
3. Every typed value in the file is replaced by `<value>` (or `<secret>` when the selectors of the field read like a password, code or card field). Typed characters, steps that carry code and network emulation steps are left out, and addresses keep site and path only.
4. On the page, press `Ctrl + Shift + Alt + I` and pick the file: its steps become numbered markers, as in Import a recording. The Recorder's own Import opens the file too.
5. Only the selectors of a field are known to the export, so a password field with plain selectors is masked as `<value>`. Its value is still never written.

:::
