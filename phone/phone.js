'use strict';
// Keystage phone instrument: sends note on/off messages to Keystage on the computer over the local network.
(() => {
  const $ = s => document.querySelector(s);
  const token = (location.pathname.match(/^\/p\/([0-9a-f]{32})\//) || [])[1];
  const NAMES = ['C', 'C♯', 'D', 'D♯', 'E', 'F', 'F♯', 'G', 'G♯', 'A', 'A♯', 'B'];
  const DRUMS = ['Kick', 'Rim', 'Snare', 'Clap', 'Snare 2', 'Low tom', 'Closed hat', 'Mid tom', 'Pedal hat', 'High tom', 'Open hat', 'Crash'];
  const isBlack = n => [1, 3, 6, 8, 10].includes(n % 12);
  const store = (k, v) => { try { localStorage.setItem('ks-phone-' + k, JSON.stringify(v)); } catch { /* private mode */ } };
  const load = (k, d) => { try { const v = JSON.parse(localStorage.getItem('ks-phone-' + k)); return v ?? d; } catch { return d; } };

  let ws = null, ok = false, retry = 0, sounds = [], sound = load('sound', 'Grand Piano'), keySound = load('keysound', 'Grand Piano');
  let mode = load('mode', 'keys'), oct = load('oct', 4), sus = false;
  const active = new Map(); // pointerId -> note

  function status(t, cls) { $('#stt').textContent = t; $('#dot').className = 'dot' + (cls ? ' ' + cls : ''); }
  function send(o) { if (ok && ws.readyState === 1) ws.send(JSON.stringify(o)); }
  function connect() {
    if (!token) { status('This link is incomplete. Scan the code in Keystage again.', 'off'); return; }
    status(retry ? 'Reconnecting…' : 'Connecting…');
    ws = new WebSocket(`ws://${location.host}/ws/${token}`);
    ws.onopen = () => { ok = true; retry = 0; status('Connected', 'on'); send({ t: 'sound', s: sound }); if (sus) send({ t: 'pedal', on: true }); };
    ws.onmessage = e => {
      let m; try { m = JSON.parse(e.data); } catch { return; }
      if (m.t === 'hi' && Array.isArray(m.sounds)) { sounds = m.sounds.filter(x => x && typeof x.name === 'string'); fillSounds(); status('Connected as phone ' + (m.id | 0), 'on'); }
    };
    ws.onclose = () => {
      const was = ok; ok = false; allOff(); retry++;
      status(was ? 'Lost the connection. Reconnecting…' : retry > 3 ? 'Can\'t reach Keystage. Is sharing still on, and is this phone on the same Wi-Fi?' : 'Reconnecting…', 'off');
      setTimeout(connect, Math.min(5000, 800 * retry));
    };
    ws.onerror = () => { /* onclose follows */ };
  }
  function fillSounds() {
    const s = $('#snd'); s.innerHTML = '';
    let group = null, cat = '';
    sounds.forEach(x => {
      if (x.cat !== cat) { cat = x.cat; group = document.createElement('optgroup'); group.label = cat || 'Sounds'; s.appendChild(group); }
      const o = document.createElement('option'); o.value = o.textContent = x.name; group.appendChild(o);
    });
    if (!sounds.some(x => x.name === sound)) sound = sounds[0]?.name || sound;
    s.value = sound;
  }
  $('#snd').onchange = e => { setSound(e.target.value); e.target.blur(); };
  function setSound(n) { allOff(); sound = n; store('sound', n); if (!isDrum(n)) { keySound = n; store('keysound', n); } send({ t: 'sound', s: n }); $('#snd').value = n; }
  const isDrum = n => (sounds.find(x => x.name === n)?.cat || '') === 'Drums' || /kit$/i.test(n);

  /* keys */
  let whites = 0;
  function buildKeys() {
    const box = $('#keys'), W = box.clientWidth, H = box.clientHeight;
    whites = Math.max(7, Math.min(22, Math.round(W / (H > W ? 46 : 58))));
    const ww = W / whites, start = 12 * (oct + 1); let h = '', wi = 0, n = start;
    while (wi < whites) {
      if (!isBlack(n)) { h += `<div class="k w" data-n="${n}" style="left:${wi * ww}px;width:${ww}px">${n % 12 === 0 ? `<span>C${Math.floor(n / 12) - 1}</span>` : ''}</div>`; wi++; }
      else h += `<div class="k b" data-n="${n}" style="left:${wi * ww - ww * .31}px;width:${ww * .62}px"></div>`;
      n++;
    }
    box.innerHTML = h;
    $('#ov').textContent = 'C' + oct;
    $('#hint').textContent = H > W ? 'Turn your phone sideways for more keys' : '';
  }
  function buildPads() {
    $('#pads').innerHTML = DRUMS.map((d, i) => `<div class="pad" data-n="${36 + i}">${d}</div>`).join('');
  }
  function noteAt(x, y) { const el = document.elementFromPoint(x, y)?.closest?.('[data-n]'); return el ? { el, n: +el.dataset.n } : null; }
  function vel(el, y) { const r = el.getBoundingClientRect(); return Math.max(.15, Math.min(1, .35 + .65 * (y - r.top) / r.height)); }
  function on(id, hit, y) {
    active.set(id, hit.n); hit.el.classList.add('on');
    send({ t: 'on', n: hit.n, v: mode === 'pads' ? Math.max(.5, vel(hit.el, y)) : vel(hit.el, y) });
    if (navigator.vibrate) try { navigator.vibrate(4); } catch { /* not allowed */ }
  }
  function off(id) {
    const n = active.get(id); if (n == null) return; active.delete(id);
    if (![...active.values()].includes(n)) { document.querySelectorAll(`[data-n="${n}"]`).forEach(e => e.classList.remove('on')); send({ t: 'off', n }); }
  }
  function allOff() { [...active.keys()].forEach(off); }
  const main = $('#main');
  main.addEventListener('pointerdown', e => { const h = noteAt(e.clientX, e.clientY); if (!h) return; e.preventDefault(); try { main.setPointerCapture(e.pointerId); } catch { /* fine */ } on(e.pointerId, h, e.clientY); });
  main.addEventListener('pointermove', e => {
    if (!active.has(e.pointerId) || mode === 'pads') return;
    const h = noteAt(e.clientX, e.clientY); if (h && h.n !== active.get(e.pointerId)) { off(e.pointerId); on(e.pointerId, h, e.clientY); }
  });
  ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(t => main.addEventListener(t, e => off(e.pointerId)));
  main.addEventListener('contextmenu', e => e.preventDefault());
  document.addEventListener('visibilitychange', () => { if (document.hidden) { allOff(); if (sus) toggleSus(false); } });

  function setMode(m) {
    allOff(); mode = m; store('mode', m);
    $('#mk').classList.toggle('on', m === 'keys'); $('#mp').classList.toggle('on', m === 'pads');
    $('#keys').hidden = m !== 'keys'; $('#pads').hidden = m !== 'pads'; $('#octb').hidden = m !== 'keys'; $('#sus').hidden = m !== 'keys'; $('#hint').hidden = m !== 'keys';
    if (m === 'pads' && !isDrum(sound)) setSound(sounds.find(x => isDrum(x.name))?.name || 'Drum Kit');
    if (m === 'keys' && isDrum(sound)) setSound(keySound && !isDrum(keySound) ? keySound : 'Grand Piano');
    if (m === 'keys') buildKeys();
  }
  $('#mk').onclick = () => setMode('keys'); $('#mp').onclick = () => setMode('pads');
  $('#od').onclick = () => { if (oct > 1) { allOff(); oct--; store('oct', oct); buildKeys(); } };
  $('#ou').onclick = () => { if (oct < 7) { allOff(); oct++; store('oct', oct); buildKeys(); } };
  function toggleSus(v) { sus = v ?? !sus; $('#sus').classList.toggle('on', sus); send({ t: 'pedal', on: sus }); }
  $('#sus').onclick = () => toggleSus();
  addEventListener('resize', () => { if (mode === 'keys') { allOff(); buildKeys(); } });

  let lock = null;
  async function keepAwake() { try { lock = await navigator.wakeLock?.request('screen'); } catch { /* not supported */ } }
  document.addEventListener('visibilitychange', () => { if (!document.hidden && lock) keepAwake(); });
  $('#go').onclick = () => {
    $('#cover').hidden = true; keepAwake();
    const de = document.documentElement; if (de.requestFullscreen && matchMedia('(pointer:coarse)').matches) de.requestFullscreen().catch(() => {});
    try { screen.orientation?.lock?.('landscape').catch(() => {}); } catch { /* not supported */ }
  };
  buildPads(); setMode(mode); connect();
  setInterval(() => send({ t: 'ping' }), 15000);
})();
