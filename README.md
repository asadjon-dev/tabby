> I'm a student and can't pay the $5 Chrome Web Store fee, so Tabby isn't there yet. If you can help, please contact me: [guns.lol/asadjon](https://guns.lol/asadjon) or [My email](mailto:ochilovich09@gmail.com) 

# Tabby

A new tab page for Chrome, Edge, other Chromium browsers and Firefox. Put your own photo or video behind your tabs, and add widgets like a clock, notes and search.

## Features

- **Photo or video wallpaper**: pick a file or drag it onto the page
- **Widgets**: favorites, clock, search, notes, weather, timer
- **Color themes**: choose one, or create and name your own
- **Make it yours**: fonts, accent colors, and each widget's background and text color
- **Private**: everything stays in your browser, with no account and no tracking
- **Backup**: export your setup to a file and restore it anywhere

## Install

1. Download [tabby.zip](https://github.com/asadjon-dev/tabby/releases/latest/download/tabby.zip) from the [Releases page](https://github.com/asadjon-dev/tabby/releases) and unzip it
2. Open `chrome://extensions` (or `edge://extensions`)
3. Turn on **Developer mode**
4. Click **Load unpacked** and pick the folder that has `manifest.json`
5. Open a new tab

If the download link does not work yet, use the green **Code** button → **Download ZIP** on this page instead.

### Firefox

1. Download and unzip `tabby.zip` as above
2. Open `about:debugging#/runtime/this-firefox`
3. Click **Load Temporary Add-on** and pick `manifest.json` inside the folder
4. Open a new tab

A temporary add-on is removed when Firefox closes. For a permanent install, upload the zip to [addons.mozilla.org](https://addons.mozilla.org/developers/).

## Video guide

[![Watch the install guide](https://img.youtube.com/vi/HIBwMWksrTg/maxresdefault.jpg)](https://www.youtube.com/watch?v=HIBwMWksrTg)

## How to use

- Click the **gear** (bottom right) to open settings
- **Background tab**: add your photo or video
- **Widgets tab**: add, edit, show or hide widgets
- **Move icon** (bottom left): unlock to drag and resize widgets, then lock again

## Privacy

Tabby saves your data on your computer. Tabby sends data in only three cases: the Weather widget asks [Open-Meteo](https://open-meteo.com) for a forecast, Tabby asks GitHub if a newer version exists, and site icons come from DuckDuckGo (icons.duckduckgo.com) when "Show site icons" is on. See [PRIVACY.md](PRIVACY.md).

## Contributing

Issues and pull requests are welcome. There is no build step: edit the files, then press reload on `chrome://extensions`.

## License

MIT. See [LICENSE](LICENSE). Icons by REICON, component designs from Board UI and water backgrounds ported from React Bits; see [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
