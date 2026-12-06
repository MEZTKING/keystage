'use strict';
const { app, BrowserWindow, Menu, dialog, ipcMain, session, shell, protocol, net, screen } = require('electron');
const path = require('path');
const fs = require('fs');
const { pathToFileURL } = require('url');

// Keep audio timing steady when the window is in the background or minimised.
app.commandLine.appendSwitch('disable-renderer-backgrounding');
app.commandLine.appendSwitch('disable-background-timer-throttling');

// The page is served from app://keystage/ so that 'self' in its CSP means only the app's own files.
protocol.registerSchemesAsPrivileged([{ scheme: 'app', privileges: { standard: true, secure: true, supportFetchAPI: true } }]);
const APP_DIR = path.join(__dirname, 'app');
const APP_URL = 'app://keystage/index.html';

const MAX_READ = 64 * 1024 * 1024;      // largest song or MIDI file we will open
const MAX_WRITE = 2 * 1024 * 1024 * 1024; // largest single export

let win = null;
let dirty = false;
let forceClose = false;
let pendingOpen = null;
let currentDoc = null;          // path of the song that is open; only main decides this
const openTokens = new Map();   // token -> path, for files sent to the page and not yet accepted
let tokenSeq = 1;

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
  currentDoc: typeof rawPrefs.currentDoc === 'string' ? rawPrefs.currentDoc : null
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
const isMidi = f => /\.(mid|midi)$/i.test(f);
function fileArg(argv, cwd) {
  for (const a of argv.slice(1)) {
    if (a.startsWith('-') || !(isProject(a) || isMidi(a))) continue;
    const p = path.resolve(cwd || process.cwd(), a);
    if (fs.existsSync(p)) return p;
  }
  return null;
}
function readLimited(p) {
  const st = fs.statSync(p);
  if (st.size > MAX_READ) throw new Error('This file is too large to open (' + Math.round(st.size / 1048576) + ' MB).');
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
    const b = readLimited(p);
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
  const view = [{ role: 'zoomIn' }, { role: 'zoomOut' }, { role: 'resetZoom' }, { type: 'separator' }, { role: 'togglefullscreen' }];
  if (!app.isPackaged) view.push({ type: 'separator' }, { role: 'toggleDevTools' });
  const tpl = [
    { label: '&File', submenu: [
      item('New song', 'new', 'CmdOrCtrl+N'),
      item('Open…', 'open', 'CmdOrCtrl+O'),
      { label: 'Open recent', submenu: recent },
      { type: 'separator' },
      item('Save', 'save', 'CmdOrCtrl+S'),
      item('Save as…', 'saveas', 'CmdOrCtrl+Shift+S'),
      { type: 'separator' },
      item('Import MIDI file…', 'importmidi', 'CmdOrCtrl+I'),
      { type: 'separator' },
      item('Export window…', 'export', 'CmdOrCtrl+E'),
      item('Export mix…', 'exportmix'),
      item('Export stems…', 'exportstems'),
      item('Export MIDI…', 'exportmidi'),
      item('Export one-shot sample…', 'exportsample'),
      { type: 'separator' },
      { label: 'Exit', role: 'quit' }
    ] },
    { label: '&Edit', submenu: [
      item('Undo', 'undo', 'CmdOrCtrl+Z'),
      item('Redo', 'redo', 'CmdOrCtrl+Shift+Z'),
      { type: 'separator' },
      { role: 'cut' }, { role: 'copy' }, { role: 'paste' },
      { type: 'separator' },
      item('Select all notes in track', 'selectall', 'CmdOrCtrl+A'),
      item('Duplicate selected notes', 'duplicate', 'CmdOrCtrl+D'),
      item('Quantize', 'quantize'),
      item('Delete selected notes', 'delete', 'Delete')
    ] },
    { label: '&Track', submenu: [
      item('Add track', 'addtrack'),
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
      item('Count-in', 'countin'),
      item('Loop', 'loop'),
      { type: 'separator' },
      item('All sound off', 'panic', 'Esc')
    ] },
    { label: '&Audio', submenu: [
      item('Audio and MIDI settings…', 'audio', 'CmdOrCtrl+,'),
      item('All sound off', 'panic')
    ] },
    { label: '&View', submenu: view },
    { label: '&Help', submenu: [
      item('Keyboard shortcuts', 'help', 'F1'),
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
  zip: [{ name: 'ZIP archive', extensions: ['zip'] }]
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
  if (o.json.length > MAX_READ) throw new Error('This song is too large to save');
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
  try { b = readLimited(p); } catch (err) { throw new Error(`Could not open ${path.basename(p)}. ${err.message}`); }
  rememberDir(p);
  return { token: issueToken(p), name: path.basename(p), text: b.toString('utf8') };
});

handle('open-midi', async () => {
  const r = await dialog.showOpenDialog(win, { title: 'Import MIDI file', defaultPath: startDir(), filters: [{ name: 'MIDI file', extensions: ['mid', 'midi'] }], properties: ['openFile'] });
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
    const check = new Set(['midi', 'speaker-selection', 'fullscreen', 'media']); // 'media' only lets device names show
    ses.setPermissionRequestHandler((wc, perm, cb, details) => cb(ask.has(perm) && fromApp(wc, details && details.requestingUrl)));
    ses.setPermissionCheckHandler((wc, perm, origin) => check.has(perm) && fromApp(wc, origin));
    buildMenu();
    createWindow();
  });
  app.on('window-all-closed', () => app.quit());
}
