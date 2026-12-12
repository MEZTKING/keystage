'use strict';
const { app, BrowserWindow, Menu, dialog, ipcMain, session, shell, protocol, net, screen } = require('electron');
const path = require('path');
const fs = require('fs');
const { pathToFileURL } = require('url');
const crypto = require('crypto');
const { spawn } = require('child_process');
const { createPhoneServer } = require('./phone/server.js');

// Keep audio timing steady when the window is in the background or minimised.
app.commandLine.appendSwitch('disable-renderer-backgrounding');
app.commandLine.appendSwitch('disable-background-timer-throttling');

// The page is served from app://keystage/ so that 'self' in its CSP means only the app's own files.
protocol.registerSchemesAsPrivileged([{ scheme: 'app', privileges: { standard: true, secure: true, supportFetchAPI: true } }]);
const APP_DIR = path.join(__dirname, 'app');
const APP_URL = 'app://keystage/index.html';

const MAX_READ = 64 * 1024 * 1024;      // largest MIDI file we will open
const MAX_SONG = 512 * 1024 * 1024;     // largest song file (recorded vocals are kept inside it)
const MAX_AUDIO = 300 * 1024 * 1024;    // largest audio file to learn a song from
const MAX_WRITE = 2 * 1024 * 1024 * 1024; // largest single export

let win = null;
let dirty = false;
let forceClose = false;
let pendingOpen = null;
let currentDoc = null;          // path of the song that is open; only main decides this
const openTokens = new Map();   // token -> path, for files sent to the page and not yet accepted
let tokenSeq = 1;

/* ---------- updates: GitHub releases -> download installer -> verify SHA-256 -> install on quit ---------- */
const RELEASES = 'https://github.com/MEZTKING/keystage/releases/latest';
const UPDATE_API = 'https://api.github.com/repos/MEZTKING/keystage/releases/latest';
const UPDATE_HOSTS = new Set(['api.github.com', 'github.com', 'objects.githubusercontent.com', 'release-assets.githubusercontent.com']);
const MAX_UPDATE = 400 * 1024 * 1024;
const isPortable = !!process.env.PORTABLE_EXECUTABLE_FILE;
let updating = false, pendingInstaller = null;
const verParts = v => String(v).replace(/^v/i, '').split(/[.+-]/).slice(0, 3).map(x => parseInt(x, 10) || 0);
function isNewer(a, b) { const x = verParts(a), y = verParts(b); for (let i = 0; i < 3; i++) if (x[i] !== y[i]) return x[i] > y[i]; return false; }
const notice = msg => { if (win && !win.isDestroyed()) win.webContents.send('notice', String(msg)); };
async function fetchOk(url, accept) {
  const u = new URL(url);
  if (u.protocol !== 'https:' || !UPDATE_HOSTS.has(u.hostname)) throw new Error('Refused an unexpected download address.');
  const r = await net.fetch(url, { headers: { Accept: accept || 'application/octet-stream', 'User-Agent': 'Keystage-Updater' }, redirect: 'follow' });
  const fu = new URL(r.url || url);
  if (fu.protocol !== 'https:' || !UPDATE_HOSTS.has(fu.hostname)) throw new Error('The download was redirected somewhere unexpected.');
  if (!r.ok) throw new Error(`GitHub answered ${r.status}.`);
  return r;
}
// The API allows 60 anonymous requests an hour per network address; on a busy shared network, fall back to
// the release page (github.com/.../releases/latest redirects to .../releases/tag/vX.Y.Z) and the standard file names.
async function latestRelease() {
  try { return await (await fetchOk(UPDATE_API, 'application/vnd.github+json')).json(); }
  catch (e) {
    const to = await new Promise((res, rej) => {
      const q = net.request({ url: RELEASES, redirect: 'manual' });
      const t = setTimeout(() => { q.abort(); rej(e); }, 15000);
      q.setHeader('User-Agent', 'Keystage-Updater');
      q.on('redirect', (code, method, url) => { clearTimeout(t); q.abort(); res(url); });
      q.on('response', r => { clearTimeout(t); r.on('data', () => {}); res(''); });
      q.on('error', () => { clearTimeout(t); rej(e); });
      q.end();
    });
    const loc = new URL(to || RELEASES, RELEASES);
    if (loc.protocol !== 'https:' || loc.hostname !== 'github.com') throw e;
    const m = loc.pathname.match(/^\/MEZTKING\/keystage\/releases\/tag\/(v?\d+\.\d+\.\d+)$/);
    if (!m) throw e;
    const base = `https://github.com/MEZTKING/keystage/releases/download/${m[1]}/`, v = m[1].replace(/^v/i, '');
    return { tag_name: m[1], body: '', assets: [`Keystage-Setup-${v}.exe`, 'SHA256SUMS.txt'].map(name => ({ name, browser_download_url: base + name })) };
  }
}
async function download(url, file, size) {
  const r = await fetchOk(url);
  const total = Number(r.headers.get('content-length')) || size || 0;
  if (total > MAX_UPDATE) throw new Error('The update is larger than expected.');
  const out = fs.createWriteStream(file);
  let got = 0, shown = -1;
  const rd = r.body.getReader();
  try {
    for (;;) {
      const { done, value } = await rd.read();
      if (done) break;
      got += value.length;
      if (got > MAX_UPDATE) throw new Error('The update is larger than expected.');
      if (!out.write(Buffer.from(value))) await new Promise(res => out.once('drain', res));
      if (total && win) {
        win.setProgressBar(got / total);
        const pc = Math.floor(got / total * 10) * 10;
        if (pc !== shown) { shown = pc; notice(`Downloading the update… ${pc}%`); }
      }
    }
  } finally {
    await new Promise(res => out.end(res));
    if (win) win.setProgressBar(-1);
  }
}
async function checkForUpdates(manual) {
  if (updating) { if (manual) notice('An update is already downloading.'); return; }
  if (pendingInstaller) { if (manual) dialog.showMessageBox(win, { type: 'info', message: 'An update is ready', detail: 'It installs when you close Keystage.' }); return; }
  prefs.lastUpdateCheck = Date.now(); savePrefs();
  let rel;
  try { rel = await latestRelease(); }
  catch (e) { if (manual) dialog.showMessageBox(win, { type: 'warning', message: 'Could not check for updates', detail: `${e.message}\n\nCheck your internet connection and try again.` }); return; }
  const latest = String(rel && rel.tag_name || '').replace(/^v/i, '');
  if (!/^\d+\.\d+\.\d+$/.test(latest) || !isNewer(latest, app.getVersion())) {
    if (manual) dialog.showMessageBox(win, { type: 'info', message: 'Keystage is up to date', detail: `You have version ${app.getVersion()}, the latest.` });
    return;
  }
  if (!manual && prefs.skipVersion === latest) return;
  if (!win) return;
  const assets = Array.isArray(rel.assets) ? rel.assets : [];
  const setup = assets.find(a => a && a.name === `Keystage-Setup-${latest}.exe`);
  const sums = assets.find(a => a && a.name === 'SHA256SUMS.txt');
  const canInstall = process.platform === 'win32' && app.isPackaged && !isPortable && setup && sums;
  const notes = String(rel.body || '').replace(/\r/g, '').replace(/\*\*|__|`/g, '').replace(/^#+\s*/gm, '').trim().slice(0, 700);
  const buttons = canInstall ? ['Install and restart', 'Release page', 'Later', 'Skip this version'] : ['Open download page', 'Later', 'Skip this version'];
  const why = isPortable ? '\n\nThis is the portable version: download the new portable exe and use it in place of this one.'
    : canInstall ? '\n\nKeystage will close (asking to save your song first if needed), install the update and open again.' : '';
  const { response } = await dialog.showMessageBox(win, { type: 'info', title: 'Update available', message: `Keystage ${latest} is available`, detail: `You have ${app.getVersion()}.${notes ? '\n\n' + notes : ''}${why}`, buttons, defaultId: 0, cancelId: buttons.indexOf('Later'), noLink: true });
  const pick = buttons[response];
  if (pick === 'Skip this version') { prefs.skipVersion = latest; savePrefs(); return; }
  if (pick === 'Release page' || pick === 'Open download page') { shell.openExternal(RELEASES); return; }
  if (pick !== 'Install and restart') return;
  updating = true;
  try {
    notice('Downloading the update…');
    const sumsText = await (await fetchOk(sums.browser_download_url)).text();
    const line = sumsText.split(/\r?\n/).map(l => l.trim().match(/^([a-f0-9]{64})\s+\*?(\S.*)$/i)).find(m => m && m[2] === setup.name);
    if (!line) throw new Error('The release has no checksum for its installer, so it was not installed.');
    const file = path.join(app.getPath('temp'), `Keystage-Setup-${latest}.exe`);
    await download(setup.browser_download_url, file, setup.size);
    const hash = crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex');
    if (hash !== line[1].toLowerCase()) { fs.rmSync(file, { force: true }); throw new Error('The download did not match its checksum, so it was not installed.'); }
    pendingInstaller = file;
    notice('Update downloaded. Closing to install it…');
    if (win) win.close(); // goes through the "save changes?" prompt; if the close is cancelled, it installs on the next quit
  } catch (e) {
    dialog.showMessageBox(win, { type: 'warning', message: 'The update could not be installed', detail: `${e.message}\n\nYou can download it from the release page instead.`, buttons: ['Open release page', 'Close'], defaultId: 0, cancelId: 1 })
      .then(r => { if (r.response === 0) shell.openExternal(RELEASES); });
  } finally { updating = false; }
}
app.on('will-quit', () => {
  if (!pendingInstaller || !fs.existsSync(pendingInstaller)) return;
  try { spawn(pendingInstaller, ['/S', '/RELAUNCH'], { detached: true, stdio: 'ignore' }).unref(); } catch { /* the file stays in temp; the user can run it */ }
});

/* ---------- prefs ---------- */
const userFile = n => path.join(app.getPath('userData'), n);
const readJ = n => { try { const v = JSON.parse(fs.readFileSync(userFile(n), 'utf8')); return v && typeof v === 'object' ? v : {}; } catch { return {}; } };
function writeJ(n, v) {
  const f = userFile(n), tmp = f + '.' + process.pid + '.tmp';
  try { fs.writeFileSync(tmp, JSON.stringify(v)); fs.renameSync(tmp, f); } catch { try { fs.unlinkSync(tmp); } catch { /* ignore */ } }
}
const rawPrefs = readJ('prefs.json');
const prefs = {
  lastDir: typeof rawPrefs.lastDir === 'string' ? rawPrefs.lastDir : null,
  recent: Array.isArray(rawPrefs.recent) ? rawPrefs.recent.filter(x => typeof x === 'string').slice(0, 10) : [],
  currentDoc: typeof rawPrefs.currentDoc === 'string' ? rawPrefs.currentDoc : null,
  autoUpdate: rawPrefs.autoUpdate !== false,
  lastUpdateCheck: Number.isFinite(rawPrefs.lastUpdateCheck) ? rawPrefs.lastUpdateCheck : 0,
  skipVersion: typeof rawPrefs.skipVersion === 'string' && /^\d+\.\d+\.\d+$/.test(rawPrefs.skipVersion) ? rawPrefs.skipVersion : null
};
currentDoc = prefs.currentDoc && fs.existsSync(prefs.currentDoc) ? prefs.currentDoc : null;
const savePrefs = () => { prefs.currentDoc = currentDoc; writeJ('prefs.json', prefs); };
const startDir = () => (prefs.lastDir && fs.existsSync(prefs.lastDir)) ? prefs.lastDir : app.getPath('documents');
const rememberDir = p => { prefs.lastDir = path.dirname(p); savePrefs(); };

const RESERVED = /^(con|prn|aux|nul|com[0-9]|lpt[0-9])(\..*)?$/i;
function cleanName(s) {
  let n = String(s || 'untitled').replace(/[\\/:*?"<>|\x00-\x1f]+/g, '-').replace(/[. ]+$/g, '').trim().slice(0, 120);
  if (!n || n === '.' || n === '..') n = 'untitled';
  if (RESERVED.test(n)) n = '_' + n;
  return n;
}

const isProject = f => /\.(ksproj|json)$/i.test(f);
const isMidi = f => /\.(mid|midi|musicxml|mxl)$/i.test(f);
function fileArg(argv, cwd) {
  for (const a of argv.slice(1)) {
    if (a.startsWith('-') || !(isProject(a) || isMidi(a))) continue;
    const p = path.resolve(cwd || process.cwd(), a);
    if (fs.existsSync(p)) return p;
  }
  return null;
}
function readLimited(p, max = MAX_READ) {
  const st = fs.statSync(p);
  if (st.size > max) throw new Error('This file is too large to open (' + Math.round(st.size / 1048576) + ' MB).');
  return fs.readFileSync(p);
}

function addRecent(p) {
  prefs.recent = [p, ...prefs.recent.filter(x => x !== p)].slice(0, 10);
  savePrefs();
  app.addRecentDocument(p);
  buildMenu();
}
function issueToken(p) { const t = 'd' + (tokenSeq++); openTokens.set(t, p); return t; }

// Send a file to the page. The page asks about unsaved changes and confirms with accept-open.
function openPath(p) {
  if (!win) { pendingOpen = p; return; }
  try {
    const b = readLimited(p, isMidi(p) ? MAX_READ : MAX_SONG);
    if (isMidi(p)) win.webContents.send('import-midi', { name: path.basename(p), data: b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength) });
    else win.webContents.send('open-file', { token: issueToken(p), name: path.basename(p), text: b.toString('utf8') });
  } catch (e) {
    dialog.showErrorBox('Could not open file', `${p}\n\n${e.message}`);
    prefs.recent = prefs.recent.filter(x => x !== p); savePrefs(); buildMenu();
  }
}

/* ---------- menu ---------- */
const send = cmd => () => { if (win) win.webContents.send('menu', cmd); };
// Shortcuts are handled inside the page (so they never fight with text fields); the menu only shows them.
const item = (label, cmd, accelerator) => ({ label, click: send(cmd), accelerator, registerAccelerator: false });

function buildMenu() {
  const recent = prefs.recent.length
    ? [...prefs.recent.map(p => ({ label: p.replace(/&/g, '&&'), click: () => openRecent(p) })), { type: 'separator' }, { label: 'Clear recent', click: () => { prefs.recent = []; savePrefs(); app.clearRecentDocuments(); buildMenu(); } }]
    : [{ label: 'No recent songs', enabled: false }];
  const view = [item('Stage view', 'stage', 'CmdOrCtrl+L'), item('Sheet music', 'sheet', 'CmdOrCtrl+Shift+M'), item('Song sheet (chords and lyrics)', 'songsheet'), item('Mixer', 'mixer', 'CmdOrCtrl+M'), item('Falling notes', 'fall'), item('Guitar tab and chords', 'guitar', 'CmdOrCtrl+Shift+G'), item('Tuner', 'tuner'), { type: 'separator' }, item('Find a command…', 'palette', 'CmdOrCtrl+K'), { type: 'separator' }, { role: 'zoomIn' }, { role: 'zoomOut' }, { role: 'resetZoom' }, { type: 'separator' }, { role: 'togglefullscreen' }];
  if (!app.isPackaged) view.push({ type: 'separator' }, { role: 'toggleDevTools' });
  const tpl = [
    { label: '&File', submenu: [
      item('New song', 'new', 'CmdOrCtrl+N'),
      item('Example songs…', 'examples'),
      item('New song from a template…', 'templates'),
      item('Open…', 'open', 'CmdOrCtrl+O'),
      { label: 'Open recent', submenu: recent },
      { type: 'separator' },
      item('Save', 'save', 'CmdOrCtrl+S'),
      item('Save as…', 'saveas', 'CmdOrCtrl+Shift+S'),
      { type: 'separator' },
      item('Import MIDI file…', 'importmidi', 'CmdOrCtrl+I'),
      item('Import MusicXML score…', 'importxml'),
      item('Learn a song from audio…', 'learnsong', 'CmdOrCtrl+Shift+O'),
      { type: 'separator' },
      item('Export window…', 'export', 'CmdOrCtrl+E'),
      item('Export mix…', 'exportmix'),
      item('Export stems…', 'exportstems'),
      item('Export MIDI…', 'exportmidi'),
      item('Export MusicXML score…', 'exportxml'),
      item('Export one-shot sample…', 'exportsample'),
      item('Export a falling-notes video…', 'video'),
      { type: 'separator' },
      { label: 'Exit', role: 'quit' }
    ] },
    { label: '&Edit', submenu: [
      item('Undo', 'undo', 'CmdOrCtrl+Z'),
      item('Redo', 'redo', 'CmdOrCtrl+Shift+Z'),
      { type: 'separator' },
      item('Cut', 'cut', 'CmdOrCtrl+X'),
      item('Copy', 'copy', 'CmdOrCtrl+C'),
      item('Paste at playhead', 'paste', 'CmdOrCtrl+V'),
      { type: 'separator' },
      item('Select all notes in track', 'selectall', 'CmdOrCtrl+A'),
      item('Duplicate selected notes', 'duplicate', 'CmdOrCtrl+D'),
      item('Step input', 'step'),
      item('Quantize', 'quantize'),
      item('Humanize', 'humanize'),
      item('Move selection up a semitone', 'transup', 'CmdOrCtrl+Up'),
      item('Move selection down a semitone', 'transdown', 'CmdOrCtrl+Down'),
      item('Delete selected notes', 'delete', 'Delete'),
      { type: 'separator' },
      item('Insert an empty bar at the playhead', 'insertbar'),
      item('Repeat the looped bars (or the bar at the playhead)', 'dupbars'),
      item('Delete the looped bars (or the bar at the playhead)', 'delbars'),
      { label: 'Section at the playhead', submenu: [
        item('Repeat it', 'secdup'),
        item('Move it earlier', 'secup'),
        item('Move it later', 'secdown'),
        item('Delete it with its music', 'secdel')
      ] }
    ] },
    { label: '&Track', submenu: [
      item('Compose…', 'compose', 'CmdOrCtrl+G'),
      item('Add chords and a band to my tune…', 'harmonize', 'CmdOrCtrl+Shift+H'),
      item('Make a band from the chords…', 'bandchords'),
      item('Add track', 'addtrack'),
      item('Add vocal track', 'addvocal'),
      item('Duplicate track', 'duptrack'),
      item('Bounce track to audio', 'bounce'),
      { type: 'separator' },
      item('Import audio onto a track…', 'importaudio'),
      item('Lyrics…', 'lyrics'),
      item('Set the chord at the playhead…', 'chordset'),
      item('Type a chord chart…', 'chordchart'),
      item('Name the chords from the notes', 'namechords'),
      item('Split the recording into vocals, drums, bass and other…', 'stems'),
      item('Beat maker…', 'beat', 'CmdOrCtrl+Shift+B'),
      item('Sing along', 'sing', 'CmdOrCtrl+Shift+V'),
      { label: 'Practice mix', submenu: [
        item('Everything', 'prac-all'),
        item('Sing it yourself (no vocals)', 'prac-vocals'),
        item('No drums', 'prac-drums'),
        item('No bass', 'prac-bass'),
        item('No other instruments', 'prac-other'),
        item('Vocals only', 'prac-only')
      ] },
      { type: 'separator' },
      item('Move song up a semitone', 'keyup'),
      item('Move song down a semitone', 'keydown'),
      { type: 'separator' },
      item('Sound panel', 'tab-sound'),
      item('Effects panel', 'tab-fx'),
      item('Play options panel', 'tab-play')
    ] },
    { label: 'T&ransport', submenu: [
      item('Play / stop', 'play', 'Enter'),
      item('Record', 'record', 'Shift+Enter'),
      item('Back to start', 'home', 'Home'),
      { type: 'separator' },
      item('Metronome', 'metro'),
      item('Metronome settings…', 'metrosettings'),
      item('Count-in', 'countin'),
      item('Punch in/out', 'punch'),
      item('Capture what I just played', 'capture', 'CmdOrCtrl+Shift+R'),
      item('Loop', 'loop'),
      { label: 'Practice speed', submenu: [
        item('Slower', 'spd-down', 'Alt+Down'),
        item('Faster', 'spd-up', 'Alt+Up'),
        item('Normal speed', 'spd-1'),
        { type: 'separator' },
        item('Speed trainer…', 'spdtrain')
      ] },
      { type: 'separator' },
      item('Start / stop backing band', 'band', '`'),
      item('Drum fill', 'fill', 'Shift+`'),
      { type: 'separator' },
      item('All sound off', 'panic', 'Esc')
    ] },
    { label: '&Audio', submenu: [
      item('Audio and MIDI settings…', 'audio', 'CmdOrCtrl+,'),
      item('MIDI output and clock…', 'midiout'),
      item('Connect a phone…', 'phone'),
      item('All sound off', 'panic')
    ] },
    { label: '&View', submenu: view },
    { label: '&Help', submenu: [
      item('Start screen…', 'start'),
      item('Learn to play…', 'learn'),
      item('Ear training…', 'ear'),
      item('Read music trainer…', 'readmusic'),
      item('Chord and scale finder…', 'finder'),
      item('Keyboard shortcuts', 'help', 'F1'),
      { type: 'separator' },
      { label: 'Check for updates…', click: () => checkForUpdates(true) },
      { label: 'Check for updates automatically', type: 'checkbox', checked: prefs.autoUpdate, click: mi => { prefs.autoUpdate = mi.checked; savePrefs(); } },
      { type: 'separator' },
      { label: 'About Keystage', click: () => dialog.showMessageBox(win, { type: 'info', title: 'About Keystage', message: `Keystage ${app.getVersion()}`, detail: `A music studio you play from your computer keyboard.\n\nElectron ${process.versions.electron} · Chromium ${process.versions.chrome}\nSettings and presets: ${app.getPath('userData')}` }) }
    ] }
  ];
  Menu.setApplicationMenu(Menu.buildFromTemplate(tpl));
}

function openRecent(p) {
  if (!fs.existsSync(p)) {
    dialog.showMessageBox(win, { type: 'warning', message: 'That song is no longer there', detail: p });
    prefs.recent = prefs.recent.filter(x => x !== p); savePrefs(); buildMenu();
    return;
  }
  openPath(p);
}

/* ---------- window ---------- */
function visibleBounds(st) {
  const w = Math.max(960, Math.min(+st.width || 1440, 8000)), h = Math.max(640, Math.min(+st.height || 940, 8000));
  if (!Number.isFinite(st.x) || !Number.isFinite(st.y)) return { width: w, height: h };
  const onScreen = screen.getAllDisplays().some(d => {
    const a = d.workArea;
    return st.x + 100 > a.x && st.x + 100 < a.x + a.width && st.y + 20 > a.y && st.y + 20 < a.y + a.height;
  });
  return onScreen ? { x: st.x, y: st.y, width: w, height: h } : { width: w, height: h };
}

function createWindow() {
  const st = readJ('window.json');
  win = new BrowserWindow({
    ...visibleBounds(st),
    minWidth: 960, minHeight: 640, backgroundColor: '#111216', title: 'Keystage', show: false,
    icon: path.join(__dirname, 'build', 'icon.png'),
    webPreferences: { preload: path.join(__dirname, 'preload.js'), contextIsolation: true, nodeIntegration: false, sandbox: true, webSecurity: true, backgroundThrottling: false, spellcheck: false }
  });
  win.once('ready-to-show', () => { if (st.max) win.maximize(); win.show(); });
  win.loadURL(APP_URL);

  const saveBounds = () => { if (!win.isMinimized()) writeJ('window.json', { ...win.getNormalBounds(), max: win.isMaximized() }); };
  win.on('close', e => {
    saveBounds();
    if (!dirty || forceClose) return;
    e.preventDefault();
    const r = dialog.showMessageBoxSync(win, { type: 'warning', buttons: ['Save', "Don't save", 'Cancel'], defaultId: 0, cancelId: 2, message: 'Save changes to this song before closing?', detail: "Your changes will be lost if you don't save them." });
    if (r === 0) win.webContents.send('menu', 'save-close');
    else if (r === 1) { forceClose = true; win.close(); }
  });
  win.on('closed', () => { win = null; });
  const wc = win.webContents;
  wc.setWindowOpenHandler(({ url }) => { if (/^https:\/\//.test(url)) shell.openExternal(url); return { action: 'deny' }; });
  wc.on('will-navigate', e => e.preventDefault());
  wc.on('will-frame-navigate', e => { if (!e.isMainFrame) e.preventDefault(); });
  wc.on('will-attach-webview', e => e.preventDefault());
  wc.on('did-finish-load', () => {
    const f = pendingOpen || fileArg(process.argv);
    pendingOpen = null;
    if (f) openPath(f);
  });
}

/* ---------- IPC ---------- */
const FILTERS = {
  wav: [{ name: 'WAV audio', extensions: ['wav'] }],
  mp3: [{ name: 'MP3 audio', extensions: ['mp3'] }],
  mid: [{ name: 'MIDI file', extensions: ['mid'] }],
  musicxml: [{ name: 'MusicXML score', extensions: ['musicxml'] }],
  zip: [{ name: 'ZIP archive', extensions: ['zip'] }],
  webm: [{ name: 'WebM video', extensions: ['webm'] }]
};
const SONG_FILTER = [{ name: 'Keystage song', extensions: ['ksproj'] }];

// Only the app's own top frame may use these channels.
function trusted(e) {
  const f = e.senderFrame;
  return !!(win && f && f === win.webContents.mainFrame && f.url.startsWith('app://keystage/'));
}
function handle(ch, fn) {
  ipcMain.handle(ch, async (e, ...args) => {
    if (!trusted(e)) throw new Error('Refused');
    return fn(e, ...args);
  });
}
function on(ch, fn) { ipcMain.on(ch, (e, ...args) => { if (trusted(e)) fn(e, ...args); }); }
function toBuf(d) {
  if (d instanceof ArrayBuffer) d = new Uint8Array(d);
  if (!(d instanceof Uint8Array)) throw new Error('Nothing to write');
  if (d.byteLength > MAX_WRITE) throw new Error('File is too large');
  return Buffer.from(d.buffer, d.byteOffset, d.byteLength);
}
const sleep = ms => new Promise(r => setTimeout(r, ms));
// Write to a temporary file, flush, then rename; retry briefly when Windows has the target locked.
async function writeAtomic(target, data) {
  const tmp = `${target}.${process.pid}.${Date.now()}.tmp`;
  try {
    const fd = fs.openSync(tmp, 'w');
    try { fs.writeSync(fd, data); fs.fsyncSync(fd); } finally { fs.closeSync(fd); }
    for (let i = 0; ; i++) {
      try { fs.renameSync(tmp, target); return; } catch (err) {
        if (i >= 5 || !['EPERM', 'EBUSY', 'EACCES'].includes(err.code)) throw err;
        await sleep(150 * (i + 1));
      }
    }
  } catch (err) {
    try { fs.unlinkSync(tmp); } catch { /* ignore */ }
    throw new Error(friendly(err, target));
  }
}
function friendly(err, p) {
  const m = { ENOSPC: 'The disk is full.', EACCES: 'Windows did not allow writing there.', EPERM: 'The file is read-only or in use by another program (for example OneDrive or an antivirus scan).', EBUSY: 'The file is in use by another program.', EROFS: 'That drive is read-only.', ENOENT: 'That folder no longer exists.' }[err.code];
  return `Could not save ${path.basename(p)}. ${m || err.message}`;
}

handle('save-file', async (e, name, data) => {
  const buf = toBuf(data);
  const n = cleanName(name), ext = (path.extname(n).slice(1) || 'bin').toLowerCase();
  const r = await dialog.showSaveDialog(win, { title: 'Export', defaultPath: path.join(startDir(), n), filters: [...(FILTERS[ext] || []), { name: 'All files', extensions: ['*'] }] });
  if (r.canceled || !r.filePath) return null;
  await writeAtomic(r.filePath, buf);
  rememberDir(r.filePath);
  return r.filePath;
});

handle('save-folder', async (e, files, label) => {
  if (!Array.isArray(files) || !files.length || files.length > 512) throw new Error('Nothing to export');
  const list = files.map(f => ({ name: cleanName(f && f.name), data: toBuf(f && f.data) }));
  const r = await dialog.showOpenDialog(win, { title: `Choose where to put "${cleanName(label)}"`, defaultPath: startDir(), buttonLabel: 'Export here', properties: ['openDirectory', 'createDirectory'] });
  if (r.canceled || !r.filePaths[0]) return null;
  const base = cleanName(label);
  let dir = path.join(r.filePaths[0], base), n = 2;
  while (fs.existsSync(dir)) dir = path.join(r.filePaths[0], `${base} (${n++})`);
  try { fs.mkdirSync(dir, { recursive: true }); } catch (err) { throw new Error(friendly(err, dir)); }
  const used = new Set();
  for (const f of list) {
    let nm = f.name, k = 2;
    while (used.has(nm.toLowerCase())) { const x = path.extname(f.name); nm = `${path.basename(f.name, x)} (${k++})${x}`; }
    used.add(nm.toLowerCase());
    await writeAtomic(path.join(dir, nm), f.data);
  }
  prefs.lastDir = r.filePaths[0]; savePrefs();
  shell.openPath(dir);
  return dir;
});

handle('save-project', async (e, o) => {
  if (!o || typeof o.json !== 'string') throw new Error('Nothing to save');
  if (o.json.length > MAX_SONG) throw new Error('This song is too large to save');
  let target = !o.saveAs && currentDoc && fs.existsSync(path.dirname(currentDoc)) ? currentDoc : null;
  if (!target) {
    const r = await dialog.showSaveDialog(win, { title: 'Save song', defaultPath: path.join(currentDoc ? path.dirname(currentDoc) : startDir(), cleanName(o.name) + '.ksproj'), filters: SONG_FILTER });
    if (r.canceled || !r.filePath) return null;
    target = r.filePath;
  }
  await writeAtomic(target, Buffer.from(o.json, 'utf8'));
  currentDoc = target;
  rememberDir(target);
  addRecent(target);
  return target;
});

handle('open-project', async () => {
  const r = await dialog.showOpenDialog(win, { title: 'Open song', defaultPath: startDir(), filters: [{ name: 'Keystage song', extensions: ['ksproj', 'json'] }], properties: ['openFile'] });
  if (r.canceled || !r.filePaths[0]) return null;
  const p = r.filePaths[0];
  let b;
  try { b = readLimited(p, MAX_SONG); } catch (err) { throw new Error(`Could not open ${path.basename(p)}. ${err.message}`); }
  rememberDir(p);
  return { token: issueToken(p), name: path.basename(p), text: b.toString('utf8') };
});

handle('open-audio', async (_e, title) => {
  const r = await dialog.showOpenDialog(win, { title: typeof title === 'string' && title ? title.slice(0, 80) : 'Learn a song from audio', defaultPath: startDir(), filters: [{ name: 'Audio', extensions: ['mp3', 'm4a', 'aac', 'wav', 'flac', 'ogg', 'oga', 'opus', 'webm', 'aif', 'aiff'] }, { name: 'All files', extensions: ['*'] }], properties: ['openFile'] });
  if (r.canceled || !r.filePaths[0]) return null;
  const p = r.filePaths[0];
  let b;
  try { b = readLimited(p, MAX_AUDIO); } catch (err) { throw new Error(`Could not open ${path.basename(p)}. ${err.message}`); }
  rememberDir(p);
  return { name: path.basename(p), data: b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength) };
});

handle('open-midi', async (_e, kind) => {
  const score = kind === 'score';
  const r = await dialog.showOpenDialog(win, score ? { title: 'Import MusicXML score', defaultPath: startDir(), filters: [{ name: 'MusicXML score', extensions: ['musicxml', 'mxl', 'xml'] }], properties: ['openFile'] } : { title: 'Import MIDI file', defaultPath: startDir(), filters: [{ name: 'MIDI file', extensions: ['mid', 'midi'] }], properties: ['openFile'] });
  if (r.canceled || !r.filePaths[0]) return null;
  const p = r.filePaths[0];
  let b;
  try { b = readLimited(p); } catch (err) { throw new Error(`Could not open ${path.basename(p)}. ${err.message}`); }
  rememberDir(p);
  return { name: path.basename(p), data: b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength) };
});

// The page loaded a file it was sent: that file becomes the current song.
handle('accept-open', async (e, token) => {
  const p = openTokens.get(token);
  openTokens.clear();
  if (!p) return null;
  currentDoc = p;
  addRecent(p);
  return p;
});
handle('new-doc', async () => { currentDoc = null; savePrefs(); return true; });
handle('doc-path', async () => currentDoc);

handle('confirm-discard', async () => {
  const r = dialog.showMessageBoxSync(win, { type: 'warning', buttons: ['Save', "Don't save", 'Cancel'], defaultId: 0, cancelId: 2, message: 'Save changes to this song first?', detail: "Your changes will be lost if you don't save them." });
  return ['save', 'discard', 'cancel'][r];
});
on('set-dirty', (e, d) => { dirty = !!d; if (win) win.setDocumentEdited(dirty); });
on('set-title', (e, t) => { if (win) win.setTitle(String(t).slice(0, 200)); });
on('close-now', () => { forceClose = true; if (win) win.close(); });
on('reveal', (e, p) => { if (typeof p === 'string' && path.isAbsolute(p) && fs.existsSync(p)) shell.showItemInFolder(p); });
handle('version', async () => app.getVersion());

/* ---------- phone as an instrument: a local server that runs only while the user shares ---------- */
let phoneSrv = null, phoneHello = { sounds: [] };
const phoneSend = m => { if (win && !win.isDestroyed()) win.webContents.send('phone', m); };
function phoneServer() {
  if (!phoneSrv) phoneSrv = createPhoneServer({ onMessage: phoneSend, getHello: () => phoneHello });
  return phoneSrv;
}
handle('phone-start', async (e, o) => {
  const list = o && Array.isArray(o.sounds) ? o.sounds.slice(0, 300) : [];
  phoneHello = { sounds: list.filter(x => x && typeof x.name === 'string').map(x => ({ name: String(x.name).slice(0, 60), cat: String(x.cat || '').slice(0, 30) })) };
  return phoneServer().start();
});
handle('phone-stop', async () => (phoneSrv ? phoneSrv.stop() : { on: false, urls: [], phones: 0 }));
handle('phone-info', async () => (phoneSrv ? phoneSrv.info() : { on: false, urls: [], phones: 0 }));
app.on('will-quit', () => { if (phoneSrv) phoneSrv.stop(); });

/* ---------- app lifecycle ---------- */
if (!app.requestSingleInstanceLock()) {
  app.quit();
} else {
  app.on('second-instance', (e, argv, workingDirectory) => {
    if (!win) return;
    if (win.isMinimized()) win.restore();
    win.focus();
    const f = fileArg(argv, workingDirectory);
    if (f) openRecent(f);
  });
  app.whenReady().then(() => {
    protocol.handle('app', req => {
      const u = new URL(req.url);
      if (u.host !== 'keystage') return new Response('Not found', { status: 404 });
      const p = path.normalize(path.join(APP_DIR, decodeURIComponent(u.pathname)));
      if (!p.startsWith(APP_DIR + path.sep)) return new Response('Not found', { status: 404 });
      return net.fetch(pathToFileURL(p).toString());
    });
    const ses = session.defaultSession;
    const fromApp = (wc, origin) => (origin || (wc && wc.getURL()) || '').startsWith('app://keystage');
    const ask = new Set(['midi', 'speaker-selection', 'fullscreen']);
    const check = new Set(['midi', 'speaker-selection', 'fullscreen', 'media']); // 'media': device names and the microphone
    // the microphone (for vocal takes) is allowed; cameras and screen capture are not
    const micOnly = (perm, d) => perm === 'media' && d && Array.isArray(d.mediaTypes) && d.mediaTypes.length > 0 && d.mediaTypes.every(t => t === 'audio');
    ses.setPermissionRequestHandler((wc, perm, cb, details) => cb((ask.has(perm) || micOnly(perm, details)) && fromApp(wc, details && details.requestingUrl)));
    ses.setPermissionCheckHandler((wc, perm, origin) => check.has(perm) && fromApp(wc, origin));
    buildMenu();
    createWindow();
    if (app.isPackaged && prefs.autoUpdate && Date.now() - prefs.lastUpdateCheck > 20 * 3600 * 1000) setTimeout(() => checkForUpdates(false).catch(() => {}), 12000);
  });
  app.on('window-all-closed', () => app.quit());
}
