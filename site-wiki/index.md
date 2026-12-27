---
title: "Smart Mark - Mark and highlight any web page with keyboard shortcuts."
titleTemplate: false
description: "Outline elements, draw boxes, pick out blocks on pages that are one big picture, add labels and numbered steps, then export a screenshot or a step-by-step guide - all from the keyboard. No server, no tracking."
outline: [2, 3]
pageClass: sm-home
---

# Smart Mark

<p class="sm-lead">Mark and highlight any web page with keyboard shortcuts.</p>

Outline elements, draw boxes, pick out blocks on pages that are one big picture, add labels and numbered steps, then export a screenshot or a step-by-step guide - all from the keyboard. No server, no tracking.

<div class="sm-actions"><a class="sm-button sm-button--brand" href="https://chromewebstore.google.com/detail/smart-mark/hpoalckkedhkjeanpkgjimcnljbddogl">Add to Chrome</a><a class="sm-button" href="https://github.com/Trick-Lor/smart-mark-community/issues">Feedback</a><a class="sm-button" href="#quick-start">Quick start</a></div>

## Quick start {#quick-start}

1. Install Smart Mark and pin its icon to the toolbar.
2. Open any normal web page and press `Alt + Z` to turn on Element mode.
3. Hover an element and press `Shift + Z` - that is your first marker. Press `Esc` to exit.

<div class="sm-video">
  <iframe src="https://www.youtube-nocookie.com/embed/GYL93BwKc4g" title="Smart Mark demo" loading="lazy" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>
</div>

## Mark {#mark}

Each block below sums up one feature; the link at the end of a block opens its full guide.

### Element Mode {#element-marking}

Hover over any element on a web page - a button, image, card, or paragraph - and drop a clean box marker that hugs that element. Great for pointing things out in screenshots, bug reports, and tutorials.

<video class="sm-demo" src="/media/element-marking.en.mp4" poster="/media/element-marking-before.en.jpg" width="1280" height="720" aria-label="Element Mode" muted loop playsinline controls preload="none"></video>

| Keys | What it does |
| --- | --- |
| `Alt + Z` | toggle Element mode |
| `Shift + Z` | place or remove a marker on the hovered element |
| `Ctrl + Shift + Z` | click to remove element markers |
| `Ctrl + Shift + Alt + Z` | remove all element markers |

[Full guide: Element Mode](/guide/element-marking)

### Free Draw Mode {#free-draw}

Draw a rectangular marker anywhere on the page, not tied to any element. Drag it out freely, or click two opposite corners for precision.

<video class="sm-demo" src="/media/free-draw.en.mp4" poster="/media/free-draw-before.en.jpg" width="1280" height="720" aria-label="Free Draw Mode" muted loop playsinline controls preload="none"></video>

| Keys | What it does |
| --- | --- |
| `Alt + X` | turn Free Draw mode on or off (drag to draw) |
| `Shift + X` | pin the first corner, then click the opposite one |
| `Ctrl + Shift + X` | click to remove Free Draw markers |
| `Ctrl + Shift + Alt + X` | remove all Free Draw markers |

[Full guide: Free Draw Mode](/guide/free-draw)

### Merge Mode {#element-merge}

Mark a precise rectangular area defined by two elements. The box spans from the first element's top-left corner to the second element's bottom-right corner - perfect for marking a whole section that covers several elements.

<video class="sm-demo" src="/media/element-merge.en.mp4" poster="/media/element-merge-before.en.jpg" width="1280" height="720" aria-label="Merge Mode" muted loop playsinline controls preload="none"></video>

| Keys | What it does |
| --- | --- |
| `Alt + Q` | turn Merge mode on or off; press again after the first click to cancel |
| `Ctrl + Shift + D` | click to remove any marker |
| `Ctrl + Shift + Alt + D` | remove all markers on the page |
| `Esc` | exit the mode |

[Full guide: Merge Mode](/guide/element-merge)

### Image Mode {#image-marking}

When a page is one big image, a video, an SVG, or a screenshot, there is no element to hover. Image mode scans the page, finds the blocks you can see, and lets you pick them with a click or one key.

<video class="sm-demo" src="/media/image-marking.en.mp4" poster="/media/image-marking-before.en.jpg" width="1280" height="720" aria-label="Image Mode" muted loop playsinline controls preload="none"></video>

| Keys | What it does |
| --- | --- |
| `Alt + S` | scan the page and show the labeled blocks (press again to leave) |
| `Esc` | leave the mode and remove the labeled boxes |

[Full guide: Image Mode](/guide/image-marking)

### Hide Layer Mode {#hide-layer}

A cookie banner, a sticky header, or a popup covers what you want to mark? Hide it with one click, mark what is under it, and bring it back when you are done. Nothing on the page is deleted.

<video class="sm-demo" src="/media/hide-layer.en.mp4" poster="/media/hide-layer-before.en.jpg" width="1280" height="720" aria-label="Hide Layer Mode" muted loop playsinline controls preload="none"></video>

| Keys | What it does |
| --- | --- |
| `Alt + A` | toggle Hide Layer mode, then click a layer to hide it |
| `Ctrl + Shift + Alt + A` | show every hidden layer again (one undo step) |
| `Ctrl + Z` | undo the last step, a hide included |
| `Esc` | leave Hide Layer mode |

[Full guide: Hide Layer Mode](/guide/hide-layer)

### Mark Selected Text {#mark-text}

Select some text, right-click it, and mark exactly that text: as one box around it, or as a highlight band on each line, like a highlighter pen.

<video class="sm-demo" src="/media/mark-text.en.mp4" poster="/media/mark-text-before.en.jpg" width="1280" height="720" aria-label="Mark Selected Text" muted loop playsinline controls preload="none"></video>

| Keys | What it does |
| --- | --- |
| `Ctrl + Z` | undo the last mark, a whole highlight included |
| `Ctrl + Alt + ,` | open the Options page to bind the shortcut |

[Full guide: Mark Selected Text](/guide/mark-text)

### Arrow Mode {#arrow-mode}

Point at something with an arrow: one drag from the start to the tip. An arrow is an ordinary marker, so undo, slots and the screenshot export treat it like any other.

<video class="sm-demo" src="/media/arrow-mode.en.mp4" poster="/media/arrow-mode-before.en.jpg" width="1280" height="720" aria-label="Arrow Mode" muted loop playsinline controls preload="none"></video>

| Keys | What it does |
| --- | --- |
| `Alt + R` | turn Arrow mode on or off (drag to draw) |
| `Ctrl + Shift + X` | click to remove an arrow |
| `Esc` | drop the drag in progress and leave the mode |

_Keys off at first: switch them on in Options > `Keyboard Shortcuts`._

[Full guide: Arrow Mode](/guide/arrow-mode)

### Redact Mode {#redact-mode}

Hide something with a blur or a solid box: one drag over it. The box covers it on the page and in every picture Smart Mark makes.

<video class="sm-demo" src="/media/redact-mode.en.mp4" poster="/media/redact-mode-before.en.jpg" width="1280" height="720" aria-label="Redact Mode" muted loop playsinline controls preload="none"></video>

| Keys | What it does |
| --- | --- |
| `Alt + B` | turn Redact mode on or off (drag to cover) |
| `Ctrl + Shift + X` | click to remove a redaction |
| `Esc` | drop the drag in progress and leave the mode |

_Keys off at first: switch them on in Options > `Keyboard Shortcuts`._

[Full guide: Redact Mode](/guide/redact-mode)

### Edit Mode: Move and Resize {#edit-mode}

Placed a marker a little off? Switch on Edit mode, then drag the marker to move it or drag a handle to resize it, with no need to remove it and draw it again.

<video class="sm-demo" src="/media/edit-mode.en.mp4" poster="/media/edit-mode-before.en.jpg" width="1280" height="720" aria-label="Edit Mode: Move and Resize" muted loop playsinline controls preload="none"></video>

| Keys | What it does |
| --- | --- |
| `Alt + J` | turn Edit mode on or off |
| `Ctrl + Z` | undo the last move or resize |
| `Esc` | leave Edit mode |

_Keys off at first: switch them on in Options > `Keyboard Shortcuts`._

[Full guide: Edit Mode: Move and Resize](/guide/edit-mode)

## Explain {#explain}

### Labels, Notes and Steps {#labels-notes-steps}

Write a short label on a marker, attach a longer note to it, and number your markers 1, 2, 3 so a page reads as a list of steps. Handy for bug reports and how-to pages.

<video class="sm-demo" src="/media/labels-notes-steps.en.mp4" poster="/media/labels-notes-steps-before.en.jpg" width="1280" height="720" aria-label="Labels, Notes and Steps" muted loop playsinline controls preload="none"></video>

| Keys | What it does |
| --- | --- |
| `Alt + L` | write a label on the marker under the pointer (or the newest marker) |
| `Alt + M` | write a note on the marker under the pointer (or the newest marker) |
| `Alt + N` | step numbers on or off |
| `Esc` | drop the label or note you are editing |

_Keys off at first: switch them on in Options > `Keyboard Shortcuts`._

[Full guide: Labels, Notes and Steps](/guide/labels-notes-steps)

### Marker Color Palette {#marker-palette}

Change the color of your next markers with one key or one click: eight named presets, plus the custom colors you used last.

<video class="sm-demo" src="/media/marker-palette.en.mp4" poster="/media/marker-palette-before.en.jpg" width="1280" height="720" aria-label="Marker Color Palette" muted loop playsinline controls preload="none"></video>

| Keys | What it does |
| --- | --- |
| `Alt + P` | next marker color preset |

_Keys off at first: switch them on in Options > `Keyboard Shortcuts`._

[Full guide: Marker Color Palette](/guide/marker-palette)

### Shape and Fit {#shape-and-fit}

Change the marker shape (Rectangle, Oval, Diamond) and how tightly it fits its target, on the fly with the keyboard. The change applies to the markers you draw next, in any marking mode.

<video class="sm-demo" src="/media/shape-and-fit.en.mp4" poster="/media/shape-and-fit-before.en.jpg" width="1280" height="720" aria-label="Shape and Fit" muted loop playsinline controls preload="none"></video>

| Keys | What it does |
| --- | --- |
| `Alt + O` | cycle shape: `Rectangle`, `Oval`, `Diamond` |
| `Alt + W` | cycle fit: `Inscribe`, `Median`, `Circumscribe` |
| `Alt + =` | offset +5 px (coarse) |
| `Alt + -` | offset -5 px (coarse) |

[Full guide: Shape and Fit](/guide/shape-and-fit)

## Capture {#capture}

### Screenshot with Markers {#screenshot-export}

Download a PNG of the page with your markers drawn on it - ready to paste into a bug report, a document, or a chat.

<video class="sm-demo" src="/media/screenshot-export.en.mp4" poster="/media/screenshot-export-before.en.jpg" width="1280" height="720" aria-label="Screenshot with Markers" muted loop playsinline controls preload="none"></video>

| Keys | What it does |
| --- | --- |
| `Ctrl + Shift + Alt + S` | download a PNG of the page with its markers |

_Keys off at first: switch them on in Options > `Keyboard Shortcuts`._

[Full guide: Screenshot with Markers](/guide/screenshot-export)

### Crop, Clipboard and Capture Delay {#crop-clipboard}

Capture the page with its markers the way you need it: copy the picture to the clipboard, cut out only one region, or wait a few seconds first so you can open a menu.

<video class="sm-demo" src="/media/crop-clipboard.en.mp4" poster="/media/crop-clipboard-before.en.jpg" width="1280" height="720" aria-label="Crop, Clipboard and Capture Delay" muted loop playsinline controls preload="none"></video>

| Keys | What it does |
| --- | --- |
| `Ctrl + Shift + Alt + C` | copy a picture of the page with its markers to the clipboard |
| `Alt + C` | turn Crop mode on or off (drag a box to capture it) |
| `Ctrl + Shift + Alt + S` | download the picture as a PNG file |
| `Esc` | cancel a countdown |

_Keys off at first: switch them on in Options > `Keyboard Shortcuts`._

[Full guide: Crop, Clipboard and Capture Delay](/guide/crop-clipboard)

### Step-by-step Guide Export {#guide-export}

Turn a marked page into a small how-to: one key downloads a ZIP with a Markdown guide, a picture of the page and a close-up picture of every numbered step.

<video class="sm-demo" src="/media/guide-export.en.mp4" poster="/media/guide-export-before.en.jpg" width="1280" height="720" aria-label="Step-by-step Guide Export" muted loop playsinline controls preload="none"></video>

| Keys | What it does |
| --- | --- |
| `Ctrl + Shift + Alt + G` | download the step-by-step guide as a ZIP |
| `Alt + N` | step numbers on or off |

_Keys off at first: switch them on in Options > `Keyboard Shortcuts`._

[Full guide: Step-by-step Guide Export](/guide/guide-export)

### Copy Locator {#copy-locator}

Point at a marker or an element and copy one line that a test can use to find it again: a Playwright assertion, a Playwright locator, a CSS selector or an XPath.

<video class="sm-demo" src="/media/copy-locator.en.mp4" poster="/media/copy-locator-before.en.jpg" width="1280" height="720" aria-label="Copy Locator" muted loop playsinline controls preload="none"></video>

| Keys | What it does |
| --- | --- |
| `Ctrl + Shift + Alt + L` | copy a locator for the marker or element under the pointer |

_Keys off at first: switch them on in Options > `Keyboard Shortcuts`._

[Full guide: Copy Locator](/guide/copy-locator)

### Record Mode and Recordings {#record-mode}

Click through a page and Smart Mark turns what you do into numbered markers and test steps. Export them as files for a test, or import a recording file and see its steps as markers on the page.

<video class="sm-demo" src="/media/record-mode.en.mp4" poster="/media/record-mode-before.en.jpg" width="1280" height="720" aria-label="Record Mode and Recordings" muted loop playsinline controls preload="none"></video>

| Keys | What it does |
| --- | --- |
| `Alt + U` | turn Record mode on or off |
| `Ctrl + Shift + Alt + R` | export the recording as a ZIP (recording.json and recording.spec.ts) |
| `Ctrl + Shift + Alt + I` | import a recording file; its steps become numbered markers |
| `Esc` | stop recording |

_Keys off at first: switch them on in Options > `Keyboard Shortcuts`._

[Full guide: Record Mode and Recordings](/guide/record-mode)

### Visual Compare {#visual-compare}

Save a picture of a marked region as a baseline. Later, compare the region with it: Smart Mark says whether it changed and shows where.

<video class="sm-demo" src="/media/visual-compare.en.mp4" poster="/media/visual-compare-before.en.jpg" width="1280" height="720" aria-label="Visual Compare" muted loop playsinline controls preload="none"></video>

| Keys | What it does |
| --- | --- |
| `Ctrl + Shift + Alt + B` | save a baseline picture of the marker's region |
| `Ctrl + Shift + Alt + V` | compare the region with its baseline |
| `Esc` | remove the tint of a comparison |

_Keys off at first: switch them on in Options > `Keyboard Shortcuts`._

[Full guide: Visual Compare](/guide/visual-compare)

## Manage markers {#manage}

### Undo and Redo {#history}

Step backward and forward through your marking actions, so a mistake is never more than one keypress away.

<video class="sm-demo" src="/media/history.en.mp4" poster="/media/history-before.en.jpg" width="1280" height="720" aria-label="Undo and Redo" muted loop playsinline controls preload="none"></video>

| Keys | What it does |
| --- | --- |
| `Ctrl + Z` | undo the last marker action |
| `Ctrl + Y` | redo the last undone action |

[Full guide: Undo and Redo](/guide/history)

### Remove Markers {#cleanup}

Remove one marker by clicking it, or clear the whole page at once - works across every marking mode.

<video class="sm-demo" src="/media/cleanup.en.mp4" poster="/media/cleanup-before.en.jpg" width="1280" height="720" aria-label="Remove Markers" muted loop playsinline controls preload="none"></video>

| Keys | What it does |
| --- | --- |
| `Ctrl + Shift + D` | click to remove any single marker |
| `Ctrl + Shift + Alt + D` | remove all markers on the page |
| `Esc` | exit remove mode |

[Full guide: Remove Markers](/guide/cleanup)

### Save and Load Layouts {#save-and-load}

Save the markers on a page into a numbered slot, then restore them any time - 10 slots in total, shared by every page. Great for reusable review checklists or coming back to a page later.

<video class="sm-demo" src="/media/save-and-load.en.mp4" poster="/media/save-and-load-before.en.jpg" width="1280" height="720" aria-label="Save and Load Layouts" muted loop playsinline controls preload="none"></video>

| Keys | What it does |
| --- | --- |
| `Ctrl + Shift + Alt + 0-9` | save current markers to slot N |
| `Alt + 0-9` | load markers from slot N (replaces current) |

[Full guide: Save and Load Layouts](/guide/save-and-load)

### Follow, Keep and Auto-mark {#keep-and-auto-mark}

Make markers outlast the page: let them follow their element when the layout shifts, keep a page's markers for your next visit, or save a rule that marks the same elements every time a page opens.

<video class="sm-demo" src="/media/keep-and-auto-mark.en.mp4" poster="/media/keep-and-auto-mark-before.en.jpg" width="1280" height="720" aria-label="Follow, Keep and Auto-mark" muted loop playsinline controls preload="none"></video>

| Keys | What it does |
| --- | --- |
| `Alt + Z` | Element mode, where the markers that follow their element, are kept per page or become a rule are made |
| `Alt + Y` | open the command palette to run Forget the saved markers of this page or Save as auto-mark rule (neither has a default key) |

[Full guide: Follow, Keep and Auto-mark](/guide/keep-and-auto-mark)

## Customize {#customize}

### Command Palette {#command-palette}

Forgot a key? Press one key, type a few letters of the action and press Enter. Every Smart Mark action is in one searchable list, including those that have no shortcut.

<video class="sm-demo" src="/media/command-palette.en.mp4" poster="/media/command-palette-before.en.jpg" width="1280" height="720" aria-label="Command Palette" muted loop playsinline controls preload="none"></video>

| Keys | What it does |
| --- | --- |
| `Alt + Y` | open or close the command palette |
| `Enter` | run the chosen action |
| `Esc` | close the palette without running |

[Full guide: Command Palette](/guide/command-palette)

### Custom Shortcuts {#custom-shortcuts}

Set the key combos that fit your hands from the Options page - no reload needed. Almost every shortcut can be changed, and any one can be switched off.

<video class="sm-demo" src="/media/custom-shortcuts.en.mp4" poster="/media/custom-shortcuts-before.en.jpg" width="1280" height="720" aria-label="Custom Shortcuts" muted loop playsinline controls preload="none"></video>

| Keys | What it does |
| --- | --- |
| `Ctrl + ,` | open the popup |
| `Ctrl + Alt + ,` | open the Options page |

[Full guide: Custom Shortcuts](/guide/custom-shortcuts)

### Typing and Site Access {#site-control}

Smart Mark stays out of your way: shortcuts pause while you type, a key is only taken when there is something to do, and you can switch the extension off on the sites you choose.

<video class="sm-demo" src="/media/site-control.en.mp4" poster="/media/site-control-before.en.jpg" width="1280" height="720" aria-label="Typing and Site Access" muted loop playsinline controls preload="none"></video>

| Keys | What it does |
| --- | --- |
| `Ctrl + ,` | open the popup (`Disable on this site` is in its footer) |
| `Ctrl + Alt + ,` | open the Options page (`Site Access` section) |

[Full guide: Typing and Site Access](/guide/site-control)

## Learn more {#more}

Frequently asked questions, privacy and links are on the About page. [About](/about)
