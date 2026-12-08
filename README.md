# Keystage (Windows desktop app)

A music studio you play from your computer keyboard: 13 instruments, multitrack recording,
piano roll, effects, and export to WAV, MP3, MIDI, stems and one-shot samples.

## Install

* **Keystage-Setup-1.1.0.exe**: installs for your user only (no admin rights needed), adds
  Start-menu and desktop shortcuts, and makes `.ksproj` songs open in Keystage when double-clicked.
  Uninstall from *Settings → Apps*. Your songs and settings are kept.
* **Keystage-1.1.0-portable.exe**: runs without installing. Handy on a USB stick.

The app isn't code-signed, so Windows SmartScreen may say "Windows protected your PC".
Click **More info → Run anyway**. This happens once.

## Files and folders

* Songs save as `.ksproj` files wherever you choose (Ctrl+S, Ctrl+Shift+S for Save as).
* Exports go where you pick in the save dialog. Stems and multisamples go into a new
  sub-folder, and the folder opens when the export finishes.
* Your last session, presets, audio settings and export settings live in
  `%APPDATA%\Keystage`, so they come back each time you start the app.

## Building it yourself (on Windows)

Needs Node.js 20 or newer.

```
npm install
npm start          # run from source
npm run dist       # builds dist\Keystage-Setup-1.1.0.exe and the portable exe
```

The `build/installer.nsi` script is an alternative installer that `makensis` can compile on
Linux (`cd build && makensis -DVERSION=1.1.0 installer.nsi`) after
`npx electron-builder --win portable` has produced `dist/win-unpacked`.

## Project layout

* `main.js`: window, menus, file dialogs, close-without-saving prompt, file associations
* `preload.js`: the narrow, safe bridge between the page and the file system
* `app/`: the studio itself (audio engine, UI, encoders), bundled font and MP3 encoder
* `build/`: icons and the NSIS installer script
