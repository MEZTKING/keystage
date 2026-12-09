'use strict';
// Lets a phone on the same Wi-Fi play an instrument in Keystage.
// A small HTTP + WebSocket server, started only when the user asks. Every address carries a random
// secret that changes each time sharing starts; without it, the server answers nothing.
const http = require('http'), crypto = require('crypto'), os = require('os'), fs = require('fs'), path = require('path');
const qrcode = require('./qrcode.js');

const MAX_PHONES = 4, MAX_FRAME = 1024, MAX_RATE = 400; // messages per second per phone

function lanAddresses() {
  const out = [];
  for (const list of Object.values(os.networkInterfaces())) {
    for (const a of list || []) {
      if (a.family !== 'IPv4' && a.family !== 4) continue;
      if (a.internal || a.address.startsWith('169.254.')) continue;
      out.push(a.address);
    }
  }
  const rank = ip => /^192\.168\./.test(ip) ? 0 : /^10\./.test(ip) ? 1 : /^172\.(1[6-9]|2\d|3[01])\./.test(ip) ? 2 : 3;
  return [...new Set(out)].sort((a, b) => rank(a) - rank(b));
}

function qrCells(text) {
  const q = qrcode(0, 'M'); q.addData(text); q.make();
  const n = q.getModuleCount(); let s = '';
  for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) s += q.isDark(r, c) ? '1' : '0';
  return { size: n, cells: s };
}

function createPhoneServer({ onMessage, getHello }) {
  let srv = null, token = '', port = 0, nextId = 1;
  const conns = new Map();
  const page = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
  const script = fs.readFileSync(path.join(__dirname, 'phone.js'), 'utf8');

  const sameSecret = s => { const a = Buffer.from(String(s)), b = Buffer.from(token); return a.length === b.length && crypto.timingSafeEqual(a, b); };
  const validHost = h => typeof h === 'string' && /^[0-9a-z.\-:[\]]{1,80}$/i.test(h);

  function handle(req, res) {
    const u = new URL(req.url || '/', 'http://x');
    const m = /^\/p\/([0-9a-f]{32})(\/|\/phone\.js)?$/.exec(u.pathname);
    if (req.method !== 'GET' || !m || !sameSecret(m[1]) || !validHost(req.headers.host)) { res.writeHead(404, { 'Content-Type': 'text/plain' }); res.end('Not found'); return; }
    const common = { 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff', 'Referrer-Policy': 'no-referrer', 'X-Frame-Options': 'DENY' };
    if (!m[2]) { res.writeHead(302, { ...common, Location: `/p/${token}/` }); res.end(); return; }
    if (m[2] !== '/') { res.writeHead(200, { ...common, 'Content-Type': 'text/javascript; charset=utf-8' }); res.end(script); return; }
    res.writeHead(200, { ...common, 'Content-Type': 'text/html; charset=utf-8',
      'Content-Security-Policy': `default-src 'none'; script-src 'self'; style-src 'unsafe-inline'; connect-src ws://${req.headers.host}; img-src data:; base-uri 'none'; form-action 'none'; frame-ancestors 'none'` });
    res.end(page);
  }

  function upgrade(req, socket) {
    const fail = code => { try { socket.end(`HTTP/1.1 ${code}\r\nConnection: close\r\n\r\n`); } catch { /* gone */ } };
    const u = new URL(req.url || '/', 'http://x'), m = /^\/ws\/([0-9a-f]{32})$/.exec(u.pathname);
    const key = req.headers['sec-websocket-key'];
    if (!m || !sameSecret(m[1]) || !validHost(req.headers.host)) return fail('404 Not Found');
    if (String(req.headers.upgrade).toLowerCase() !== 'websocket' || req.headers['sec-websocket-version'] !== '13' || typeof key !== 'string' || Buffer.from(key, 'base64').length !== 16) return fail('400 Bad Request');
    if (req.headers.origin !== `http://${req.headers.host}`) return fail('403 Forbidden');
    if (conns.size >= MAX_PHONES) return fail('503 Service Unavailable');
    const accept = crypto.createHash('sha1').update(key + '258EAFA5-E914-47DA-95CA-C5AB0DC85B11').digest('base64');
    socket.write(`HTTP/1.1 101 Switching Protocols\r\nUpgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Accept: ${accept}\r\n\r\n`);
    socket.setNoDelay(true); socket.setKeepAlive(true, 10000);
    const id = nextId++, c = { id, socket, buf: Buffer.alloc(0), sec: 0, count: 0, closed: false };
    conns.set(id, c);
    send(c, { t: 'hi', id, ...getHello() });
    onMessage({ c: id, t: 'hello' });
    const close = () => { if (c.closed) return; c.closed = true; conns.delete(id); try { socket.destroy(); } catch { /* gone */ } onMessage({ c: id, t: 'bye' }); };
    socket.on('data', d => { c.buf = Buffer.concat([c.buf, d]); if (c.buf.length > 4 * MAX_FRAME) return close(); try { frames(c, close); } catch { close(); } });
    socket.on('close', close); socket.on('error', close); socket.on('end', close);
  }

  function frames(c, close) {
    for (;;) {
      const b = c.buf; if (b.length < 2) return;
      const op = b[0] & 0x0f, fin = b[0] & 0x80, masked = b[1] & 0x80; let len = b[1] & 0x7f, off = 2;
      if (!masked || !fin) return close();
      if (len === 126) { if (b.length < 4) return; len = b.readUInt16BE(2); off = 4; } else if (len === 127) return close();
      if (len > MAX_FRAME) return close();
      if (b.length < off + 4 + len) return;
      const mask = b.subarray(off, off + 4), data = Buffer.from(b.subarray(off + 4, off + 4 + len));
      for (let i = 0; i < data.length; i++) data[i] ^= mask[i & 3];
      c.buf = b.subarray(off + 4 + len);
      if (op === 8) { try { c.socket.write(Buffer.from([0x88, 0])); } catch { /* gone */ } return close(); }
      if (op === 9) { writeFrame(c, 0xA, data); continue; }
      if (op === 0xA) continue;
      if (op !== 1) return close();
      const sec = Math.floor(Date.now() / 1000); if (sec !== c.sec) { c.sec = sec; c.count = 0; }
      if (++c.count > MAX_RATE) continue;
      message(c, data.toString('utf8'));
    }
  }

  function message(c, text) {
    let m; try { m = JSON.parse(text); } catch { return; }
    if (!m || typeof m !== 'object') return;
    const n = Number.isInteger(m.n) && m.n >= 0 && m.n <= 127 ? m.n : null;
    const v = typeof m.v === 'number' && m.v > 0 && m.v <= 1 ? m.v : 0.8;
    if ((m.t === 'on' || m.t === 'off') && n !== null) onMessage({ c: c.id, t: m.t, n, v });
    else if (m.t === 'sound' && typeof m.s === 'string' && m.s.length <= 60) onMessage({ c: c.id, t: 'sound', s: m.s });
    else if (m.t === 'pedal') onMessage({ c: c.id, t: 'pedal', on: m.on === true });
    else if (m.t === 'ping') send(c, { t: 'pong' });
  }

  function writeFrame(c, op, payload) {
    if (c.closed || payload.length > 65535) return;
    const head = payload.length < 126 ? Buffer.from([0x80 | op, payload.length]) : Buffer.from([0x80 | op, 126, payload.length >> 8, payload.length & 255]);
    try { c.socket.write(Buffer.concat([head, payload])); } catch { /* gone */ }
  }
  const send = (c, obj) => writeFrame(c, 1, Buffer.from(JSON.stringify(obj)));

  function info() {
    const urls = lanAddresses().map(ip => `http://${ip}:${port}/p/${token}/`);
    return { on: !!srv, port, urls, qr: urls.length ? qrCells(urls[0]) : null, phones: conns.size };
  }

  return {
    start() {
      if (srv) return Promise.resolve(info());
      token = crypto.randomBytes(16).toString('hex');
      const s = http.createServer(handle);
      s.on('upgrade', upgrade);
      s.on('clientError', (e, sock) => { try { sock.destroy(); } catch { /* gone */ } });
      s.headersTimeout = 10000; s.requestTimeout = 15000;
      return new Promise((resolve, reject) => {
        s.once('error', reject);
        s.listen(0, '0.0.0.0', () => { srv = s; port = s.address().port; resolve(info()); });
      });
    },
    stop() {
      for (const c of conns.values()) { try { c.socket.destroy(); } catch { /* gone */ } }
      conns.clear(); token = '';
      if (srv) { srv.close(); srv = null; }
      return info();
    },
    info,
    broadcast(obj) { for (const c of conns.values()) send(c, obj); },
    sendTo(id, obj) { const c = conns.get(id); if (c) send(c, obj); }
  };
}

module.exports = { createPhoneServer };
