# Changes log

Newest first. Each entry says what changed, in which files, and why.

## 2026-12-08 - The widget editor and the weather card speak all seven languages

**Asked for:** translate the widget edit panels and the weather card, which were still English ("Edit Soat", "Widget name", "24-hour time", "Turn off outline", "Partly cloudy", "H 12° · L 2°").

**newtab.js** - the editor panel is rebuilt every time it opens, long after the page-wide translation pass, so `applyLanguage` never reached its words. They now ask for their own through `translateText()`, or `widgetText()` where a widget name or a number is filled in: the `Edit {name}` title, the name field, every appearance control, the clock, timer, weather, search, to-do and shortcut options, the widget row's tooltips and labels, and the delete confirmation. `switchRow` translates the label and help text it is given, which covers every switch in the panel at once. The weather card's condition (`Clear`, `Partly cloudy`, …), its `H … L …` line, its loading and offline messages, and the editor's city search now translate too; the range reads `↑ 12° · ↓ 2°` outside English, because H and L mean nothing in the other six languages. Changing the language with the panel open rebuilds the widget list, so the editor follows the switcher instead of staying in the old language.

**i18n.js** - one `WIDGET_EDITOR_LABELS` block in the same style as `WIDGET_LABELS`, assigned into `I18N`: 78 strings for each of ru, zh, de, es, fr, tr and uz. `Background color` reuses the translation the settings panel already has, and `City`, `Delete {name}` and the other widget-card keys are reused where the meaning matches.

**Checked** - real extension, Chromium 142, headless, `chrome://newtab`, clock, weather (Qarshi), timer, search, favorites and to-do seeded, panel opened, every editor read in Russian, German, Uzbek and Chinese:
- Russian clock editor reads `Изменить Soat / Название виджета / 24-часовой формат / Показывать секунды / Показывать дату / Оформление виджета / Непрозрачность фона / Размытие фона / Цвет фона / Цвет текста / Убрать обводку`, with `Закрыть редактор виджета` on the close button and `Название виджета Soat`, `Цвет фона виджета Soat` on the fields. German, Uzbek and Chinese editors are translated the same way, including the timer's four minute fields and the search engine section.
- Weather card live from Open-Meteo: `Дождь` with `↑ 12° · ↓ 2°` in Russian, `雨` in Chinese; the editor shows `Город: Qarshi`, `Найти город` and `Фаренгейт`.
- No page errors. The only console error is the update check's 404 from `api.github.com`.
- Not translated on purpose: `https://…?q=%s` and `youtube.com`, which are examples of what to type, not words.

## 2026-12-08 - Countdown cards fit at 220 again, and the cards stay readable on a bright wallpaper

**Asked for:** existing countdown widgets that are still 220px tall cut off their second event, and the new muted text needed checking over a bright wallpaper.

**newtab.js** - the add form sat open under the list and took 72px, which a 220px card does not have once it holds two dates. It now opens from a 28px `+ Add countdown` button and closes again on `×` or after a date is added, leaving 150px for the list at 220. `Add countdown` and `Cancel` were already translated, so no new strings. The form's hidden state also works now: `.countdown-add` is `display: flex`, which overrode the `hidden` attribute, so the form stayed visible even at four dates.

**newtab.css** - `.countdown-add[hidden]` is display:none; the composer and its cancel button share the widget surface tokens and the same press feedback as the other card buttons. The card also gets a neutral 25% scrim (`linear-gradient(rgba(12,16,12,0.25), rgba(12,16,12,0.25))`) under its own tint. The tint at 85% opacity was light enough over a bright photo that even plain white text dropped to 4.0:1, so no alpha on the text could fix it; the scrim darkens the card instead of the text and leaves every other colour alone. A card whose background opacity is 0 keeps none of it, since that card asked for no surface.

**Checked** - real extension, Chromium 142, headless, `chrome://newtab`, ten widgets seeded.
- Countdown at 220: two rows of 71px, list 150px of 150px, overflow 0, and the composer reads `+ Add countdown`. At 250, 180px of 180px, overflow 0. In Russian, `+ Добавить отсчёт` is not clipped, `Через 125 дней` and `18 дней назад` fit, and the overflow is 0.
- Composer: closed shows the button and hides the form; opening shows the form, hides the button and focuses the name; adding a date closes it, puts the focus on the button and shows `In 38 days`; `×` closes it and returns the focus. With three dates at 220 the list scrolls, which is what the card now does instead of cutting a row.
- Contrast measured from the rendered card colour (tint over the backdrop, scrim included) against each text colour: on a paper-bright `#f4f1e8` wallpaper the muted labels went from 3.2:1 to 4.6:1 and primary white from 4.0:1 to 6.0:1; on a bright sky `#d9e7f6` muted went from 3.3:1 to 4.6:1; on a mid photo `#a8b3a2` from 3.6:1 to 5.0:1. The calendar weekday and weekend, world clock names, habit streak and day letters, sun labels, focus labels and total, quote author, notes status, todo placeholders and the new composer line all share the two tokens, so they move together.
- No page errors and no new console output.

## 2026-12-08 - A design pass over the new tab: one accent, quieter chrome, text that reads

**Asked for:** try the fixes from the "20 fixes for sloppy AI designs" checklist on the page.

**newtab.css** - the eight widget cards now take their ink and surfaces from four tokens (`--tabby-widget-ink-strong`, `--tabby-widget-ink-muted`, `--tabby-widget-surface`, `--tabby-widget-surface-hover`) instead of one alpha per widget. Cards sit on the 4px grid: 24px radius with 16px padding, so the inner cell drops to 8px and the corners nest. Secondary text in the cards moves from 50-65% white to 80%, which is about 3.1:1 to 4.7:1 on the default card, and the labels that were 9-10px are a size larger. The accent now marks the figures that matter: today in the calendar, today's bar in the focus chart and the ticked habit days, with the accent ink on top, where white was used before. Delete icons in the widget list are muted at rest and turn red on hover or focus, and the small card buttons press down 4% instead of sitting still.

Numbers line up: the weather temperature and range, the focus total and the opacity value are tabular. A long note name ends in an ellipsis instead of running under the plus, and a countdown name does the same. The countdown card says its number once - the badge repeated what "In 125 days" already said - so each event is a name, that phrase and its date box; past dates dim and keep the phrase. Its add form is two lines now, because on one line the name placeholder was cut to "What is com".

The widget card is a flex column, which is what its bodies were already written for. That fixes the focus chart collapsing to 2px and a to-do list painting past the card edge: lists now scroll inside their card. The countdown card is 250 tall so two events and the add form fit.

**newtab.js** - the countdown drops the duplicate badge, adds `is-past` to events that have passed, and gives today's focus bar an `is-today` class. `noteLabel` keeps 40 characters instead of 14; CSS shortens the tab. No new strings, so the translations are untouched.

**newtab.html** - the first settings tab reads "Wallpaper", like the section under it and the rest of the panel, instead of "Background". The existing `Wallpaper` translation is reused in all seven languages.

**Checked** - real extension, Chromium 142, headless, `chrome://newtab`, thirteen widgets seeded:
- The focus chart draws seven bars where it was 2px of dashes, today's bar is the accent (`rgb(137, 164, 130)`), and a 14-task to-do list scrolls inside its 240px card instead of spilling out.
- Countdown reads `Trip to Samarkand / In 125 days / 04/12/2027` and `Renew passport / 18 days ago / 11/20/2026`, both date boxes visible; switching to Russian gives `Через 125 дней` and `18 дней назад` with tab `Обои`.
- The notes tab reads `Invoice for March` where it read `Invoice for Ma`; the calendar marks today in the accent; the widget list shows muted delete icons and the `Wallpaper` tab.
- No page errors. The only console error is the update check's 404 from `api.github.com`.
- Not changed, because the checklist item does not apply: there are no emoji, italics, monospace labels, gradients or filler badges on this page, and the hero and product-preview items belong to a marketing page. The sunrise card still shows a dash while its request finishes rather than a skeleton like the weather card.

## 2026-12-07 - Habits keep their streak in the morning, and the eight widgets speak all seven languages

**Asked for:** stop the habit streak dropping to 0 before the day is ticked, then translate the new widget UI strings like the rest of the extension.

**newtab.js** - the streak counts from today only once it is ticked, otherwise from yesterday, so a run is not shown as 0 every morning; it still breaks when yesterday is missed as well. `widgetText()` puts every string the eight cards write through `translateText()`, because a card is rebuilt after each tick or added task and would otherwise come back in English. The language switch now redraws the widgets and the Add widget help, and the first draw runs again once the saved language is on the page, since the cards are built before that point. Countdown labels use `Intl.RelativeTimeFormat`, so the plural and the words for tomorrow and yesterday are right in each language; the editor line for each type, the Add widget help and the type list are translated too. The fifteen quotes stay in English: they are quotation text, not interface words.

Chromium has no Latin Uzbek date data - `uz` falls back to root ("M12 7", "+10 d") - so `monthTitle`, `monthDay` and `weekdayNarrow` use Latin Uzbek month and weekday words for that language instead of Intl. That also fixes the calendar grid and the habit and focus weekday letters in Uzbek.

**i18n.js** - `WIDGET_LABELS`: 74 strings in ru, zh, de, es, fr, tr and uz, merged into `I18N` the way the existing blocks are, so a missing key still leaves English.

**Checked** - real extension, Chromium 142:
- Streak: only today ticked = 1; only yesterday ticked = 1; yesterday and the day before = 2; only two days ago = 0; today, yesterday and the day before = 3. Ticking today on the "yesterday only" habit moved 1 to 2, and the values survived a reload. The tooltip reads `Streak: 1 day` and `Streak: 3 days`.
- Each language set live: ru `Через 10 дней` / `Серия: 2 дн.`, zh `10天后`, de `In 10 Tagen`, es `Dentro de 10 días`, fr `Dans 10 jours`, tr `10 gün sonra`, uz `10 kundan keyin` with `dekabr 2026` and Latin weekday letters. Todo, countdown, calendar, world clock, sun, habits, quote and focus stats all follow, and English comes back unchanged.
- Editor line and Add widget help read `Добавляйте события и выбирайте даты на карточке.` and `Завершённые сеансы фокуса за последние семь дней.`; the type list shows `Список дел … Статистика фокуса`.
- Clock, notes, timer and search render as before; a German screenshot shows the longer labels wrapping without clipping; no page errors.

## 2026-12-07 - The new widgets' editor stops showing search engine settings

**Asked for:** the Edit Countdown panel showed "Search engine", the engine buttons, "Engine switcher" and "Save engine".

**newtab.js** - `renderOptionsEditor()` used to draw the search engine options for every type it had no branch for, and the eight new types had none, so each of their panels showed search settings. The search block now runs only for the Search widget, and each list widget gets one line in the panel saying where it is edited: on the card itself.

**Checked** - real extension, Chromium 142: the Countdown, To-do, Sun, Focus stats and Quote panels show the name field, that line and the appearance controls, with no engine picker or Save engine button; the Search panel still shows the engine buttons and Save engine. No page errors.

## 2026-12-06 - Eight more widgets: to-do, countdown, calendar, world clock, sun, habits, quote, focus stats

**Asked for:** add the eight widget ideas from 1 to 8.

**newtab.js** - eight widget types, each keeping its small data on the widget itself and saving as it is edited, so nothing needs a separate editor screen:
- **To-do list** - up to 40 tasks, tick to strike through, delete, add from the box at the bottom.
- **Countdown** - up to four dates, each with a day count and a date box to change it.
- **Calendar** - a Monday-first month grid with today marked and arrows for the months around it.
- **World clock** - up to five cities from a fixed list of zones, kept fresh by the same tick as the clock widget.
- **Sunrise and sunset** - a city search, then sunrise, sunset and the length of the day.
- **Habits** - up to five habits with the last seven days as buttons, a streak count, and a tap to catch up a missed day.
- **Quote** - a pack of fifteen quotes built into the extension, one per day, with a button to see another.
- **Focus stats** - seven bars of finished focus sessions; the timer writes a session to `tabby-focus-log` on completion and the card redraws.

The weather request now also asks for `sunrise` and `sunset` from the same Open-Meteo call, so sunrise needs no new host or permission. Every type is registered in `WIDGET_TYPES`, drawn from `renderWidgetInstance`, defaulted when added, and sanitised on backup restore; a broken date or unknown time zone in a backup is dropped rather than restored.

**newtab.html** - the eight types are in the Add widget list, each with its own help line.

**newtab.css** - default card sizes and styles for the new bodies, including a move-mode rule so their controls cannot be clicked while widgets are being dragged.

**Checked** - real extension, Chromium 142:
- All eight cards render at their intended sizes. Adding two tasks and ticking one saved `Write the summary:true` and `Send the invoice:false`; a date ten days out showed `10` and `in 10 days`.
- Calendar read `December 2026` with today (7) marked, arrows moved to January 2027 and back.
- World clock showed Istanbul and Tokyo, adding New York gave three rows. Habits: added `Read`, ticked today, `aria-pressed="true"` and a streak of `1`.
- Quote changed text on Another. Focus stats went from the empty message to `1 session this week` with seven bars and `tabby-focus-log` = `{"2026-12-07":1}`.
- Sunrise for Istanbul returned Sunrise 08:15, Sunset 17:35, Daylight 9 h 20 min, cached under `41.01,28.97`.
- Everything survived a reload; the Add widget list showed 16 types; no page errors.

## 2026-12-06 - The synced record fits, the privacy copy is true, and the new labels are translated

**Asked for:** keep the synced record inside the `chrome.storage.sync` limit so it cannot fail silently, correct the privacy note and `PRIVACY.md`, and translate the new Sync and Storage labels.

**newtab.js** - `fitSyncRecord()` measures the record as UTF-8 bytes and drops keys in `SYNC_DROP_ORDER` (widget layout, theme store, font choice, site icons, auto-hide, language) until it is under 7,600 bytes, leaving room inside the 8,192-byte per-item limit. `pushSync()` names what stayed behind in the Sync status line, and a rejected write says so there instead of only logging. The status line, the Storage rows and the trim note all run through a new `translateText()`.

**newtab.html, PRIVACY.md** - the Privacy paragraph and the policy now describe what is stored where: sync is off unless turned on, and then the listed choices live in the browser's own sync area while the wallpaper and font file never leave the computer. The policy also lists the update check and the three permissions Tabby asks for, which the old text left out.

**i18n.js** - the Sync and Storage labels, the new Privacy paragraph, the Storage total template, the trim note and its item names, in all seven languages. `translateText()` serves text built after the page was translated.

**Checked** - real extension page, Chromium 142:
- A 9 KB notes widget: the record is trimmed to 23 bytes, the widget layout is left out, and the status reads `Renkler, tema, yazı tipi seçimi, dil ve widget düzeni saklanır… Eşitlemek için çok büyük, bu yüzden bu bilgisayarda kalıyor: widget düzenin.` in Turkish. With ordinary widgets the record is 151 bytes and keeps every allow-listed key.
- English: Storage total, rows and Remove render; the Privacy paragraph reads the new sentence; the section order is Appearance, Interface, Sync, Storage, Privacy, Backup and restore.
- Russian, French, Turkish, German and Uzbek: headings, row names, Remove, the total sentence, the sync status line and the Privacy paragraph all translate; no page errors.

## 2026-12-06 - Settings sync, and a Storage panel that says what is using space

**Asked for:** carry the settings (not the wallpapers) to another computer, and show what Tabby is using with a way to free it.

**newtab.html** - a Sync section with a `Sync settings across computers` switch and a line saying what travels and what stays; a Storage section with a total and a list.

**newtab.css** - `.storage-total`, `.storage-list`, `.storage-row` (name and detail, size, one Remove button), reusing the existing hairline and red-hover language.

**newtab.js** - `SYNC_KEYS` is an allow-list of nine choices (three colors, the theme store, the font choice, the language, the widget layout, site icons, auto-hide) stored as one record under `tabby-settings` in `chrome.storage.sync`; `syncTouch()` is debounced because the color pickers fire on every pixel, and is called from every setter that already exists, so there is no second path. Turning the switch on pulls the account copy first and then pushes; turning it off removes the account copy. `chrome.storage.onChanged` applies a change from another window. `localStorage` stays the page's source of truth, so a browser without sync behaves exactly as before, and the switch disables itself with an explanation when there is no sync area. Wallpaper and font bytes are never in the record: `chrome.storage.sync` allows about 100 KB in total.

`refreshStoragePanel()` lists the wallpaper, the uploaded font and the settings bytes, with the browser's own usage and quota from `navigator.storage.estimate()`. Remove uses the existing `clearBackground()`/`showBackground(null)` and a new `clearStoredFont()`, both now on one `deleteRecord()` helper. A removed font also resets `tabby-font-mode` to `system`, and `syncFontSettings()` recovers if the file is gone, so the selector cannot point at a font that no longer exists.

**Checked** - real extension page, Chromium 142, in a profile with sync available:
- Panel: 2 KB used of about 147 GB; after a 1 KB test wallpaper the row reads `test-wallpaper.png / 1 KB` with a Remove button, and the total rises to 3 KB.
- Remove: the blob is gone (`readBackground()` null), the backdrop is empty, the row returns to `—`, a `Wallpaper removed` note appears, and the panel refreshes itself.
- Sync: the switch stores `tabby-sync-enabled`, and the record holds only the allow-listed keys (`tabby-interface-color`, `tabby-language`, `tabby-widgets-v1`; 81 bytes). Changing the accent afterwards updates the record; wiping the local choices and pulling restores the accent, the widgets and the language; turning the switch off removes the record and says so.
- No page errors.

**Not done** - the new panel strings are English only for now, like the other strings built in JS; the HTML labels are ready for `i18n.js`.

## 2026-12-06 - Notes arrive through the same revealNotice as the hint and the banner

**Asked for:** one way for an appearing card to announce itself, with the notes' fade and one-frame fill left as they were.

**newtab.js** - `revealNotice(card, textEl, after)` moved into the notifications section above `notify()`, so a note can never run before its `WeakMap` exists. It empties a card's region, shows the card and puts the words back on the next frame, then runs an optional `after`. `notify()` now fills the title and message before the card joins the stack and passes `() => card.classList.add('is-in')`, so the words and the fade still land in the same frame. The `if (!card.hidden) return` guard is gone, because a note's card is never hidden; the move banner keeps that protection by revealing only while it is hidden.

**Checked** - real extension page, Chromium 142:
- The support note (a two-action note) joins the stack with an empty `status` region, then takes its words and `is-in` in one batch. Its actions are present and no button sits inside the region.
- An error note: computed opacity `0` at the call and `1` afterwards, with text and `is-in` landing together, and the AX tree reports an `alert` holding the title and message and no buttons.
- The hint and the banner still fill one frame after appearing, keep their markup and their layout (8px title-to-line, 16px line-to-button, 280px card, banner on one centre line).
- No page errors.

## 2026-12-06 - The hint and the banner say their words as they appear

**Asked for:** make the two text-only regions announce when their card appears; their words were already in the page before it was shown.

**Why that mattered** - both cards sit in the HTML from the start, so a live region inside one held its text before the card was unhidden. Nothing was added after the region entered the tree, so a screen reader had nothing new to read. Only the notes, which are built empty and filled a frame later, were reliably announced.

**newtab.js** - `revealNotice(card, textEl)` shows the card with its region emptied, then puts its original nodes back on the next frame. `syncMoveUi()` uses it when move mode turns on, and the first-run hint uses it instead of clearing `hidden` directly. Putting the node objects back keeps the `<strong>` title, the `<p>` line, their translations and the card's 8px rhythm, and a pending frame is cancelled if the card is hidden again first.

**Checked** - real extension page, Chromium 142: the banner appears with an empty region and receives its words 4ms later; re-running the first-run reveal on the hint shows the same empty-to-filled gap 3ms later, and on the very first load the hint's words arrive as a later mutation at 130ms, so the card does not start out pre-filled. The AX tree still reports two polite regions holding their words with no button inside, `<strong>` and `<p>` survive, and there are no page errors.

**Housekeeping** - the four SVGs at the project root (`move-diagonal.svg`, `tabby-icon.svg`, `wallpaper-sound-off.svg`, `wallpaper-sound-on.svg`) were untracked leftovers from when the icons moved into `icons/`; nothing referenced them, so they are deleted.

## 2026-12-06 - The welcome hint and move banner stop wrapping their buttons

**Asked for:** fix the two live regions the toast check turned up, which still put a button inside `role="status"`.

**newtab.html** - `#welcomeHint` drops the role from the card; a `.welcome-hint-text` wrapper around the title and line carries `role="status"`, so `Got it` is a sibling. `#moveBanner` drops the role from the card too, and its text span carries `role="status"`, leaving `Finish moving` outside.

**newtab.css** - `.welcome-hint-text` is a grid with the same 8px gap as the card, so the rhythm is unchanged: 8px from title to line, 16px from line to the button.

**Checked** - real extension page, Chromium 142, Chromium's full AX tree over CDP with the hint visible and move mode on: both regions are `status`, `live: polite`, `atomic: true`, and their only contents are their words; no button is a descendant of either. Measured after the change: title-to-line 8px, line-to-button 16px, card still 280px wide, banner text and button on one centre line. No page errors.

## 2026-12-06 - Toast accessibility tree checked

**Asked for:** check the accessibility tree of the notes in the real extension page and confirm the support note announces its title and message, not its buttons.

**Checked** - real extension page, Chromium 142: Playwright's ARIA snapshot plus Chromium's full accessibility tree over CDP, with a success, an error and the support note on screen.
- Support note: one `status` node with `live: polite`, `atomic: true` and `relevant: additions text`, whose only contents are `Support Tabby` and the message. `Support me`, `Never show this` and `Dismiss` are separate buttons outside it.
- Success note: the same shape on `status`. Error note: `alert` with `live: assertive`, text only.
- No button is a descendant of any note's live region.

**Not changed** - nothing in the notes read wrong. Two other live regions on the page do the thing this change removed: `#welcomeHint` (`role="status"`, "Make this tab yours") contains its `Got it` button, and `#moveBanner` (`role="status"`) contains `Finish moving`, so a screen reader hears a control as part of the message. They are outside this change and left as they were.

## 2026-12-06 - One flag behind the switch and the note

**Asked for:** a review of the support-note switch and the live-region split, simplifying what is not needed and making sure the switch, the stored flag and "Never show this" can never disagree.

**Found:** the flag was written to `chrome.storage.local` with a localStorage fallback, read back through an async function that preferred the chrome area. Two stores, one async read and an optimistic `checked` attribute meant the switch and the flag could be read at different times, and a `false` write left a key behind that the fallback path never cleared. The switch also left a visible note on screen after being turned off. Those lines in the entry below about `chrome.storage.local` are superseded by this one.

**newtab.js**
- The preference is one synchronous `localStorage` key, like every other setting in the app: `supportMuted()` is a plain read, and `setSupportMuted(muted)` is the only writer. No chrome area, no fallback, no async, so there is no window in which the two disagree.
- `setSupportMuted()` reads the flag back after writing and drives the switch from the result, so a failed write (full storage) reverts the switch instead of leaving it showing a choice the note will not follow.
- Muting also dismisses a support note already on screen, through the `dismissToast` hook the stack eviction uses.
- The switch is filled in synchronously at startup instead of through a promise, and the existing cross-tab `storage` listener now carries the key, so a change in one tab moves the switch in the others.

**Kept as they are:** the `.toast-text` split (a `status`/`alert` region on the words only, with actions and close outside) and the one-frame delay before the text lands, because the empty region has to be attached before its content for the announcement to be reliable. The two-action builder and the structural `.toast-body` are small and clear enough to leave.

**Checked** - real extension page, Chromium 142:
- Fresh: no flag, switch on, note shown. "Never show this": flag `1`, switch off, note gone.
- Two tabs open: turning the switch on in one moved the other's switch to on within 500 ms.
- With a note on screen, switching off removed it in the same click.
- Reload while off: no note. Full browser restart: flag still `1`, switch off, no note. Switch on and reload: note back.
- `chrome.storage.local` never held the key, so there is only one place it can live.
- Forcing `localStorage.setItem` to throw: the flag stayed absent, the switch returned to on and the usual storage error toast appeared; retrying with storage working wrote `1` and turned the switch off.
- `node --check newtab.js` passes.

**Not exercised:** no screen reader, and the switch was not driven from the keyboard (space/enter on the hidden checkbox) beyond Playwright's click.

## 2026-12-06 - The support note can be switched back on

**Asked for:** a quiet switch in Settings that brings the Support Tabby note back after "Never show this", since that choice could not be undone, and move the toast buttons out of the live region so a screen reader does not read them as part of the note.

**newtab.html**
- A `Show support note` row in the Interface card (`#supportNoteToggle`), built from the same `.settings-field.settings-switch-field` as Show site icons and Auto-hide corner buttons, with its explanation in `data-tooltip`. It starts checked, so the switch does not flash off while the stored flag is read.
- `#toastStack` drops `aria-live="polite"` and `aria-atomic="false"`; the announcement now belongs to the words alone.

**newtab.js**
- `muteSupport()` became `setSupportMuted(muted)`, which writes the same `tabby-support-muted` flag and keeps the Settings switch in step, so "Never show this" turns the switch off while you are looking at the page.
- The switch writes the flag the other way and, when turned on, clears `tabby-support-seen` from `chrome.storage.session` (localStorage fallback), so the next new tab shows the note again rather than waiting for the browser to restart.
- Each toast now carries a `.toast-text` wrapper with `role="status"` (or `alert` for errors) holding only the title and message; the action buttons and the close sit outside it. The card no longer sets a role of its own.
- The text lands one frame after the empty live region is attached, which is what makes an announcement reliable; the card is still at opacity 0 until that same frame.

**i18n.js** - `Show support note` and its tooltip in all seven languages.

**Checked** - in the real extension page (Chromium 142, `chrome://newtab`):
- The switch is there at 40x54 in line with the other two rows, labelled `Show support note`, tooltip intact, checked with no stored flag.
- Clicking `Never show this` in the note set the switch to off and the flag to `true`; a reload left 0 support notes. Clicking the switch on cleared the flag to `false` and the next load showed the note again. Russian renders `Показывать напоминание о поддержке`.
- `#toastStack` has no `aria-live`; the success, error and support cards expose `role="status"`, `role="alert"` and `role="status"` on their text, and `closest('[role="status"],[role="alert"],[aria-live]')` from both `.toast-actions` and `.toast-close` is null in all three.
- No page or console errors.

**Not exercised:** no screen reader was run, so the announcement itself is unverified; Firefox was not tried.

## 2026-12-06 - Notifications unslopped, with a "Never show this" opt-out

**Asked for:** rework the notifications with the unslop skill, and put a "Never show this" option next to the Support me button in the support note.

**Direction:** a card left on the sill. Tabby is a new tab you look at all day, so a note is quiet paper on the window ramp, sized like a widget rather than a banner; the wallpaper keeps the colour. Character: quiet, practical, a little warm.

**Audit (signs found in the toasts):** three different hue stripes down the left edge of every card, plus a fourth colour per icon and a coloured icon wash, so the chrome was doing the colour work; the `×` typed as text instead of the project's line icons; icon strokes at 2, 2.2 and 2.4 in one stack; padding 11/11/12, gaps 10 and a 30px button off the 4px grid; title at 12.5px/600 against a 12px body, so size and weight both tried to be the hierarchy; a 40px black drop shadow under a card that sits on the neutral ramp; no visible keyboard focus on the action, close or new opt-out; "A new Tabby is out" and "See the update" said the version twice without naming it, and the support line carried a vague "if it makes your new tab nicer".

**newtab.css**
- The coloured left stripe is gone; every toast is a 1px `--tabby-line` hairline on the window surface, one radius, one padding (12) and one gap (12), and the shadow is a softer 28px one.
- The icon tile is the raised window step with an inset hairline and a 10px radius, so it reads like a small widget card; it is the only place a result colour appears, and only success, error and support get one (the news icon stays dim).
- One icon size and stroke for the whole stack (16px, 1.5).
- Title 13px/500 and body 12px, so hierarchy comes from size and colour instead of weight; the action is 32px tall at 500 and the new opt-out is a quiet 32px text button with a hover surface.
- A 2px accent focus ring at 2px offset on the action, the opt-out and the close.
- The paper ramp takes deeper shades of the same result colours (`#2f7a3d`, `#b3352f`) and a softer 18px shadow, keyed off the existing `data-window-ramp` attribute: on `#eae6df` the toned greens measured 1.78:1, under the 3:1 a graphic needs.

**newtab.js**
- `TOAST_ICONS` gains a `close` line icon and every glyph is 1.5 stroke; the close button renders that SVG instead of `×`.
- `notify({ ..., secondaryAction })` takes a quiet second control beside the primary action and builds a `.toast-actions` row only when one exists.
- Copy: the news note is "Update available" / "Version X is out. You are on Y." with a "Get the update" action, and the support line is "Tabby is free and has no ads. A tip keeps it going."
- The support note gets `Never show this`, which writes `tabby-support-muted` to `chrome.storage.local` (localStorage fallback) so it stays off across sessions and browser restarts; `offerSupport()` checks that flag before the once-per-session check.
- The countdown pauses while the pointer is on the card or a control in it has focus, and resumes with the time that was left, so the note cannot disappear under the cursor or the Tab key. Pointer enter/leave and focus in/out drive it; focus moving inside the card keeps it held.
- The three-toast cap now cancels the countdown of the card it drops (`card.dismissToast`) instead of leaving a 15 s timer on a detached node, and the unused `noticeTimer` left from the old bottom bar is gone.

**Checked** - `node --check newtab.js`; then the real extension unpacked in Chromium 142 through Playwright (`--load-extension`, `chrome://newtab` resolved to `chrome-extension://mdgaigfmojkghbakcfebjkajdkcelinm/newtab.html`, manifest "Tabby — New Tab Backgrounds" 1.5.3). On that page:
- All four kinds render on one ramp: card `rgb(31,35,31)` with a `rgba(255,255,255,0.09)` hairline at 1px, icon tile `rgb(49,48,44)` with a 10px radius, title 13px/500, message 12px, close a 16px SVG at 1.5 stroke with no text character, and no coloured left edge anywhere. Heights came out 63, 80 and 105 for success, error and news, all 340 wide.
- The support note carries both buttons on one baseline (y 737): "Support me" at 91x32 filled `rgb(137,164,130)` with dark ink, "Never show this" at 100x32 with no fill, in dim text.
- Clicking "Never show this" dismisses the note and writes `tabby-support-muted: true`; with `chrome.storage.session` cleared it stays away on reload, and after the browser was closed and relaunched it was still absent from a fresh session while the flag read `true`. Removing the flag brought the note back, so the opt-out is the only thing suppressing it.
- A light custom panel (`#f4f2ee` panel, `#e3ded6` buttons, `#b08a5a` accent) flips `data-window-ramp` to `light`: card `rgb(247,245,241)`, ink `rgb(27,26,23)` at 15.98:1, message 7.55:1, success icon 4.25:1, error icon 4.87:1, support icon 6.59:1, action text 5.12:1, opt-out 7.55:1.
- No page errors or console errors in any run.
- Timer, in the real page: the 15 s support note was still there after 16 s of hovering and still there 1.2 s after the pointer left; a toast given 0.8 s held at 1.6 s while hovered and was gone 1.1 s after leaving; the same with a focused `Never show this`, which cleared 1.1 s after blur. A fourth toast left three cards with the oldest dropped.

**Not exercised:** the focus rings were written but not tabbed through, reduced motion was not switched on, and success and error were raised by calling `notify()` on the real page rather than by uploading a file.

## 2026-11-16 - The window ramp follows the theme

**Asked for:** switch through every built-in theme and a custom panel and button colour, confirm both windows still read as one product with readable text, and fix a light panel colour fighting the dark window surface.

**newtab.js**
- `syncWindowTokens()` now derives the window ramp instead of leaving it to a fixed `color-mix`. It reads the resolved `--tabby-ui-background`, `--tabby-button-bg` and `--tabby-accent`, measures the panel's luminance and picks the charcoal ramp below 0.22 and a paper ramp above it, so a light panel colour gets a paper window with dark ink instead of a mid-grey surface under `#eeebe6`.
- Within a ramp the surface is walked toward the ramp's film until it sits in a band its ink can read, and the raised step is the neutral step tinted 12% by the button colour and then clamped back into that band, so a near-white Button color on a dark panel only tints the step.
- Dim and muted are nudged toward the ramp's extreme until they clear 5:1 and 4.6:1 against both the window and its raised step, so no theme or custom colour can swallow the secondary text.
- `--tabby-window-sheen`, `--tabby-window-hover`, `--tabby-window-ring` and `--tabby-window-accent-light` are set per mode: paper gets darker hovers and a darkened focus accent instead of the pale `#afc1aa`.
- Called from the accent, panel and button handlers at startup and on every custom colour change (the path the theme picker takes too), and from the cross-tab `storage` listener.

**newtab.css**
- The window selector list also maps `--tabby-accent-light` to `--tabby-window-accent-light`, so focus rings and the active tab icon stay legible on paper without changing the page.
- The hardcoded white alphas inside the windows became tokens: the swatch and Add site hovers, the chip inset ring and the active tab's top highlight.
- The drawer's tab hover no longer paints `rgba(255,255,255,0.035)`, which was invisible on paper.

**Checked** - real extension, unpacked, Chromium 157: all nine built-in themes (stone, lavender, pumpkin, winter, autumn, honeycomb, salt, golden, forest) plus custom paper (`#f4f2ee` / `#e3ded6`), a near-white button on charcoal (`#f5f5f5`), mid grey (`#8a8a8a`) and white with black. In every case the drawer and the editor compute to the same surface and the same raised step, and every measured pair clears 4.5:1: the lowest is 4.68 (empty-field placeholder on the charcoal step), paper starts at 5.57, and titles run 10-17:1. Paper flips the ramp (surface `rgb(247,245,241)`, ink `rgb(27,26,23)`, focus accent `rgb(71,79,65)`); mid grey lands on `rgb(200,199,196)` with dim `rgb(76,71,64)` at 5.5:1.

**Not exercised:** Firefox, and the sub-200ms colour transition (mid-flight it still reads as the previous ramp).

## 2026-11-15 - Wave speed joins the slider family

**Asked for:** make the Wave speed slider look like Background opacity, or redesign both.

**newtab.css**
- One shared slider block now drives `#waterSpeed` and the editor's opacity and blur: a 4px neutral track (`--tabby-window-ink` at 16%), a 14px thumb filled with the accent, ringed in the window surface with a 1px accent halo, and a focus outline at 4px offset.
- Wave speed drops the `.range-field` idiom that `enhanceRangeInput` gives every range input: the gradient fill from `--range-fill`, the drag bubble and the hover/active thumb scaling are neutralised, so the value is read once, in the row.
- Its label is 12.5px dim and its value uses the same ink and tabular figures as the editor's readouts.

**Checked** - real extension page: both inputs compute to the same track `color(srgb .933 .921 .901 / .16)`, 4px tall with a 999px radius; label `rgb(169,163,154)` at 12.5px and value `rgb(238,235,230)` at 12px/500 on both; 4x zoomed captures of the two tracks match; a real pointer drag moved the water slider to 1.15 and updated its readout and `tabby-water-speed`.

**Not exercised:** keyboard arrows on the slider, and Firefox's `::-moz-range-track`.

## 2026-11-15 - One quiet ramp for both windows

**Asked for:** the neutral editor and the green settings drawer read as two different products; pick a direction and make them match.

**Decision:** the neutral charcoal wins. Chrome stays neutral and the theme shows up in the accent, so a drawer that reads green makes every control look tinted. The editor's ramp became the shared window chrome, not the other way round.

**newtab.css**
- `:root` gains the shared ramp: `--tabby-window-bg` (theme panel colour pulled 55% toward `#1d1c1a`), `--tabby-window-raised` (theme button colour at 12% over `#2b2a27`, so the Button color control still nudges it), the hairline trio, ink, dim and muted.
- `.wallpaper-panel`, `.widget-editor-slot`, `dialog`, `.color-pop`, `.glide-select__menu`, `.glide-select__trigger`, `.bookmarks-dropdown`, `.shortcut-dialog`, `.toast` and `.move-banner` re-point `--tabby-ui-background`, `--tabby-button-bg`, `--tabby-line`, `--tabby-edge`, `--tabby-edge-soft`, `--tabby-text` and `--tabby-text-dim` at that ramp, so every surface that opens from either window matches.
- The drawer loses its tone gradient and sits on one flat surface; its active tab is a raised step with a top highlight and the sage icon; cards, rows, notes and the upload drop sit on the raised step; the upload tile and icon lost their accent wash.
- The editor's `--we-*` names now alias the shared tokens, so there is one source of truth.
- The page backdrop and the widget cards keep the theme's own colour: the wallpaper is scenery, not chrome.

**Checked** - in the real extension page (Chromium 157, unpacked, `chrome://newtab`): both windows compute to the same background `rgb(31,35,30)` and the same raised step `rgb(49,50,45)`; the Add widget dialog and the colour popover open on that same window surface; the Background, Widgets and Settings tabs, the privacy note and the backup card were inspected at 1280 wide. The page backdrop stayed `rgb(34,43,36)`, and the theme colour chips still show their real values.

**Not exercised:** theme switching while both windows are open, and the water slider accent fill on a non-Stone theme.

## 2026-11-15 - Unslop pass on the Edit Favorites window

**Asked for:** redesign the widget editor window with the unslop skill.

**Direction:** a stone sill by a window. The window stops reading green: its surfaces are the theme colour pulled toward a warm neutral, sage is left for the focus ring, the slider thumb and one 24px tick on the section rule. The colour fields show a real chip and the hex, so the one place with colour is the thing the setting is about.

**Audit (signs found in the window):** solid green input fills on every field; nine identical green bars of empty slots; a #ff6b81 trash icon on all nine rows at once; slider thumb outside the palette; labels 12px in one weight with no hierarchy; colour fields stacked as two full-width swatches; hairline sections missing between the appearance controls; the close button scrolls away with the list; a fullwidth "＋" glyph used as the Add site icon.

**newtab.js** - the two colour fields are wrapped in `.widget-color-row` rows so the label and the chip share one line; `addSite` uses an inline plus icon instead of the fullwidth character; the URL field is `spellcheck="false"`.

**newtab.css** - new end-of-file layer scoped to `.widget-editor-slot` with its own warm neutral ramp (`--we-*`), a sticky header, a receding empty slot (`:placeholder-shown` plus `:has()`), the original trash icon and its red hover left as they were, custom range tracks, compact colour rows, hairline switch rows and radii 8/10 inside the 18px panel.

**Not changed:** the settings panel and the widget cards, the field order, the auto-save behaviour and every string except the Add site icon.

**Checked** - in Chromium 157 with the unpacked extension loaded and the real `chrome://newtab` override, on a fresh profile with no stubs: added a Favorites widget through the dialog, opened the window, and measured it at 340 and at its 320 minimum.

- The colour popovers open from both new rows and stay inside the viewport; picking a preset writes through to the chip, to storage and to the widget card.
- The trash keeps its original red at rest and the red tint and border on hover.
- A typed name and URL save 400 ms later, the address is normalised to `https://chat.openai.com/`, and the stored shortcut plus the card link survive a reload.
- At 320 there is no horizontal overflow and no clipped child; the header stays put while the list scrolls; the sliders, colour rows and switch rows all fit the 260px content width the scrollbar leaves.

**Fixed during the check:** a focused field drew a sage 3px ring on top of the app’s 2px focus outline, so the extra ring is gone; focus is now the sage border plus the app’s single outline.

**Not exercised:** deleting a row, the Reset text color action and the outline/scale switches beyond their rendering. No page exceptions; the only console error is the existing GitHub release-check 404.


## 2026-11-14 - Put the move control in the corner button row

**Asked for:** move the resize icon in front of the other corner buttons, on one line.

**newtab.html** - the move/resize control now lives first inside `.quick-controls`, before privacy and settings.

**newtab.css** - removed its separate fixed bottom-left placement; it shares the 46px circular control style and the row's 8px gaps, and the narrow-screen rule only moves the row.

**Checked** - in the browser the three buttons share one baseline with 8px gaps and the move control is first; move mode still toggles its pressed state and opens the banner, the banner does not overlap the row, and there are no console errors.

## 2026-11-14 - Move the timer session icon beside its label

**Asked for:** remove the eye icon above the timer or find it a more natural place.

**newtab.js** - the floating mode icon above the time is gone. Focus no longer renders the eye at all; break sessions keep their cup, now inside the session label beside "Short break" or "Long break". The label text has its own span so the timer can repaint the words without touching the glyph.

**newtab.css** - the session label is a centered flex row with a 13px glyph and a 4px gap.

**Checked** - `node --check newtab.js`; in the browser the dark timer shows "Short break" with the cup inline at 13px, no console errors. The live timer was a paused 5-minute break, so I did not switch it to Focus; the eye's removal is the `state.mode === 'focus'` branch.

## 2026-11-14 - Rebuild the settings panel around its three tabs

**Asked for:** a full redesign of the Background, Widgets and Settings tabs with the installed unslop skill.

**Direction:** a stone drawer by a window. Warm flat surfaces, one quiet accent, a sticky segmented switcher, hairline section rules and Reicon line icons. No glows or decorative gradients: the wallpaper and widgets stay the scenery.

**newtab.html** - the tabs sit in a segmented track with Reicon icons; Background is split into Wallpaper and Water; the upload becomes a drop card with an icon tile; Widgets gets a solid accent Add widget action, a designed empty state and a resize icon; Settings is rebuilt into Appearance, Custom colors, Interface, Privacy and Backup groups. Every control keeps its ID, label, tooltip and value.

**newtab.css** - a new end-of-file layer for the panel: compact brand header, sticky tab track, section rules, card surfaces, 40px controls, grouped water rows, color swatch rows, stacked backup actions, and a 320-420px width treatment.

**newtab.js** - `syncMoveUi()` writes the move-mode label into `#moveWidgetsLabel`, so the icon survives the text change.

**i18n.js** - adds Wallpaper, Water, Appearance, Interface and Style in all seven languages.

**Checked** - at 340px and the 320px panel minimum: tab labels fit, no horizontal scroll, no duplicate IDs; English and Russian section labels and controls; keyboard ArrowRight between tabs; water master off/on disables and re-enables its controls; Advanced opens; Add widget dialog opens; move-mode label changes while the icon stays; theme-create layout; empty state; no console errors. File uploads, backup export/restore and panel dragging were not exercised.

## 2026-11-11 - Give the widget list room to breathe

**Asked for:** the widget row and the "Move or resize widgets" button were crammed together.

**newtab.css** - the empty-state paragraph now sits between the list and the Move button, which broke the adjacent-sibling margin selector; the selector covers both layouts so the button keeps its 16px top margin. The widget row title also drops to 500 to match the other controls.

**Checked** - with three widgets the last row and the Move button are 16px apart; the row title is 500; no console errors.

## 2026-11-11 - Unslop polish: quiet the chrome and the widgets

**Asked for:** apply the unslop audit's highest-value fixes, keeping the existing Stone path direction.

**newtab.css** - the quick controls fade out while the settings panel or widget editor is open, so they no longer cover the panel footer; panel/dialog shadows softened from an 80px black drop to a 44px neutral one; the timer's uppercase tracked labels, arc/head glows, checked-toggle glow and lavender focus/fallback colors are gone; timer progress animates `scaleX` instead of width; 600 was reduced to 500 on tabs (base), labels, buttons and row titles while the panel and dialog titles keep 600; added the empty-state styles.

**newtab.html** - the Widgets tab now has a quiet empty-state line naming the available widgets; the font-status line lost its trailing period.

**newtab.js** - timer progress writes a transform; the font status copy matches the new text.

**i18n.js** - the empty-state line and the updated font-status key are translated into all seven languages.

**Checked** - `node --check` on both scripts; with the panel open the quick controls reach opacity 0 and pointer-events none; the empty state shows with no widgets and hides after adding one; the timer shows "Focus"/"Start", has no glow, and its progress transform advances while running; Russian empty-state and font-status text render; no new console errors (the external release check still 404s).

## 2026-11-11 - Move the widgets hint to the Add widget button

**Asked for:** the "Widgets appear on your new tab page..." hint sat on the Widgets tab; move it to the Add widget button.

**newtab.html** - the `data-tooltip` moved from `#widgetsTab` to `#addWidgetButton`, so the tab has no hint and the bubble appears over the button that adds a widget.

**Checked** - hovering Add widget showed the bubble; the Widgets tab has no tooltip; the Russian translation still applies and English restores.

## 2026-11-11 - Fix the stuck dropdown label and translate the info tooltips

**Asked for:** the font dropdown stayed Russian after switching back, and the info tooltips were still English.

**newtab.js** - language changes now rebuild the theme, font and widget dropdowns, so their custom triggers and rows are rebuilt from the newly translated options instead of keeping the old label.

**i18n.js** - added translations for the info tooltips (widgets, water, site icons, corner buttons, backup), "Enable widget moving and resizing" and "Uploaded font"; attribute keys normalize whitespace so the two-line water tooltips match.

**Checked** - `node --check` on both scripts; English to Russian to English changed the font trigger and rows both ways; the site icons tooltip rendered in Russian and returned to English; no console errors.

## 2026-11-11 - Translate the interface with the language selector

**Asked for:** make the language choice actually change the interface language.

**i18n.js** - new file with translations for Russian, Chinese, German, Spanish, French, Turkish and Uzbek, keyed by the English interface text, plus a small DOM/attribute translator.

**newtab.js** - `applyLanguage()` runs on load and whenever the language changes, so the saved choice is applied immediately and survives reloads; switching back to English restores the original text.

**newtab.html** - loads `i18n.js` before `newtab.js`.

**Checked** - `node --check` on both scripts; switched between English, Russian, Chinese and Uzbek in the browser; tab labels, settings labels and the language trigger all followed the choice with no console errors.

## 2026-11-11 - Use the supplied SVG for every flag

**Asked for:** replace the hand-drawn flags with the SVGs supplied for each language.

**newtab.js** - the `en`, `ru`, `zh`, `de`, `es` and `fr` entries in `LANGUAGE_FLAGS` now use the supplied nc-icon SVGs; `tr` and `uz` already use the supplied ones.

**Checked** - `node --check newtab.js`; inspected the menu, each row renders its supplied flag.

## 2026-11-11 - Use the supplied Turkish flag

**Asked for:** the exact Turkish flag SVG.

**newtab.js** - the `tr` entry in `LANGUAGE_FLAGS` is now the supplied red flag with the white crescent and five-point star.

**Checked** - `node --check newtab.js`; inspected the menu, Türkçe uses the red crescent flag.

## 2026-11-11 - Fix the Turkish flag

**Asked for:** the Turkish option was showing the Uzbek flag.

**newtab.js** - the detailed blue/white/green SVG that sat on `tr` is the Uzbekistan flag, so it moved to `uz`; `tr` now has a red Turkish flag with a white crescent and star.

**Checked** - `node --check newtab.js`; inspected the menu, Türkçe uses the red flag and Oʻzbekcha keeps the striped one.

## 2026-11-11 - Language dropdown in Settings

**Asked for:** a Language option in Settings, using the same dropdown as Color theme with flag icons and names.

**newtab.html** - added the Language label and select with English, Russian, Chinese, German, Spanish, French, Turkish and Uzbek.
**newtab.css** - the glide-select value now holds an icon and a text span; added the flag icon and option-main styles.
**newtab.js** - `enhanceGlideSelect()` accepts an optional `icons` map and renders it in the trigger and the options; `LANGUAGE_FLAGS` holds compact SVG flags; the choice is saved under `tabby-language`, restored on load and copied to `document.documentElement.lang`.

**Checked** - `node --check newtab.js`; in the browser the trigger showed English with the UK flag, all eight options had flags, picking Russian updated the trigger, stored `ru`, set the page language and survived a reload. The Color theme dropdown kept its text with no empty icon gap.

## 2026-11-11 - Widgets intro on hover

**Asked for:** make the Widgets tab intro text appear on hover like the settings card tooltips.

**newtab.html** - removed the visible `.tab-intro` paragraph from the Widgets view and moved its text into a `data-tooltip` on the Widgets tab button, so hovering or focusing the tab shows the explanation in the shared bubble.

**Checked** - inspected the tab and view; the paragraph is gone and the tab carries the text.

## 2026-11-11 - One reset path for the water colors

**Asked for:** review the line-color Reset and let the background and line buttons share one code path.

**newtab.js** - the two duplicated init/reset blocks become one `waterColorFields` list (input, reset, storage key, theme variable, apply function) driven by a single loop; `syncWaterOptions()` reads the same list to disable both Resets. Each field still restores its theme variable and clears its own storage key.

**Checked** - `node --check newtab.js`; in the browser both Resets start disabled, enable after a pick, clear back to the theme color and disable again, and stay disabled with the water off.

## 2026-11-11 - Reset the line color too

**Asked for:** a Reset on the Line color row that returns the lines to the theme accent.

**newtab.html** - the Line color row gets the same small Reset button as the background row.
**newtab.js** - the button clears `tabby-water-line-color`, sets `water.lineColor` back to null (so `waterColors()` follows `--tabby-accent`) and restores the accent in the swatch; it starts disabled and is disabled again after reset, and `syncWaterOptions()` keeps it disabled with the rest of the controls.

**Checked** - `node --check newtab.js`; inspected the initial, enabled-after-pick, reset and water-off states.

## 2026-11-11 - Line color and background reset in Advanced

**Asked for:** a Reset for the water background color and a color option for the lines.

**newtab.html** - the Advanced panel now has two rows: Background color with a Reset button, and Line color.
**newtab.css** - `.water-advanced-field` / `.water-advanced-value` lay out the rows; `.water-advanced-reset` is the small reset button.
**newtab.js** - Reset clears `tabby-water-background-color`, drops the canvas background and restores the theme color in the swatch; the line input sets `water.lineColor`, which `waterColors()` uses for the palette, and saves `tabby-water-line-color`; `syncWaterOptions()` disables both swatches and the Reset with the rest of the controls.

**Checked** - `node --check newtab.js`; in the browser the Reset started disabled, enabled after a custom background and cleared it back to the theme `#1E1D1A`; the line picker set `water.lineColor` and stored `#ff0000`; all controls disabled with the water off.

## 2026-11-11 - Add Advanced water options with a background color

**Asked for:** an Advanced dropdown after Wave speed that lets the user change the water background color.

**newtab.html** - added an "Advanced" trigger after the Wave speed row, using the shared `glide-select` classes so it matches the style dropdown; its panel holds the color input.
**newtab.css** - `.water-advanced-panel` styles the disclosure body.
**newtab.js** - the trigger toggles `aria-expanded`, `data-open` and the panel's `hidden`; the color input paints the canvas background and saves it under `tabby-water-background-color`; `waterLightTheme()` reads that color so the lines switch to ink on a light water background; `syncWaterOptions()` disables the trigger and color swatch with the rest of the water controls.

**Checked** - `node --check newtab.js`; in the browser the trigger matches the style select (42px, 12px radius), opens and closes with a rotated chevron, `#336699` paints the canvas and persists, and the trigger/swatch disable when the master toggle is off.

## 2026-11-11 - Move the backup explanation onto an info icon

**Asked for:** drop the Settings/themes/widgets card and put the info icon in front of the "Backup and restore" heading.

**newtab.html** - removed the `.backup-row` card and its text; the heading now leads with a `.water-info` icon carrying the same explanation as its tooltip (`aria-label` for screen readers).
**newtab.css** - removed the now-unused `.backup-row` rule and added `.backup-heading` for the icon/text alignment.

**Checked** - inspected the section; the card is gone and the icon is the only new visible element, with its text served by the shared tooltip.

## 2026-11-11 - Hide the site icons explanation

**Asked for:** remove the visible help line from the Show site icons card too.

**newtab.html** - dropped the `.interface-color-help` paragraph under "Show site icons"; the card keeps its `data-tooltip`, so the text still appears in the hover bubble.

**Checked** - inspected the card; only the heading and switch remain visible.

## 2026-11-11 - Hide the auto-hide explanation

**Asked for:** remove the line starting "Fade the gear..." from the Corner buttons card.

**newtab.html** - dropped the visible `.interface-color-help` paragraph under "Auto-hide corner buttons"; the card keeps its `data-tooltip`, so the explanation still appears in the hover bubble.

**Checked** - inspected the card; the paragraph is gone and the tooltip text is unchanged.

## 2026-11-11 - One tooltip for every help card

**Asked for:** review the recent tooltip additions and unify them where the approach is cleaner.

**newtab.html** - the three settings cards (`siteIconsToggle`, `autoHideControlsToggle`, backup) switch from native `title` to `data-tooltip`; the bubble is renamed `#appTooltip` / `.app-tooltip`.
**newtab.js** - one general `showTooltip()` / `hideTooltip()` pair now attaches to every `[data-tooltip]` anchor, so the water info icons and the cards share the same styled bubble instead of mixing native and custom tooltips.
**newtab.css** - `.water-tooltip` becomes `.app-tooltip` and serves both.

**Checked** - `node --check newtab.js`; in the browser the water info icons still show the two-line bubble, the three cards show the same bubble with their help text, and both hide on pointer-leave with no console errors.

## 2026-11-11 - Browser tooltips on the toggle cards

**Asked for:** add the same browser tooltip to the Site icons and Corner buttons cards.

**newtab.html** - the `.custom-color-row` wrappers for `siteIconsToggle` and `autoHideControlsToggle` now carry `title` with their help text, so hovering either card shows the native browser tooltip.

**Checked** - inspected both attributes; no other changes.

## 2026-11-11 - Browser tooltip on the backup card

**Asked for:** add a browser tooltip to the Backup and restore card.

**newtab.html** - the `.backup-row` card now has a `title` with its explanation, so hovering it shows the native browser tooltip.

**Checked** - inspected the attribute; no other changes.

## 2026-11-11 - Remove the widgets empty-state card

**Asked for:** remove the "No widgets yet" card from the Widgets tab.

**newtab.html** - dropped the `#widgetsEmpty` section.
**newtab.js** - removed the `widgetsEmpty` element lookup and its toggle in `syncEmptyStates()`.
**newtab.css** - removed the now-unused `.empty-state` rules and the panel-specific heading override.

**Checked** - no `empty-state` or `widgetsEmpty` references remain; `node --check newtab.js` passes.

## 2026-11-11 - Styled hover tooltips for the water info icons

**Asked for:** replace the native browser tooltip on the info icons with the dark rounded bubble from the reference.

**newtab.html** - the two `.water-info` icons drop `title` and carry `data-tooltip` instead; a single `#waterTooltip` bubble (`role="tooltip"`) sits before the script. The help text keeps its `aria-label` for screen readers.
**newtab.css** - `.water-tooltip` is a fixed-position dark bubble with a 10px radius, a light accent border, 13px/1.5 text and a soft shadow.
**newtab.js** - `showWaterTooltip()` measures the icon, sets the text, clamps the bubble to the viewport and places it 8px below the icon (above when there is no room); hover, focus, resize and scroll show/hide it.

**Checked** - `node --check newtab.js`; in the browser the bubble opens on hover with two lines, a dark background, a visible border and no native tooltip, and hides on pointerleave.

## 2026-11-11 - Two-line Interactive help tooltip

**Asked for:** break the Interactive info icon's hover help the same way as the master switch.

**newtab.html** - the Interactive `.water-info` `title` now breaks after "towards it,":
"The cursor pulls the lines towards it,"
"and a click stirs them into a swirl."
The `aria-label` stays a single sentence.

**Checked** - inspected the attribute; the sentences are separated by a newline character.

## 2026-11-11 - Clean up the water/settings styles

**Asked for:** review the recent water/settings UI changes with fresh eyes and simplify duplicated CSS and markup.

**newtab.css** - dropped the toggle's own `margin` and the row override that cancelled it, plus the redundant `margin: 0` on `.water-master`; split `.water-info` hover/focus so keyboard focus keeps a visible accent ring instead of `outline: none`.
**newtab.js** - `syncWaterOptions()` now toggles the section class, loops over the three controls to set `disabled`, and disables the glide trigger. Removed the extra `waterOptions` variable and the meaningless `aria-disabled` on the wrapper.

**Checked** - `node --check newtab.js`; in the browser off/on still disables and re-enables every control (opacity 0/1), the Interactive row keeps its 16px gap, and there were no console errors.

## 2026-11-11 - Breathing room between the water style and Interactive

**Asked for:** add space between the Flux Lines dropdown and the Interactive row.

**newtab.css** - `.water-options > .water-toggle-row` gets `margin-top: 16px`, so only the Interactive row below the style select gains the gap.

**Checked** - inspected the rule; the master row above the options is unaffected.

## 2026-11-11 - Interactive help as a hover info icon

**Asked for:** give the Interactive row the same info icon and hover help as the master switch.

**newtab.html** - wrapped the Interactive label in a `.water-toggle-row` and replaced its help paragraph with a `.water-info` icon whose `title`/`aria-label` carry "The cursor pulls the lines towards it, and a click stirs them into a swirl."
**newtab.css** - generalized `.water-master-row` to `.water-toggle-row` for both rows, with the toggle labels' margins zeroed inside a row.

**Checked** - inspected the markup; both rows now share the same structure and icon.

## 2026-11-11 - Hide water options completely when the master switch is off

**Asked for:** the disabled water controls should be invisible (`opacity: 0`), not just dimmed.

**newtab.css** - `.water-settings.is-off .water-options` now uses `opacity: 0` instead of `0.4`, still with `pointer-events: none`. The space stays reserved so the panel does not jump.

**Checked** - inspected the rule; the disabled controls remain `disabled` and invisible.

## 2026-11-11 - Remove the redundant Water background label

**Asked for:** remove the "Water background" label sitting above the Flux Lines dropdown.

**newtab.html** - dropped the `<label for="waterStyle">` from `#waterOptions`; the section already has `aria-label="Water background"`, and the glide select supplies its own `aria-label`, so the control stays labelled for assistive tech.

**Checked** - inspected the markup; the label is gone and the select remains the first item in the options group.

## 2026-11-11 - Two-line water help tooltip

**Asked for:** break the hover help after "over your background." instead of letting it wrap mid-sentence.

**newtab.html** - the `.water-info` `title` now contains a newline (`&#10;`) between the two sentences, so the tooltip shows:
"Slow flowing lines of light over your background."
"They stop on battery saver, or when this tab is hidden."
The `aria-label` stays a single sentence for screen readers.

**Checked** - inspected the attribute; the two sentences are separated by a newline character.

## 2026-11-11 - Remove the "No background yet" card

**Asked for:** remove the empty-state card in the Background tab.

**newtab.html** - dropped the `#wallpaperEmpty` section ("No background yet" and its description).
**newtab.js** - removed the now-unused `wallpaperEmpty` lookup plus the `hasWallpaper` / `wallpaperEmpty.hidden` lines from `syncEmptyStates()`.

**Checked** - `node --check newtab.js`; no `wallpaperEmpty` references remain and the section tags still balance.

## 2026-11-11 - Water help as a hover info icon, round Interactive switch

**Asked for:** put an icon at the end of the "Moving water background" line that shows the water help text on hover, and make the Interactive checkbox round too.

**newtab.html** - the long water help paragraph is replaced by a `.water-info` info icon next to the master label; its `title` and `aria-label` carry "Slow flowing lines of light over your background. They stop on battery saver, or when this tab is hidden." The Interactive label gains `water-radio`.
**newtab.css** - added `.water-master-row` and `.water-info` (dimmed at rest, accent on hover/focus), and generalized the round radio styling from `.water-master input` to `.water-radio input` so both toggles are 50%-radius circles with an accent dot.

**Checked** - `node --check newtab.js`; in the browser the info icon exposes the help text via `title` and `aria-label`, both toggles compute to `border-radius: 50%` with `appearance: none`, and the on/off disabled state still works. No console errors.

## 2026-11-11 - Water master toggle on top, round switch, disabled options

**Asked for:** move "Moving water background" above the water style chooser, make it a round radio-style switch, and disable everything inside when it is off.

**newtab.html** - the master toggle now sits above the Water background style select and its help text, with the style, Interactive and Wave speed controls wrapped in `#waterOptions`.
**newtab.js** - `syncWaterOptions()` disables the native select, its glide-select trigger, Interactive and Wave speed, and toggles `.is-off` on the section. It runs on load, on toggle, when `turnOffWater()` fires, and again after `enhanceGlideSelect()` creates the trigger.
**newtab.css** - `.water-master input` renders as a 50%-radius radio with an accent dot when checked; `.water-settings.is-off .water-options` dims to 40% and blocks pointer events.

**Checked** - `node --check newtab.js`; in the browser, toggling off set `is-off`, disabled all four controls (native select, glide trigger, Interactive, speed) with opacity 0.4, and toggling on restored them. No console errors.

## 2026-11-11 - Cleaner settings close button

**Asked for:** replace the settings drawer's X with the supplied icon or drop its background.

**newtab.html** - the close button now uses the filled X path from the supplied SVG instead of the two stroked lines.
**newtab.css** - `.panel-close` loses its filled background and border (both transparent now); the accent border still appears on hover and the focus ring is unchanged.

**Checked** - inspected the markup and CSS; no JavaScript involved.

## 2026-11-11 - Liquid Chrome, Pixel Blast and Plasma frame rates

**Asked for:** measure the new backgrounds on a real new tab page and lower the internal resolution or raymarch steps if any lag.

Measured at a 1920x1080 viewport (AMD Radeon 610M, D3D11) by sampling `requestAnimationFrame` intervals for 1.6s per style:
- **Liquid Chrome** - 60 fps at a 2066x1162 backing (2.4e6 budget); left unchanged.
- **Pixel Blast** - 51 fps at 2066x1162; halved the pixel budget to 1.2e6 (backing 1461x822), now 60 fps.
- **Plasma** - 31 fps at 1265x712 with a 60-step raymarch; reduced the budget to 0.45e6 (backing 894x503) and the raymarch to 32 steps, now 60 fps.

**newtab.js** - `drawPixelBlast` budget 2.4e6 -> 1.2e6; `drawPlasma` budget 0.9e6 -> 0.45e6 and its loop 60 -> 32 iterations.

**Checked** - `node --check newtab.js`; re-ran the rAF sampling after each change and read pixels back to confirm every style still renders.

## 2026-11-11 - Liquid Chrome, Pixel Blast and Plasma backgrounds

**Asked for:** add more animated water backgrounds.

**newtab.html** - three new options in the Water background select: Liquid Chrome, Pixel Blast, Plasma.
**newtab.js** - ported the three React Bits-style components to the existing vanilla WebGL2 water engines:
- **Liquid Chrome** - one fullscreen pass of the chrome wave/studio-reflection shader, tinted from the theme accent and nudged by pointer parallax.
- **Pixel Blast** - a dithered pixel field generated in one pass (the component's cell-feedback pass is dropped), using the accent colours with edge fade and twinkle.
- **Plasma** - the volume raymarch and composite merged into a single pass so no half-float render target is needed, with pointer heat and orbit sway.

All three share the `#waterLayer` context, follow the Wave speed slider, and are disposed by `applyWaterStyle()` when another style is chosen.

**Checked** - `node --check newtab.js`; loaded over localhost in the browser, each engine compiled with no shader errors and rendered non-zero pixels (Liquid Chrome full alpha, Pixel Blast sparse pixels, Plasma visible bands). No console errors beyond the expected missing-favicon 404.

## 2026-11-11 - Set photo or video button and water settings in Background

**Asked for:** swap the "+" in the upload button for the image icon, rename the button to "Set photo or video", and move the water background controls into the Background tab.

**newtab.html** - the upload button now carries the image-plus SVG (`.upload-icon`) and the label "Set photo or video"; the water controls (style, moving toggle, interactive toggle, wave speed) moved out of the Settings tab into a `.water-settings` section under the wallpaper list in the Background tab.
**newtab.js** - `syncEmptyStates()` always labels the button "Set photo or video" instead of switching between Add/Replace.
**newtab.css** - replaced the old `+` span rule with `.upload-icon` sizing/colour, and added `.water-settings` spacing plus label styling so the moved block keeps its look.

**Checked** - `node --check newtab.js`; confirmed the water controls appear once, inside the Background tab, and the Settings tab no longer contains them.

## 2026-11-11 - Simpler widget names

**Asked for:** rename some widgets to simpler names (e.g. "Favorites folder" to something simpler).

**newtab.js** - `WIDGET_TYPES` labels/defaultNames: "Favorites folder" -> "Favorites", "Favorites folder V2" -> "Favorites list", "Search bar" -> "Search", "Pomodoro timer" -> "Timer", "Pomodoro timer V2" -> "Timer (dark)".
**newtab.html** - matching option labels in the "Add widget" picker.
**README.md** - widget list updated to the new names.

**Checked** - `node --check newtab.js`; picker labels and help text reviewed for consistency. Existing widgets keep their saved names.

## 2026-11-11 - Notes tabs are keyboard accessible

**Asked for:** the Notes widget's tab strip should work from the keyboard and use proper tab roles.

**newtab.js**
- The strip is a real tablist now: it has an `aria-label`, every tab has an `id`, `aria-controls` pointing at the note panel and a roving `tabIndex` (selected tab 0, the others -1). The textarea sits in a `role="tabpanel"` container whose `aria-labelledby` follows the selected tab.
- Arrow Left/Right move the selection (wrapping at the ends), Home and End jump to the first and last note; selecting a tab activates it and moves focus to that tab. A mouse click still switches the note and puts the caret in the textarea.
- Switching notes goes through one `activate()` helper, so the click and keyboard paths flush the pending save and reset the delete confirmation the same way.

**newtab.css** - `.notes-panel` keeps the textarea filling the card now that it sits in the tabpanel; `.notes-tab:focus-visible` draws the accent focus ring.

**Checked** - `node --check newtab.js`; served over localhost, a Notes widget with two notes reported `role="tablist"`, two tabs with matching `aria-controls`, `aria-selected`/`tabIndex` moving `[true,false]`/`[0,-1]` to `[false,true]`/`[-1,0]` on ArrowRight, wrapping from the last tab to the first on the next ArrowRight, Home returning to the first note, the panel's `aria-labelledby` following the selected tab, and a click selecting the second note and focusing the textarea (`value` "Second note"). No console errors beyond the expected missing favicon.

## 2026-11-11 - Bug sweep: timer options, font sync and restore

**newtab.js only**

- **Toggling Sound or Notifications reset a paused Pomodoro.** `timerApplyOptions()` (Timer V2) and the Timer V1 editor both rewrote `state.left` to the full duration on every option change. They now compare the current mode's duration before and after and only reset the countdown when it actually changed.
- **Cross-tab font changes bound duplicate listeners.** The `storage` handler called `initFontSettings()`, which attached another `change` handler to the select and the file input each time. The state refresh moved to `syncFontSettings()`; `initFontSettings()` binds the listeners once (`dataset.fontReady`) and re-syncs after that.
- **`migrateOldLavender()` ran on every load**, so re-picking the old Lavender palette was moved back to Stone on each new tab. It now runs once, guarded by `tabby-migrate-lavender-v1`, like the Stone migration.
- **Restored widgets came back purple.** `sanitizeWidgets()` used the removed `#2a2439` fallback and also overrode Timer V2's dark card. The fallback is the live theme surface, with `#050505` kept for `timer-v3`.
- **A backup restore could report a full disk even when it was replacing a similar-size wallpaper or font.** The preflight now subtracts the size of the files being replaced.
- **A Favorites widget missing its `shortcuts` array crashed the editor** when a slot was written. The editor and the shortcut dialog now create the array first.
- **Dropping a non-photo/video left the drop window open** and the drag-depth counter stuck. The drop handler closes the window before validating the file.
- **Smaller fixes:** `refreshWidgetCard()` re-runs the overlap pass after replacing a card; the storage handler uses a declared `widgetsTabButton` instead of the id-based global; a non-numeric saved opacity falls back to 85 instead of producing an invalid `color-mix()`.

**Checked** - `node --check newtab.js`; served over localhost, the page loaded through its whole init with no console errors (only the expected missing-favicon 404 and the GitHub "no release" 404); in the running page, `timerApplyOptions(widget, { sound: false })` kept a paused 600s countdown at 600 while `{ focus: 30 }` reset it to 1800, `sanitizeWidgets()` gave `#34322e` (the Stone surface) for a clock and `#050505` for `timer-v3`, and the font setup ran through the new `syncFontSettings()` path. The drop-window close, the shortcut-array guard, the one-time migration flag and the backup space preflight were verified by reading the changed paths, not by driving the extension.

## 2026-11-11 - A wallpaper turns the water background off

**Asked for:** uploading a wallpaper should switch the moving water background off.

**newtab.js**
- `turnOffWater()` stops the water: `water.on = false`, unchecks `#waterToggle`, saves `tabby-water-background` as `'0'` and calls `pumpWater()`, which hides the canvas and drops the animation frame.
- The wallpaper upload handler calls it right after `saveBackground()` / `showBackground()`, so "Choose a file" and dropping a file on the page both do it.

**Checked** - in the browser, before the upload `water.on` was true with the switch on; after it `on` was false, the switch off, storage `'0'`, the canvas hidden, no animation frame left, the wallpaper applied and the success toast shown.

## 2026-11-11 - Settings tabs line up across the strip

**Asked for:** Background on the left, Widgets in the centre, Settings at the right end where the rule stops.

**newtab.css** - `.panel-tabs` is a grid now: `grid-template-columns: 1fr auto 1fr`, the first tab `justify-self: start` and the last `justify-self: end`, so the middle tab sits in the exact centre of the strip.

**Checked** - measured in the browser: strip 949-1239 px (centre 1094), Widgets centred at 1094, Background flush at 949, Settings flush at 1239.

## 2026-11-11 - SVG icons moved into icons/

**Asked for:** keep every icon inside the `icons` folder instead of loose in the project root.

**Files** - `tabby-icon.svg`, `move-diagonal.svg`, `wallpaper-sound-on.svg` and `wallpaper-sound-off.svg` now sit in `icons/`, next to the existing `icon16/32/48/128.png`.
- `newtab.html`: the brand mark and the move-mode button point at `icons/...`.
- `newtab.js`: `WALLPAPER_SOUND_ON_ICON` and `WALLPAPER_SOUND_OFF_ICON` use `icons/...`.

**Checked** - `node --check newtab.js`; all four icons answer 200 and the two page images decode at 150x150 and 24x24.

## 2026-11-11 - Widgets stay where you drop them

**Problem:** a widget jumped back to its old spot after dragging. Two causes, both in `newtab.js`:

- `startWidgetDrag()` measured the card while the stylesheet's `translate(-50%, -50%)` was still applied, so the pointer offset was half a card out and the drop landed where the pointer never was. It now clears that transform first, freezing the card at its measured rect.
- `saveWidgetGeometry()` read the position from `getBoundingClientRect()`, which can still report the pre-drag box, so the old position was written back and the next render — including the one when you leave move mode — put the widget back where it started. It now reads the inline `left`/`top` (and `width`/`height` after a resize) and only falls back to the rect.

**Checked** — `node --check newtab.js`; in the browser a 60 px drag saved `y` 0.616 and re-applying the stored position left the card exactly at the dropped spot, and a drag past the right edge clamped to the edge instead of overhanging it.

## 2026-11-11 - Notifications

**Asked for:** four kinds of notification — a success note after uploading a wallpaper, font or backup (3 s), an error note (3 s), a news note when a newer version is on GitHub (10 s), and a support note for guns.lol/asadjon (15 s) shown the first time the browser is opened, not on every new tab.

**`manifest.json`** — `storage` permission for `chrome.storage.session`; `https://api.github.com` and `https://raw.githubusercontent.com` added to `connect-src` so the update check is not blocked by the extension CSP.

**`newtab.html`** — `#toastStack` live region (`aria-live="polite"`), placed with the rest of the page markup.

**`newtab.css`** — toast cards: theme surface, 3 px coloured edge, icon tile, title and message, close button, optional action button; they slide in and out, with no transition under reduced motion.

**`newtab.js`**
- `notify({ type, title, message, duration, action })` renders a toast, keeps at most three, auto-dismisses and takes one action button; links open through `chrome.tabs.create` with a `window.open` fallback.
- Success notes: wallpaper set, font applied, backup saved, backup restored.
- Error notes: `showNotice()` now raises an error toast instead of the old bottom bar, and the font upload, backup export and backup restore failures each raise one too.
- `checkForUpdate()` reads the latest release of `asadjon-dev/tabby`; the repo has no releases or tags yet, so it falls back to the `version` in the repo's own `manifest.json`. The answer is cached for six hours and the update is offered for ten seconds.
- `offerSupport()` shows the support note for fifteen seconds once per browser session through `chrome.storage.session`, with an eight hour localStorage fallback.

**Checked** — `node --check newtab.js`; in the browser all four types render with the right icon and edge colour at 3 s / 3 s / 10 s / 15 s, the close and action buttons are present, success and error toasts disappear on their own after three seconds, the support note appears once and not again on a second call, the update check falls back to the repo manifest when there is no release ("Version 1.6.0 is available. You are on 1.5.3."), reuses its six hour cache, and stays silent when the versions match.

## 2026-11-11 - Slider style and the drop window

**Task:** Wave speed should use the Board UI slider look (filled track, dot thumb, value bubble), and the drop window should close once a file is picked in the explorer.

**newtab.js**
- `enhanceRangeInput()` wraps every `input[type="range"]` in a `.range-field`, writes `--range-fill` for the filled part of the track and puts a `.range-bubble` over the thumb with the value at the step's precision; it repaints on `input` and `change`.
- Drop window: `dragenter` (files only, with a depth counter) opens `#dropWindow`; `dragleave`, `dragend` and Escape close it, and the file input's `change` handler now calls `closeDropWindow()` before it reads the file, so choosing one in the explorer dismisses the window. Its button opens the same explorer.

**newtab.html** - the `#dropWindow` overlay with its card and "Choose a file" button, just before the wallpaper input.

**newtab.css** - slider: 6px accent-filled track, 20px white thumb holding an accent dot, hover and drag scale, accent focus ring, and a bubble with a 45 degree tail that fades in on hover, focus or drag; the Wave speed row reserves 36px above itself so the bubble sits in that band instead of on the paragraph above. Drop window: dashed accent frame over the panel colour with a centred card.

**Checked in a browser** (localhost): the input is wrapped, the track reads 13.8% filled at 0.25 and 48.3% at 0.75, with the bubble, the inline readout and `water.speed` all following. A synthetic `dragenter` with a file opens the window (`display: grid`), `dragleave` closes it, and dispatching `change` after setting a picked file closes it again. Hover and `:focus-within` cannot be triggered in a hidden preview tab, so the bubble's fade-in was checked by forcing its opacity for the screenshot.

## 2026-11-11 - Settings tabs use the underline style

**Task:** The settings panel's three tabs should read as underline tabs (Board UI's tabs), not as a segmented track.

**newtab.css** - `.panel-tabs` is now a plain flex strip sitting on a 1px `--tabby-line` baseline with no track background. `.panel-tab` is a 13px regular label, 8px 10px padding, square corners, with a 2px transparent bottom border that turns accent on the selected tab; the selected label goes accent and semibold, hover tints it accent, and keyboard focus draws a 2px accent ring. Reduced motion drops the colour transition.

**newtab.js** - the sliding thumb is gone from the tabs: `enhanceSegmented()` now only runs on `.segmented` groups, where the thumb belongs. New `enhanceTabs()` keeps the strip a single tab stop and activates a tab as soon as an arrow, Home or End lands on it, the way React Aria's tab list does, re-syncing the roving tabindex when the selection changes.

**Checked in a browser** (localhost): strip is flex with a transparent background over a 1px baseline; the selected tab carries the accent text, weight 600 and a 2px accent underline; no `.segmented-thumb` is added to `.panel-tabs`; ArrowRight from the selected tab moves focus to the next tab, activates it and shows its panel; tabindex is one `0` and two `-1`, and follows the selection.

## 2026-11-11 - Segmented control with a sliding thumb

**Task:** The three settings tabs and the widget editor's option groups should be one segmented control: a track with a thumb that slides to the selected segment, not separate buttons with their own fills.

**newtab.js**
- `enhanceSegmented()` and `paintSegmented()` add a `.segmented-thumb` to `.panel-tabs` and to every `.segmented` group, measure the active item (`aria-selected`, `aria-pressed` or `.active`) and move the thumb with a translate.
- Repaints on click, on attribute changes, on resize, on scroll, on `transitionend` and two frames after enhancing - the panel is built while hidden, so without that the thumb kept the stale offsets it measured at zero size.
- Keyboard: arrows and Home/End move focus inside the group (Space or Enter still picks the segment) and the group is a single tab stop through a roving `tabindex`.
- Runs once for the tabs, and a MutationObserver picks up groups the widget editor builds later.

**newtab.css**
- Tabs and widget groups now share one track: 4px padding, 2px gap, 12px radius, button-coloured surface, 34px segments with a 7px radius.
- The selected segment is a sliding accent thumb with a soft shadow and semibold accent-ink text; the old per-button accent fill and hover tint are gone. Reduced motion turns the slide off.

**Checked in a browser** (localhost): the thumb is absolute, 7px radius, filled with the root accent, and lands exactly on the active tab (120,117 92x34) the first time the panel opens; picking Widgets moves it to 214,117 where it stays aligned within 1.5px. ArrowRight moves focus to the next tab and the group has one tab stop ([-1, 0, -1]). This browser reports reduced motion, so the 200ms slide was not seen animating.

## 2026-11-11 - Third-party notices

**Task:** Credit every project the extension borrows from.

**THIRD_PARTY_NOTICES.md** - now lists three sources instead of one: REICON (reicon.dev, icons, MIT licence text kept verbatim), Board UI (boardui.com, the colour picker and segmented control designs, reimplemented in plain HTML/CSS/JS with no package code bundled) and React Bits (reactbits.dev, the four water backgrounds, ported to plain WebGL2 so no React or three.js ships). The README licence line now names all three next to the link to this file.

## 2026-11-11 - Color picker rebuilt

**Task:** Every colour control should open a picker that feels like a real one: choose by eye, by hex, or from presets, instead of the cramped native-style popover.

**newtab.js**
- `enhanceColorInput()` now builds a 248px popover: a rounded 3:2 saturation/brightness field, a horizontal hue rail, a hex row and eight presets, in theme colours.
- Thumbs are white-ringed pills filled with the colour under them; the field re-tints as the hue moves, and the presets mark the one in use.
- The hex field takes any CSS colour through the new `cssColorToHex()` (`#abc`, `rgb(...)`, `rebeccapurple`); half-typed values no longer commit, and Enter or blur normalises the text to `#RRGGBB` while keeping focus.
- Keyboard: arrows nudge the field (Shift is a bigger step, 10x), the hue rail takes arrows and Shift (20 degrees). Both expose `aria-valuenow`.
- The popover measures itself after building instead of assuming 230px, so it flips above the button near the bottom of the window and stays inside it.

**newtab.css** - the picker block rewritten: 18px popover radius on the theme background, inset hairline rings, 12px hue pill, 16px field thumb (14px), 34px monospace hex field on a tertiary surface, 8-column preset grid with hover scale and a white selected ring.

**Checked in a browser** (localhost, real page): popover measures 248x272 at 18px radius, field is 3:2 with a 14px thumb and a 12px hue pill, opens 8px under its button at (133,385) and stays in the viewport; 8 presets with the active one ringed; clicking a preset writes `#ef4444` to the hidden input and the trigger; typing `#22c55e` commits live, `notacolor` is ignored, `rebeccapurple` becomes `#663399`; arrow and Shift+arrow on the field change the value. Not exercised by hand: dragging with a real pointer, since the preview tab stays hidden.

## 2026-11-11 - Four water backgrounds to pick from

**Task:** Settings should offer a choice of water backgrounds instead of one fixed animation: Flux Lines, Liquid Ether, Color Bends and Soft Aura.

**newtab.html** - a `waterStyle` dropdown (glide select) with those four names, just above the Moving water background switch.

**newtab.js**
- `drawWater()` is now a dispatcher; the old sine-and-band drawing became `drawFlux()` and is otherwise untouched.
- Liquid Ether: the fluid sim from the component (splat, divergence, 20 pressure steps, gradient subtract, advect) on a grid capped at 80k cells and a 2M pixel budget. The cursor paints strokes, clicks push a puff, and an auto-demo keeps it moving when nothing is happening. Its speed scale is normalised to the component's 600px box so the fluid is as bright on a big screen as in the original demo.
- Color Bends: the shader from the component as a single fullscreen pass, bands rotated 90 degrees, intensity eased from 1.5 to 1 so one theme colour does not blow the bands out to white.
- Soft Aura: the three-octave perlin bands from the component, with its two second intro, cursor bend, four click pulses, and the light-theme branch picked from the theme background colour.
- All four share the one `#waterLayer` WebGL2 context, take their colours from `waterColors()` so they follow the theme, and obey the Wave speed slider (Liquid Ether and Soft Aura scale it to their own pace). Each one binds the default framebuffer at the end of its draw, and `applyWaterStyle()` disposes the other engines.
- The choice is remembered in `tabby-water-style`; Flux Lines stays the default for anyone who never picks.

- Flux Lines now carries the component's light-mode output as well: on a light theme it lays down ink instead of glow (`uLight` / `uOpaque`), chosen from the theme background by the new `waterLightTheme()`, which Soft Aura also uses.

**Checked in a browser** (served over localhost): switching through the dropdown compiles and draws all four with no console or GL errors - lit pixels out of 483k: Flux Lines 31k, Liquid Ether 376k, Color Bends 302k, Soft Aura 50k at full alpha - the glide select shows "Soft Aura", the choice survives a reload, a queued click adds one pulse that fades after 2.6s, and switching back and forth re-initialises each engine cleanly.

- The privacy lock's padlock is now the eye-with-slash icon, filled with `currentColor` so it follows the theme like the gear next to it.

## 2026-11-10 - Motion pass: rolling digits, celebration, skeleton, water, haptics, privacy lock

**Task:** Bring the motion and detail list into the extension: rolling numbers, one big celebration, a skeleton instead of a spinner, moving water, haptics, press feedback, a privacy lock, no white flash.

**newtab.js**
- `paintRollingText()` gives every digit its own slot and slides a changed digit out while the new one slides in (0.2s). Used by the clock, both timers and the weather temperature. Unchanged characters, like the colon, stay put.
- `celebrate()` fires when a focus session ends: a 1.6s confetti burst in the theme colours, a small scale pop on the card, and a success buzz.
- `haptic()` wraps `navigator.vibrate` (soft tap on a widget reorder, success on a finished session), and does nothing on desktops or with Reduce Motion on.
- The weather widget shows pulsing skeleton blocks while it loads instead of a line of text.
- Moving water: a canvas of layered sines drawn at about 30 frames a second, using the accent colours. It stops when the tab is hidden, with Reduce Motion on, on battery saver (via the Battery Status API, at 20% and unplugged) or when switched off.
- Privacy lock button: one tap blurs every widget body and stops clicks reaching them; another tap brings them back.

**newtab.html** - water canvas, the Moving water background switch in Settings, the lock button next to the gear, and an inline page background so a new tab never flashes white.

**newtab.css** - rolling digit, celebration, skeleton, water layer, water switch, press feedback (`scale: 0.97` on active, so existing transforms are untouched) and privacy-lock styles, all with a `prefers-reduced-motion` opt-out.

**Checked in a browser** (served over localhost): page loads with no console errors, Stone path is the selected theme, the workspace and Settings panel keep working at 200% text with no sideways overflow, rolling slots fill for the clock and timer and animate when Reduce Motion is off, a finished session creates then removes the confetti and advances the mode, the privacy lock blurs all three widget types, and the water layer stays paused while the tab is hidden and draws when allowed. The live water animation and the vibration itself could not be exercised in a hidden/desktop tab.

- The arrow in the color theme picker, and in every other dropdown, is now the chevron icon instead of a text `⌄`; it turns over when the list is open. One change in the shared `glide-select` component covers them all.

- The picked-theme tick in the dropdown is now the check SVG (16px, accent colour) instead of a text `✓`. The `×` next to it is still the delete control.

## 2026-11-10 - Empty first launch, widget colours follow the theme

**Task:** Nothing should be waiting on the canvas on a fresh install, and a widget you add should start in the colour of the theme you are using rather than a fixed purple.

**newtab.js**
- `loadWidgets()` no longer seeds `favorites-default` on first run: a new install starts with an empty canvas. Shortcuts saved by an older version are still carried over into a Favorites widget, since that is real data.
- New `themeSurfaceColor()` reads `--tabby-button-bg` from the live theme and returns it as a hex string. Used when a widget is created, and as the fallback for widgets that have no saved colour (`#2a2439` purple is gone). Timer V2 keeps its own near-black background.

**Checked in a browser:** with storage empty, `loadWidgets()` returns `[]`, the layer has no cards, and nothing is written except an empty array. Adding a Clock saves `backgroundColor: "#34322e"` in Stone path and renders it as `color-mix(in srgb, #34322e 35%, transparent)`.

## 2026-11-10 - New widget defaults, backup file name, no overlapping widgets

**Task:** A new widget should start at 30% opacity with 30% blur, backups should be named `Backup_day_month_year.tabby`, and two widgets must not sit on top of each other when the window is narrow.

**newtab.js**
- New widgets are created with `{ opacity: 30, blur: 30 }` on top of the theme background colour. Timer V2 keeps its `#050505` surface.
- Backups download as `Backup_10_11_2026.tabby` (day, month, year, zero padded) instead of `tabby-backup-2026-11-10.json`. Restoring is unchanged: the reader checks the file's contents, not its name, so older backups still open.
- `resolveWidgetOverlaps()` runs after every render and window resize. Widgets are placed by a fraction of the free space, so a packed window could put two on top of each other; the pass walks them in order and slides any that collide into the nearest free space (left, below, above or right of the one it hit, then the bottom/right edge), keeping a 12px gap and staying inside the window. It only changes the on-screen position: the saved fraction is untouched, so widening the window again restores the user's arrangement. It also runs on a `requestAnimationFrame` so it measures after the position pass.

**Checked in a browser:** a new Favorites widget saves `backgroundColor: "#34322e"`, `opacity: 30`, `blur: 30` and renders `color-mix(in srgb, #34322e 30%, transparent)` with `blur(9.6px)`. The export path produces the file name `Backup_10_11_2026.tabby`. With two widgets at 640x520 they overlapped at first (177-395 x 71-267 and 207-425 x 100-297) and the pass moved the second to 177-395 x 279-475: no overlap, still inside the window; at 1600x900 the same nudge happens only when the stored fractions actually collide.

## 2026-11-10 - Corner buttons follow the theme

**Task:** The round corner buttons (move, privacy lock, settings) should take their background from the colour theme, the way widget cards do, instead of a fixed dark grey.

**newtab.css**
- `.move-mode-button` / `.settings-button` dropped `background: #191b20` for `color-mix(in srgb, var(--tabby-button-bg) 30%, transparent)` plus `backdrop-filter: blur(9.6px) saturate(1.2)` — the same recipe a new widget gets, so they read as part of the same surface.
- The later `#191b20` override and the two pressed states (`move-mode-button[aria-pressed]`, `privacy-button[aria-pressed]`) now mix the accent into the theme surface instead of a hardcoded grey.

**Checked in a browser:** with Stone path the settings button computes `color(srgb 0.204 0.196 0.18 / 0.3)` (that is `#34322e` at 30%) with `blur(9.6px) saturate(1.2)`; the lock button matches. Pointing `--tabby-button-bg` at `#2a2439` changes the rendered background immediately, so the swap really is theme-driven.

## 2026-11-10 - Water background replaced with the FluxLines shader

**Task:** Use the FluxLines (React Bits) effect as the moving water background.

**newtab.js**
- The plain 2D sine bands are gone. `drawWater()` now runs the FluxLines fragment shader on the same `#waterLayer` canvas through WebGL2, with the props from the request: three theme colours, `speed 0.5`, `scale 1.6`, `turbulence 1`, `fluidity 0.1`, `rimWidth 0.2`, `sharpness 2.5`, `shimmer 1.5`, `glow 2`, `lineWidth 1`, `flowDirection down` and the 1.8s intro.
- Colours are read from `--tabby-accent` / `--tabby-accent-light` once a second, so the lines follow the theme.
- The cursor is a magnet (`mouseRadius 0.35`, `mouseDampening 0.15`) and a click starts the swirl, as in the component.
- Everything that already governed the old water still applies: ~30fps, stops when the tab is hidden, with Reduce Motion on, on battery saver at 20% and unplugged, or when the switch is off. WebGL context loss resets the program and it rebuilds on the next frame.
- The render buffer is capped near 2.6 million pixels (and DPR 1.5), so a 4K monitor does not pay full price for a background.

**newtab.html** - the toggle's help text now says "Slow flowing lines of light over your background."

**Checked in a browser:** the WebGL2 context and program build (19 uniforms), a frame draws with no GL error, and sampled rows show 4-6 line crossings with peaks around 150-185 alpha. Forcing Reduce Motion stops the loop.

## 2026-11-10 - Flowing lines on by default

**Task:** Opening the page showed no lines, because the switch started off and nothing said so.

**newtab.js** - `water.on` is now true when nothing is saved yet (`savedWater === null`), and still respects an explicit off: once the switch is used, its stored value wins. So a fresh open shows the lines and turning them off sticks.

**Checked in a browser:** with the key removed and the page reloaded, `water.on` is true, the checkbox is ticked and the canvas is visible. Screenshot of the running effect is `water-check.png` in the project root.

## 2026-11-10 - Interactive switch, flat page background

**Task:** Make the cursor interaction an option instead of always-on, and remove the coloured haze behind the page.

**newtab.html** - new "Interactive" checkbox under "Moving water background", with the help line "The cursor pulls the lines towards it, and a click stirs them into a swirl."

**newtab.js** - `tabby-water-interactive` (on unless the user turns it off). The magnet, the click swirl and the pointer listeners all check it, and turning it off resets the magnet and any running swirl.

**newtab.css** - `.backdrop` no longer draws the accent-tinted radial gradient (`color-mix(accent 24%, button-bg)` at the bottom). With no wallpaper it showed as an olive haze over the whole page; it is now the flat theme background.

**Checked in a browser:** the checkbox exists, starts ticked, and toggling it writes `0`/`1` and flips `water.interactive`. `.backdrop` computes to `rgb(30, 29, 26)` with `background-image: none`.

## 2026-11-10 - Flowing lines: why nothing showed, and no more silent failures

**Task:** The installed extension drew no lines and the console said nothing, so the failure was invisible.

**newtab.js**
- `pumpWater()` used to draw nothing at all while paused. It now draws a single still frame (at full intro reveal) when the lines are on but Reduce Motion or battery saver pauses them, and still stops the loop.
- `waterInit()` reports instead of failing silently: no WebGL2 logs `[Tabby] Flowing lines: WebGL2 is unavailable…` and switches to a plain canvas-bands renderer so the switch still produces a background; a shader that fails to compile logs that it did.
- Init is attempted once (`water.initTried`), so a failing context is not rebuilt on every frame.
- At load, if the lines are on while Reduce Motion is enabled, it logs `[Tabby] Flowing lines are on, but Reduce Motion is enabled, so they stay still.`

**Checked in a browser:** a single still frame with `reveal = 1` paints 24,502 lit pixels on a 538x958 buffer with peak alpha 194, so the paused picture is visible.

## 2026-11-10 - Interactive switch actually does something

**Task:** Ticking or unticking "Interactive" changed nothing.

**Cause:** the magnet's reach went to the shader as `radius * pixelHeight / 100`, which is about 3 pixels. The shader measures `uMagnet.w` against the height (0.35 means 35% of the height), so the cursor's pull was confined to a dot a few pixels wide: invisible at any zoom.

**newtab.js** - pass `waterPointer.radius` (0.35) straight through, as the component does.

**Checked in a browser:** for the same frame, no cursor vs. cursor at the centre changes 176,992 pixels; a 33ms time step with no cursor changes 23,442. A click swirl changes 47,983. Before the fix the cursor effect was a handful of pixels.

## 2026-11-10 - Flowing lines ignore Reduce Motion

**Task:** Reduce Motion was pausing the background, which is why the extension showed no lines until the console said so.

**newtab.js** - the lines now run on the switch alone: `pumpWater()`, `tickWater()` and the click-swirl handler no longer consult `reduceMotion()`. Only the switch, a hidden tab and battery saver stop them. The console note about Reduce Motion is gone. Rolling digits, the celebration and haptics still respect Reduce Motion.

**newtab.html** - the help text drops "with Reduce Motion on".

**Checked in a browser:** with `matchMedia` forced to report Reduce Motion, `pumpWater()` still schedules the loop (`water.frame` is set) instead of pausing.

## 2026-11-10 - Flowing lines: clearer drift, lighter per second

**Task:** The lines looked frozen until the cursor touched them, and continuous movement costs GPU time.

**newtab.js**
- `uSpeed` 0.5 -> 1.15, so the drift is about 2.3x faster and reads as movement on its own. The cursor magnet is now an extra on top of the flow, not the only motion.
- Cheaper to run: ~22 frames a second instead of 30 (45ms step) and a render budget of about 1.6 million pixels with device pixel ratio capped at 1.25 (was 2.6M at 1.5). Same look, less per-frame work.

**Checked in a browser:** two frames 400ms apart differ across ~31,000 of 515,000 pixels (the moving line pixels), and the next 400ms differ by a similar amount, so the field keeps advancing rather than settling.

## 2026-11-10 - Flowing lines back on the component's own settings

**Task:** Try the original FluxLines settings rather than my tuned ones.

**newtab.js** - restored to exactly what the component does: `speed 0.5`, device pixel ratio capped at 2, and one draw per animation frame (the ~22fps and 30fps throttles and the 1.6M pixel budget are gone). Everything else was already the component's: scale 1.6, turbulence 1, fluidity 0.1, rimWidth 0.2, sharpness 2.5, shimmer 1.5, glow 2, lineWidth 1, flow down, intro 1.8s, magnet 0.35 at strength 1, click swirl. The only additions left are outside the effect: the hidden-tab pause, battery saver, the on/off switch and the Interactive toggle.

**Checked in a browser:** at speed 0.5 a full second of drift changes 32,117 of 515,404 pixels (6.2%), and the next second changes 31,211, so the field keeps moving at the reference rate.

## 2026-11-10 - Wave speed control

**Task:** The flow was too fast, and a fixed number is guesswork.

**newtab.html** - "Wave speed" range under the water options: 0.05 to 1.5 in 0.05 steps, with the value beside it.

**newtab.css** - `.water-speed` row matching the settings list, accent-coloured track, dim value readout.

**newtab.js** - `tabby-water-speed` (0.25 by default, half the component's 0.5). The slider writes the value straight into the `uSpeed` uniform, so the change is live and survives reloads.

**Checked in a browser:** with the slider at 0.25 the shader receives `0.25`; moving it to 0.90 and 0.10 changes the uniform to 0.9 and 0.1 and stores the value.

**Rollback:** originals are in `.backup-1.5.3/`.

## 2026-11-09 — v1.5.3: Cross-tab sync, desktop notifications, storage protection, cleanup

**Task:** Sync multi-tab state, add Pomodoro desktop notifications, protect video storage, and clean up dead CSS.

**manifest.json**
- Bumped version to `1.5.3`.
- Added `"unlimitedStorage"` permission to prevent large photo/video wallpapers in IndexedDB from being evicted by browser quota policies.

**newtab.js**
- Added cross-tab synchronization (`window.addEventListener('storage', ...)`): changes made to widgets, themes, colors, autohide, site icons, or volume in one tab now sync immediately across all open tabs without race conditions or overwriting.
- Added desktop notifications to Pomodoro timers (both V1 and dark card V3): asks for notification permission when enabled and triggers a desktop alert when focus or break sessions end.

**newtab.html**
- Version label updated to `v1.5.3`.

**newtab.css**
- Removed legacy unused CSS classes (`.theme-presets`, `.theme-studio`, `.folder-header`, etc.) and eliminated orphaned `--theme-*` custom properties.

## 2026-11-09 - Favorites rows save themselves, Stone path default, plain theme names

**Task:** Remove the numbers and the Save button from the favorites editor rows, default to Stone path, drop the emoji from theme names.

**newtab.js**
- `buildShortcutInputGroup(shortcut)` no longer builds the number cell; the row is `[ name | website ]`.
- Both per-row Save buttons are gone. `wireShortcutAutoSave()` writes a row 400 ms after typing stops (and on change/blur) once it has a name and a valid address, clears the shortcut when both fields are emptied, and reports a bad address on blur only. It saves with `persistWidgets()` + `refreshWidgetCard()`, so the panel is not rebuilt and the caret stays put.
- `BUILTIN_THEMES`: Stone path is first with tag `Default`; Lavender is a normal theme (`lavender`, "Soft lilac"). All nine names lost their emoji.
- Colour fallbacks are `#a5a58d` / `#34322e` / `#1e1d1a`; `migrateOldLavender()` targets the Stone entry.
- New `migrateDefaultThemeToStone()` runs once (`tabby-default-stone-v1`) and moves a tab still on the old out-of-the-box Lavender colours to Stone, so a Lavender choice made later is not overridden.

**newtab.html** - three colour-input defaults and `theme-color` use the Stone values.
**newtab.css** - `:root` accent/panel/button values are Stone; `.bookmark-editor-row` is now two columns; `.input-group-text` and `.bookmark-save` rules removed.

**Rollback:** originals are in `.backup-1.5.3/`.

## 2026-11-09 — Anti-slop pass on the whole UI

**Task:** Apply the same clean-up to the whole app, not only the editor window.

**newtab.css only (no JS change)**
- **No blur anywhere:** removed all 5 remaining `backdrop-filter: blur(...)` uses (settings panel, the two round floating buttons, the dialog scrim). Panel and buttons are solid colours now; the dialog scrim keeps its dark tint.
- **Font weights:** the file now uses only 400, 500 and 600. 30 declarations changed (300 to 400; 650, 700, 750, 800 to 600).
- **No small text:** 31 declarations at 9, 10, 10.5, 11 and 11.5px are now 12px.
- **Settings panel type scale:** body text, tab labels, buttons, labels and select values are 14px; section headings 14px; "No background yet" style headings 16px (override block at the end of the file). The brand title got line-height 1.2 and tracking -0.02em (was 1.05 and -0.04em).
- **Version label:** "v1.5.2" is plain 12px text instead of a bordered pill.
- **Flat surfaces:** removed decorative gradients on the favorites card, the shortcut avatar and the colour-theme card. The page background and the slider/hue controls keep theirs, since those are functional.
- **Spacing:** 60 padding/margin/gap values snapped to the 4px grid in panel, dialog and editor rules. Rules for widget cards (favorites, clock, timers, weather, notes, search, shortcuts) were deliberately skipped so their layouts stay as they were.

**Checked** in headless Chromium with the real extension page (chrome API stubbed): Background, Widgets and Settings tabs, the Edit Favorites window, and each widget type (favorites list, clock, search, both timers, weather message, notes). No script errors and no layout breakage seen. Weather data is blocked offline, so only its "choose a city" state was checked.

**Not changed:** widget-card spacing, the wallpaper default background, and the widget "Background blur" slider, which is a user feature, not interface chrome.

**Easy rollback:** the spacing, weights and sizes were changed by mechanical rules, so tell me if any screen looks off and I will fix that screen only.

## 2026-11-09 — Anti-slop pass on the widget editor window (Edit Favorites)

**Task:** Clean up the editor UI using the anti-slop, typography, spacing and colour-palette rules. Scope: only the widget editor window. The settings panel and the rest of the app were not touched.

**newtab.css only (no JS change)**
- **No frosted glass:** removed `backdrop-filter: blur(28px)` and the 90% see-through fill from `.widget-editor-slot`. It is now a solid `--tabby-ui-background` surface. The 1px border and soft shadow still separate it from the wallpaper.
- **Type:** weights 700/650/600 became 600 (headings) and 500 (buttons). Nothing under 12px: Save and "Add site" 10-11px became 14px, inputs 12px became 14px, labels 11px became 12px, title 16px became 18px (line-height 1.2).
- **Spacing:** snapped to the 8pt grid. Controls are 40px tall, row gap 8px, list margin 16px, header spacing 16px, panel side padding 24px, Appearance section margin 24px.
- **Row layout:** `minmax(0, 1fr) auto 32px`. The website field takes more space than the name field (`flex-grow: 1.6`), and the number cell is slimmer, so "youtube.com" fits at the narrowest panel width (340px).
- **Colour:** delete icon changed from pure `#ff0000` to the app's existing soft red `#ff6b81`. A rule `.bookmark-delete svg path { fill: currentColor }` makes the icon follow the button colour. The other buttons that use the same trash icon are unchanged.

**Checked:** rendered before/after screenshots of the editor at 340px panel width in headless Chromium, using a copy of the editor markup. I did not run the full extension.

**Found but NOT changed (outside the editor window), for a later pass**
- 6 uses of `backdrop-filter` (settings panel, round buttons, one overlay).
- Several gradients (accent buttons, a rainbow hue slider that is functional and should stay).
- Font weights up to 800 and sizes of 9-11.5px in other parts of the app.

## 2026-11-09 — Favorites editor rows use a Bootstrap-style input group

**Task:** Make each row in the "Edit Favorites" panel an `input-group` (number, name, website), like Bootstrap.

**Markup each row now produces**
```html
<div class="input-group">
  <span class="input-group-text">1</span>
  <input type="text" class="form-control" aria-label="Name">
  <input type="text" class="form-control" aria-label="Website, e.g. youtube.com">
</div>
```
The Save and Delete buttons stay next to the group, outside it.

**newtab.js**
- Added `buildShortcutInputGroup(index, shortcut)`. It builds the group and returns `{ group, nameInput, urlInput }`.
- `renderBookmarkEditor` (3x3 Favorites) and `renderExpandableBookmarkEditor` (Favorites V2) both use it now, so the markup lives in one place.
- Row is now `row.append(group, save, remove)`.
- The number no longer has a trailing dot ("1" instead of "1.").
- Inputs get `aria-label`s ("Name", "Website, e.g. youtube.com") and keep their placeholders.

**newtab.css**
- Added local `.input-group`, `.input-group-text` and `.form-control` rules. These copy the few Bootstrap behaviours needed (joined borders, rounded outer corners only, focus ring on top). The full Bootstrap library is NOT loaded, so no extra files, no license notice needed, and no clash with Tabby's own styles.
- `.bookmark-editor-row` grid changed to `minmax(0, 1fr) 38px 30px`, with the later override at `minmax(0, 1fr) 46px 32px`.
- Removed the old `.bookmark-number` and `.bookmark-editor-row input` rules, which are no longer used.

**To check after reloading**
- Both Favorites types: number, name, website look joined as one bar.
- Saving, deleting and "Add site" (V2) still work.
- Narrow editor window: inputs shrink without overflowing.
