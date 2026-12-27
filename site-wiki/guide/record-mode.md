---
title: "Record Mode and Recordings"
description: "Click through a page and Smart Mark turns what you do into numbered markers and test steps."
---

# Record Mode and Recordings

Click through a page and Smart Mark turns what you do into numbered markers and test steps. Export them as files for a test, or import a recording file and see its steps as markers on the page.

::: warning Keys off by default
1. Open Options (`Ctrl + Alt + ,`) > `Keyboard Shortcuts`.
2. Tick the box in front of each row ringed in the picture. It works at once, no reload. `Turn all on` above the list switches on every key at once.

![The rows to tick in Options, section Keyboard Shortcuts](/media/keys-on/record-mode.en.png)

Or skip the keys: open the command palette (`Alt + Y`), type the tool's name, press `Enter`.

Needs Smart Mark 1.1.0 or later.
:::

<div class="sm-before-after">
  <figure>
    <img src="/media/record-mode-before.en.jpg" alt="Record Mode and Recordings - Before" loading="lazy">
    <figcaption>Before</figcaption>
  </figure>
  <figure>
    <img src="/media/record-mode-after.en.jpg" alt="Record Mode and Recordings - After" loading="lazy">
    <figcaption>After</figcaption>
  </figure>
</div>

<video class="sm-demo" src="/media/record-mode.en.mp4" poster="/media/record-mode-before.en.jpg" width="1280" height="720" aria-label="Record Mode and Recordings" muted loop playsinline controls preload="none"></video>

## Quick use

| Keys | What it does |
| --- | --- |
| `Alt + U` | turn Record mode on or off |
| `Ctrl + Shift + Alt + R` | export the recording as a ZIP (recording.json and recording.spec.ts) |
| `Ctrl + Shift + Alt + I` | import a recording file; its steps become numbered markers |
| `Esc` | stop recording |

The combos above are the defaults; all except `Esc` can be rebound on the Options page (`Ctrl + ,` at chrome://extensions/shortcuts).

## Step by step and tips

::: details Show the full guide

### Before you start

- Smart Mark installed.
- A normal web page. Loading a new page ends a recording, so plan to export before you leave the page.

### Record

1. Press `Alt + U` to turn on Record mode. A toast warns that loading a new page ends the recording, and a badge Recording - steps: N with a red dot stays in the top-right corner. The badge is not in screenshots and clicks pass through it.
2. Use the page as usual. Smart Mark only watches; the page gets every event untouched.
3. It records what you really do: clicks, the text in a field once it settles, list choices, checkboxes and radios, `Enter` in a one-line field (holding it down records one step), and address changes made in place (including back and forward).
4. Each step gets a numbered Element marker on its element. Several steps in a row on one element share a marker. Remove a marker and its step leaves the export; undo brings it back.
5. `Alt + U` again, `Esc`, or starting another mode stops recording. Stopping or exporting also records the field you are still typing in. A recording holds 200 steps at most and records only in the frame where you pressed the key.

### Export

1. Press `Ctrl + Shift + Alt + R`, while recording or after you stopped.
2. Smart Mark downloads `smart-mark-recording-<site>-<date>.zip` with two files: `recording.json`, written in the @puppeteer/replay format (setViewport, navigate, click, change and key presses, with ARIA, CSS and XPath selectors), and `recording.spec.ts`, a Playwright test (goto, click, fill, selectOption, check, uncheck and press, with a check of the address after an in-place address change). The recording's title, and the name of the test, is `Smart Mark recording - ` followed by the site's host name.
3. With no steps recorded, only a toast appears.
4. Exporting runs nothing and sends nothing. The exported files have not been checked against Chrome's DevTools Recorder, so do not count on them opening there; they are written in the @puppeteer/replay format.
5. To drop a recording instead, run the action Discard the recorded steps (no default key; bind one in Options > `Keyboard Shortcuts` or use the command palette, `Alt + Y`). It stops, forgets the steps and removes their markers.

### What is never written

- Password fields, and fields marked as a card number, a one-time code or a current or new password, or whose name, id, label or placeholder reads like a secret, or whose text is drawn as bullets, are never recorded: the step says `<secret>` instead.
- Other typed text is written as `<value>` unless you switch `Record typed values` on in Options > `Capture & Export` (off by default). Choices in a list and checkbox states are kept as they are.
- Without `Record typed values`, the typed text is also kept out of the element descriptions and page addresses of the later steps. A step whose every way of finding its element quotes the typed text is skipped, and a toast says Step not recorded - no way to find that element again.
- File fields and hidden fields are never recorded. Addresses are kept as site and path only.
- Steps live in memory for this page load only. A full page navigation ends the recording and it is lost, so export first.

### Export from Chrome DevTools Recorder

1. Record a flow in the Recorder panel of Chrome DevTools as usual.
2. Smart Mark adds an export entry to the Recorder panel: open the recording's Export menu and choose Smart Mark walkthrough. It saves `<recording title>.json`. There is no key and no setting for it.
3. Every typed value in the file is replaced by `<value>` (or `<secret>` when the selectors of the field read like a password, code or card field). Typed characters, steps that carry code and network emulation steps are left out, and addresses keep site and path only.
4. On the page, press `Ctrl + Shift + Alt + I` and pick the file: its steps become numbered markers, as in Import a recording. The Recorder's own Import opens the file too.
5. Only the selectors of a field are known to the export, so a password field with plain selectors is masked as `<value>`. Its value is still never written.

### Import a recording

1. Press `Ctrl + Shift + Alt + I`. A file picker opens for a local `.json` file: a Chrome DevTools Recorder export, a @puppeteer/replay user flow, or the `recording.json` from Smart Mark's own ZIP. If the browser does not allow the picker, a toast asks you to press the key again.
2. Each step that points at an element, and finds exactly one match on this page, gets a numbered marker and a label with the action (Click, Type, Select, Check, Press Enter). The typed text in the file is never shown.
3. Steps that could not be placed are listed in a panel at the top right with their place in the file, the action and the reason. `Esc` or the close button closes it. A toast gives the counts.
4. One `Ctrl + Z` removes every marker of the import; `Ctrl + Y` brings them back.

### Import limits

- The file is treated as untrusted: 1 MB and 300 steps at most, and an entry that is not a known kind of step is skipped.
- Navigate and viewport steps do nothing. Steps in another frame or tab, and steps whose element is not found or is found twice, go to the panel.
- Of the XPath selectors only the plain path shape the DevTools Recorder writes (for example `//*[@id="main"]/div/a` or `/html/body/div[2]`) is read; the ARIA, CSS and text selectors of a step are used as before.
- A file cannot point at Smart Mark's own panels: an element inside them is never found.
- Nothing from the file is stored and nothing is sent anywhere.

:::
