/* Keystage instrument detector — YAMNet (AudioSet, Apache-2.0) on TensorFlow.js + a small mapping layer.
 * Needs globals set by <script> tags loaded before the first call:
 *   out/yamnet_model.js    -> KS_YAMNET.modelTopology / weightSpecs / classes
 *   out/yamnet_weights.js  -> KS_YAMNET.weightsB64 (float16, base64)
 *   out/inst_head.js       -> KS_INST_HEAD (optional calibration head; see NOTES.md)
 * and TensorFlow.js as window.KSBP.tf (or opts.tf). No fetch/XHR, no eval, no WebAssembly.
 * API: KSInst.detectInstruments(x, sr, opts) -> {overall, segments, ...}; KSInst.loadModel(tf); KSInst.dispose().
 */
(function (g) {
  'use strict';
  const SR = 16000, WIN = 400, HOP = 160, NFFT = 512, NMEL = 64, PATCH = 96, NCLS = 521, NEMB = 1024;
  const FAMILIES = ['piano', 'electric piano', 'organ', 'acoustic guitar', 'electric guitar', 'distorted guitar', 'bass', 'drums',
    'strings', 'brass', 'sax', 'flute/winds', 'synth lead', 'synth pad', 'vocals', 'choir', 'percussion'];

  // ---------- model loading (mirrors the Basic Pitch loader: everything comes from globals) ----------
  let _model = null, _modelTf = null;
  function b64ToBuffer(b64) {
    const bin = atob(b64), n = bin.length, u = new Uint8Array(n);
    for (let i = 0; i < n; i++) u[i] = bin.charCodeAt(i);
    return u.buffer;
  }
  async function loadModel(tf) {
    tf = tf || (g.KSBP && g.KSBP.tf) || g.tf;
    if (_model && _modelTf === tf) return _model;
    const Y = g.KS_YAMNET;
    if (!tf) throw new Error('KSInst: TensorFlow.js not found (window.KSBP.tf)');
    if (!Y || !Y.modelTopology || !Y.weightsB64) throw new Error('KSInst: yamnet_model.js / yamnet_weights.js not loaded');
    const weightData = b64ToBuffer(Y.weightsB64);
    _model = await tf.loadGraphModel(tf.io.fromMemory({ modelTopology: Y.modelTopology, weightSpecs: Y.weightSpecs, weightData }));
    _modelTf = tf;
    Y.weightsB64 = null; // free ~10 MB of string
    return _model;
  }
  function dispose() { if (_model) { _model.dispose(); _model = null; } }

  // ---------- DSP: resample -> log-mel (identical to YAMNet's features.py) ----------
  function resample(x, sr, to) {
    if (sr === to) return x;
    const ratio = sr / to, n = Math.floor(x.length / ratio), y = new Float32Array(n);
    const fc = Math.min(1, to / sr) * 0.97, ZC = 16, half = Math.ceil(ZC / fc), OS = 256;
    const tab = new Float32Array((half + 1) * OS + 2);
    for (let i = 0; i < tab.length; i++) {
      const t = i / OS, a = Math.PI * t * fc, w = t >= half ? 0 : 0.5 + 0.5 * Math.cos(Math.PI * t / half);
      tab[i] = (i === 0 ? 1 : Math.sin(a) / a) * w * fc;
    }
    const N = x.length;
    for (let i = 0; i < n; i++) {
      const p = i * ratio, c = Math.floor(p); let s = 0;
      const lo = Math.max(0, c - half + 1), hi = Math.min(N - 1, c + half);
      for (let j = lo; j <= hi; j++) { const d = Math.abs(p - j) * OS; s += x[j] * tab[(d + 0.5) | 0]; }
      y[i] = s;
    }
    return y;
  }
  let _mel = null, _hann = null, _cos = null, _sin = null, _rev = null;
  function initDsp() {
    if (_mel) return;
    _hann = new Float32Array(WIN); for (let i = 0; i < WIN; i++) _hann[i] = 0.5 - 0.5 * Math.cos(2 * Math.PI * i / WIN);
    _cos = new Float32Array(NFFT / 2); _sin = new Float32Array(NFFT / 2);
    for (let i = 0; i < NFFT / 2; i++) { _cos[i] = Math.cos(2 * Math.PI * i / NFFT); _sin[i] = Math.sin(2 * Math.PI * i / NFFT); }
    _rev = new Uint16Array(NFFT); for (let i = 0, b = Math.log2(NFFT); i < NFFT; i++) { let r = 0; for (let k = 0; k < b; k++) r |= ((i >> k) & 1) << (b - 1 - k); _rev[i] = r; }
    // tf.signal.linear_to_mel_weight_matrix (HTK mel, 125..7500 Hz, DC bin zero) as sparse triangles
    const NB = NFFT / 2 + 1, hz2mel = f => 1127 * Math.log(1 + f / 700), lo = hz2mel(125), hi = hz2mel(7500);
    _mel = [];
    for (let m = 0; m < NMEL; m++) {
      const a = lo + (hi - lo) * m / (NMEL + 1), b = lo + (hi - lo) * (m + 1) / (NMEL + 1), c = lo + (hi - lo) * (m + 2) / (NMEL + 1);
      const idx = [], w = [];
      for (let k = 1; k < NB; k++) {
        const f = hz2mel(k * SR / NFFT), v = Math.min((f - a) / (b - a), (c - f) / (c - b));
        if (v > 0) { idx.push(k); w.push(v); }
      }
      _mel.push({ idx: Uint16Array.from(idx), w: Float32Array.from(w) });
    }
  }
  function logMel(x) { // x: Float32Array @16 kHz -> {data: Float32Array(nFrames*64), nFrames}
    initDsp();
    const nF = Math.max(0, 1 + Math.floor((x.length - WIN) / HOP)), out = new Float32Array(nF * NMEL);
    const re = new Float32Array(NFFT), im = new Float32Array(NFFT), mag = new Float32Array(NFFT / 2 + 1);
    for (let f = 0; f < nF; f++) {
      const o = f * HOP; re.fill(0); im.fill(0);
      for (let i = 0; i < WIN; i++) re[_rev[i]] = x[o + i] * _hann[i];
      for (let size = 2; size <= NFFT; size <<= 1) {
        const h = size >> 1, step = NFFT / size;
        for (let s = 0; s < NFFT; s += size) for (let k = 0, t = 0; k < h; k++, t += step) {
          const wr = _cos[t], wi = -_sin[t], a = s + k, b = a + h;
          const xr = re[b] * wr - im[b] * wi, xi = re[b] * wi + im[b] * wr;
          re[b] = re[a] - xr; im[b] = im[a] - xi; re[a] += xr; im[a] += xi;
        }
      }
      for (let k = 0; k <= NFFT / 2; k++) mag[k] = Math.sqrt(re[k] * re[k] + im[k] * im[k]);
      for (let m = 0; m < NMEL; m++) {
        const M = _mel[m]; let s = 0;
        for (let j = 0; j < M.idx.length; j++) s += mag[M.idx[j]] * M.w[j];
        out[f * NMEL + m] = Math.log(s + 0.001);
      }
    }
    return { data: out, nFrames: nF };
  }

  // ---------- run YAMNet over the song: returns per-patch class scores + embeddings ----------
  async function analyze(x, sr, opts) {
    opts = opts || {};
    const tf = opts.tf || (g.KSBP && g.KSBP.tf) || g.tf, model = opts.model || await loadModel(tf);
    const T0 = Date.now();
    let y = resample(x, sr, SR);
    if (y === x) y = Float32Array.from(x);
    let pk = 0; for (let i = 0; i < y.length; i++) { const a = Math.abs(y[i]); if (a > pk) pk = a; }
    const gain = pk > 1e-6 ? 0.9 / pk : 1; for (let i = 0; i < y.length; i++) y[i] *= gain;
    const minLen = PATCH * HOP + WIN - HOP;
    if (y.length < minLen) { const z = new Float32Array(minLen); z.set(y); y = z; }
    const mel = logMel(y), T1 = Date.now();
    const maxP = opts.maxPatches || (tf.getBackend && tf.getBackend() === 'cpu' ? 48 : 200); // the plain-JS backend is ~20x slower than WebGL
    let hop = opts.hopFrames || 48;
    const avail = mel.nFrames - PATCH;
    if (Math.floor(avail / hop) + 1 > maxP) hop = Math.ceil(avail / (maxP - 1));
    const nP = Math.floor(avail / hop) + 1, B = opts.batch || 16;
    const scores = new Float32Array(nP * NCLS), emb = new Float32Array(nP * NEMB), times = new Float32Array(nP), level = new Float32Array(nP);
    for (let p = 0; p < nP; p++) {
      times[p] = p * hop * HOP / SR;
      let e = 0; const a = p * hop * HOP, b = Math.min(y.length, a + PATCH * HOP);
      for (let i = a; i < b; i += 4) e += y[i] * y[i];
      level[p] = Math.sqrt(e / ((b - a) / 4));
    }
    for (let p0 = 0; p0 < nP; p0 += B) {
      const nb = Math.min(B, nP - p0), buf = new Float32Array(nb * PATCH * NMEL);
      for (let i = 0; i < nb; i++) buf.set(mel.data.subarray((p0 + i) * hop * NMEL, ((p0 + i) * hop + PATCH) * NMEL), i * PATCH * NMEL);
      const inp = tf.tensor4d(buf, [nb, PATCH, NMEL, 1]);
      const res = model.execute(inp, ['scores', 'emb']);
      const [s, e] = await Promise.all([res[0].data(), res[1].data()]);
      scores.set(s, p0 * NCLS); emb.set(e, p0 * NEMB);
      inp.dispose(); res[0].dispose(); res[1].dispose();
      if (opts.onProgress) opts.onProgress(Math.min(1, (p0 + nb) / nP));
      if (opts.yieldEvery !== 0) await new Promise(r => setTimeout(r, 0));
    }
    return { nPatches: nP, patchHop: hop * HOP / SR, patchLen: PATCH * HOP / SR, times, level, scores, emb, duration: x.length / sr,
      ms: { features: T1 - T0, model: Date.now() - T1 } };
  }

  // ---------- calibration head: embedding (1024) -> fine instrument probabilities ----------
  // KS_INST_HEAD = {names, family, hidden, b64 (float16: W1[1024*H], b1[H], W2[H*K], b2[K]), thr?}
  let _head = null;
  function f16decode(u16) {
    const out = new Float32Array(u16.length);
    for (let i = 0; i < u16.length; i++) {
      const h = u16[i], s = h & 0x8000 ? -1 : 1, e = (h >> 10) & 31, m = h & 1023;
      out[i] = s * (e === 0 ? m * 5.960464477539063e-8 : e === 31 ? (m ? NaN : Infinity) : (1 + m / 1024) * Math.pow(2, e - 15));
    }
    return out;
  }
  function loadHead() {
    if (_head) return _head;
    const H = g.KS_INST_HEAD;
    if (!H || !H.b64) throw new Error('KSInst: inst_head.js not loaded');
    const all = f16decode(new Uint16Array(b64ToBuffer(H.b64))), h = H.hidden, K = H.names.length;
    let o = 0; const take = n => all.subarray(o, o += n);
    _head = { names: H.names, family: H.family, thr: H.thr || null, h, K, W1: take(NEMB * h), b1: take(h), W2: take(h * K), b2: take(K) };
    return _head;
  }
  function applyHead(emb, nP) { // -> Float32Array(nP*K) of probabilities
    const hd = loadHead(), { h, K, W1, b1, W2, b2 } = hd, out = new Float32Array(nP * K), hid = new Float32Array(h);
    for (let p = 0; p < nP; p++) {
      hid.set(b1);
      for (let i = 0, eo = p * NEMB; i < NEMB; i++) { const v = emb[eo + i]; if (v === 0) continue; const w = i * h; for (let j = 0; j < h; j++) hid[j] += v * W1[w + j]; }
      for (let k = 0; k < K; k++) out[p * K + k] = b2[k];
      for (let j = 0; j < h; j++) { const v = hid[j]; if (v <= 0) continue; const w = j * K, oo = p * K; for (let k = 0; k < K; k++) out[oo + k] += v * W2[w + k]; }
      for (let k = 0; k < K; k++) out[p * K + k] = 1 / (1 + Math.exp(-out[p * K + k]));
    }
    return out;
  }

  // ---------- aggregation ----------
  // Score of one label over a set of patches: mean of the top `frac` of its patch probabilities ("clearly there for a good part of it").
  function topMean(P, K, k, idx, frac) {
    const v = new Float32Array(idx.length); for (let i = 0; i < idx.length; i++) v[i] = P[idx[i] * K + k];
    v.sort(); const n = Math.max(1, Math.round(v.length * frac)); let s = 0; for (let i = v.length - n; i < v.length; i++) s += v[i];
    return s / n;
  }
  function summarize(P, hd, idx, frac, thr, maxN, possible) {
    const res = [];
    for (let k = 0; k < hd.K; k++) {
      const score = idx.length ? topMean(P, hd.K, k, idx, frac) : 0, t = thr != null ? thr : (hd.thr ? hd.thr[k] : 0.5);
      // rescale so that the label's own threshold sits at 0.5: scores stay comparable between labels
      const cal = score <= t ? 0.5 * score / t : 0.5 + 0.5 * (score - t) / (1 - t);
      if (cal >= 0.5) res.push({ name: hd.names[k], family: hd.family[k], score: +cal.toFixed(3) });
      else if (possible && cal >= 0.3) possible.push({ name: hd.names[k], family: hd.family[k], score: +cal.toFixed(3) });
    }
    res.sort((a, b) => b.score - a.score);
    if (possible) possible.sort((a, b) => b.score - a.score);
    // near-exclusive subtypes: keep the runner-up only when it is almost as strong as the winner
    for (const grp of EXCL) {
      const first = res.find(o => grp.includes(o.name));
      if (first) for (let i = res.length - 1; i >= 0; i--) if (res[i] !== first && grp.includes(res[i].name) && res[i].score < first.score * 0.85) res.splice(i, 1);
    }
    return maxN ? res.slice(0, maxN) : res;
  }
  // Some labels must also be backed by YAMNet's own AudioSet classes (trained on ~2M clips): the head alone mistakes e.g. bright
  // synth leads for voices. factor = clamp(max related class score over the patch and its neighbours / g0, 0, 1).
  function applyGates(P, hd, scores, nP) {
    const gates = (g.KS_INST_HEAD && g.KS_INST_HEAD.gates) || [];
    for (const gt of gates) {
      const raw = new Float32Array(nP);
      for (let p = 0; p < nP; p++) { let m = 0; for (const c of gt.classes) m = Math.max(m, scores[p * NCLS + c]); raw[p] = m; }
      for (let p = 0; p < nP; p++) {
        const m = Math.max(raw[p], p > 0 ? raw[p - 1] : 0, p < nP - 1 ? raw[p + 1] : 0), f = Math.min(1, m / gt.g0);
        for (const nm of gt.names) { const k = hd.names.indexOf(nm); if (k >= 0) P[p * hd.K + k] *= f; }
      }
    }
  }
  function families(list) {
    const m = new Map(); for (const o of list) if (!m.has(o.family) || m.get(o.family) < o.score) m.set(o.family, o.score);
    return Array.from(m, ([family, score]) => ({ family, score })).sort((a, b) => b.score - a.score);
  }
  const EXCL = [['piano', 'electric piano'], ['acoustic guitar', 'electric guitar', 'distorted guitar'], ['vocals', 'choir']];
  const GENRES = [211, 212, 214, 215, 216, 221, 222, 223, 224, 227, 228, 230, 231, 232, 234, 235, 236, 237, 238, 240, 241, 242, 246];

  /** detectInstruments(x: Float32Array mono, sr: number, opts?) ->
   *  {overall:[{name,family,score}], families:[{family,score}], possible:[{name,family,score}] (just below threshold), segments:[{t0,t1,top:[{name,family,score}]}], genres, duration, ms}
   *  opts: tf, model, segments:[{t0,t1}] (the app's sections) | segLen (s, default 10), maxPatches (200; 48 on the cpu backend), threshold (override), onProgress */
  async function detectInstruments(x, sr, opts) {
    opts = opts || {};
    const a = await analyze(x, sr, opts), hd = loadHead(), T2 = Date.now();
    const P = applyHead(a.emb, a.nPatches), K = hd.K;
    if (opts.gates !== false) applyGates(P, hd, a.scores, a.nPatches);
    let mx = 0; for (let p = 0; p < a.nPatches; p++) mx = Math.max(mx, a.level[p]);
    const active = []; for (let p = 0; p < a.nPatches; p++) if (a.level[p] > mx * 0.01) active.push(p);
    const possible = [], overall = summarize(P, hd, active, opts.topFrac || 0.5, opts.threshold, 0, possible);
    let segs = opts.segments;
    if (!segs) { segs = []; const L = opts.segLen || 10, n = Math.max(1, Math.round(a.duration / L)); for (let i = 0; i < n; i++) segs.push({ t0: i * a.duration / n, t1: (i + 1) * a.duration / n }); }
    const segments = segs.map(s => {
      const idx = active.filter(p => { const c = a.times[p] + a.patchLen / 2; return c >= s.t0 && c < s.t1; });
      if (!idx.length) { // section shorter than a patch hop: take the nearest patch
        let best = -1, bd = 1e9; const c = (s.t0 + s.t1) / 2;
        for (const p of active) { const d = Math.abs(a.times[p] + a.patchLen / 2 - c); if (d < bd) { bd = d; best = p; } }
        if (best >= 0 && bd < a.patchLen) idx.push(best);
      }
      return { t0: +s.t0.toFixed(2), t1: +s.t1.toFixed(2), top: summarize(P, hd, idx, 0.7, opts.threshold, opts.maxPerSegment || 6) };
    });
    const genres = GENRES.map(c => { let s = 0; for (const p of active) s += a.scores[p * NCLS + c]; return { name: g.KS_YAMNET.classes[c], score: +(s / Math.max(1, active.length)).toFixed(3) }; })
      .filter(o => o.score >= 0.1).sort((p, q) => q.score - p.score).slice(0, 3);
    const out = { overall, families: families(overall), possible, segments, genres, duration: a.duration, patches: a.nPatches, ms: { features: a.ms.features, model: a.ms.model, head: Date.now() - T2 } };
    if (opts.raw) { out.raw = { P, names: hd.names, times: a.times, patchLen: a.patchLen }; }
    return out;
  }

  const KSInst = { FAMILIES, loadModel, dispose, analyze, detectInstruments, applyHead, resample, logMel, NCLS, NEMB };
  g.KSInst = KSInst;
  if (typeof module !== 'undefined' && module.exports) module.exports = KSInst;
})(typeof window !== 'undefined' ? window : globalThis);
