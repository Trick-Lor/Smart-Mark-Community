---
file: ./docs/privacy.md
description: Privacy policy for the Smart Mark Chrome extension. Hosted publicly to serve as the Chrome Web Store privacy policy URL.
scope: project
updated-at: 2027-01-01
---

# Smart Mark - Privacy Policy

Last updated: 2027-01-01

Smart Mark is a Chrome extension that overlays canvas markers on web pages, controlled by keyboard shortcuts. This policy explains what the extension stores and what it deliberately does not do.

## What Smart Mark stores

Smart Mark saves only your own settings and marker layouts, using Chrome's built-in storage (chrome.storage.sync and chrome.storage.local):

- Display and behavior preferences: shape, marker padding, border width and radius, colors (the last custom colors you picked included), theme, notifications, capture and export, and the options of each mode.
- Interface language: the language you pick in Options (or "Follow the browser"). While a language is picked (anything but "Follow the browser"), a copy of that language's text, read from inside the extension package, is kept on this device so every page shows it.
- Keyboard shortcuts you changed, and which ones are switched on or off.
- Site list: the host names (for example example.com) of the sites you added in Options, or turned off in the popup, each with what you chose for it (Smart Mark off, or who gets a key the site uses too). It is kept with your other settings in chrome.storage.sync.
- Saved marker slots (the marker layouts you choose to save). There are 10 slots in total, shared by every page, and they are stored in chrome.storage.local on this device. A slot saved by an older version may still sit in chrome.storage.sync until it is saved again or deleted. Each saved marker also keeps its shape and style and the address of the page it was saved on (origin and path only, with no query and no hash), so the extension can tell you when you load a slot on a different page. Page titles are not stored.
- A marker made in Element mode also keeps a short description of the element it was made on, so it can find that element again: the page's own test-id attribute values, tag, id and class names, and up to a few short pieces of the page's visible text (the element's name, label, placeholder, alt text, title or its own text, each 40 characters at most). Text you typed into a field is never stored. It is saved only together with what was marked: on this device in a slot, a profile, a visual-compare baseline or the markers kept per page, and in an auto-mark rule, which is kept with your settings (see below).
- Markers kept per page (only while you switch on "Keep markers per page" in Options, off by default): for each page where you draw markers, the page address (origin and path only, with no query and no hash) and its markers as described above, with their labels, notes and step numbers, kept in chrome.storage.local on this device until you forget that page, clear all saved pages in Options, or the oldest pages make room for new ones (at most 200 pages). Sites you turned Smart Mark off for are never kept. It is switched off in incognito windows: nothing is kept or restored there.
- Auto-mark rules (only if you create one): the address pattern of the pages a rule marks and, for each element it marks, the short element description above with the marker's look, label, step number and note; kept with your other settings in chrome.storage.sync (so Chrome syncs them with your settings when Chrome sync is on) and in profile files you export, until you delete the rule in Options.
- Visual-compare baselines (only when you press Save baseline, Ctrl+Shift+Alt+B): a picture (PNG) of the part of the page inside the marker you chose, as it looked on your screen, with the page address (origin and path only) and the short element description above; kept in chrome.storage.local on this device until you delete it (per page by shortcut, or all of them in Options), or until the oldest make room for new ones (at most 50). It can show any text or image that was in that part of the page; a region under a redaction holds the blurred or covered pixels. It is never sent anywhere.
- Profiles: named sets of the settings above, kept on this device: the Default one made at the start, those you create, and a copy of your settings and slots from just before the last large change, so that it can be undone. You can export a profile to a JSON file and import it back. The file also holds your marker slots, with what is saved in them, unless you leave them out; it goes only where you save it.
- Options and popup panel state (which sections are expanded).
- Recent commands: which five of Smart Mark's own commands you last ran from the command palette (Alt+Y), kept in chrome.storage.local on this device so the palette can list them first. Only the command is kept, nothing about the page you were on, and nothing is added in incognito windows.
- Diagnostics log (only while you switch Diagnostics on in Options): the extension's own recent events, kept on this device so you can copy them into a bug report. Switching Diagnostics off deletes it.

The current mode, the marker numbering and the undo / redo steps are kept in memory for the current page load only (marker data only, no page content). Smart Mark does not use the page's own session storage or local storage, and unless you switch on "Keep markers per page", nothing is kept once the page is closed or reloaded.

That is the complete list. Apart from the baseline pictures, the short element descriptions and the page addresses named above, Smart Mark does not store the content of the pages you visit, your browsing history, your keystrokes outside its own shortcuts, or any personal or identifying information. (Record mode, described below, keeps the steps it records in the page's memory only, until you export them or leave the page.)

## Pictures of the page

Smart Mark handles website content only inside your browser: when you mark something or start one of the features below, and when it puts markers back or moves them because you switched on "Keep markers per page" or "Follow the element", or made an auto-mark rule. Nothing from the page is sent. What is stored is in the list above.

- Scan Image mode (Alt+S) takes a picture of the page, scrolling down up to 8 screens (or renders it with html2canvas, as chosen in Options) and finds the blocks in it with OpenCV.js, inside the extension. The picture is held in memory only while the mode runs; it is never saved or sent.
- Export screenshot (Ctrl+Shift+Alt+S) builds a picture of the page with your markers and downloads it as a PNG file to your device. It is not sent anywhere.
- Copy screenshot (Ctrl+Shift+Alt+C) and Crop mode (Alt+C) build the same picture, of the whole page or of the box you drag, and put it on your clipboard or in a PNG file on your device, whichever you chose. It is not sent anywhere. A region you covered in Redact mode is blurred or painted over in that picture.
- Copy locator (Ctrl+Shift+Alt+L) puts one line of text on your clipboard that names the marker or element you click (for example a test id, a button name or a CSS path). It is built at that click, kept nowhere and sent nowhere.
- Record mode (Alt+U) watches, only while it is on and only in the tab and frame where you started it, your own clicks, the fields you change, the list choices, checkboxes and radio buttons you set, and Enter in a field, and turns each into a numbered marker and a step. A red "Recording" badge is on the page the whole time. Password fields, and fields for card numbers, card security codes, one-time codes and similar secrets, are never recorded: a field counts as a secret by its type, its name, its label, its placeholder or because the page draws its text as dots, and only a placeholder (<secret>) marks that such a field was filled. Anything else you type is replaced by a placeholder (<value>) unless you switch on "Record typed values" in Options; with it on, what you type into ordinary fields is written into the export as it is. Without that setting, text you typed is also kept out of the descriptions and page addresses of the later steps. The recording's title is the site's host name; page titles are not put in the export. List choices and checkbox states are kept as they are. The steps are kept in the page's memory only, never in Chrome storage, and are gone when the page is closed, reloaded or replaced by another page. They leave the page only when you press Export recording (Ctrl+Shift+Alt+R), which downloads one ZIP file with two test files (a JSON file in the @puppeteer/replay format and a Playwright test) to your device. Nothing is sent anywhere, and Record mode itself replays nothing.
- Import a recording (Ctrl+Shift+Alt+I) reads the recording file you choose, on your device, and puts numbered markers on the page. The file is not kept and not sent.
- Smart Mark walkthrough export (in Chrome DevTools > Recorder > Export): when you choose this entry for a recording you made in the DevTools Recorder, Smart Mark converts that recording into a JSON file that Chrome saves on your device, with every typed value replaced by a placeholder (<value> or <secret>), typed keys left out and page addresses cut to origin and path. Smart Mark reads nothing in DevTools by itself; it only gets the recording you chose to export, keeps nothing and sends nothing.
- Labels, step numbers and notes you write on markers are kept with the markers (in memory for the page, and in a slot or a profile when you save one, on this device). Export guide (Ctrl+Shift+Alt+G) puts them, with pictures of the page, in one ZIP file that is downloaded to your device. Its text file also holds the page title, the page address (without its query, its fragment or any user name and password) and the date. It is not sent anywhere. You type a label or a note on the page itself, so the page can see those keys like any other key you press on it.

## How the data is used

The stored values exist only to restore your settings and saved markers the next time you use the extension. They are used for no other purpose.

## Where the data lives

- Data saved with chrome.storage.sync is synchronized by your own Google account across the Chrome browsers where you are signed in. This synchronization is performed entirely by Google Chrome, not by Smart Mark.
- Data saved with chrome.storage.local stays on the local device.
- Chrome shares an extension's storage between normal and incognito windows, so a slot or a visual-compare baseline you save yourself in an incognito window is stored like one saved in a normal window.

Smart Mark has no server of its own. None of your data is sent to the developer or to any third party. The developer cannot see it.

## What Smart Mark does NOT do

- No analytics, telemetry, or usage tracking.
- No advertising.
- No selling, renting, or sharing of any data.
- No external network requests for your data. All marking and rendering happens locally in your browser.
- No account or sign-up.

## Permissions and why they are needed

- activeTab and access to the sites you visit: to inject the marking overlay into the page you are viewing when you trigger a shortcut, and to take the picture of the visible page that Scan Image mode and the screenshot export use. For a picture of a whole page, the images on that page are loaded again from the same addresses; an image of another site that the page may show but not read is read by the extension, without your cookies.
- storage: to save the settings and marker slots described above.
- notifications: to show an optional desktop notice (through chrome.notifications) when the extension starts loading on a page and when it is ready. It is off by default and you switch it on in Options. The small toast that shows the current mode is drawn by the extension inside the page and does not use this permission.
- contextMenus: to add the right-click entries that mark the text you selected.

These permissions are used solely to provide the marking features. They are not used to collect data.

## Third-party libraries

Smart Mark bundles open-source libraries that run entirely inside your browser and do not transmit your data anywhere: html2canvas and OpenCV.js.

## Changes to this policy

If this policy changes, the "Last updated" date above will be updated. Material changes will be noted in the project repository.

## Contact

Questions about this policy or the extension can be sent to either of these addresses (both reach the same maintainer):

- hoducanh123@outlook.com
- tricklor@hoducanh.com
