/*
 * Keystage <-> MusicXML
 *
 *   ksToMusicXML(song, opts)   -> string  (score-partwise 4.0, uncompressed .musicxml)
 *   ksFromMusicXML(input, opts)-> song    (input: string, ArrayBuffer or Uint8Array; .musicxml/.xml or zipped .mxl)
 *   ksQuantizeSong(song, opts) -> [{notes:[{t,n,d,v}]}] exactly what the exporter will notate (for tests / previews)
 *
 * No dependencies, no eval, no network. The importer needs a DOMParser (present in every browser page;
 * in Node pass one as opts.DOMParser or set globalThis.DOMParser).
 *
 * The DEFLATE decoder near the end is an independent implementation of RFC 1951 that follows the
 * canonical-Huffman decoding scheme of Mark Adler's puff.c (zlib licence) as popularised by
 * tiny-inflate (Devon Govett, MIT). See NOTES.md.
 */
(function (root) {
  'use strict';

  // ------------------------------------------------------------------ shared tables

  var GM = ('Acoustic Grand Piano|Bright Acoustic Piano|Electric Grand Piano|Honky-tonk Piano|Electric Piano 1|Electric Piano 2|Harpsichord|Clavinet|' +
    'Celesta|Glockenspiel|Music Box|Vibraphone|Marimba|Xylophone|Tubular Bells|Dulcimer|' +
    'Drawbar Organ|Percussive Organ|Rock Organ|Church Organ|Reed Organ|Accordion|Harmonica|Tango Accordion|' +
    'Acoustic Guitar (nylon)|Acoustic Guitar (steel)|Electric Guitar (jazz)|Electric Guitar (clean)|Electric Guitar (muted)|Overdriven Guitar|Distortion Guitar|Guitar Harmonics|' +
    'Acoustic Bass|Electric Bass (finger)|Electric Bass (pick)|Fretless Bass|Slap Bass 1|Slap Bass 2|Synth Bass 1|Synth Bass 2|' +
    'Violin|Viola|Cello|Contrabass|Tremolo Strings|Pizzicato Strings|Orchestral Harp|Timpani|' +
    'String Ensemble 1|String Ensemble 2|Synth Strings 1|Synth Strings 2|Choir Aahs|Voice Oohs|Synth Voice|Orchestra Hit|' +
    'Trumpet|Trombone|Tuba|Muted Trumpet|French Horn|Brass Section|Synth Brass 1|Synth Brass 2|' +
    'Soprano Sax|Alto Sax|Tenor Sax|Baritone Sax|Oboe|English Horn|Bassoon|Clarinet|' +
    'Piccolo|Flute|Recorder|Pan Flute|Blown Bottle|Shakuhachi|Whistle|Ocarina|' +
    'Lead 1 (square)|Lead 2 (sawtooth)|Lead 3 (calliope)|Lead 4 (chiff)|Lead 5 (charang)|Lead 6 (voice)|Lead 7 (fifths)|Lead 8 (bass + lead)|' +
    'Pad 1 (new age)|Pad 2 (warm)|Pad 3 (polysynth)|Pad 4 (choir)|Pad 5 (bowed)|Pad 6 (metallic)|Pad 7 (halo)|Pad 8 (sweep)|' +
    'FX 1 (rain)|FX 2 (soundtrack)|FX 3 (crystal)|FX 4 (atmosphere)|FX 5 (brightness)|FX 6 (goblins)|FX 7 (echoes)|FX 8 (sci-fi)|' +
    'Sitar|Banjo|Shamisen|Koto|Kalimba|Bagpipe|Fiddle|Shanai|' +
    'Tinkle Bell|Agogo|Steel Drums|Woodblock|Taiko Drum|Melodic Tom|Synth Drum|Reverse Cymbal|' +
    'Guitar Fret Noise|Breath Noise|Seashore|Bird Tweet|Telephone Ring|Helicopter|Applause|Gunshot').split('|');

  // Keystage kit slot (n % 12) -> GM percussion key, staff position, notehead
  var DRUMS = [
    { name: 'Kick', gm: 36, step: 'F', oct: 4 },
    { name: 'Rim', gm: 37, step: 'C', oct: 5, head: 'x' },
    { name: 'Snare', gm: 38, step: 'C', oct: 5 },
    { name: 'Clap', gm: 39, step: 'B', oct: 4, head: 'x' },
    { name: 'Snare 2', gm: 40, step: 'C', oct: 5, head: 'diamond' },
    { name: 'Low tom', gm: 41, step: 'A', oct: 4 },
    { name: 'Closed hat', gm: 42, step: 'G', oct: 5, head: 'x' },
    { name: 'Mid tom', gm: 47, step: 'D', oct: 5 },
    { name: 'Pedal hat', gm: 44, step: 'D', oct: 4, head: 'x' },
    { name: 'High tom', gm: 48, step: 'E', oct: 5 },
    { name: 'Open hat', gm: 46, step: 'G', oct: 5, head: 'circle-x' },
    { name: 'Crash', gm: 49, step: 'A', oct: 5, head: 'x' }
  ];
  // GM percussion key -> Keystage slot
  var GM2SLOT = {
    35: 0, 36: 0, 37: 1, 38: 2, 39: 3, 40: 4, 41: 5, 43: 5, 42: 6, 45: 7, 47: 7, 44: 8, 48: 9, 50: 9, 46: 10,
    49: 11, 52: 11, 55: 11, 57: 11, 51: 6, 53: 6, 59: 6, 54: 6, 69: 6, 70: 6, 82: 6, 56: 1, 75: 1, 76: 1, 77: 1,
    60: 9, 61: 7, 62: 9, 63: 7, 64: 5, 65: 9, 66: 7, 58: 11, 67: 9, 68: 7, 80: 6, 81: 10
  };
  var STEP_PC = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
  var PIANO_ENGINES = { piano: 1, grand: 1, epiano: 1, organ: 1 };
  var ENGINE_PROG = { piano: 0, grand: 0, epiano: 4, organ: 16, pluck: 24, analog: 81, fm: 81 };

  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
      .replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, '');
  }
  function clamp(x, a, b) { return x < a ? a : x > b ? b : x; }

  // ================================================================== EXPORT

  function exportConfig(song, opts) {
    opts = opts || {};
    var grid = +opts.grid > 0 ? +opts.grid : 1 / 16;
    var steps = 1;
    while (steps < 16 && steps * 2 <= Math.round(0.25 / grid + 1e-9)) steps *= 2;
    var DIV = Math.max(steps, 2) * 3;
    return {
      opts: opts, steps: steps, DIV: DIV, st: DIV / steps, T: DIV / 3,
      sig: Math.max(1, Math.round(+song.sig || 4)),
      triplets: opts.triplets !== false,
      trim: opts.trimOverlaps !== false,
      maxVoices: clamp(Math.round(opts.maxVoices || 4), 1, 4)
    };
  }

  function isDrumTrack(tr) { return !!(tr && tr.patch && tr.patch.engine === 'drums'); }

  // Quantize one track to ticks. Returns {notes:[{s,e,n,v}], trip:{beat:true}, snap:fn}
  function quantizeTrack(track, cfg) {
    var DIV = cfg.DIV, steps = cfg.steps, st = cfg.st, T = cfg.T, drum = isDrumTrack(track);
    var src = (track.notes || []).filter(function (n) { return n && isFinite(n.t) && isFinite(n.n); });
    var trip = {};
    if (cfg.triplets && steps % 3 !== 0) {
      var acc = {};
      src.forEach(function (n) {
        var t = Math.max(0, +n.t), b = Math.floor(t + 1e-6), f = t - b;
        var eS = Math.abs(f * steps - Math.round(f * steps)) / steps;
        var k = Math.round(f * 3), eT = Math.abs(f - k / 3);
        var a = acc[b] || (acc[b] = { s: 0, t: 0, inside: 0, cnt: 0 });
        a.s += eS; a.t += eT; a.cnt++;
        if ((k === 1 || k === 2) && eT < 0.05) a.inside++;
      });
      Object.keys(acc).forEach(function (b) {
        var a = acc[b];
        if (a.inside > 0 && a.t + 0.004 * a.cnt < 0.5 * a.s) trip[b] = true;
      });
    }
    function snap(x) {
      x = Math.max(0, x);
      var b = Math.floor(x + 1e-6), f = x - b;
      return trip[b] ? b * DIV + Math.round(f * 3) * T : b * DIV + Math.round(f * steps) * st;
    }
    var seen = {}, out = [];
    src.forEach(function (n) {
      var t = Math.max(0, +n.t), d = Math.max(0, +n.d || 0);
      var s = snap(t), e = snap(t + d);
      if (e <= s) e = s + (trip[Math.floor(s / DIV)] ? T : st);
      var pitch = drum ? ((Math.round(n.n) % 12) + 12) % 12 : clamp(Math.round(n.n), 0, 127);
      var v = n.v == null || !isFinite(n.v) ? 0.8 : clamp(+n.v, 0, 1);
      var key = s + ':' + pitch, o = seen[key];
      if (o) { if (e > o.e) o.e = e; if (v > o.v) o.v = v; return; }
      o = { s: s, e: e, n: pitch, v: v };
      seen[key] = o; out.push(o);
    });
    out.sort(function (a, b) { return a.s - b.s || a.n - b.n; });
    if (drum) {
      // drum lengths carry no meaning: run to the next hit, at most to the end of the beat
      var onsets = [];
      out.forEach(function (o) { if (onsets[onsets.length - 1] !== o.s) onsets.push(o.s); });
      var oi = 0;
      out.forEach(function (o) {
        while (onsets[oi] <= o.s) oi++;
        var beatEnd = (Math.floor(o.s / DIV) + 1) * DIV;
        o.e = Math.min(beatEnd, oi < onsets.length ? onsets[oi] : beatEnd);
      });
    } else {
      // same pitch re-struck while still sounding: cut the earlier one
      var last = {};
      out.forEach(function (o) {
        var p = last[o.n];
        if (p && p.e > o.s) p.e = o.s;
        last[o.n] = o;
      });
    }
    return { notes: out, trip: trip, snap: snap, drum: drum };
  }

  // Decide left/right hand for a grand staff. Sets note.staff = 1 | 2
  function assignHands(notes, DIV) {
    var i = 0, lastR = null, lastL = null;
    function near(last, c, s) { return last && s - last.s <= 4 * DIV ? Math.abs(c - last.c) : 1e9; }
    while (i < notes.length) {
      var j = i;
      while (j < notes.length && notes[j].s === notes[i].s) j++;
      var g = notes.slice(i, j), s = g[0].s, lo = g[0].n, hi = g[g.length - 1].n, k;
      if (g.length > 1 && hi - lo > 14) {
        // too wide for one hand: cheapest split (notes on the wrong side of middle C and over-stretched hands cost)
        var best = 0, bestCost = 1e9;
        for (var sp = 0; sp <= g.length; sp++) {      // g[0..sp) left hand, g[sp..) right hand
          var cost = 0;
          for (k = 0; k < g.length; k++) cost += k < sp ? Math.max(0, g[k].n - 59) : Math.max(0, 60 - g[k].n);
          if (sp > 1) cost += Math.max(0, g[sp - 1].n - lo - 12) * 0.5;
          if (sp < g.length - 1) cost += Math.max(0, hi - g[sp].n - 12) * 0.5;
          if (sp > 0 && sp < g.length) cost -= Math.min(6, g[sp].n - g[sp - 1].n) * 0.1;
          if (cost < bestCost) { bestCost = cost; best = sp; }
        }
        for (k = 0; k < g.length; k++) g[k].staff = k >= best ? 1 : 2;
      } else {
        var c = (lo + hi) / 2, staff;
        if (lo >= 60) staff = 1;
        else if (hi < 55) staff = 2;
        else {
          var dR = near(lastR, c, s), dL = near(lastL, c, s);
          staff = dR === dL ? (c >= 60 ? 1 : 2) : (dR < dL ? 1 : 2);
        }
        for (k = 0; k < g.length; k++) g[k].staff = staff;
      }
      var rs = g.filter(function (x) { return x.staff === 1; }), ls = g.filter(function (x) { return x.staff === 2; });
      if (rs.length) lastR = { s: s, c: (rs[0].n + rs[rs.length - 1].n) / 2 };
      if (ls.length) lastL = { s: s, c: (ls[0].n + ls[ls.length - 1].n) / 2 };
      i = j;
    }
  }

  // Notes struck together (same staff) that are released almost together get one common length,
  // so that they are written as one chord instead of several voices.
  function evenChordEnds(notes, cfg) {
    var nextSame = {}, i, lim = [];
    for (i = notes.length - 1; i >= 0; i--) { lim[i] = nextSame[notes[i].n] != null ? nextSame[notes[i].n] : Infinity; nextSame[notes[i].n] = notes[i].s; }
    var groups = {};
    notes.forEach(function (n, k) { var key = n.staff + ':' + n.s; (groups[key] || (groups[key] = [])).push(k); });
    Object.keys(groups).forEach(function (key) {
      var g = groups[key];
      if (g.length < 2) return;
      g.sort(function (a, b) { return notes[b].e - notes[a].e; });
      var ref = notes[g[0]];
      for (var j = 1; j < g.length; j++) {
        var n = notes[g[j]], diff = ref.e - n.e;
        if (diff > 0 && diff <= cfg.st && diff * 4 <= ref.e - ref.s && lim[g[j]] >= ref.e) n.e = ref.e;
        else if (diff > 0) ref = n;
      }
    });
  }

  // Group notes of one staff into chords and spread them over voices. Returns voices: [[chord]] with
  // chord = {s,e,notes:[note]}
  function assignVoices(notes, cfg, trip) {
    var map = {}, chords = [];
    notes.forEach(function (n) {
      var key = n.s + ':' + n.e, c = map[key];
      if (!c) { c = map[key] = { s: n.s, e: n.e, notes: [], top: n.n }; chords.push(c); }
      c.notes.push(n); if (n.n > c.top) c.top = n.n;
    });
    chords.sort(function (a, b) { return a.s - b.s || b.top - a.top || b.e - a.e; });
    var voices = [];
    function minLen(s) { return trip[Math.floor(s / cfg.DIV)] ? cfg.T : cfg.st; }
    chords.forEach(function (c) {
      var v, lastc, placed = false;
      for (v = 0; v < voices.length && !placed; v++) {
        lastc = voices[v][voices[v].length - 1];
        if (lastc.e <= c.s) { voices[v].push(c); placed = true; }
        else if (cfg.trim && lastc.s < c.s && lastc.e - c.s <= cfg.st && c.s - lastc.s >= minLen(lastc.s) &&
          (lastc.e - c.s) * 2 <= (lastc.e - lastc.s)) {
          lastc.e = c.s; voices[v].push(c); placed = true;
        }
      }
      if (placed) return;
      if (voices.length < cfg.maxVoices) { voices.push([c]); return; }
      // out of voices: squeeze into the voice that loses the least
      var bestV = 0, bestCost = 1e18;
      for (v = 0; v < voices.length; v++) {
        lastc = voices[v][voices[v].length - 1];
        var cost = lastc.s < c.s ? lastc.e - c.s : 1e9 + Math.abs(lastc.e - c.e);
        if (cost < bestCost) { bestCost = cost; bestV = v; }
      }
      lastc = voices[bestV][voices[bestV].length - 1];
      if (lastc.s < c.s) { lastc.e = c.s; voices[bestV].push(c); }
      else { c.notes.forEach(function (n) { lastc.notes.push(n); }); }
    });
    voices.forEach(function (vc) {
      vc.forEach(function (c) {
        c.notes.sort(function (a, b) { return a.n - b.n; });
        c.notes.forEach(function (n) { n.s = c.s; n.e = c.e; });
      });
    });
    return voices;
  }

  // Krumhansl-Schmuckler key estimate -> {fifths, minor}
  function estimateKey(parts) {
    var h = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], total = 0;
    parts.forEach(function (p) {
      if (p.drum) return;
      p.q.notes.forEach(function (n) { var w = n.e - n.s; h[n.n % 12] += w; total += w; });
    });
    if (!total) return { fifths: 0, minor: false };
    var MAJ = [6.35, 2.23, 3.48, 2.33, 4.38, 4.09, 2.52, 5.19, 2.39, 3.66, 2.29, 2.88];
    var MIN = [6.33, 2.68, 3.52, 5.38, 2.60, 3.53, 2.54, 4.75, 3.98, 2.69, 3.34, 3.17];
    function corr(prof, tonic) {
      var mx = 0, my = 0, i, sxy = 0, sxx = 0, syy = 0;
      for (i = 0; i < 12; i++) { mx += prof[i] / 12; my += h[i] / 12; }
      for (i = 0; i < 12; i++) {
        var x = prof[i] - mx, y = h[(i + tonic) % 12] - my;
        sxy += x * y; sxx += x * x; syy += y * y;
      }
      return sxy / Math.sqrt(sxx * syy || 1);
    }
    var best = { r: -2, pc: 0, minor: false };
    for (var t = 0; t < 12; t++) {
      var a = corr(MAJ, t), b = corr(MIN, t);
      if (a > best.r) best = { r: a, pc: t, minor: false };
      if (b > best.r) best = { r: b, pc: t, minor: true };
    }
    var rel = best.minor ? (best.pc + 3) % 12 : best.pc;
    var f = (rel * 7) % 12; if (f > 6) f -= 12;
    return { fifths: f, minor: best.minor };
  }

  // pitch-class -> {step, alter} for a key
  function spellingTable(key) {
    // positions on the line of fifths (F=-1, C=0, G=1 ...). Major: b6 b3 b7 | scale | #4 #1; minor: b2 | scale | #3 #6 #7 #4
    var lo = key.fifths - (key.minor ? 2 : 4), tab = [];
    for (var j = lo; j < lo + 12; j++) {
      var i = j, pc = (((i * 7) % 12) + 12) % 12;
      if (i < -8) i += 12; else if (i > 12) i -= 12;      // no double flats / double sharps
      tab[pc] = { step: 'FCGDAEB'.charAt((((i + 1) % 7) + 7) % 7), alter: Math.floor((i + 1) / 7) };
    }
    return tab;
  }
  function keyAlters(fifths) {
    var m = {}, i;
    for (i = 0; i < fifths; i++) m['FCGDAEB'.charAt(i)] = 1;
    for (i = 0; i < -fifths; i++) m['BEADGCF'.charAt(i)] = -1;
    return m;
  }

  var VALS = [
    { q: 4, b: 4, t: 'whole', dots: 0 }, { q: 3, b: 2, t: 'half', dots: 1 }, { q: 2, b: 2, t: 'half', dots: 0 },
    { q: 1.5, b: 1, t: 'quarter', dots: 1 }, { q: 1, b: 1, t: 'quarter', dots: 0 },
    { q: 0.75, b: 0.5, t: 'eighth', dots: 1 }, { q: 0.5, b: 0.5, t: 'eighth', dots: 0 },
    { q: 0.375, b: 0.25, t: '16th', dots: 1 }, { q: 0.25, b: 0.25, t: '16th', dots: 0 },
    { q: 0.1875, b: 0.125, t: '32nd', dots: 1 }, { q: 0.125, b: 0.125, t: '32nd', dots: 0 },
    { q: 0.0625, b: 0.0625, t: '64th', dots: 0 }
  ];
  var FLAGS = { eighth: 1, '16th': 2, '32nd': 3, '64th': 4 };

  // split [p,e) (ticks from the start of the bar, binary grid) into notatable values
  function splitStraight(p, e, DIV, isRest, out) {
    while (p < e) {
      var rem = e - p, chosen = null, d = 0;
      for (var i = 0; i < VALS.length; i++) {
        var v = VALS[i], base = v.b * DIV;
        d = v.q * DIV;
        if (d !== Math.floor(d) || base !== Math.floor(base) || d > rem) continue;
        if (v.b >= 1) {
          if (p % DIV === 0) { chosen = v; break; }
          if (!isRest && v.q === 1 && rem === DIV && (p % DIV) * 2 === DIV) { chosen = v; break; }
        } else if (p % base === 0 && Math.floor(p / DIV) === Math.floor((p + d - 1) / DIV)) { chosen = v; break; }
      }
      if (!chosen) { out.push({ p: p, dur: rem, type: null, dots: 0 }); return; }
      out.push({ p: p, dur: d, type: chosen.t, dots: chosen.dots });
      p += d;
    }
  }
  // same, aware of triplet beats. base = absolute tick of the bar start
  function splitSegment(a, b, base, cfg, trip, isRest) {
    var DIV = cfg.DIV, out = [], p = a, b0 = base / DIV;
    while (p < b) {
      var beat = Math.floor(p / DIV), bs = beat * DIV, be = bs + DIV;
      if (trip[b0 + beat] && !(p === bs && b >= be)) {
        var len = Math.min(b, be) - p;
        out.push({ p: p, dur: len, type: len >= 2 * cfg.T ? 'quarter' : 'eighth', dots: 0, tm: true, beat: beat });
        p += len;
      } else {
        var e = b, jb = Math.floor((b - 1) / DIV);
        if (trip[b0 + jb] && b < (jb + 1) * DIV && jb * DIV > p) e = jb * DIV;
        splitStraight(p, e, DIV, isRest, out);
        p = e;
      }
    }
    return out;
  }

  // ---- chord symbols: "F♯m7♭5/A" -> harmony pieces
  var KIND_TABLE = [
    ['mMaj7', 'major-minor'], ['m(maj7)', 'major-minor'], ['minMaj7', 'major-minor'], ['mM7', 'major-minor'],
    ['m7♭5', 'half-diminished'], ['ø7', 'half-diminished'], ['ø', 'half-diminished'],
    ['maj13', 'major-13th'], ['maj11', 'major-11th'], ['maj9', 'major-ninth'], ['maj7', 'major-seventh'], ['M7', 'major-seventh'],
    ['Δ7', 'major-seventh'], ['Δ', 'major-seventh'], ['M9', 'major-ninth'],
    ['min7', 'minor-seventh'], ['m13', 'minor-13th'], ['m11', 'minor-11th'], ['m9', 'minor-ninth'], ['m7', 'minor-seventh'], ['m6', 'minor-sixth'],
    ['dim7', 'diminished-seventh'], ['°7', 'diminished-seventh'], ['dim', 'diminished'], ['°', 'diminished'],
    ['aug7', 'augmented-seventh'], ['+7', 'augmented-seventh'], ['aug', 'augmented'], ['+', 'augmented'],
    ['min', 'minor'], ['maj', 'major'], ['m', 'minor'],
    ['13', 'dominant-13th'], ['11', 'dominant-11th'], ['9', 'dominant-ninth'], ['7', 'dominant'], ['6', 'major-sixth'], ['5', 'power'],
    ['sus2', 'suspended-second'], ['sus4', 'suspended-fourth'], ['sus', 'suspended-fourth'], ['', 'major']
  ];
  function parseChordName(name) {
    var s = String(name || '').trim().replace(/#/g, '♯');
    var m = /^([A-G])([♯♭b]?)(.*?)(?:\/([A-G])([♯♭b]?))?$/.exec(s);
    if (!m) return null;
    function alt(a) { return a === '♯' ? 1 : a ? -1 : 0; }
    var suffix = m[3].replace(/b(?=\d)/g, '♭'), rest = suffix, kind = null, degrees = [], i;
    for (i = 0; i < KIND_TABLE.length; i++) {
      if (rest.indexOf(KIND_TABLE[i][0]) === 0) { kind = KIND_TABLE[i][1]; rest = rest.slice(KIND_TABLE[i][0].length); break; }
    }
    var ok = true;
    rest = rest.replace(/[()\s,]/g, '');
    while (rest && ok) {
      var t;
      if ((t = /^sus(2|4)?/.exec(rest))) {
        var sk = t[1] === '2' ? 'suspended-second' : 'suspended-fourth';
        if (kind === 'dominant') degrees.push({ v: 7, a: 0, t: 'add' });
        else if (kind === 'dominant-ninth') { degrees.push({ v: 7, a: 0, t: 'add' }); degrees.push({ v: 9, a: 0, t: 'add' }); }
        else if (kind === 'dominant-13th') { degrees.push({ v: 7, a: 0, t: 'add' }); degrees.push({ v: 13, a: 0, t: 'add' }); }
        else if (kind === 'major-seventh') degrees.push({ v: 7, a: 1, t: 'add' });
        else if (kind !== 'major') { ok = false; break; }
        kind = sk;
      } else if ((t = /^add([♯♭]?)(\d+)/.exec(rest))) degrees.push({ v: +t[2], a: alt(t[1]), t: 'add' });
      else if ((t = /^no(\d+)/.exec(rest))) degrees.push({ v: +t[1], a: 0, t: 'subtract' });
      else if ((t = /^\/9/.exec(rest)) && kind === 'major-sixth') degrees.push({ v: 9, a: 0, t: 'add' });
      else if ((t = /^([♯♭])(\d+)/.exec(rest))) degrees.push({ v: +t[2], a: alt(t[1]), t: +t[2] === 5 ? 'alter' : 'add' });
      else { ok = false; break; }
      rest = rest.slice(t[0].length);
    }
    if (!ok) { kind = 'other'; degrees = []; }
    return {
      step: m[1], alter: alt(m[2]), kind: kind, text: suffix, degrees: degrees,
      bass: m[4] ? { step: m[4], alter: alt(m[5]) } : null
    };
  }
  function harmonyXML(name, staffed, offset) {
    var h = parseChordName(name);
    if (!h) {
      return '<direction placement="above"><direction-type><words>' + esc(name) + '</words></direction-type>' +
        (offset ? '<offset>' + offset + '</offset>' : '') + (staffed ? '<staff>1</staff>' : '') + '</direction>';
    }
    var x = '<harmony print-frame="no"><root><root-step>' + h.step + '</root-step>' +
      (h.alter ? '<root-alter>' + h.alter + '</root-alter>' : '') + '</root>' +
      '<kind' + (h.kind === 'other' || h.degrees.length ? ' text="' + esc(h.text) + '"' : '') + '>' + h.kind + '</kind>';
    if (h.bass) x += '<bass><bass-step>' + h.bass.step + '</bass-step>' + (h.bass.alter ? '<bass-alter>' + h.bass.alter + '</bass-alter>' : '') + '</bass>';
    h.degrees.forEach(function (d) {
      x += '<degree print-object="no"><degree-value>' + d.v + '</degree-value><degree-alter>' + d.a + '</degree-alter><degree-type>' + d.t + '</degree-type></degree>';
    });
    if (offset) x += '<offset>' + offset + '</offset>';
    if (staffed) x += '<staff>1</staff>';
    return x + '</harmony>';
  }

  // Run the pipeline up to voices for every track.
  function prepare(song, cfg) {
    var tracks = (song.tracks || []).filter(function (t) { return t; });
    if (!tracks.length) tracks = [{ name: song.name || 'Music', patch: { engine: 'piano', name: 'Piano' }, notes: [] }];
    var parts = tracks.map(function (tr, i) {
      var q = quantizeTrack(tr, cfg), eng = (tr.patch && tr.patch.engine) || 'piano';
      return { tr: tr, idx: i, id: 'P' + (i + 1), q: q, drum: q.drum, engine: eng };
    });
    var g = cfg.opts.grandStaff;
    parts.forEach(function (p) {
      var ns = p.q.notes, lo = 127, hi = 0;
      ns.forEach(function (n) { if (n.n < lo) lo = n.n; if (n.n > hi) hi = n.n; });
      var prog = p.tr.patch && p.tr.patch.prog;
      var pianoLike = !!PIANO_ENGINES[p.engine] || (p.engine === 'gm' && (prog == null || prog < 8 || (prog >= 16 && prog <= 21) || prog === 46));
      var wide = ns.length > 0 && lo <= 52 && hi >= 64;
      p.staves = !p.drum && g !== false && wide && (pianoLike || g === true) ? 2 : 1;
      // guitars and basses are written an octave above where they sound
      p.oct = !p.drum && cfg.opts.octaveTranspose !== false && p.engine === 'gm' && ((prog >= 24 && prog <= 39) || prog === 43) && hi <= 115 ? 12 : 0;
      if (p.staves === 2) assignHands(ns, cfg.DIV); else ns.forEach(function (n) { n.staff = 1; });
      if (cfg.trim && !p.drum) evenChordEnds(ns, cfg);
      p.voices = [];           // [staffIndex][voiceIndex] -> chords
      for (var s = 1; s <= p.staves; s++) {
        p.voices.push(assignVoices(ns.filter(function (n) { return n.staff === s; }), p.drum ? { DIV: cfg.DIV, st: cfg.st, T: cfg.T, trim: false, maxVoices: 1 } : cfg, p.q.trip));
      }
      if (p.staves === 1 && !p.drum) {
        // the clef that needs fewer ledger lines
        var costG = 0, costF = 0;
        ns.forEach(function (n) { var w = n.n + p.oct; costG += w < 60 ? 60 - w : w > 81 ? w - 81 : 0; costF += w > 60 ? w - 60 : w < 40 ? 40 - w : 0; });
        p.clef = costF < costG ? 'F' : 'G';
      }
    });
    return parts;
  }

  function ksQuantizeSong(song, opts) {
    var cfg = exportConfig(song || {}, opts);
    return prepare(song || {}, cfg).map(function (p) {
      var notes = p.q.notes.map(function (n) {
        return { t: n.s / cfg.DIV, n: p.drum ? 36 + n.n : n.n, d: (n.e - n.s) / cfg.DIV, v: n.v };
      });
      notes.sort(function (a, b) { return a.t - b.t || a.n - b.n; });
      return { notes: notes, staves: p.staves, drum: p.drum };
    });
  }

  function ksToMusicXML(song, opts) {
    song = song || {};
    var cfg = exportConfig(song, opts), DIV = cfg.DIV, sig = cfg.sig, ML = sig * DIV;
    opts = cfg.opts;
    var parts = prepare(song, cfg);
    var key = opts.key != null && isFinite(opts.key) ? { fifths: clamp(Math.round(opts.key), -7, 7), minor: !!opts.minor } : estimateKey(parts);
    var spell = spellingTable(key), kAlt = keyAlters(key.fifths);
    var bpm = +song.bpm > 0 ? +song.bpm : 120;

    var attachPart = parts[0];
    for (var pi = 0; pi < parts.length; pi++) if (!parts[pi].drum) { attachPart = parts[pi]; break; }

    // ---- things that hang on the first (pitched) part
    var attach = [], cuts = {}, endTick = 0;
    (song.secs || []).forEach(function (s) {
      if (!s || !isFinite(s.t)) return;
      var tk = attachPart.q.snap(+s.t);
      attach.push({ tick: tk, order: 0, xml: function (off) {
        return '<direction placement="above"><direction-type><rehearsal>' + esc(s.n) + '</rehearsal></direction-type>' +
          (off ? '<offset>' + off + '</offset>' : '') + (attachPart.staves > 1 ? '<staff>1</staff>' : '') + '</direction>';
      } });
      cuts[tk] = 1; endTick = Math.max(endTick, tk + 1);
    });
    (song.chords || []).forEach(function (c) {
      if (!c || !isFinite(c.t) || !c.n) return;
      var tk = attachPart.q.snap(+c.t);
      attach.push({ tick: tk, order: 1, xml: function (off) { return harmonyXML(c.n, attachPart.staves > 1, off); } });
      cuts[tk] = 1; endTick = Math.max(endTick, tk + 1);
    });
    attach.sort(function (a, b) { return a.tick - b.tick || a.order - b.order; });

    // ---- lyrics: words of each timed line go on successive notes of staff 1
    var loose = [];
    (function () {
      var lines = [];
      (song.lyr || []).forEach(function (l) {
        if (!l || l.x == null || !String(l.x).trim()) return;
        if (l.t == null || !isFinite(l.t)) loose.push(String(l.x)); else lines.push({ tick: attachPart.q.snap(+l.t), x: String(l.x).trim() });
      });
      if (!lines.length) return;
      lines.sort(function (a, b) { return a.tick - b.tick; });
      var byOnset = {}, onsets = [];
      if (!attachPart.drum) {
        (attachPart.voices[0] || []).forEach(function (vc) {
          vc.forEach(function (c) { if (!byOnset[c.s]) { byOnset[c.s] = c; onsets.push(c.s); } });
        });
      }
      onsets.sort(function (a, b) { return a - b; });
      var oi = 0;
      lines.forEach(function (ln, li) {
        while (oi < onsets.length && onsets[oi] < ln.tick) oi++;
        var limit = li + 1 < lines.length ? lines[li + 1].tick : Infinity;
        var avail = [];
        for (var k = oi; k < onsets.length && onsets[k] < limit; k++) avail.push(onsets[k]);
        if (!avail.length) { loose.push(ln.x); return; }
        var words = ln.x.split(/\s+/);
        avail.forEach(function (on, k) {
          if (k >= words.length) return;
          var last = k === avail.length - 1 || k === words.length - 1;
          byOnset[on].lyric = { text: last ? words.slice(k).join(' ') : words[k], end: last };
        });
        oi += avail.length;
      });
    })();

    parts.forEach(function (p) { p.q.notes.forEach(function (n) { if (n.e > endTick) endTick = n.e; }); });
    var nMeasures = Math.max(1, Math.ceil(endTick / ML));

    // ---- header
    var x = [];
    x.push('<?xml version="1.0" encoding="UTF-8"?>');
    x.push('<!DOCTYPE score-partwise PUBLIC "-//Recordare//DTD MusicXML 4.0 Partwise//EN" "http://www.musicxml.org/dtds/partwise.dtd">');
    x.push('<score-partwise version="4.0">');
    x.push('<work><work-title>' + esc(opts.title || song.name || 'Untitled') + '</work-title></work>');
    var date = opts.date || new Date().toISOString().slice(0, 10);
    x.push('<identification>' + (opts.composer ? '<creator type="composer">' + esc(opts.composer) + '</creator>' : '') +
      '<encoding><software>' + esc(opts.software || 'Keystage') + '</software><encoding-date>' + esc(date) + '</encoding-date></encoding>' +
      (loose.length ? '<miscellaneous><miscellaneous-field name="keystage-lyrics">' + esc(loose.join('\n')) + '</miscellaneous-field></miscellaneous>' : '') +
      '</identification>');
    x.push('<part-list>');
    var chan = 0;
    parts.forEach(function (p) {
      var tr = p.tr, patch = tr.patch || {}, nm = tr.name || patch.name || ('Track ' + (p.idx + 1));
      var s = '<score-part id="' + p.id + '"><part-name>' + esc(nm) + '</part-name>';
      if (p.drum) {
        var used = {};
        p.q.notes.forEach(function (n) { used[n.n] = 1; });
        var slots = Object.keys(used).map(Number).sort(function (a, b) { return a - b; });
        if (!slots.length) slots = [0];
        slots.forEach(function (sl) { s += '<score-instrument id="' + p.id + '-I' + (DRUMS[sl].gm + 1) + '"><instrument-name>' + esc(DRUMS[sl].name) + '</instrument-name></score-instrument>'; });
        slots.forEach(function (sl) {
          s += '<midi-instrument id="' + p.id + '-I' + (DRUMS[sl].gm + 1) + '"><midi-channel>10</midi-channel><midi-program>1</midi-program><midi-unpitched>' + (DRUMS[sl].gm + 1) + '</midi-unpitched></midi-instrument>';
        });
      } else {
        var prog = p.engine === 'gm' ? clamp(Math.round(+patch.prog || 0), 0, 127) : (ENGINE_PROG[p.engine] != null ? ENGINE_PROG[p.engine] : 0);
        var ch = (chan % 15) + 1; if (ch >= 10) ch++; chan++;
        s += '<score-instrument id="' + p.id + '-I1"><instrument-name>' + esc(patch.name || GM[prog]) + '</instrument-name></score-instrument>' +
          '<midi-instrument id="' + p.id + '-I1"><midi-channel>' + ch + '</midi-channel><midi-program>' + (prog + 1) + '</midi-program></midi-instrument>';
      }
      x.push(s + '</score-part>');
    });
    x.push('</part-list>');

    // ---- parts
    parts.forEach(function (p) {
      var trip = p.q.trip, isAttach = p === attachPart, drum = p.drum;
      // per voice cursor into its chord list
      var streams = [];
      p.voices.forEach(function (vs, si) {
        if (!vs.length) vs = [[]];
        vs.forEach(function (vc, vi) { streams.push({ staff: si + 1, vi: vi, voice: si * 4 + vi + 1, chords: vc, at: 0 }); });
      });
      var ai = 0;
      x.push('<part id="' + p.id + '">');
      for (var m = 0; m < nMeasures; m++) {
        var ms = m * ML, me = ms + ML, o = ['<measure number="' + (m + 1) + '">'];
        if (m === 0) {
          var a = '<attributes><divisions>' + DIV + '</divisions><key><fifths>' + (drum ? 0 : key.fifths) + '</fifths>' +
            (drum ? '' : '<mode>' + (key.minor ? 'minor' : 'major') + '</mode>') + '</key>' +
            '<time><beats>' + sig + '</beats><beat-type>4</beat-type></time>';
          if (p.staves > 1) a += '<staves>2</staves><clef number="1"><sign>G</sign><line>2</line></clef><clef number="2"><sign>F</sign><line>4</line></clef>';
          else if (drum) a += '<clef><sign>percussion</sign><line>2</line></clef>';
          else a += p.clef === 'F' ? '<clef><sign>F</sign><line>4</line></clef>' : '<clef><sign>G</sign><line>2</line></clef>';
          if (p.oct) a += '<transpose><diatonic>0</diatonic><chromatic>0</chromatic><octave-change>-1</octave-change></transpose>';
          o.push(a + '</attributes>');
          if (p.idx === 0) {
            o.push('<direction placement="above"><direction-type><metronome><beat-unit>quarter</beat-unit><per-minute>' +
              (Math.round(bpm * 100) / 100) + '</per-minute></metronome></direction-type>' + (p.staves > 1 ? '<staff>1</staff>' : '') +
              '<sound tempo="' + (Math.round(bpm * 100) / 100) + '"/></direction>');
          }
        }
        // collect what each voice does in this bar
        var active = [], perStaff = {};
        streams.forEach(function (st) {
          var segs = [], k = st.at;
          while (k < st.chords.length && st.chords[k].e <= ms) k++;
          st.at = k;
          for (; k < st.chords.length && st.chords[k].s < me; k++) {
            var c = st.chords[k];
            segs.push({ a: Math.max(c.s, ms) - ms, b: Math.min(c.e, me) - ms, chord: c, prev: c.s < ms, next: c.e > me });
          }
          if (segs.length || st.vi === 0) { active.push({ st: st, segs: segs }); perStaff[st.staff] = (perStaff[st.staff] || 0) + 1; }
        });
        active.forEach(function (av, n) {
          var st = av.st, primary = isAttach && st.staff === 1 && st.vi === 0, atoms = [], pos = 0;
          if (n > 0) o.push('<backup><duration>' + ML + '</duration></backup>');
          function rest(a, b) {
            if (b <= a) return;
            var pts = [a], t;
            if (primary) for (t = a + 1; t < b; t++) if (cuts[ms + t]) pts.push(t);
            pts.push(b);
            for (t = 0; t + 1 < pts.length; t++) {
              splitSegment(pts[t], pts[t + 1], ms, cfg, trip, true).forEach(function (pc) { pc.rest = true; atoms.push(pc); });
            }
          }
          if (!av.segs.length) {
            var hasCut = false;
            if (primary) for (var t2 = 1; t2 < ML; t2++) if (cuts[ms + t2]) { hasCut = true; break; }
            if (hasCut) rest(0, ML); else atoms.push({ p: 0, dur: ML, rest: true, whole: true });
          }
          av.segs.forEach(function (sg) {
            rest(pos, sg.a);
            var pcs = splitSegment(sg.a, sg.b, ms, cfg, trip, false);
            pcs.forEach(function (pc, i) {
              pc.chord = sg.chord;
              pc.tieStop = i > 0 || sg.prev;
              pc.tieStart = i < pcs.length - 1 || sg.next;
              atoms.push(pc);
            });
            pos = sg.b;
          });
          if (av.segs.length) rest(pos, ML);
          // tuplet brackets
          var i, j;
          for (i = 0; i < atoms.length; i++) {
            if (!atoms[i].tm) continue;
            j = i;
            while (j + 1 < atoms.length && atoms[j + 1].tm && atoms[j + 1].beat === atoms[i].beat) j++;
            atoms[i].tupStart = true; atoms[j].tupStop = true; i = j;
          }
          // beams: runs of flagged notes inside one beat
          for (i = 0; i < atoms.length; i++) {
            if (atoms[i].rest || !FLAGS[atoms[i].type]) continue;
            var bt = Math.floor(atoms[i].p / DIV);
            j = i;
            while (j + 1 < atoms.length && !atoms[j + 1].rest && FLAGS[atoms[j + 1].type] && Math.floor(atoms[j + 1].p / DIV) === bt) j++;
            if (j > i) {
              for (var k2 = i; k2 <= j; k2++) {
                var fl = FLAGS[atoms[k2].type], bm = [];
                for (var L = 1; L <= fl; L++) {
                  var pv = k2 > i && FLAGS[atoms[k2 - 1].type] >= L, nx = k2 < j && FLAGS[atoms[k2 + 1].type] >= L;
                  bm.push(pv && nx ? 'continue' : nx ? 'begin' : pv ? 'end' : (k2 === i ? 'forward hook' : 'backward hook'));
                }
                atoms[k2].beams = bm;
              }
            }
            i = j;
          }
          var stem = drum ? 'up' : perStaff[st.staff] > 1 ? (st.vi === 0 ? 'up' : st.vi === 1 ? 'down' : null) : null;
          var accState = {};
          atoms.forEach(function (at) {
            if (primary) {
              while (ai < attach.length && attach[ai].tick < ms + at.p + at.dur) {
                o.push(attach[ai].xml(Math.max(0, attach[ai].tick - (ms + at.p))));
                ai++;
              }
            }
            var common = '<duration>' + at.dur + '</duration>';
            var tail = '<voice>' + st.voice + '</voice>' + (at.type ? '<type>' + at.type + '</type>' : '') + (at.dots ? '<dot/>' : '');
            var tm = at.tm ? '<time-modification><actual-notes>3</actual-notes><normal-notes>2</normal-notes></time-modification>' : '';
            var staffX = p.staves > 1 ? '<staff>' + st.staff + '</staff>' : '';
            var tup = (at.tupStart ? '<tuplet type="start" bracket="yes"/>' : '') + (at.tupStop ? '<tuplet type="stop"/>' : '');
            if (at.rest) {
              o.push('<note><rest' + (at.whole ? ' measure="yes"' : '') + '/>' + common + tail + tm + staffX +
                (tup ? '<notations>' + tup + '</notations>' : '') + '</note>');
              return;
            }
            var ties = (at.tieStop ? '<tie type="stop"/>' : '') + (at.tieStart ? '<tie type="start"/>' : '');
            var tied = (at.tieStop ? '<tied type="stop"/>' : '') + (at.tieStart ? '<tied type="start"/>' : '');
            var beams = '';
            (at.beams || []).forEach(function (b, bi) { beams += '<beam number="' + (bi + 1) + '">' + b + '</beam>'; });
            at.chord.notes.forEach(function (nt, ci) {
              var s = '<note', body, acc = '', head = '', inst = '';
              if (!at.tieStop && Math.abs(nt.v - 0.8) > 0.005) s += ' dynamics="' + (Math.round(nt.v * 127 / 90 * 1000) / 10) + '"';
              s += '>' + (ci ? '<chord/>' : '');
              if (drum) {
                var dr = DRUMS[nt.n];
                body = '<unpitched><display-step>' + dr.step + '</display-step><display-octave>' + dr.oct + '</display-octave></unpitched>';
                inst = '<instrument id="' + p.id + '-I' + (dr.gm + 1) + '"/>';
                if (dr.head) head = '<notehead>' + dr.head + '</notehead>';
              } else {
                var sp = spell[nt.n % 12], oct = Math.floor((nt.n + p.oct - sp.alter) / 12) - 1, ak = sp.step + oct;
                body = '<pitch><step>' + sp.step + '</step>' + (sp.alter ? '<alter>' + sp.alter + '</alter>' : '') + '<octave>' + oct + '</octave></pitch>';
                var cur = accState[ak] != null ? accState[ak] : (kAlt[sp.step] || 0);
                if (!at.tieStop) {
                  if (cur !== sp.alter) acc = '<accidental>' + ({ '-2': 'flat-flat', '-1': 'flat', 0: 'natural', 1: 'sharp', 2: 'double-sharp' })[sp.alter] + '</accidental>';
                  accState[ak] = sp.alter;
                }
              }
              s += body + common + ties + inst + tail + acc + tm + (stem ? '<stem>' + stem + '</stem>' : '') + head + staffX + (ci ? '' : beams);
              if (tied || (tup && !ci)) s += '<notations>' + tied + (ci ? '' : tup) + '</notations>';
              if (!ci && !at.tieStop && at.chord.lyric) {
                s += '<lyric number="1"><syllabic>single</syllabic><text>' + esc(at.chord.lyric.text) + '</text>' + (at.chord.lyric.end ? '<end-line/>' : '') + '</lyric>';
              }
              o.push(s + '</note>');
            });
          });
        });
        if (m === nMeasures - 1) o.push('<barline location="right"><bar-style>light-heavy</bar-style></barline>');
        o.push('</measure>');
        x.push(o.join('\n'));
      }
      x.push('</part>');
    });
    x.push('</score-partwise>');
    return x.join('\n') + '\n';
  }

  // ================================================================== IMPORT

  function nm(el) { return el.localName || el.nodeName; }
  function kids(el, name) {
    var r = [];
    for (var c = el.firstChild; c; c = c.nextSibling) if (c.nodeType === 1 && (!name || nm(c) === name)) r.push(c);
    return r;
  }
  function kid(el, name) {
    for (var c = el ? el.firstChild : null; c; c = c.nextSibling) if (c.nodeType === 1 && nm(c) === name) return c;
    return null;
  }
  function text(el) { return el ? String(el.textContent || '').replace(/\s+/g, ' ').trim() : ''; }
  function ktext(el, name) { var c = kid(el, name); return c ? text(c) : null; }
  function knum(el, name, def) { var t = ktext(el, name); var v = t == null || t === '' ? NaN : parseFloat(t); return isFinite(v) ? v : def; }
  function attr(el, name) { return el && el.getAttribute ? el.getAttribute(name) : null; }
  function find(el, path) { for (var i = 0; el && i < path.length; i++) el = kid(el, path[i]); return el; }

  var KIND_NAME = {
    major: '', minor: 'm', augmented: 'aug', diminished: 'dim', dominant: '7', 'major-seventh': 'maj7', 'minor-seventh': 'm7',
    'diminished-seventh': 'dim7', 'augmented-seventh': 'aug7', 'half-diminished': 'm7♭5', 'major-minor': 'mMaj7',
    'major-sixth': '6', 'minor-sixth': 'm6', 'dominant-ninth': '9', 'major-ninth': 'maj9', 'minor-ninth': 'm9',
    'dominant-11th': '11', 'major-11th': 'maj11', 'minor-11th': 'm11', 'dominant-13th': '13', 'major-13th': 'maj13', 'minor-13th': 'm13',
    'suspended-second': 'sus2', 'suspended-fourth': 'sus4', power: '5', pedal: 'ped', Neapolitan: 'N6', Italian: 'It6', French: 'Fr6', German: 'Ger6', Tristan: 'Tristan'
  };
  var DYN = { pppppp: 5, ppppp: 8, pppp: 10, ppp: 16, pp: 33, p: 49, mp: 64, mf: 80, f: 96, ff: 112, fff: 127, ffff: 127, fffff: 127, ffffff: 127, sf: 112, sfz: 112, fz: 112, sffz: 120, rfz: 104, rf: 104, fp: 96, sfp: 96, sfpp: 96, n: 5 };
  var UNIT_Q = { maxima: 32, long: 16, breve: 8, whole: 4, half: 2, quarter: 1, eighth: 0.5, '16th': 0.25, '32nd': 0.125, '64th': 0.0625 };

  function acc(a) { a = Math.round(a || 0); return a > 0 ? '♯♯'.slice(0, Math.min(a, 2)) : a < 0 ? '♭♭'.slice(0, Math.min(-a, 2)) : ''; }

  function harmonyName(h) {
    var r = kid(h, 'root');
    if (!r) return null;
    var step = ktext(r, 'root-step');
    if (!step || !/^[A-G]$/.test(step)) return null;
    var name = step + acc(knum(r, 'root-alter', 0));
    var k = kid(h, 'kind'), kind = k ? text(k) : 'major', suffix;
    if (kind === 'none') return null;
    if (KIND_NAME[kind] != null) suffix = KIND_NAME[kind];
    else suffix = (attr(k, 'text') || '').replace(/#/g, '♯').replace(/b(?=\d)/g, '♭');
    var degs = kids(h, 'degree').map(function (d) {
      return { v: knum(d, 'degree-value', 0), a: knum(d, 'degree-alter', 0), t: ktext(d, 'degree-type') || 'add' };
    });
    if (kind === 'other') degs = [];
    function take(v, a) {
      for (var i = 0; i < degs.length; i++) if (degs[i].t === 'add' && degs[i].v === v && degs[i].a === a) { degs.splice(i, 1); return true; }
      return false;
    }
    if (kind === 'suspended-fourth' || kind === 'suspended-second') {
      if (take(7, 0)) suffix = (take(13, 0) ? '13' : take(9, 0) ? '9' : '7') + suffix;
      else if (take(7, 1)) suffix = 'maj7' + suffix;
    }
    degs.forEach(function (d) {
      if (!d.v) return;
      if (d.t === 'subtract') suffix += 'no' + d.v;
      else if (d.t === 'add' && !d.a) suffix += 'add' + d.v;
      else suffix += (d.a ? acc(d.a) : '') + d.v;
    });
    name += suffix;
    var b = kid(h, 'bass');
    if (b && ktext(b, 'bass-step')) name += '/' + ktext(b, 'bass-step') + acc(knum(b, 'bass-alter', 0));
    return name;
  }

  function guessProgram(name) {
    var s = String(name || '').toLowerCase(), T = [
      [/drum|percussion|kit\b/, -1], [/e(lectric|\.)?\s*piano|rhodes/, 4], [/harpsichord|cembalo/, 6], [/piano|klavier/, 0],
      [/organ|orgel/, 19], [/accordion/, 21], [/bass guitar|electric bass|e-bass/, 33], [/guitar|gitarre/, 24],
      [/contrabass|double bass|kontrabass/, 43], [/violoncello|cello/, 42], [/viola|bratsche/, 41], [/violin|violine|fiddle/, 40],
      [/harp|harfe/, 46], [/timpani|pauken/, 47], [/strings|streicher/, 48],
      [/soprano|alto\b|alt\b|tenor|bass\b|bassus|choir|voice|vocal|cantus|chor/, 52],
      [/trumpet|trompete|cornet/, 56], [/trombone|posaune/, 57], [/tuba/, 58], [/horn/, 60],
      [/sax/, 65], [/oboe/, 68], [/english horn|cor anglais/, 69], [/bassoon|fagott/, 70], [/clarinet|klarinette/, 71],
      [/piccolo/, 72], [/flute|fl[oö]te/, 73], [/recorder/, 74], [/vibraphone/, 11], [/marimba/, 12], [/xylophone/, 13], [/glockenspiel/, 9], [/celesta/, 8]
    ];
    for (var i = 0; i < T.length; i++) if (T[i][0].test(s)) return T[i][1];
    return null;
  }

  function drumSlotFromDisplay(step, oct, head) {
    var cross = /x|cross|triangle|diamond|slash/.test(head || '');
    var pos = (oct || 4) * 7 + 'CDEFGAB'.indexOf(step || 'C');   // C4 = 28
    if (pos <= 29) return cross ? 8 : 0;          // D4 and below: pedal hat / kick
    if (pos <= 31) return 0;                      // E4,F4 kick
    if (pos === 32) return 5;                     // G4 floor tom
    if (pos === 33) return cross ? 3 : 5;         // A4 low tom
    if (pos === 34) return cross ? 3 : 7;         // B4
    if (pos === 35) return cross ? 1 : 2;         // C5 snare / rim
    if (pos === 36) return cross ? 6 : 7;         // D5 mid tom
    if (pos === 37) return cross ? 6 : 9;         // E5 high tom
    if (pos === 38) return cross ? 6 : 9;         // F5 (ride)
    if (pos === 39) return /circle/.test(head || '') ? 10 : cross ? 6 : 9;   // G5 hats
    return 11;                                    // A5 and above: cymbals
  }

  function ksFromMusicXML(input, opts) {
    opts = opts || {};
    var warnings = [], warned = {};
    function warn(w) { if (!warned[w]) { warned[w] = 1; warnings.push(w); } }
    var xml = toXMLText(input);
    var P = opts.DOMParser || root.DOMParser;
    if (!P) throw new Error('ksFromMusicXML: no DOMParser available');
    var doc = new P().parseFromString(xml.replace(/^﻿/, '').replace(/^\s+/, ''), 'application/xml');
    var top = doc && doc.documentElement;
    if (!top || (nm(top) !== 'score-partwise' && nm(top) !== 'score-timewise')) {
      throw new Error('Not a MusicXML score' + (top ? ' (root element <' + nm(top) + '>)' : ''));
    }

    // ---- part list
    var partInfo = {}, partOrder = [];
    kids(kid(top, 'part-list') || top, 'score-part').forEach(function (sp) {
      var id = attr(sp, 'id'), info = { id: id, name: ktext(sp, 'part-name') || '', unp: {}, prog: null, ch10: false, nUnp: 0, instName: '' };
      var si = kid(sp, 'score-instrument');
      if (si) info.instName = ktext(si, 'instrument-name') || '';
      kids(sp, 'midi-instrument').forEach(function (mi) {
        var ch = knum(mi, 'midi-channel', 0), pr = knum(mi, 'midi-program', NaN), un = knum(mi, 'midi-unpitched', NaN);
        if (ch === 10) info.ch10 = true;
        if (isFinite(un)) { info.unp[attr(mi, 'id')] = un - 1; info.nUnp++; info.lastUnp = un - 1; }
        else if (isFinite(pr) && info.prog == null) info.prog = clamp(Math.round(pr) - 1, 0, 127);
        if (isFinite(pr) && info.progAny == null) info.progAny = clamp(Math.round(pr) - 1, 0, 127);
      });
      partInfo[id] = info; partOrder.push(id);
    });

    // ---- gather measures per part (partwise or timewise)
    var raw = {};
    function addMeasure(pid, el, mel, mi) {
      if (!partInfo[pid]) { partInfo[pid] = { id: pid, name: '', unp: {}, prog: null, ch10: false, nUnp: 0, instName: '' }; partOrder.push(pid); }
      (raw[pid] || (raw[pid] = []))[mi] = { el: el, implicit: attr(mel, 'implicit') === 'yes' };
    }
    if (nm(top) === 'score-partwise') {
      kids(top, 'part').forEach(function (p) { kids(p, 'measure').forEach(function (m, i) { addMeasure(attr(p, 'id'), m, m, i); }); });
    } else {
      kids(top, 'measure').forEach(function (m, i) { kids(m, 'part').forEach(function (p) { addMeasure(attr(p, 'id'), p, m, i); }); });
    }
    var nMeas = 0;
    partOrder.forEach(function (id) { if (raw[id]) nMeas = Math.max(nMeas, raw[id].length); });

    // ---- pass 1: every part, written order
    var struct = [];          // per measure index: repeat info merged over the parts
    for (var mi0 = 0; mi0 < nMeas; mi0++) struct.push({ len: 0, nominal: 0, fwd: false, bwd: 0, endStart: null, endStop: false, implicit: false });
    var tempos = [], firstTime = null, timeChanged = false;

    var parsed = partOrder.filter(function (id) { return raw[id]; }).map(function (id) {
      var info = partInfo[id], st = { div: 1, tr: 0, vel: 0.8, timeQ: 4 }, out = [];
      info.perc = false; info.pitched = 0; info.unpitched = 0;
      for (var mi = 0; mi < nMeas; mi++) {
        var rm = raw[id][mi], M = { notes: [], harm: [], secs: [], lyr: [] }, S = struct[mi];
        out.push(M);
        if (!rm) continue;
        if (rm.implicit) S.implicit = true;
        var cursor = 0, lastStart = 0, len = 0;
        for (var c = rm.el.firstChild; c; c = c.nextSibling) {
          if (c.nodeType !== 1) continue;
          var tag = nm(c);
          if (tag === 'note') {
            if (kid(c, 'grace')) { info.grace = true; continue; }
            var dur = knum(c, 'duration', 0) / st.div, chord = !!kid(c, 'chord'), start = chord ? lastStart : cursor;
            if (!chord) { lastStart = cursor; cursor += dur; if (cursor > len) len = cursor; }
            if (kid(c, 'rest') || kid(c, 'cue')) continue;
            var pe = kid(c, 'pitch'), ue = kid(c, 'unpitched'), note = { t: start, d: dur, v: st.vel };
            if (pe) {
              var stp = ktext(pe, 'step');
              note.n = 12 * (knum(pe, 'octave', 4) + 1) + (STEP_PC[stp] || 0) + Math.round(knum(pe, 'alter', 0)) + st.tr;
              info.pitched++;
            } else if (ue) {
              var ie = kid(c, 'instrument'), iid = ie ? attr(ie, 'id') : null, gm = null;
              if (iid != null && info.unp[iid] != null) gm = info.unp[iid];
              else if (iid == null && info.nUnp === 1) gm = info.lastUnp;
              note.drum = true;
              note.slot = gm != null && GM2SLOT[gm] != null ? GM2SLOT[gm]
                : drumSlotFromDisplay(ktext(ue, 'display-step'), knum(ue, 'display-octave', 4), ktext(c, 'notehead'));
              info.unpitched++;
            } else continue;
            var dynA = parseFloat(attr(c, 'dynamics'));
            if (isFinite(dynA)) note.v = clamp(Math.round(dynA * 0.9 / 127 * 1000) / 1000, 0.02, 1);
            kids(c, 'tie').forEach(function (t) { if (attr(t, 'type') === 'start') note.ts = true; else if (attr(t, 'type') === 'stop') note.te = true; });
            if (!note.ts && !note.te) {
              kids(c, 'notations').forEach(function (no) {
                kids(no, 'tied').forEach(function (t) { if (attr(t, 'type') === 'start') note.ts = true; else if (attr(t, 'type') === 'stop') note.te = true; });
              });
            }
            if (!note.te) {
              kids(c, 'lyric').forEach(function (ly) {
                var tx = '';
                for (var q = ly.firstChild; q; q = q.nextSibling) {
                  if (q.nodeType !== 1) continue;
                  if (nm(q) === 'text') tx += String(q.textContent || '');
                  else if (nm(q) === 'elision') tx += ' ';
                }
                tx = tx.replace(/\s+/g, ' ').trim();
                if (!tx) return;
                var syl = ktext(ly, 'syllabic') || 'single';
                M.lyr.push({ t: start, d: dur, x: tx, join: syl === 'begin' || syl === 'middle', num: attr(ly, 'number') || attr(ly, 'name') || '1',
                  end: !!(kid(ly, 'end-line') || kid(ly, 'end-paragraph')) });
              });
            }
            if (dur > 0) M.notes.push(note);
          } else if (tag === 'backup') {
            cursor = Math.max(0, cursor - knum(c, 'duration', 0) / st.div);
          } else if (tag === 'forward') {
            cursor += knum(c, 'duration', 0) / st.div; if (cursor > len) len = cursor;
          } else if (tag === 'attributes') {
            var dv = knum(c, 'divisions', NaN);
            if (dv > 0) st.div = dv;
            var te = kid(c, 'time');
            if (te) {
              var bs = kids(te, 'beats'), bts = kids(te, 'beat-type'), q4 = 0;
              bs.forEach(function (b, i) {
                var sum = 0;
                text(b).split('+').forEach(function (z) { sum += parseFloat(z) || 0; });
                q4 += sum * 4 / (parseFloat(text(bts[i] || bts[0])) || 4);
              });
              if (q4 > 0) {
                st.timeQ = q4;
                if (firstTime == null) firstTime = { q: q4, beats: text(bs[0]), type: text(bts[0]) };
                else if (Math.abs(firstTime.q - q4) > 1e-6) timeChanged = true;
              }
            }
            kids(c, 'transpose').forEach(function (tp) {
              st.tr = Math.round(knum(tp, 'chromatic', 0)) + 12 * Math.round(knum(tp, 'octave-change', 0)) - (kid(tp, 'double') ? 12 : 0);
            });
            kids(c, 'clef').forEach(function (cl) { if (ktext(cl, 'sign') === 'percussion') info.perc = true; });
          } else if (tag === 'direction' || tag === 'sound') {
            var pos = cursor, snd = tag === 'sound' ? c : kid(c, 'sound'), gotTempo = false;
            if (tag === 'direction') {
              pos = Math.max(0, cursor + knum(c, 'offset', 0) / st.div);
              kids(c, 'direction-type').forEach(function (dt) {
                kids(dt).forEach(function (d) {
                  var tg = nm(d);
                  if (tg === 'rehearsal') { if (text(d)) M.secs.push({ t: pos, n: text(d) }); }
                  else if (tg === 'words') {
                    var w = text(d);
                    if (/^(intro|verse|chorus|bridge|outro|pre[- ]?chorus|refrain|interlude|solo|coda|ending|hook|break)\b.{0,12}$/i.test(w)) M.secs.push({ t: pos, n: w });
                  } else if (tg === 'dynamics') {
                    var dk = kid(d, null);
                    for (var z = d.firstChild; z; z = z.nextSibling) if (z.nodeType === 1 && DYN[nm(z)] != null) { st.vel = Math.round(DYN[nm(z)] / 127 * 1000) / 1000; break; }
                    void dk;
                  } else if (tg === 'metronome') {
                    var unit = ktext(d, 'beat-unit'), pm = parseFloat(String(ktext(d, 'per-minute') || '').replace(/[^\d.]/g, ''));
                    if (unit && UNIT_Q[unit] && pm > 0 && !kid(d, 'metronome-note')) {
                      var f = UNIT_Q[unit];
                      // only the dots that directly follow the first beat-unit
                      var e2 = kid(d, 'beat-unit').nextSibling, mul = 1, add = 0.5;
                      for (; e2; e2 = e2.nextSibling) { if (e2.nodeType !== 1) continue; if (nm(e2) !== 'beat-unit-dot') break; mul += add; add /= 2; }
                      if (!(snd && parseFloat(attr(snd, 'tempo')) > 0)) { M.tempo = M.tempo || []; M.tempo.push({ t: pos, bpm: pm * f * mul }); gotTempo = true; }
                    }
                  } else if (tg === 'segno' || tg === 'coda') warn('Segno/coda jumps are not expanded');
                });
              });
            }
            if (snd) {
              var tp2 = parseFloat(attr(snd, 'tempo')), dy = parseFloat(attr(snd, 'dynamics'));
              if (tp2 > 0 && !gotTempo) { M.tempo = M.tempo || []; M.tempo.push({ t: pos, bpm: tp2 }); }
              if (isFinite(dy)) st.vel = clamp(Math.round(dy * 0.9 / 127 * 1000) / 1000, 0.02, 1);
              if (attr(snd, 'dacapo') || attr(snd, 'dalsegno') || attr(snd, 'tocoda') || attr(snd, 'fine')) warn('D.C./D.S./Coda/Fine jumps are not expanded');
            }
          } else if (tag === 'harmony') {
            var hn = harmonyName(c);
            if (hn) M.harm.push({ t: Math.max(0, cursor + knum(c, 'offset', 0) / st.div), n: hn });
          } else if (tag === 'barline') {
            var rp = kid(c, 'repeat'), en = kid(c, 'ending');
            if (rp) {
              if (attr(rp, 'direction') === 'forward') S.fwd = true;
              else if (attr(rp, 'direction') === 'backward') S.bwd = Math.max(S.bwd, parseInt(attr(rp, 'times'), 10) || 2);
            }
            if (en) {
              var ty = attr(en, 'type');
              if (ty === 'start') S.endStart = String(attr(en, 'number') || '1').split(/[\s,]+/).map(Number).filter(function (z) { return z > 0; });
              else S.endStop = true;
            }
          }
        }
        M.len = len;
        if (len > S.len) S.len = len;
        if (!S.nominal) S.nominal = st.timeQ;
      }
      return { info: info, meas: out };
    });

    // ---- measure lengths, play order
    struct.forEach(function (S) { if (!(S.len > 1e-9)) S.len = S.nominal || 4; });
    var order = [], i, n = nMeas;
    if (opts.expandRepeats === false) { for (i = 0; i < n; i++) order.push(i); }
    else {
      var endOf = {};
      for (i = 0; i < n; i++) {
        if (struct[i].endStart) { var j = i; while (j < n - 1 && !struct[j].endStop) { j++; if (struct[j].endStart) { j--; break; } } endOf[i] = j; }
      }
      var startAt = 0, pass = 1, guard = 0, inEnd = -1, limit = Math.max(200, n * 12);
      i = 0;
      while (i < n && guard++ < limit) {
        var S = struct[i];
        if (S.fwd && i !== startAt) { startAt = i; pass = 1; }
        if (S.endStart && endOf[i] != null) {
          if (S.endStart.indexOf(pass) < 0) { i = endOf[i] + 1; continue; }
          inEnd = endOf[i];
        }
        order.push(i);
        if (S.bwd) {
          if (inEnd === i ? true : pass < S.bwd) {
            // inside a volta: go round again (the next pass picks another ending); plain repeat: until "times" reached
            if (inEnd === i) inEnd = -1;
            pass++; i = startAt;
            if (pass > 12) { warn('Repeat structure too deep; stopped expanding'); break; }
            continue;
          }
          startAt = i + 1; pass = 1;
        } else if (inEnd === i) { inEnd = -1; startAt = i + 1; pass = 1; }
        i++;
      }
      if (guard >= limit) warn('Repeat expansion stopped (too long)');
      if (order.length !== n) warn('Repeats expanded: ' + n + ' written bars -> ' + order.length + ' bars');
    }

    var sigQ = firstTime ? firstTime.q : 4, sig = Math.max(1, Math.round(sigQ));
    if (firstTime && Math.abs(sigQ - sig) > 1e-6) warn('Time signature ' + firstTime.beats + '/' + firstTime.type + ' is not a whole number of quarter beats; using ' + sig + ' beats per bar');
    if (timeChanged) warn('Time signature changes; Keystage keeps the first one (' + sig + ' beats per bar), later bar lines will not line up');
    var pad = 0;
    if (n && struct[order[0]].len < sigQ - 1e-6 && n > 1) { pad = sigQ - struct[order[0]].len; warn('Pickup bar: music starts ' + (Math.round(pad * 1000) / 1000) + ' beats into bar 1'); }
    var offs = [], T = pad;
    order.forEach(function (mi) { offs.push(T); T += struct[mi].len; });

    // ---- pass 2: flatten
    function r6(v) { return Math.round(v * 1e6) / 1e6; }
    var song = { name: '', bpm: 120, sig: sig, tracks: [], chords: [], lyr: [], secs: [] };
    var bestLyr = null, tempoList = [], seenCh = {}, seenSec = {};
    parsed.forEach(function (pp, pidx) {
      var info = pp.info, isDrum = info.unpitched > info.pitched || ((info.ch10 || info.perc) && info.unpitched + info.pitched > 0 && (info.unpitched > 0 || info.ch10));
      var notes = [], open = {}, lyr = [], dropped = 0, played = {}, usedV = {}, ords = {}, nOrd = 0;
      // verse numbers -> 1, 2, 3 ... in the order of their labels
      var labels = {};
      pp.meas.forEach(function (M) { M.lyr.forEach(function (l) { labels[l.num] = 1; }); });
      Object.keys(labels).sort(function (a, b) { return (parseFloat(a) || 0) - (parseFloat(b) || 0) || (a < b ? -1 : 1); }).forEach(function (lb) { ords[lb] = ++nOrd; });
      order.forEach(function (mi, k) {
        var M = pp.meas[mi], o = offs[k], passNo = played[mi] = (played[mi] || 0) + 1, verse = 0;
        if (M.lyr.length) {
          // verse N belongs to the Nth time a bar is played
          var has = {}, lo = 1e9, hi = 0;
          M.lyr.forEach(function (l) { var v = ords[l.num]; has[v] = 1; if (v < lo) lo = v; if (v > hi) hi = v; });
          verse = has[passNo] ? passNo : passNo > hi ? hi : lo;
          usedV[mi + ':' + verse] = 1;
        }
        M.notes.slice().sort(function (a, b) { return a.t - b.t; }).forEach(function (nt) {
          var pitch;
          if (isDrum) pitch = 36 + (nt.drum ? nt.slot : (GM2SLOT[nt.n] != null ? GM2SLOT[nt.n] : ((nt.n % 12) + 12) % 12));
          else if (nt.drum) { dropped++; return; }
          else pitch = nt.n;
          if (pitch < 0 || pitch > 127) { warn('Notes outside the MIDI range were moved by octaves'); while (pitch < 0) pitch += 12; while (pitch > 127) pitch -= 12; }
          var t = o + nt.t, prev = open[pitch];
          if (nt.te && prev && Math.abs(prev.t + prev.d - t) < 0.02) {
            prev.d = t + nt.d - prev.t;
            if (!nt.ts) delete open[pitch];
            return;
          }
          var out = { t: t, n: pitch, d: nt.d, v: nt.v };
          notes.push(out);
          if (nt.ts) open[pitch] = out; else delete open[pitch];
        });
        M.harm.forEach(function (h) { var key = r6(o + h.t) + '|' + h.n; if (!seenCh[key]) { seenCh[key] = 1; song.chords.push({ t: r6(o + h.t), n: h.n }); } });
        M.secs.forEach(function (s) { var key = r6(o + s.t) + '|' + s.n; if (!seenSec[key]) { seenSec[key] = 1; song.secs.push({ t: r6(o + s.t), n: s.n }); } });
        M.lyr.forEach(function (l) { if (ords[l.num] === verse) lyr.push({ t: o + l.t, d: l.d, x: l.x, join: l.join, num: '1', end: l.end }); });
        (M.tempo || []).forEach(function (tp) { tempoList.push({ t: o + tp.t, bpm: tp.bpm }); });
      });
      if (dropped) warn('Unpitched notes in pitched part "' + info.name + '" were skipped');
      if (info.grace) warn('Grace notes were skipped');
      // verses that were never sung on any pass are kept as untimed lines
      var wt = 0;
      pp.meas.forEach(function (M, mi) {
        M.lyr.forEach(function (l) {
          var v = ords[l.num];
          if (!usedV[mi + ':' + v]) lyr.push({ t: wt + l.t, d: l.d, x: l.x, join: l.join, num: 'x' + v, end: l.end, loose: true });
        });
        wt += struct[mi].len;
      });
      if (lyr.length && (!bestLyr || lyr.length > bestLyr.length)) bestLyr = lyr;
      notes.forEach(function (x) { x.t = r6(x.t); x.d = r6(x.d); });
      notes.sort(function (a, b) { return a.t - b.t || a.n - b.n; });
      var name = info.name && !/^(MusicXML Part|Part_?\d*|P\d+)$/i.test(info.name) ? info.name : (info.instName || info.name || ('Part ' + (pidx + 1)));
      var patch;
      if (isDrum) patch = { engine: 'drums', name: 'Drums' };
      else {
        var prog = info.prog != null ? info.prog : info.progAny;
        if (prog == null) { prog = guessProgram(info.instName) ; if (prog == null || prog < 0) prog = guessProgram(name); if (prog == null || prog < 0) prog = 0; }
        patch = { engine: 'gm', name: GM[prog], prog: prog };
      }
      song.tracks.push({ name: name, patch: patch, notes: notes });
    });

    // tempo
    tempoList.sort(function (a, b) { return a.t - b.t; });
    if (tempoList.length) {
      song.bpm = Math.round(tempoList[0].bpm * 100) / 100;
      for (i = 1; i < tempoList.length; i++) if (Math.abs(tempoList[i].bpm - tempoList[0].bpm) > 0.5) { warn('Tempo changes are ignored; using the first tempo (' + song.bpm + ' bpm)'); break; }
    }
    song.chords.sort(function (a, b) { return a.t - b.t; });
    song.secs.sort(function (a, b) { return a.t - b.t; });

    // lyrics -> lines
    if (bestLyr) {
      var looseLines = [], byNum = {}, nums = [], anyEnd = bestLyr.some(function (l) { return l.end; });
      bestLyr.forEach(function (l) { if (!byNum[l.num]) { byNum[l.num] = []; nums.push(l.num); } byNum[l.num].push(l); });
      nums.forEach(function (num) {
        var ls = byNum[num].sort(function (a, b) { return a.t - b.t; }), cur = null, prevJoin = false, prevEnd = -1, words = 0, prevX = '';
        ls.forEach(function (l) {
          // no line ends in the file: break at rests, punctuation, capitals, or bar lines once the line is long
          var bar = l.t / sig, atBar = Math.abs(bar - Math.round(bar)) < 1e-6;
          var brk = !cur || (!prevJoin && !anyEnd && (
            (l.t - prevEnd >= 1 - 1e-6 && words >= 2) || (/[.!?;:]$/.test(prevX) && words >= 2) || (/,$/.test(prevX) && words >= 5) ||
            (words >= 5 && /^[A-ZÀ-Þ]/.test(l.x) && !/^I(['’].*)?$/.test(l.x)) || (words >= 9 && atBar) || words >= 14));
          prevX = l.x;
          if (brk) { cur = { t: l.loose ? null : r6(l.t), x: '', o: l.t }; (l.loose ? looseLines : song.lyr).push(cur); words = 0; prevJoin = false; }
          cur.x += (cur.x && !prevJoin ? ' ' : '') + l.x;
          if (!l.join) words++;
          prevJoin = l.join; prevEnd = l.t + l.d;
          if (l.end && !l.join) cur = null;
        });
      });
      song.lyr.sort(function (a, b) { return a.t - b.t; });
      song.lyr = song.lyr.concat(looseLines);
      song.lyr.forEach(function (l) { delete l.o; });
    }
    var idn = kid(top, 'identification'), misc = idn && kid(idn, 'miscellaneous');
    if (misc) {
      kids(misc, 'miscellaneous-field').forEach(function (f) {
        if (attr(f, 'name') === 'keystage-lyrics') String(f.textContent || '').split('\n').forEach(function (ln) { if (ln.trim()) song.lyr.push({ t: null, x: ln.trim() }); });
      });
    }

    var title = text(find(top, ['work', 'work-title'])) || ktext(top, 'movement-title') || '';
    if (!title) {
      var cr = kids(top, 'credit');
      for (i = 0; i < cr.length && !title; i++) if (ktext(cr[i], 'credit-type') === 'title') title = ktext(cr[i], 'credit-words') || '';
    }
    song.name = title || opts.name || 'Imported score';
    if (!song.tracks.length) warn('No parts found');
    song.warnings = warnings;
    return song;
  }

  // ------------------------------------------------------------------ bytes / zip / inflate

  function isBytes(x) { return x && typeof x === 'object' && (x instanceof Uint8Array || (typeof ArrayBuffer !== 'undefined' && x instanceof ArrayBuffer) || (x.buffer && x.byteLength != null)); }
  function toBytes(x) {
    if (x instanceof Uint8Array) return x;
    if (typeof ArrayBuffer !== 'undefined' && x instanceof ArrayBuffer) return new Uint8Array(x);
    return new Uint8Array(x.buffer, x.byteOffset || 0, x.byteLength);
  }
  function decodeText(b) {
    var enc = 'utf-8';
    if (b.length >= 2 && b[0] === 0xff && b[1] === 0xfe) enc = 'utf-16le';
    else if (b.length >= 2 && b[0] === 0xfe && b[1] === 0xff) enc = 'utf-16be';
    else if (b.length >= 4 && b[0] === 0x3c && b[1] === 0 && b[2] !== 0) enc = 'utf-16le';
    else if (b.length >= 4 && b[0] === 0 && b[1] === 0x3c) enc = 'utf-16be';
    if (typeof TextDecoder !== 'undefined') {
      try { return new TextDecoder(enc).decode(b); } catch (e) { /* fall through */ }
    }
    var s = '', i = 0, c;
    if (enc === 'utf-16le' || enc === 'utf-16be') {
      for (; i + 1 < b.length; i += 2) s += String.fromCharCode(enc === 'utf-16le' ? b[i] | (b[i + 1] << 8) : (b[i] << 8) | b[i + 1]);
      return s;
    }
    while (i < b.length) {
      c = b[i++];
      if (c < 0x80) s += String.fromCharCode(c);
      else if (c < 0xe0) s += String.fromCharCode(((c & 31) << 6) | (b[i++] & 63));
      else if (c < 0xf0) { s += String.fromCharCode(((c & 15) << 12) | ((b[i] & 63) << 6) | (b[i + 1] & 63)); i += 2; }
      else { c = (((c & 7) << 18) | ((b[i] & 63) << 12) | ((b[i + 1] & 63) << 6) | (b[i + 2] & 63)) - 0x10000; i += 3; s += String.fromCharCode(0xd800 + (c >> 10), 0xdc00 + (c & 1023)); }
    }
    return s;
  }
  function toXMLText(input) {
    if (typeof input === 'string') {
      if (input.charCodeAt(0) === 0x50 && input.charCodeAt(1) === 0x4b && input.charCodeAt(2) <= 8) {   // "PK": a zip read as a binary string
        var b = new Uint8Array(input.length);
        for (var i = 0; i < input.length; i++) b[i] = input.charCodeAt(i) & 255;
        return mxlToText(b);
      }
      return input;
    }
    if (!isBytes(input)) throw new Error('ksFromMusicXML: expected a string, ArrayBuffer or Uint8Array');
    var bytes = toBytes(input);
    if (bytes.length > 3 && bytes[0] === 0x50 && bytes[1] === 0x4b) return mxlToText(bytes);
    return decodeText(bytes);
  }

  function unzip(b) {
    function u16(p) { return b[p] | (b[p + 1] << 8); }
    function u32(p) { return (b[p] | (b[p + 1] << 8) | (b[p + 2] << 16) | (b[p + 3] << 24)) >>> 0; }
    var e = b.length - 22, stop = Math.max(0, b.length - 22 - 65535);
    while (e >= stop && u32(e) !== 0x06054b50) e--;
    if (e < stop) throw new Error('Not a valid .mxl (zip) file');
    var count = u16(e + 10), p = u32(e + 16), files = [];
    for (var i = 0; i < count && p + 46 <= b.length && u32(p) === 0x02014b50; i++) {
      var nl = u16(p + 28), xl = u16(p + 30), cl = u16(p + 32);
      files.push({ name: decodeText(b.subarray(p + 46, p + 46 + nl)), method: u16(p + 10), csize: u32(p + 20), usize: u32(p + 24), off: u32(p + 42) });
      p += 46 + nl + xl + cl;
    }
    return {
      files: files,
      read: function (f) {
        var lp = f.off;
        if (u32(lp) !== 0x04034b50) throw new Error('Corrupt zip entry ' + f.name);
        var ds = lp + 30 + u16(lp + 26) + u16(lp + 28);
        if (f.method === 0) return b.subarray(ds, ds + f.csize);
        if (f.method === 8) return inflateRaw(b, ds, ds + f.csize, f.usize);
        throw new Error('Unsupported zip compression method ' + f.method);
      }
    };
  }
  function mxlToText(bytes) {
    var z = unzip(bytes), target = null, i;
    for (i = 0; i < z.files.length; i++) {
      if (z.files[i].name === 'META-INF/container.xml') {
        var m = /<rootfile[^>]*full-path\s*=\s*["']([^"']+)["']/.exec(decodeText(z.read(z.files[i])));
        if (m) target = m[1];
      }
    }
    var f = null;
    for (i = 0; i < z.files.length; i++) if (z.files[i].name === target) f = z.files[i];
    for (i = 0; !f && i < z.files.length; i++) if (!/^META-INF\//.test(z.files[i].name) && /\.(musicxml|xml)$/i.test(z.files[i].name)) f = z.files[i];
    if (!f) throw new Error('No score found inside the .mxl file');
    return decodeText(z.read(f));
  }

  // RFC 1951 inflate (raw deflate stream b[pos..end))
  var LBASE = [3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 15, 17, 19, 23, 27, 31, 35, 43, 51, 59, 67, 83, 99, 115, 131, 163, 195, 227, 258];
  var LEXT = [0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0];
  var DBASE = [1, 2, 3, 4, 5, 7, 9, 13, 17, 25, 33, 49, 65, 97, 129, 193, 257, 385, 513, 769, 1025, 1537, 2049, 3073, 4097, 6145, 8193, 12289, 16385, 24577];
  var DEXT = [0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13];
  var CLORDER = [16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15];
  function inflateRaw(b, pos, end, hint) {
    var out = new Uint8Array(hint > 0 ? hint : 65536), op = 0, bitbuf = 0, bitcnt = 0;
    function need(n) { if (op + n > out.length) { var o2 = new Uint8Array(Math.max(out.length * 2, op + n)); o2.set(out); out = o2; } }
    function bits(n) {
      var v = bitbuf;
      while (bitcnt < n) { if (pos >= end) throw new Error('inflate: unexpected end of data'); v |= b[pos++] << bitcnt; bitcnt += 8; }
      bitbuf = v >>> n; bitcnt -= n;
      return v & ((1 << n) - 1);
    }
    function build(lens, off, n) {
      var count = new Uint16Array(16), symbol = new Uint16Array(n), offs = new Uint16Array(16), i;
      for (i = 0; i < n; i++) count[lens[off + i]]++;
      count[0] = 0;
      for (i = 1; i < 16; i++) offs[i] = offs[i - 1] + count[i - 1];
      for (i = 0; i < n; i++) if (lens[off + i]) symbol[offs[lens[off + i]]++] = i;
      return { count: count, symbol: symbol };
    }
    function decode(h) {
      var code = 0, first = 0, index = 0;
      for (var len = 1; len < 16; len++) {
        code |= bits(1);
        var c = h.count[len];
        if (code - c < first) return h.symbol[index + (code - first)];
        index += c; first += c; first <<= 1; code <<= 1;
      }
      throw new Error('inflate: invalid code');
    }
    var fixL = null, fixD = null, last, i;
    do {
      last = bits(1);
      var type = bits(2);
      if (type === 0) {
        bitbuf = 0; bitcnt = 0;
        var len = b[pos] | (b[pos + 1] << 8); pos += 4;
        if (pos + len > end) throw new Error('inflate: stored block overruns');
        need(len); out.set(b.subarray(pos, pos + len), op); op += len; pos += len;
      } else if (type === 1 || type === 2) {
        var hl, hd;
        if (type === 1) {
          if (!fixL) {
            var fl = new Uint8Array(320);
            for (i = 0; i < 144; i++) fl[i] = 8;
            for (; i < 256; i++) fl[i] = 9;
            for (; i < 280; i++) fl[i] = 7;
            for (; i < 288; i++) fl[i] = 8;
            for (i = 288; i < 318; i++) fl[i] = 5;
            fixL = build(fl, 0, 288); fixD = build(fl, 288, 30);
          }
          hl = fixL; hd = fixD;
        } else {
          var nl = bits(5) + 257, nd = bits(5) + 1, nc = bits(4) + 4, lens = new Uint8Array(320), cl = new Uint8Array(19);
          for (i = 0; i < nc; i++) cl[CLORDER[i]] = bits(3);
          var hc = build(cl, 0, 19), idx = 0;
          while (idx < nl + nd) {
            var sym = decode(hc), rep, val = 0;
            if (sym < 16) { lens[idx++] = sym; continue; }
            if (sym === 16) { if (!idx) throw new Error('inflate: bad repeat'); val = lens[idx - 1]; rep = 3 + bits(2); }
            else if (sym === 17) rep = 3 + bits(3);
            else rep = 11 + bits(7);
            if (idx + rep > nl + nd) throw new Error('inflate: bad lengths');
            while (rep--) lens[idx++] = val;
          }
          hl = build(lens, 0, nl); hd = build(lens, nl, nd);
        }
        for (;;) {
          var s = decode(hl);
          if (s < 256) { need(1); out[op++] = s; }
          else if (s === 256) break;
          else {
            s -= 257;
            if (s >= 29) throw new Error('inflate: bad length symbol');
            var ln = LBASE[s] + bits(LEXT[s]), ds = decode(hd);
            if (ds >= 30) throw new Error('inflate: bad distance symbol');
            var dist = DBASE[ds] + bits(DEXT[ds]);
            if (dist > op) throw new Error('inflate: distance too far back');
            need(ln);
            for (i = 0; i < ln; i++, op++) out[op] = out[op - dist];
          }
        }
      } else throw new Error('inflate: invalid block type');
    } while (!last);
    return out.subarray(0, op);
  }

  // ------------------------------------------------------------------ exports
  root.ksToMusicXML = ksToMusicXML;
  root.ksFromMusicXML = ksFromMusicXML;
  root.ksQuantizeSong = ksQuantizeSong;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
      ksToMusicXML: ksToMusicXML, ksFromMusicXML: ksFromMusicXML, ksQuantizeSong: ksQuantizeSong,
      _internals: { parseChordName: parseChordName, inflateRaw: inflateRaw, unzip: unzip, estimateKey: estimateKey }
    };
  }
})(typeof globalThis !== 'undefined' ? globalThis : typeof window !== 'undefined' ? window : this);
