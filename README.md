# Smart Mark

Mark web page elements, areas and text using keyboard shortcuts, add labels, notes, arrows and numbered steps, and turn what you mark into a guide or a test file. No toolbar, no menus -- just shortcuts.

[Install from Chrome Web Store](https://chromewebstore.google.com/detail/smart-mark/hpoalckkedhkjeanpkgjimcnljbddogl) - [User guide](https://smartmark.hoducanh.com)

---

## How it works

Smart Mark overlays a color marker on any element, area or text you choose. Point with the mouse, act with the keys.

Keys with a * start off. Switch them on in the options page (`Ctrl + Alt + ,`) under Keyboard Shortcuts, or run the command from the command palette (`Alt + Y`).

Marking modes:

- Element mode (`Alt + Z`) -- hover an element, then click it or press `Shift + Z` to mark it; click it again to remove that marker.
- Free Draw mode (`Alt + X`) -- drag to draw a marker anywhere on the page.
- Merge mode (`Alt + Q`) -- click two elements to mark the area that spans both.
- Scan Image mode (`Alt + S`) -- OpenCV finds the blocks in a screenshot of the page; pick one with a single key or a click.
- Hide Layer mode (`Alt + A`) -- click a banner or overlay to hide it, then mark what was under it; `Ctrl + Shift + Alt + A` shows every hidden layer again.
- Arrow mode (`Alt + R`) * -- drag to draw an arrow.
- Redact mode (`Alt + B`) * -- drag a box to blur or cover private details, on the page and in exports.
- Edit mode (`Alt + J`) * -- drag a marker to move it, drag a handle to resize it.

Selected text: select it, right-click, then Smart Mark > "Mark text: box" or "Mark text: highlight lines".

Annotate:

- `Alt + L` * -- write a label on a marker
- `Alt + M` * -- attach a note to a marker
- `Alt + N` * -- numbered steps on / off (each new marker gets the next number)
- `Alt + P` * -- next marker color (eight presets)

Capture and export:

- `Ctrl + Shift + Alt + S` * -- export a screenshot of the page with your markers
- `Ctrl + Shift + Alt + C` * -- copy that screenshot to the clipboard (a page that refuses the clipboard gets a file instead)
- Crop mode (`Alt + C`) * -- drag a box to export or copy only that region
- `Ctrl + Shift + Alt + G` * -- export a step-by-step guide as a ZIP (guide.md plus pictures)
- An optional capture delay (3, 5 or 10 seconds) is in the options

Keep and automate:

- `Alt + 0-9` -- load a saved marker layout from slot N
- `Ctrl + Shift + Alt + 0-9` -- save the current markers to slot N (10 slots, stored on this device)
- Options can keep markers per page, make markers follow their element, and apply auto-mark rules per site
- `Ctrl + Shift + Alt + L` * -- copy a Playwright assertion, locator, CSS selector or XPath: point at a marker or an element until it lights up, then click it
- Record mode (`Alt + U`) * -- your clicks and field changes become numbered markers and steps; `Ctrl + Shift + Alt + R` * exports a ZIP with a @puppeteer/replay JSON file and a Playwright test file. Password and card fields are never recorded; typed text is masked by default
- `Ctrl + Shift + Alt + I` * -- import a recording file as numbered markers (also a file saved from Chrome DevTools > Recorder > Export > "Smart Mark walkthrough", an entry Smart Mark adds to the Recorder panel; every typed value in it is masked)
- `Ctrl + Shift + Alt + B` / `Ctrl + Shift + Alt + V` * -- save a baseline picture of a marked region / compare it later

Other shortcuts:

- `Alt + Y` -- command palette: search and run any action
- `Ctrl + Z` / `Ctrl + Y` -- undo / redo the last marker action
- `Ctrl + Shift + D` -- remove a single marker (click to target it)
- `Ctrl + Shift + Alt + D` -- remove all markers
- `Ctrl + ,` -- open the popup (rebind under `chrome://extensions/shortcuts` if it conflicts)

All shortcuts are customizable from the extension options page (`Ctrl + Alt + ,`), which also holds six themes and 12 interface languages.

## Support

Found a bug or have a suggestion? [Open an issue](https://github.com/Trick-Lor/Smart-Mark-Community/issues).

## Privacy

No analytics, no tracking, no server. Settings, saved layouts, per-page markers and baseline pictures stay in Chrome's own storage on your device (settings and auto-mark rules sync only through your own Chrome account). Pictures of the page are made on your device and go only to the file or clipboard you choose. Record mode watches your clicks and field changes only while it is on. Nothing is sent to the developer or anyone else. See [privacy.md](privacy.md) for the full policy.

## License

Copyright (c) 2026 Duc-Anh Ho. All Rights Reserved.
