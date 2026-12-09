# Keystage (Windows desktop app)

A music studio you play from your computer keyboard: over 30 sounds, multitrack recording,
piano roll, effects, a song-sketch generator, and export to WAV, MP3, MIDI, stems and one-shot samples.

* **Play live**: eight quick sounds on F2–F9, split or layer a second sound, and a backing band
  (drums, bass, keys) that follows the chords you play. Stage view (Ctrl+L) for performing.
* **Learn**: 28 lessons from finding middle C to improvising with the band. The keys to play light
  up; learn the notes at your own pace, then play them in time for up to three stars. You can also
  practise any track of your own songs.
* **Phone as an instrument**: Audio → Connect a phone shows a QR code. The phone opens a keyboard
  or drum pads in its browser and plays its own sound through the computer, over your Wi-Fi.

## Install

* **Keystage-Setup-1.2.0.exe**: installs for your user only (no admin rights needed), adds
  Start-menu and desktop shortcuts, and makes `.ksproj` songs open in Keystage when double-clicked.
  Uninstall from *Settings → Apps*. Your songs and settings are kept.
* **Keystage-1.2.0-portable.exe**: runs without installing. Handy on a USB stick.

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
npm run dist       # builds dist\Keystage-Setup-1.2.0.exe and the portable exe
```

The `build/installer.nsi` script is an alternative installer that `makensis` can compile on
Linux (`cd build && makensis -DVERSION=1.2.0 installer.nsi`) after
`npx electron-builder --win portable` has produced `dist/win-unpacked`.

## Project layout

* `main.js`: window, menus, file dialogs, close-without-saving prompt, file associations
* `preload.js`: the narrow, safe bridge between the page and the file system
* `app/`: the studio itself (audio engine, UI, encoders), bundled font and MP3 encoder
* `phone/`: the local server and the page a phone opens to play along (runs only while sharing;
  every address carries a secret that changes each time). `qrcode.js` is Kazuhiko Arase's QR code
  generator (MIT licence).
* `build/`: icons and the NSIS installer script
