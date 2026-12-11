// Builds the single-file web version of Keystage from the desktop app's page and code.
// Usage: node build/make-web.js <output.html>
'use strict';
const fs = require('fs'), path = require('path');
const APP = path.join(__dirname, '..', 'app');
const out = process.argv[2];
if (!out) { console.error('Usage: node build/make-web.js <output.html>'); process.exit(1); }

let html = fs.readFileSync(path.join(APP, 'index.html'), 'utf8');
let js = fs.readFileSync(path.join(APP, 'app.js'), 'utf8');

function swap(src, from, to, what) {
  if (src.split(from).length !== 2) throw new Error('Expected exactly one match for ' + what);
  return src.replace(from, () => to);
}

// ---- page
html = html.replace(/<meta http-equiv="Content-Security-Policy"[^>]*>\n?/, '');
html = swap(html, '<title>Keystage</title>',
  '<title>Keystage Music Studio</title>\n' +
  '<meta name="claude:search" content="A music workstation in the browser: play an 88-key piano and other instruments from the computer keyboard, shape sounds with knobs, record and edit tracks in a piano roll, and export WAV, MP3, MIDI and samples. Dark hardware-style synth panel with ivory keys.">\n' +
  '<link rel="preconnect" href="https://fonts.googleapis.com">\n' +
  '<link href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,400..800&display=swap" rel="stylesheet">', 'title');
html = html.replace(/@font-face\{font-family:Archivo;[^}]*\}\n?/, '');
html = swap(html, '<div><span>Full screen</span><kbd>F11</kbd></div>\n', '', 'F11 help line');
html = swap(html, 'Your session is kept automatically between launches; use Save (Ctrl+S) to keep songs as .ksproj files you can back up, share and double-click to open.',
  'Your session is kept automatically in this browser; use Save song to keep a song file you can open again later. The desktop app has the same instruments and opens these files too.', 'help note');

// ---- code
js = swap(js, "s.src='lame.min.js'", "s.src='https://cdnjs.cloudflare.com/ajax/libs/lamejs/1.2.1/lame.min.js'", 'lame src');
js = swap(js, '\nstart({});\n',
  "\n" +
  "window.claude?.hot?.ready?window.claude.hot.ready(start):start(window.claude?.hot?.data??{});\n" +
  "window.claude?.hot?.snapshot?.(()=>ser());\n", 'boot');
js = swap(js, "$('#xnote').textContent='Files are rendered offline at full quality, with the same effects you hear. Stems and multisamples go into a new folder inside the folder you choose.';",
  "$('#xnote').textContent='Files are rendered offline at full quality, with the same effects you hear. Stems and multisamples arrive as a .zip.';\n" +
  "Promise.resolve(window.claude?.use?.('downloads')).then(d=>{DL=d||null;if(DL)$('#xnote').textContent='Files are rendered offline at full quality, with the same effects you hear. Here, WAV and MIDI files arrive inside a .zip; MP3 and song files save directly.'}).catch(()=>{});", 'export note');

html = swap(html, '<script src="app.js"></script>', '<script>\n' + js.replace(/<\/script/gi, '<\\/script') + '\n</script>', 'script tag');
fs.writeFileSync(out, html);
// The note finder used by "Learn a song" loads on demand from vendor/ next to the page.
const vout = path.join(path.dirname(path.resolve(out)), 'vendor');
fs.mkdirSync(vout, { recursive: true });
fs.cpSync(path.join(APP, 'vendor'), vout, { recursive: true });
// MusicXML import/export also loads on demand, from next to the page.
fs.copyFileSync(path.join(APP, 'musicxml.js'), path.join(path.dirname(path.resolve(out)), 'musicxml.js'));
fs.copyFileSync(path.join(APP, 'examples.js'), path.join(path.dirname(path.resolve(out)), 'examples.js'));
console.log('wrote ' + out + ' (' + html.length + ' bytes)');
