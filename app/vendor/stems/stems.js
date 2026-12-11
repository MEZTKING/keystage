/* Keystage stem separation — Deezer Spleeter (MIT) U-Nets on TensorFlow.js, STFT / masking / ISTFT in plain JS.
 *
 * Needs, loaded with <script> tags before the first call (no fetch/XHR, no eval, no WebAssembly):
 *   out/stems_4stems_meta.js                         -> KS_STEMS['4stems'].meta
 *   out/stems_4stems_{vocals,drums,bass,other}.js    -> KS_STEMS['4stems'].w[stem]  (base64 weights)
 *   TensorFlow.js 4.x as window.KSBP.tf (or opts.tf / window.tf)
 * (the optional 2-stem pack sets KS_STEMS['2stems'] the same way: vocals / accompaniment)
 *
 * API
 *   const r = await KSStems.separate(left, right, sr, opts)
 *     left, right : Float32Array, same length, any sample rate (mono: pass the same array twice, or right = null)
 *     opts.onProgress(p)   0..1
 *     opts.cancel          function polled between steps; return true to abort (the promise rejects with
 *                          an Error whose name is 'AbortError'). opts.signal (AbortSignal) works too.
 *     opts.tf              TensorFlow.js namespace (default window.KSBP.tf, then window.tf)
 *     opts.model           '4stems' (default when loaded) | '2stems'
 *     opts.stems           subset of stem names to synthesise, e.g. ['vocals'] (all networks still run)
 *     opts.chunkFrames     frames per network call, multiple of 64 (default 512 = 11.9 s, 128 on the cpu backend;
 *                          256 halves the activation memory for ~10 % more time)
 *     opts.highBand        'extend' (default): above 11 kHz reuse each stem's average mask of the top band, so the
 *                          stems keep their treble and still add up to the mix; 'zero': Spleeter's behaviour
 *     opts.deconv          'auto' (default) | 'direct' | 'subpixel': how the decoder's transposed convolutions run;
 *                          'auto' picks 'subpixel' on the wasm backend and on webgl with TF.js < 4.3 (whose transposed
 *                          convolution is ~3.5x slower), 'direct' otherwise. Same output either way.
 *     opts.freeStrings     drop the base64 strings once the tensors exist (default true; saves ~40 MB. After
 *                          dispose() or a backend switch the weights scripts must then be loaded again)
 *     opts.keepModel       keep the networks on the GPU after the call (default true)
 *   r = { sr: 44100, stems: { vocals: [L, R], drums: [L, R], bass: [L, R], other: [L, R] }, model, ms: {...} }
 *     Output is always 44.1 kHz (the model's rate), same duration as the input. The stems add up to the input mix.
 *   KSStems.mix(r, {vocals: 0, drums: 1, ...}) -> [L, R]   weighted sum of stems (karaoke, no-drums, solo ...)
 *   KSStems.loadModel(tf, kind) / KSStems.dispose() / KSStems.available()
 */
(function (g) {
  'use strict';
  const SR = 44100, N = 4096, HOP = 1024, NB = N / 2 + 1, F = 1024, EXT_BINS = 64, EPS = 1e-10;

  // ---------------------------------------------------------------- weights
  let _nets = null, _netsTf = null, _netsKind = null;

  // Transposed 5x5 stride-2 convolution rewritten as a 3x3 convolution to 4x the channels + depthToSpace (exactly
  // the same result). Used where conv2dTranspose is slow: the wasm backend (~6x) and webgl before TF.js 4.3 (~3x).
  // K [5,5,co,ci] -> [3,3,ci,4*co]; output row 2y+py takes kernel rows TAP[py] at input rows y-1, y, y+1.
  function subpixelKernel(K, co, ci) {
    const TAP = [[3, 1, -1], [4, 2, 0]], out = new Float32Array(9 * ci * 4 * co);
    for (let py = 0; py < 2; py++) for (let px = 0; px < 2; px++) for (let dy = 0; dy < 3; dy++) for (let dx = 0; dx < 3; dx++) {
      const ky = TAP[py][dy], kx = TAP[px][dx]; if (ky < 0 || kx < 0) continue;
      for (let c = 0; c < co; c++) {
        const src = ((ky * 5 + kx) * co + c) * ci, oc = (py * 2 + px) * co + c;
        for (let i = 0; i < ci; i++) out[((dy * 3 + dx) * ci + i) * 4 * co + oc] = K[src + i];
      }
    }
    return out;
  }

  function b64ToBytes(b64) {
    const bin = atob(b64), n = bin.length, u = new Uint8Array(n);
    for (let i = 0; i < n; i++) u[i] = bin.charCodeAt(i);
    return u;
  }
  let _f16 = null;
  function halfTable() { // 65536-entry float16 -> float32 table
    if (_f16) return _f16;
    _f16 = new Float32Array(65536);
    for (let h = 0; h < 65536; h++) {
      const s = (h & 0x8000) ? -1 : 1, e = (h >> 10) & 31, m = h & 1023;
      _f16[h] = s * (e === 0 ? m * Math.pow(2, -24) : e === 31 ? (m ? NaN : Infinity) : (1 + m / 1024) * Math.pow(2, e - 15));
    }
    return _f16;
  }
  function decodeTensor(bytes, spec) { // spec = [name, shape, mode, offset, byteLength, (channelAxis)]
    const shape = spec[1], mode = spec[2], off = spec[3];
    let n = 1; for (const d of shape) n *= d;
    const out = new Float32Array(n);
    if (mode === 'f16') {
      const T = halfTable();
      for (let i = 0, p = off; i < n; i++, p += 2) out[i] = T[bytes[p] | (bytes[p + 1] << 8)];
      return out;
    }
    const bits = +mode.slice(1), L = (1 << (bits - 1)) - 1, axis = spec[5], nc = shape[axis];
    let inner = 1; for (let d = axis + 1; d < shape.length; d++) inner *= shape[d];
    const sc = new Float32Array(nc), dv = new DataView(bytes.buffer, bytes.byteOffset + off, nc * 4);
    for (let c = 0; c < nc; c++) sc[c] = dv.getFloat32(c * 4, true);
    let p = off + nc * 4;
    const chan = inner === 1 ? (i => i % nc) : (i => ((i / inner) | 0) % nc);
    if (bits === 8) { for (let i = 0; i < n; i++) out[i] = (bytes[p + i] - L) * sc[chan(i)]; }
    else if (bits === 6) {
      for (let i = 0; i < n; i += 4, p += 3) {
        const v = (bytes[p] << 16) | (bytes[p + 1] << 8) | bytes[p + 2];
        out[i] = ((v >> 18) - L) * sc[chan(i)];
        if (i + 1 < n) out[i + 1] = (((v >> 12) & 63) - L) * sc[chan(i + 1)];
        if (i + 2 < n) out[i + 2] = (((v >> 6) & 63) - L) * sc[chan(i + 2)];
        if (i + 3 < n) out[i + 3] = ((v & 63) - L) * sc[chan(i + 3)];
      }
    } else if (bits === 4) {
      for (let i = 0; i < n; i += 2, p++) {
        out[i] = ((bytes[p] >> 4) - L) * sc[chan(i)];
        if (i + 1 < n) out[i + 1] = ((bytes[p] & 15) - L) * sc[chan(i + 1)];
      }
    } else throw new Error('KSStems: unsupported weight format ' + mode);
    return out;
  }
  function getTf(tf) {
    tf = tf || (g.KSBP && g.KSBP.tf) || g.tf;
    if (!tf) throw new Error('KSStems: TensorFlow.js not found (window.KSBP.tf)');
    return tf;
  }
  function available() { const K = g.KS_STEMS || {}; return ['4stems', '2stems'].filter(k => K[k] && K[k].meta); }
  function dispose() {
    if (_nets) for (const s in _nets.w) for (const k in _nets.w[s]) _nets.w[s][k].dispose();
    _nets = null; _netsTf = null; _netsKind = null;
  }
  function oldWebgl(tf) { // tfjs-backend-webgl got its fast (packed) transposed convolution in 4.3.0
    const v = String(tf.version_core || (tf.version && (tf.version['tfjs-core'] || tf.version.tfjs)) || '').split('.').map(Number);
    return v.length >= 2 && isFinite(v[0]) && (v[0] < 4 || (v[0] === 4 && v[1] < 3));
  }
  const wantSubpixel = (tf, mode) => mode === 'subpixel' || (mode !== 'direct' && (tf.getBackend() === 'wasm' || (tf.getBackend() === 'webgl' && oldWebgl(tf))));
  const isLoaded = (tf, kind, sub) => !!(_nets && _netsTf === tf && _netsKind === kind && _nets.subpixel === sub && _nets.backend === tf.getBackend());
  async function loadModel(tf, kind, hooks, deconv) {
    tf = getTf(tf);
    kind = kind || available()[0];
    const sub = wantSubpixel(tf, deconv);
    if (isLoaded(tf, kind, sub)) return _nets;
    const M = (g.KS_STEMS || {})[kind];
    if (!M || !M.meta) throw new Error('KSStems: weights scripts not loaded (out/stems_' + (kind || '4stems') + '_*.js)');
    dispose();
    const meta = M.meta, w = {};
    try {
      for (let si = 0; si < meta.stems.length; si++) {
        const stem = meta.stems[si];
        if (typeof M.w[stem] !== 'string') throw new Error('KSStems: weights for "' + stem + '" are not available (script not loaded, or already freed: re-run the weights script or pass opts.freeStrings=false)');
        const bytes = b64ToBytes(M.w[stem]);
        w[stem] = {};
        for (const spec of meta.tensors[stem]) {
          const name = spec[0], shp = spec[1], data = decodeTensor(bytes, spec);
          if (sub && /^d\dw$/.test(name)) w[stem][name] = tf.tensor(subpixelKernel(data, shp[2], shp[3]), [3, 3, shp[3], 4 * shp[2]], 'float32');
          else w[stem][name] = tf.tensor(data, shp, 'float32');
        }
        if (hooks) await hooks(( si + 1) / meta.stems.length);
      }
    } catch (e) { for (const s in w) for (const k in w[s]) w[s][k].dispose(); throw e; }
    _nets = { w, meta, kind, subpixel: sub, backend: tf.getBackend() }; _netsTf = tf; _netsKind = kind;
    return _nets;
  }
  /** Frees the base64 strings once the model is on the GPU (they cannot be reloaded without re-running the scripts). */
  function freeStrings(kind) { const M = (g.KS_STEMS || {})[kind]; if (M) for (const s in M.w) M.w[s] = null; }

  // ---------------------------------------------------------------- network (Spleeter U-Net, one per stem)
  function unet(tf, w, x, act) { // x [1,T,F,2] magnitude -> estimated magnitude of the stem, same shape
    const A = { elu: t => tf.elu(t), lrelu: t => tf.leakyRelu(t, 0.2), relu: t => tf.relu(t) };
    const ea = A[act[0]], da = A[act[1]];
    return tf.tidy(() => {
      const skips = []; let h = x;
      for (let k = 1; k <= 6; k++) {
        const c = tf.add(tf.conv2d(h, w['e' + k + 'w'], 2, 'same'), w['e' + k + 'b']); skips.push(c);
        if (k < 6) h = ea(tf.add(tf.mul(c, w['e' + k + 's']), w['e' + k + 'o']));
      }
      h = skips[5];
      for (let k = 1; k <= 6; k++) {
        const tgt = k < 6 ? skips[5 - k] : x, kw = w['d' + k + 'w'];
        const up = kw.shape[0] === 3 ? tf.depthToSpace(tf.conv2d(h, kw, 1, 'same'), 2) // sub-pixel form, see subpixelKernel
          : tf.conv2dTranspose(h, kw, [1, tgt.shape[1], tgt.shape[2], kw.shape[2]], 2, 'same');
        h = da(tf.add(up, w['d' + k + 'b']));
        h = tf.add(tf.mul(h, w['d' + k + 's']), w['d' + k + 'o']);
        if (k < 6) h = tf.concat([skips[5 - k], h], 3);
      }
      const m = tf.sigmoid(tf.add(tf.conv2d(h, w.fw, 1, 'same', 'NHWC', 2), w.fb));
      return tf.mul(m, x);
    });
  }

  // ---------------------------------------------------------------- DSP
  let _win = null, _cos = null, _sin = null, _rev = null;
  function initDsp() {
    if (_win) return;
    _win = new Float32Array(N); for (let i = 0; i < N; i++) _win[i] = 0.5 - 0.5 * Math.cos(2 * Math.PI * i / N);
    _cos = new Float64Array(N / 2); _sin = new Float64Array(N / 2);
    for (let i = 0; i < N / 2; i++) { _cos[i] = Math.cos(2 * Math.PI * i / N); _sin[i] = Math.sin(2 * Math.PI * i / N); }
    _rev = new Uint16Array(N);
    for (let i = 0, b = Math.log2(N); i < N; i++) { let r = 0; for (let k = 0; k < b; k++) r |= ((i >> k) & 1) << (b - 1 - k); _rev[i] = r; }
  }
  function fft(re, im) { // in-place forward complex FFT, length N
    for (let i = 0; i < N; i++) { const j = _rev[i]; if (j > i) { let t = re[i]; re[i] = re[j]; re[j] = t; t = im[i]; im[i] = im[j]; im[j] = t; } }
    for (let size = 2; size <= N; size <<= 1) {
      const half = size >> 1, step = N / size;
      for (let i = 0; i < N; i += size) {
        for (let j = 0, k = 0; j < half; j++, k += step) {
          const wr = _cos[k], wi = -_sin[k], a = i + j, b = a + half;
          const xr = re[b] * wr - im[b] * wi, xi = re[b] * wi + im[b] * wr;
          re[b] = re[a] - xr; im[b] = im[a] - xi; re[a] += xr; im[a] += xi;
        }
      }
    }
  }
  function resample(x, sr, to, outLen) { // windowed-sinc, good enough for 48k <-> 44.1k and 22.05k -> 44.1k
    if (sr === to) return x;
    const ratio = sr / to, n = outLen || Math.round(x.length / ratio), y = new Float32Array(n);
    const fc = Math.min(1, to / sr) * 0.97, ZC = 16, half = Math.ceil(ZC / fc), OS = 512;
    const tab = new Float32Array((half + 1) * OS + 2);
    for (let i = 0; i < tab.length; i++) {
      const t = i / OS, a = Math.PI * t * fc, w = t >= half ? 0 : 0.42 + 0.5 * Math.cos(Math.PI * t / half) + 0.08 * Math.cos(2 * Math.PI * t / half);
      tab[i] = (i === 0 ? 1 : Math.sin(a) / a) * w * fc;
    }
    const M = x.length;
    for (let i = 0; i < n; i++) {
      const p = i * ratio, c = Math.floor(p); let s = 0;
      const lo = Math.max(0, c - half + 1), hi = Math.min(M - 1, c + half);
      for (let j = lo; j <= hi; j++) { const d = Math.abs(p - j) * OS, d0 = d | 0, fr = d - d0; s += x[j] * (tab[d0] + (tab[d0 + 1] - tab[d0]) * fr); }
      y[i] = s;
    }
    return y;
  }

  // ---------------------------------------------------------------- separation
  function abortError() { const e = new Error('KSStems: cancelled'); e.name = 'AbortError'; return e; }
  const tick = () => new Promise(r => setTimeout(r, 0));

  async function separate(left, right, sr, opts) {
    opts = opts || {};
    const tf = getTf(opts.tf), t00 = performance.now(), ms = { load: 0, stft: 0, model: 0, istft: 0, resample: 0 };
    const cancelled = () => (typeof opts.cancel === 'function' && opts.cancel() === true) || (opts.cancel && opts.cancel.cancelled === true) || (opts.signal && opts.signal.aborted);
    const check = () => { if (cancelled()) throw abortError(); };
    const progress = p => { if (opts.onProgress) opts.onProgress(Math.max(0, Math.min(1, p))); };
    if (!(left instanceof Float32Array)) throw new Error('KSStems: left must be a Float32Array');
    const mono = !right || right === left;
    if (!mono && right.length !== left.length) throw new Error('KSStems: channels differ in length');
    progress(0);

    let t0 = performance.now();
    const kind = opts.model || available()[0];
    const fresh = !isLoaded(tf, kind, wantSubpixel(tf, opts.deconv));
    const P_LOAD = fresh ? 0.04 : 0;
    const nets = await loadModel(tf, kind, async f => { progress(P_LOAD * f); await tick(); check(); }, opts.deconv);
    if (opts.freeStrings !== false) freeStrings(kind);
    ms.load = performance.now() - t0;
    const stemNames = nets.meta.stems, nS = stemNames.length;
    const want = stemNames.map(s => !opts.stems || opts.stems.indexOf(s) >= 0);

    t0 = performance.now();
    const xl = resample(left, sr, SR), xr = mono ? xl : resample(right, sr, SR), n = xl.length;
    ms.resample = performance.now() - t0;
    await tick(); check();
    initDsp();

    // frame t is centred on sample t*HOP (N/2 zeros in front), so the ISTFT covers every input sample 4 times
    const nT = Math.ceil(n / HOP) + 1;
    // the plain-JS cpu backend blocks the thread for the whole of one network call: keep its chunks short
    let T = Math.max(64, Math.min(4096, (opts.chunkFrames | 0) || (tf.getBackend() === 'cpu' ? 128 : 512))); T -= T % 64;
    const MARGIN = Math.min(32, T / 8); // context frames dropped at inner chunk edges
    if (nT <= T) T = Math.ceil(nT / 64) * 64;
    const starts = [];
    if (nT <= T) starts.push(0);
    else { for (let c = 0; ; c += T - 2 * MARGIN) { if (c + T >= nT) { starts.push(nT - T); break; } starts.push(c); } }

    const nch = mono ? 1 : 2, out = [];
    const olen = nT * HOP + N; // overlap-add buffers include the padding; trimmed at the end
    for (let s = 0; s < nS; s++) { out.push([]); if (want[s]) for (let c = 0; c < nch; c++) out[s].push(new Float32Array(olen)); }
    const specRe = [], specIm = [];
    for (let c = 0; c < nch; c++) { specRe.push(new Float32Array(T * NB)); specIm.push(new Float32Array(T * NB)); }
    const mag = new Float32Array(T * F * 2), re = new Float64Array(N), im = new Float64Array(N);
    const extend = opts.highBand !== 'zero', act = nets.meta.act;
    const sample = (x, i) => (i >= 0 && i < n) ? x[i] : 0;

    try {
      for (let ci = 0; ci < starts.length; ci++) {
        const c0 = starts[ci];
        // ---- STFT of this chunk (both channels with one complex FFT: re = L, im = R)
        t0 = performance.now();
        for (let t = 0; t < T; t++) {
          const f = c0 + t, o = f * HOP - N / 2, valid = f < nT;
          if (valid) for (let i = 0; i < N; i++) { const j = o + i; re[i] = sample(xl, j) * _win[i]; im[i] = mono ? 0 : sample(xr, j) * _win[i]; }
          else { re.fill(0); im.fill(0); }
          if (valid) fft(re, im);
          const b = t * NB, mb = t * F * 2;
          if (mono) {
            const R = specRe[0], I = specIm[0];
            for (let k = 0; k < NB; k++) { R[b + k] = re[k]; I[b + k] = im[k]; }
            for (let k = 0; k < F; k++) { const m = Math.sqrt(re[k] * re[k] + im[k] * im[k]); mag[mb + 2 * k] = m; mag[mb + 2 * k + 1] = m; }
          } else {
            const LR = specRe[0], LI = specIm[0], RR = specRe[1], RI = specIm[1];
            for (let k = 0; k < NB; k++) {
              const k2 = (N - k) & (N - 1), a = re[k], bb = im[k], c = re[k2], d = im[k2];
              const lr = (a + c) / 2, li = (bb - d) / 2, rr = (bb + d) / 2, ri = (c - a) / 2;
              LR[b + k] = lr; LI[b + k] = li; RR[b + k] = rr; RI[b + k] = ri;
              if (k < F) { mag[mb + 2 * k] = Math.sqrt(lr * lr + li * li); mag[mb + 2 * k + 1] = Math.sqrt(rr * rr + ri * ri); }
            }
          }
        }
        ms.stft += performance.now() - t0;
        await tick(); check();

        // ---- networks -> squared-magnitude ratio masks [T,F,2] per stem
        t0 = performance.now();
        const x = tf.tensor(mag, [1, T, F, 2]), sq = [];
        let masks;
        try {
          for (let s = 0; s < nS; s++) {
            const e = unet(tf, nets.w[stemNames[s]], x, act);
            const e2 = tf.tidy(() => tf.square(e)); e.dispose(); sq.push(e2);
            await e2.data(); // forces the GPU work now: lets the page breathe and makes cancel responsive
            progress(P_LOAD + (1 - P_LOAD) * (ci + (s + 1) / nS * 0.9) / starts.length);
            await tick(); check();
          }
          const mt = tf.tidy(() => { const tot = tf.add(tf.addN(sq), EPS); return sq.map(e2 => tf.div(tf.add(e2, EPS / nS), tot)); });
          masks = [];
          for (let s = 0; s < nS; s++) { masks.push(want[s] ? await mt[s].data() : null); mt[s].dispose(); }
        } finally { x.dispose(); sq.forEach(t => t.dispose()); }
        ms.model += performance.now() - t0;
        await tick(); check();

        // ---- masked ISTFT, overlap-add, for the frames this chunk owns
        t0 = performance.now();
        // chunk ci owns frames [from, own1): MARGIN frames at each inner edge are context only. The last chunk is
        // shifted back to end exactly at nT, so it starts where the previous one stopped.
        const own1 = ci === starts.length - 1 ? nT : c0 + T - MARGIN;
        const from = ci === 0 ? 0 : starts[ci - 1] + T - MARGIN;
        for (let s = 0; s < nS; s++) {
          if (!want[s]) continue;
          const m = masks[s], oL = out[s][0], oR = mono ? null : out[s][1];
          for (let f = from; f < own1; f++) {
            const t = f - c0, b = t * NB, mb = t * F * 2;
            let hl = 0, hr = 0;
            if (extend) { for (let k = F - EXT_BINS; k < F; k++) { hl += m[mb + 2 * k]; hr += m[mb + 2 * k + 1]; } hl /= EXT_BINS; hr /= EXT_BINS; }
            if (mono) {
              const R = specRe[0], I = specIm[0];
              for (let k = 0; k < NB; k++) {
                const gk = k < F ? (m[mb + 2 * k] + m[mb + 2 * k + 1]) / 2 : (hl + hr) / 2, vr = R[b + k] * gk, vi = I[b + k] * gk;
                re[k] = vr; im[k] = -vi; // conj: inverse transform through the forward FFT
                if (k > 0 && k < N / 2) { re[N - k] = vr; im[N - k] = vi; }
              }
            } else {
              const LR = specRe[0], LI = specIm[0], RR = specRe[1], RI = specIm[1];
              for (let k = 0; k < NB; k++) {
                const gl = k < F ? m[mb + 2 * k] : hl, gr = k < F ? m[mb + 2 * k + 1] : hr;
                const lr = LR[b + k] * gl, li = LI[b + k] * gl, rr = RR[b + k] * gr, ri = RI[b + k] * gr;
                // Z[k] = L[k] + i R[k]; Z[N-k] = conj(L[k]) + i conj(R[k]); store conj(Z) for the forward FFT
                re[k] = lr - ri; im[k] = -(li + rr);
                if (k > 0 && k < N / 2) { re[N - k] = lr + ri; im[N - k] = -(rr - li); }
              }
            }
            fft(re, im);
            const o = f * HOP, sc = 1 / (N * 1.5); // 1.5 = sum of hann^2 at hop N/4
            for (let i = 0; i < N; i++) oL[o + i] += re[i] * _win[i] * sc;
            if (oR) for (let i = 0; i < N; i++) oR[o + i] -= im[i] * _win[i] * sc; // conj(fft(conj Z)): imaginary part flips sign
          }
          if (s % 2 === 1) { await tick(); check(); }
        }
        ms.istft += performance.now() - t0;
        progress(P_LOAD + (1 - P_LOAD) * (ci + 1) / starts.length);
        await tick(); check();
      }
    } finally {
      if (opts.keepModel === false) dispose();
    }

    const stems = {};
    for (let s = 0; s < nS; s++) {
      if (!want[s]) continue;
      const L = out[s][0].subarray(N / 2, N / 2 + n), R = mono ? L : out[s][1].subarray(N / 2, N / 2 + n);
      stems[stemNames[s]] = [L, R];
    }
    ms.total = performance.now() - t00;
    for (const k in ms) ms[k] = Math.round(ms[k]);
    progress(1);
    return { sr: SR, stems, model: nets.meta.model, quant: nets.meta.quant, backend: tf.getBackend(), ms };
  }

  /** Weighted sum of stems: mix(r, {vocals: 0}) = karaoke; mix(r, {drums: 0}); mix(r, {bass: 1}, 0) = bass solo. */
  function mix(result, gains, dflt) {
    gains = gains || {}; if (dflt === undefined) dflt = 1;
    let L = null, R = null;
    for (const name in result.stems) {
      const gn = name in gains ? gains[name] : dflt; if (!gn) continue;
      const s = result.stems[name];
      if (!L) { L = new Float32Array(s[0].length); R = new Float32Array(s[0].length); }
      for (let i = 0; i < L.length; i++) { L[i] += s[0][i] * gn; R[i] += s[1][i] * gn; }
    }
    return [L, R];
  }

  g.KSStems = { separate, mix, loadModel, dispose, available, SR, _resample: resample };
})(typeof window !== 'undefined' ? window : globalThis);
