---
title: "Smart Mark - Mark and highlight any web page with keyboard shortcuts"
titleTemplate: false
description: "Smart Mark is a free Chrome extension to mark and highlight any web page with keyboard shortcuts. Press Alt+Z, point at anything, click. Done."
outline: [2, 3]
pageClass: sm-home
---

# Smart Mark

<p class="sm-lead">Mark and highlight any web page with keyboard shortcuts.</p>

Press Alt+Z, point at anything, click. Done.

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

Point at a thing on a web page, click, and a red box shows around it.

<video class="sm-demo" src="/media/element-marking.en.mp4" poster="/media/element-marking-before.en.jpg" width="1280" height="720" aria-label="Element Mode" muted loop playsinline controls preload="none"></video>

| Keys | What it does |
| --- | --- |
| `Alt + Z` | toggle Element mode |
| `Shift + Z` | place or remove a marker on the hovered element |
| `Ctrl + Shift + Z` | click to remove element markers |
| `Ctrl + Shift + Alt + Z` | remove all element markers |

[Full guide: Element Mode](/guide/element-marking)

### Free Draw Mode {#free-draw}

Drag to draw a red box anywhere, inside a photo too.

<video class="sm-demo" src="/media/free-draw.en.mp4" poster="/media/free-draw-before.en.jpg" width="1280" height="720" aria-label="Free Draw Mode" muted loop playsinline controls preload="none"></video>

| Keys | What it does |
| --- | --- |
| `Alt + X` | turn Free Draw mode on or off (drag to draw) |
| `Shift + X` | pin the first corner, then click the opposite one |
| `Ctrl + Shift + X` | click to remove Free Draw markers |
| `Ctrl + Shift + Alt + X` | remove all Free Draw markers |

[Full guide: Free Draw Mode](/guide/free-draw)

### Merge Mode {#element-merge}

Click 2 things, and 1 red box goes around the whole group.

<video class="sm-demo" src="/media/element-merge.en.mp4" poster="/media/element-merge-before.en.jpg" width="1280" height="720" aria-label="Merge Mode" muted loop playsinline controls preload="none"></video>

| Keys | What it does |
| --- | --- |
| `Alt + Q` | turn Merge mode on or off; press again after the first click to cancel |
| `Ctrl + Shift + D` | click to remove any marker |
| `Ctrl + Shift + Alt + D` | remove all markers on the page |
| `Esc` | exit the mode |

[Full guide: Merge Mode](/guide/element-merge)

### Image Mode {#image-marking}

Smart Mark finds the boxes in a picture, you only pick one.

<video class="sm-demo" src="/media/image-marking.en.mp4" poster="/media/image-marking-before.en.jpg" width="1280" height="720" aria-label="Image Mode" muted loop playsinline controls preload="none"></video>

| Keys | What it does |
| --- | --- |
| `Alt + S` | scan the page and show the labeled blocks (press again to leave) |
| `Esc` | leave the mode and remove the labeled boxes |

[Full guide: Image Mode](/guide/image-marking)

### Hide Layer Mode {#hide-layer}

Something covers the page? One click hides it.

<video class="sm-demo" src="/media/hide-layer.en.mp4" poster="/media/hide-layer-before.en.jpg" width="1280" height="720" aria-label="Hide Layer Mode" muted loop playsinline controls preload="none"></video>

| Keys | What it does |
| --- | --- |
| `Alt + A` | toggle Hide Layer mode, then click a layer to hide it |
| `Ctrl + Shift + Alt + A` | show every hidden layer again (one undo step) |
| `Ctrl + Z` | undo the last step, a hide included |
| `Esc` | leave Hide Layer mode |

[Full guide: Hide Layer Mode](/guide/hide-layer)

### Mark text: box {#mark-text}

Select some text, and a red box goes around it.

<video class="sm-demo" src="/media/mark-text.en.mp4" poster="/media/mark-text-before.en.jpg" width="1280" height="720" aria-label="Mark text: box" muted loop playsinline controls preload="none"></video>

| Keys | What it does |
| --- | --- |
| `Ctrl + Z` | undo the last mark, a whole highlight included |
| `Ctrl + Alt + ,` | open the Options page to bind the shortcut |

[Full guide: Mark text: box](/guide/mark-text)

### Mark text: highlight lines {#highlight-text}

Select some text, and each line turns yellow, as with a highlighter pen.

<video class="sm-demo" src="/media/highlight-text.en.mp4" poster="/media/highlight-text-before.en.jpg" width="1280" height="720" aria-label="Mark text: highlight lines" muted loop playsinline controls preload="none"></video>

| Keys | What it does |
| --- | --- |
| `Ctrl + Z` | undo the last mark, a whole highlight included |
| `Ctrl + Alt + ,` | open the Options page to bind the shortcut |

[Full guide: Mark text: highlight lines](/guide/highlight-text)

### Arrow Mode {#arrow-mode}

Drag to draw an arrow that points at the right place on a page.

<video class="sm-demo" src="/media/arrow-mode.en.mp4" poster="/media/arrow-mode-before.en.jpg" width="1280" height="720" aria-label="Arrow Mode" muted loop playsinline controls preload="none"></video>

| Keys | What it does |
| --- | --- |
| `Alt + R` | turn Arrow mode on or off (drag to draw) |
| `Ctrl + Shift + X` | click to remove an arrow |
| `Esc` | drop the drag in progress and leave the mode |

_* Off by default: switch on in Options > `Keyboard Shortcuts`._

[Full guide: Arrow Mode](/guide/arrow-mode)

### Redact Mode {#redact-mode}

Drag over private details, and that part is blurred.

<video class="sm-demo" src="/media/redact-mode.en.mp4" poster="/media/redact-mode-before.en.jpg" width="1280" height="720" aria-label="Redact Mode" muted loop playsinline controls preload="none"></video>

| Keys | What it does |
| --- | --- |
| `Alt + B` | turn Redact mode on or off (drag to cover) |
| `Ctrl + Shift + X` | click to remove a redaction |
| `Esc` | drop the drag in progress and leave the mode |

_* Off by default: switch on in Options > `Keyboard Shortcuts`._

[Full guide: Redact Mode](/guide/redact-mode)

### Edit Mode {#edit-mode}

A red box is a bit off? Drag it into place, no need to draw it again.

<video class="sm-demo" src="/media/edit-mode.en.mp4" poster="/media/edit-mode-before.en.jpg" width="1280" height="720" aria-label="Edit Mode" muted loop playsinline controls preload="none"></video>

| Keys | What it does |
| --- | --- |
| `Alt + J` | turn Edit mode on or off |
| `Ctrl + Z` | undo the last move or resize |
| `Esc` | leave Edit mode |

_* Off by default: switch on in Options > `Keyboard Shortcuts`._

[Full guide: Edit Mode](/guide/edit-mode)

## Explain {#explain}

### Step numbers {#step-numbers}

Each red box you make gets its number: 1, 2, 3.

<video class="sm-demo" src="/media/step-numbers.en.mp4" poster="/media/step-numbers-before.en.jpg" width="1280" height="720" aria-label="Step numbers" muted loop playsinline controls preload="none"></video>

| Keys | What it does |
| --- | --- |
| `Alt + N` | step numbers on or off |

_* Off by default: switch on in Options > `Keyboard Shortcuts`._

[Full guide: Step numbers](/guide/step-numbers)

### Labels {#labels}

Write a few words right on a red box, to say what it is.

<video class="sm-demo" src="/media/labels.en.mp4" poster="/media/labels-before.en.jpg" width="1280" height="720" aria-label="Labels" muted loop playsinline controls preload="none"></video>

| Keys | What it does |
| --- | --- |
| `Alt + L` | write a label on the marker under the pointer (or the newest marker) |
| `Esc` | drop the label or note you are editing |

_* Off by default: switch on in Options > `Keyboard Shortcuts`._

[Full guide: Labels](/guide/labels)

### Notes {#notes}

Pin a longer explanation to a red box. A click opens it.

<video class="sm-demo" src="/media/notes.en.mp4" poster="/media/notes-before.en.jpg" width="1280" height="720" aria-label="Notes" muted loop playsinline controls preload="none"></video>

| Keys | What it does |
| --- | --- |
| `Alt + M` | write a note on the marker under the pointer (or the newest marker) |
| `Esc` | drop the label or note you are editing |

_* Off by default: switch on in Options > `Keyboard Shortcuts`._

[Full guide: Notes](/guide/notes)

### Marker color {#marker-palette}

A marker is the box you put around something. Change its color, so that each color means one thing.

<video class="sm-demo" src="/media/marker-palette.en.mp4" poster="/media/marker-palette-before.en.jpg" width="1280" height="720" aria-label="Marker color" muted loop playsinline controls preload="none"></video>

| Keys | What it does |
| --- | --- |
| `Alt + P` | next marker color preset |

_* Off by default: switch on in Options > `Keyboard Shortcuts`._

[Full guide: Marker color](/guide/marker-palette)

### Shape {#marker-shape}

Turn the rectangle into an oval or a diamond.

<video class="sm-demo" src="/media/marker-shape.en.mp4" poster="/media/marker-shape-before.en.jpg" width="1280" height="720" aria-label="Shape" muted loop playsinline controls preload="none"></video>

| Keys | What it does |
| --- | --- |
| `Alt + O` | cycle shape: `Rectangle`, `Oval`, `Diamond` |

[Full guide: Shape](/guide/marker-shape)

### Fit type {#marker-fit}

Choose if an oval sits tight around a thing or leaves room.

<video class="sm-demo" src="/media/marker-fit.en.mp4" poster="/media/marker-fit-before.en.jpg" width="1280" height="720" aria-label="Fit type" muted loop playsinline controls preload="none"></video>

| Keys | What it does |
| --- | --- |
| `Alt + W` | cycle fit: `Inscribe`, `Median`, `Circumscribe` |

[Full guide: Fit type](/guide/marker-fit)

### Marker offset {#marker-margin}

A marker is the box you put around something. Make it a bit larger, so that it does not touch the words.

<video class="sm-demo" src="/media/marker-margin.en.mp4" poster="/media/marker-margin-before.en.jpg" width="1280" height="720" aria-label="Marker offset" muted loop playsinline controls preload="none"></video>

| Keys | What it does |
| --- | --- |
| `Alt + =` | offset +5 px (coarse) |
| `Alt + -` | offset -5 px (coarse) |
| `Ctrl + Alt + =` | offset +1 px (fine) |
| `Ctrl + Alt + -` | offset -1 px (fine) |

[Full guide: Marker offset](/guide/marker-margin)

### Corner radius {#corner-radius}

Round the corners of the box, to match a round button or field.

<video class="sm-demo" src="/media/corner-radius.en.mp4" poster="/media/corner-radius-before.en.jpg" width="1280" height="720" aria-label="Corner radius" muted loop playsinline controls preload="none"></video>

| Keys | What it does |
| --- | --- |
| `Alt + ]` | corner radius +1 px |
| `Alt + [` | corner radius -1 px |

[Full guide: Corner radius](/guide/corner-radius)

## Capture {#capture}

### Screenshot with Markers {#screenshot-export}

Put a red box around what matters on a web page, then save the page as a picture to send.

<video class="sm-demo" src="/media/screenshot-export.en.mp4" poster="/media/screenshot-export-before.en.jpg" width="1280" height="720" aria-label="Screenshot with Markers" muted loop playsinline controls preload="none"></video>

| Keys | What it does |
| --- | --- |
| `Ctrl + Shift + Alt + S` | download a PNG of the page with its markers |

_* Off by default: switch on in Options > `Keyboard Shortcuts`._

[Full guide: Screenshot with Markers](/guide/screenshot-export)

### Capture delay {#capture-delay}

Wait a few seconds before the picture, so you have time to open a menu.

<video class="sm-demo" src="/media/capture-delay.en.mp4" poster="/media/capture-delay-before.en.jpg" width="1280" height="720" aria-label="Capture delay" muted loop playsinline controls preload="none"></video>

| Keys | What it does |
| --- | --- |
| `Ctrl + Shift + Alt + S` | download the picture as a PNG file |
| `Esc` | cancel a countdown |

_* Off by default: switch on in Options > `Keyboard Shortcuts`._

[Full guide: Capture delay](/guide/capture-delay)

### Copy screenshot with markers {#copy-screenshot}

Take a picture of the page with its red box, and paste it right into a chat, a document or a drawing board.

<video class="sm-demo" src="/media/copy-screenshot.en.mp4" poster="/media/copy-screenshot-before.en.jpg" width="1280" height="720" aria-label="Copy screenshot with markers" muted loop playsinline controls preload="none"></video>

| Keys | What it does |
| --- | --- |
| `Ctrl + Shift + Alt + C` | copy a picture of the page with its markers to the clipboard |

_* Off by default: switch on in Options > `Keyboard Shortcuts`._

[Full guide: Copy screenshot with markers](/guide/copy-screenshot)

### Crop Mode {#crop-mode}

Drag a box, and only what is inside it becomes a picture.

<video class="sm-demo" src="/media/crop-mode.en.mp4" poster="/media/crop-mode-before.en.jpg" width="1280" height="720" aria-label="Crop Mode" muted loop playsinline controls preload="none"></video>

| Keys | What it does |
| --- | --- |
| `Alt + C` | turn Crop mode on or off (drag a box to capture it) |

_* Off by default: switch on in Options > `Keyboard Shortcuts`._

[Full guide: Crop Mode](/guide/crop-mode)

### Step-by-step Guide Export {#guide-export}

Mark each step, and Smart Mark makes a guide with pictures.

<video class="sm-demo" src="/media/guide-export.en.mp4" poster="/media/guide-export-before.en.jpg" width="1280" height="720" aria-label="Step-by-step Guide Export" muted loop playsinline controls preload="none"></video>

| Keys | What it does |
| --- | --- |
| `Ctrl + Shift + Alt + G` | download the step-by-step guide as a ZIP |
| `Alt + N` | step numbers on or off |

_* Off by default: switch on in Options > `Keyboard Shortcuts`._

[Full guide: Step-by-step Guide Export](/guide/guide-export)

### Copy Locator {#copy-locator}

A locator is the line of code that finds one place on a page. Copy it here, paste it into an automatic test.

<video class="sm-demo" src="/media/copy-locator.en.mp4" poster="/media/copy-locator-before.en.jpg" width="1280" height="720" aria-label="Copy Locator" muted loop playsinline controls preload="none"></video>

| Keys | What it does |
| --- | --- |
| `Ctrl + Shift + Alt + L` | copy a locator for the marker or element under the pointer |

_* Off by default: switch on in Options > `Keyboard Shortcuts`._

[Full guide: Copy Locator](/guide/copy-locator)

### Record Mode {#record-mode}

Smart Mark records each click you make on a page and numbers it 1, 2, 3.

<video class="sm-demo" src="/media/record-mode.en.mp4" poster="/media/record-mode-before.en.jpg" width="1280" height="720" aria-label="Record Mode" muted loop playsinline controls preload="none"></video>

| Keys | What it does |
| --- | --- |
| `Alt + U` | turn Record mode on or off |
| `Esc` | stop recording |

_* Off by default: switch on in Options > `Keyboard Shortcuts`._

[Full guide: Record Mode](/guide/record-mode)

### Export the recorded steps as test files {#test-file}

Turn the steps you recorded into a file for Playwright, a tool that clicks through web pages for you.

<video class="sm-demo" src="/media/test-file.en.mp4" poster="/media/test-file-before.en.jpg" width="1280" height="720" aria-label="Export the recorded steps as test files" muted loop playsinline controls preload="none"></video>

| Keys | What it does |
| --- | --- |
| `Ctrl + Shift + Alt + R` | export the recording as a ZIP (recording.json and recording.spec.ts) |

_* Off by default: switch on in Options > `Keyboard Shortcuts`._

[Full guide: Export the recorded steps as test files](/guide/test-file)

### Import a recording file {#import-recording}

A coworker recorded the steps on a web page and sent you the file. Open it, and the page shows a number at each place to click.

<video class="sm-demo" src="/media/import-recording.en.mp4" poster="/media/import-recording-before.en.jpg" width="1280" height="720" aria-label="Import a recording file" muted loop playsinline controls preload="none"></video>

| Keys | What it does |
| --- | --- |
| `Ctrl + Shift + Alt + I` | import a recording file; its steps become numbered markers |

_* Off by default: switch on in Options > `Keyboard Shortcuts`._

[Full guide: Import a recording file](/guide/import-recording)

### Save a baseline picture of a marker's region {#save-baseline}

A marker is the box you put around something. A baseline is a picture of that place taken while it is right, to see later what changed.

<video class="sm-demo" src="/media/save-baseline.en.mp4" poster="/media/save-baseline-before.en.jpg" width="1280" height="720" aria-label="Save a baseline picture of a marker's region" muted loop playsinline controls preload="none"></video>

| Keys | What it does |
| --- | --- |
| `Ctrl + Shift + Alt + B` | save a baseline picture of the marker's region |

_* Off by default: switch on in Options > `Keyboard Shortcuts`._

[Full guide: Save a baseline picture of a marker's region](/guide/save-baseline)

### Visual Compare {#visual-compare}

Compare the page with the picture you saved, and what changed turns pink.

<video class="sm-demo" src="/media/visual-compare.en.mp4" poster="/media/visual-compare-before.en.jpg" width="1280" height="720" aria-label="Visual Compare" muted loop playsinline controls preload="none"></video>

| Keys | What it does |
| --- | --- |
| `Ctrl + Shift + Alt + V` | compare the region with its baseline |
| `Esc` | remove the tint of a comparison |

_* Off by default: switch on in Options > `Keyboard Shortcuts`._

[Full guide: Visual Compare](/guide/visual-compare)

## Manage markers {#manage}

### Undo {#undo}

Marked the wrong thing? `Ctrl + Z` takes the box away.

<video class="sm-demo" src="/media/undo.en.mp4" poster="/media/undo-before.en.jpg" width="1280" height="720" aria-label="Undo" muted loop playsinline controls preload="none"></video>

| Keys | What it does |
| --- | --- |
| `Ctrl + Z` | undo the last marker action |

[Full guide: Undo](/guide/undo)

### Redo {#redo}

Went back too far? Get the last box back.

<video class="sm-demo" src="/media/redo.en.mp4" poster="/media/redo-before.en.jpg" width="1280" height="720" aria-label="Redo" muted loop playsinline controls preload="none"></video>

| Keys | What it does |
| --- | --- |
| `Ctrl + Y` | redo the last undone action |

[Full guide: Redo](/guide/redo)

### Remove Markers {#remove-marker}

A marker is the box you put around something. Click a box, and only that box goes away.

<video class="sm-demo" src="/media/remove-marker.en.mp4" poster="/media/remove-marker-before.en.jpg" width="1280" height="720" aria-label="Remove Markers" muted loop playsinline controls preload="none"></video>

| Keys | What it does |
| --- | --- |
| `Ctrl + Shift + D` | click to remove any single marker |
| `Esc` | exit remove mode |

[Full guide: Remove Markers](/guide/remove-marker)

### Remove every marker on the page {#remove-all}

A marker is the box you put around something. Press once, and every box on the page is gone.

<video class="sm-demo" src="/media/remove-all.en.mp4" poster="/media/remove-all-before.en.jpg" width="1280" height="720" aria-label="Remove every marker on the page" muted loop playsinline controls preload="none"></video>

| Keys | What it does |
| --- | --- |
| `Ctrl + Shift + Alt + D` | remove all markers on the page |

[Full guide: Remove every marker on the page](/guide/remove-all)

### Save Layouts {#save-layout}

Save the red boxes on a page, and use them again next time.

<video class="sm-demo" src="/media/save-layout.en.mp4" poster="/media/save-layout-before.en.jpg" width="1280" height="720" aria-label="Save Layouts" muted loop playsinline controls preload="none"></video>

| Keys | What it does |
| --- | --- |
| `Ctrl + Shift + Alt + 0-9` | save current markers to slot N |

[Full guide: Save Layouts](/guide/save-layout)

### Load Layouts {#load-layout}

Get the red boxes you saved back, without marking again.

<video class="sm-demo" src="/media/load-layout.en.mp4" poster="/media/load-layout-before.en.jpg" width="1280" height="720" aria-label="Load Layouts" muted loop playsinline controls preload="none"></video>

| Keys | What it does |
| --- | --- |
| `Alt + 0-9` | load markers from slot N (replaces current) |

[Full guide: Load Layouts](/guide/load-layout)

### Follow the element {#follow-element}

The page changes, and the red box moves along with its place.

<video class="sm-demo" src="/media/follow-element.en.mp4" poster="/media/follow-element-before.en.jpg" width="1280" height="720" aria-label="Follow the element" muted loop playsinline controls preload="none"></video>

| Keys | What it does |
| --- | --- |
| `Alt + Z` | Element mode, where the markers that follow their element, are kept per page or become a rule are made |

[Full guide: Follow the element](/guide/follow-element)

### Keep markers per page {#keep-markers}

A marker is the box you put around something. Reload the page, and the boxes are still there.

<video class="sm-demo" src="/media/keep-markers.en.mp4" poster="/media/keep-markers-before.en.jpg" width="1280" height="720" aria-label="Keep markers per page" muted loop playsinline controls preload="none"></video>

| Keys | What it does |
| --- | --- |
| `Alt + Y` | open the command palette to run Forget the saved markers of this page or Save as auto-mark rule (neither has a default key) |

[Full guide: Keep markers per page](/guide/keep-markers)

### Auto-mark rules {#auto-mark}

Mark once, and the box is there each time the page opens.

<video class="sm-demo" src="/media/auto-mark.en.mp4" poster="/media/auto-mark-before.en.jpg" width="1280" height="720" aria-label="Auto-mark rules" muted loop playsinline controls preload="none"></video>

| Keys | What it does |
| --- | --- |
| `Alt + Z` | Element mode, where the markers that follow their element, are kept per page or become a rule are made |
| `Alt + Y` | open the command palette to run Forget the saved markers of this page or Save as auto-mark rule (neither has a default key) |

[Full guide: Auto-mark rules](/guide/auto-mark)

## Customize {#customize}

### Search commands {#command-palette}

Forgot a key? Type the name of the command, and Smart Mark does it.

<video class="sm-demo" src="/media/command-palette.en.mp4" poster="/media/command-palette-before.en.jpg" width="1280" height="720" aria-label="Search commands" muted loop playsinline controls preload="none"></video>

| Keys | What it does |
| --- | --- |
| `Alt + Y` | open or close the command palette |
| `Enter` | run the chosen action |
| `Esc` | close the palette without running |

[Full guide: Search commands](/guide/command-palette)

### Shortcuts {#custom-shortcuts}

Change a key to one that is easier, or switch on a key that is off.

<video class="sm-demo" src="/media/custom-shortcuts.en.mp4" poster="/media/custom-shortcuts-before.en.jpg" width="1280" height="720" aria-label="Shortcuts" muted loop playsinline controls preload="none"></video>

| Keys | What it does |
| --- | --- |
| `Ctrl + ,` | open the popup |
| `Ctrl + Alt + ,` | open the Options page |

[Full guide: Shortcuts](/guide/custom-shortcuts)

### Site Access {#site-control}

A web page needs the same keys? Turn Smart Mark off on that site only.

<video class="sm-demo" src="/media/site-control.en.mp4" poster="/media/site-control-before.en.jpg" width="1280" height="720" aria-label="Site Access" muted loop playsinline controls preload="none"></video>

| Keys | What it does |
| --- | --- |
| `Ctrl + ,` | open the popup (`Disable on this site` is in its footer) |
| `Ctrl + Alt + ,` | open the Options page (`Site Access` section) |

[Full guide: Site Access](/guide/site-control)

## Learn more {#more}

Frequently asked questions, privacy and links are on the About page. [About](/about)
