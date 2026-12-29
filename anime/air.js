/* Everything you hear in the animated series: the voices, the songs, the noises off.
   Nothing is recorded. The cast speaks Veyrholtish, which is made of two filters and a sawtooth. */
const Air = (() => {
  const R = Sound.raw, { tone, noise, hz } = R;
  let vb, sb, gb;
  const setup = () => {
    if (!Sound.init()) return false; if (vb) return true; const c = R.ctx;
    vb = c.createGain(); vb.gain.value = 1; vb.connect(R.out); sb = c.createGain(); sb.gain.value = .85; sb.connect(R.out);
    /* one amplifier, shared by every guitar */
    const sh = c.createWaveShaper(), n = 1024, curve = new Float32Array(n); for (let i = 0; i < n; i++) curve[i] = Math.tanh((i / n * 2 - 1) * 5); sh.curve = curve;
    const lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 3000; const hp = c.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 110; gb = c.createGain(); gb.gain.value = .55; const g2 = c.createGain(); g2.gain.value = .2; gb.connect(sh).connect(lp).connect(hp).connect(g2).connect(sb);
    Object.assign(R.V, band(() => R.mus)); const d0 = R.V.drum; R.V.drum = (x, t) => 'KNHC'.includes(x) ? kit(x, t, R.mus, .7) : d0(x, t);
    Object.values(MORE).forEach(t => { t.l = Object.entries(t.p).map(([v, s]) => [v, s.split(/\s+/).filter(Boolean)]); }); Object.assign(R.TUNES, MORE); return true;
  };
  const kit = (n, t, bus, v = 1) => {
    if (n === 'K') { tone('sine', 150, t, .24, .95 * v, { bus, to: 46 }); noise(t, .02, .2 * v, 'lowpass', 3000, 900, { bus }); }
    if (n === 'N') { noise(t, .17, .5 * v, 'bandpass', 2100, 1300, { bus, q: .6 }); tone('triangle', 215, t, .11, .4 * v, { bus, to: 150 }); }
    if (n === 'H') noise(t, .04, .13 * v, 'highpass', 7800, 9000, { bus });
    if (n === 'C') noise(t, 1.3, .3 * v, 'highpass', 5200, 4200, { bus, q: .3 });
    if (n === 'M') tone('sine', 190, t, .22, .6 * v, { bus, to: 80 });
  };
  const band = b => ({
    lead: (f, t, d) => { tone('square', f, t, d * .5 + .1, .1, { bus: b(), cut: 3800, a: .008 }); tone('sawtooth', f * 1.005, t, d * .5 + .1, .06, { bus: b(), cut: 3200, a: .01 }); },
    strings: (f, t, d) => [1, 1.004, .996].forEach(k => tone('sawtooth', f * k, t, d * 1.6, .05, { bus: b(), cut: 1900, a: .09 })),
    pizz: (f, t) => { tone('triangle', f, t, .16, .34, { bus: b() }); tone('sine', f * 2, t, .07, .12, { bus: b() }); },
    brass: (f, t, d) => [1, 1.006].forEach(k => tone('sawtooth', f * k, t, d * .7 + .12, .1, { bus: b(), cut: 900, cutTo: 2300, a: .03 })),
    deepbass: (f, t, d) => { tone('sawtooth', f, t, d * .42 + .09, .24, { bus: b(), cut: 700, cutTo: 220 }); tone('sine', f, t, d * .42 + .1, .34, { bus: b() }); }
  });

  /* more moods for the band */
  const MORE = {
    sneak: { bpm: 104, p: { pizz: 'd4 . . f4 . . a4 . g#4 . . . a4 . . . d4 . . f4 . . bb4 . a4 . g#4 . a4 . . .', deepbass: 'd2 . . . a2 . . . d2 . . . a2 . . . bb1 . . . f2 . . . a1 . . . a2 . . .', drum: 't . t . T . t . t . t . T . t . t . t . T . t . t . t . T . T .' } },
    chase: { bpm: 172, p: { deepbass: 'a1 a1 a2 a1 a1 a2 a1 g1 f1 f1 f2 f1 f1 f2 f1 f1 g1 g1 g2 g1 g1 g2 g1 g1 e1 e1 e2 e1 g#1 g#1 b1 b1', reed: 'a4 . c5 a4 e5 . d5 c5 a4 . c5 a4 f5 . e5 c5 b4 . d5 b4 g5 . f5 d5 e5 d5 b4 g#4 b4 . e4 .', drum: 'K H N H K K N H K H N H K K N H K H N H K K N H K H N H N N N N' } },
    sad: { bpm: 66, p: { pad: 'a2+c3+e3 . . . . . . . f2+a2+c3 . . . . . . . d2+f2+a2 . . . . . . . e2+g#2+b2 . . . . . . .', box: '. . e5 . d5 c5 . b4 c5 . . a4 . . . . . . d5 . c5 b4 . a4 g#4 . . . b4 . . .' } },
    hero: { bpm: 132, p: { brass: 'c4+e4 . c4+e4 c4+e4 g4+c5 . . . e4+g4 . g4+c5 . a4+f4 . . . g4+b4 . g4+b4 a4+c5 b4+d5 . . . g4+c5 . . . . . . .', deepbass: 'c2 . c2 . c2 . g1 . c2 . c2 . f1 . f1 . g1 . g1 . g1 . g1 . c2 . g1 . c2 . . .', drum: 'K . N N K . N . K . N N K . N . K . N N K . N . K N N N C . . .' } },
    awe: { bpm: 60, p: { strings: 'f3+a3+c4 . . . . . . . c3+g3+e4 . . . . . . . d3+a3+f4 . . . . . . . bb2+f3+d4 . . . . . . .', box: 'c6 . a5 . f5 . . . g5 . e5 . c5 . . . a5 . f5 . d5 . . . f5 . e5 . d5 . . .' } },
    dread: { bpm: 58, p: { pad: 'd2+g#2 . . . . . . . . . . . . . . . c#2+g2 . . . . . . . . . . . . . . .', deepbass: 'd1 . . d1 . . . . d1 . . d1 . . . . c#1 . . c#1 . . . . c#1 . . c#1 . . . .' } },
    /* season two */
    hours: { bpm: 92, p: { deepbass: 'd2 . f2 . a2 . g#2 . g2 . bb2 . a2 . c#2 . d2 . a1 . bb1 . b1 . c2 . e2 . a1 . a1 .', box: '. . . f5 . . e5 . . . . d5 . . c#5 . . . . a4 . . bb4 . . . g#4 . a4 . . .', pizz: '. d4+f4 . . . d4+f4 . . . d4+g4 . . . c#4+e4 . . . d4+f4 . . . d4+g#4 . . . c4+e4 . . . c#4+g4 . .', drum: 't . T t t . T t t . T t t . T t t . T t t . T t t . T t t T T t' } },
    sunny: { bpm: 142, p: { pluck: 'c4 . e4+g4 . c4 . e4+g4 . f3 . a3+c4 . f3 . a3+c4 . g3 . b3+d4 . g3 . b3+f4 . c4 . e4+g4 . g3 . e4+g4 .', box: 'g5 . . e5 . . c5 . a5 . . f5 . . . . b5 . a5 g5 . f5 d5 . e5 . . . c6 . . .', bass: 'c2 . . . g2 . . . f2 . . . c2 . . . g2 . . . d2 . . . c2 . . . g2 . . .', drum: 'D . T . D t T . D . T . D t T . D . T . D t T . D . T . D T T T' } },
    sport: { bpm: 158, p: { brass: 'c4+e4+g4 . . c4+e4+g4 . c4+e4+g4 d4+g4+b4 . e4+g4+c5 . . . . . . . f4+a4+c5 . . f4+a4+c5 . e4+g4+c5 d4+f4+a4 . d4+g4+b4 . . . . . . .', deepbass: 'c2 . c2 . g1 . c2 . c2 . c2 . e2 . g2 . f1 . f1 . c2 . f1 . g1 . g1 . b1 . d2 .', reed: '. . . . . . . . g5 e5 c5 e5 g5 . c6 . . . . . . . . . b5 g5 d5 g5 b5 . d6 .', drum: 'K . N . K K N . K . N . K . N N K . N . K K N . K . N . K N N N' } },
    tick: { bpm: 100, p: { pizz: 'a5 . e5 . a5 . e5 . a5 . e5 . a5 . e5 . g#5 . e5 . g#5 . e5 . g#5 . e5 . g#5 . e5 .', pad: 'a2+c3 . . . . . . . f2+c3 . . . . . . . e2+b2 . . . . . . . e2+g#2 . . . . . . .', drum: 'D . . . . . . . . . . . . . . . D . . . . . . . . . . . . . . .' } },
    same: { bpm: 164, p: { oud: 'e5 . d5 c5 . . a4 c5 d5 c5 b4 d5 d5 . . . c5 . b4 a4 . . a4 c5 b4 a4 g#4 b4 b4 . . . e5 . d5 c5 . . a4 c5 d5 c5 b4 d5 g5 . . . f5 . e5 c5 . . a4 c5 b4 a4 g#4 b4 e5 . . .', deepbass: 'a1 a1 a2 a1 a1 a2 a1 a1 g1 g1 g2 g1 g1 g2 g1 g1 f1 f1 f2 f1 f1 f2 f1 f1 e1 e1 e2 e1 e1 e2 g#1 b1', brass: 'a3+c4+e4 . . a3+c4+e4 . . . . g3+b3+d4 . . g3+b3+d4 . . . . f3+a3+c4 . . f3+a3+c4 . . . . e3+g#3+b3 . . e3+g#3+b3 . . . .', drum: 'KC H N H K K N H K H N H K K N H K H N H K K N H K H N H K N N N' } },
    /* the opening, without the singing, for when they have earned it */
    win: { bpm: 168, p: { lead: 'c5 . . c5 . . a4 c5 d5 d5 c5 b4 d5 . . . b4 . . b4 . . g4 b4 c5 c5 b4 a4 c5 . . . c5 . . c5 . . a4 c5 d5 d5 e5 d5 b4 . . . c5 . . e5 . . e5 d5 c5 c5 b4 a4 a4 . . .', deepbass: 'f1 f1 f1 f1 f1 f1 f1 f1 g1 g1 g1 g1 g1 g1 g1 g1 e1 e1 e1 e1 e1 e1 e1 e1 a1 a1 a1 a1 a1 a1 a1 a1 f1 f1 f1 f1 f1 f1 f1 f1 g1 g1 g1 g1 g1 g1 g1 g1 c2 c2 c2 c2 c2 c2 c2 c2 e1 e1 e1 e1 a1 a1 a1 a1', brass: 'f3+a3+c4 . . f3+a3+c4 . . . . g3+b3+d4 . . g3+b3+d4 . . . . e3+g3+b3 . . e3+g3+b3 . . . . a3+c4+e4 . . a3+c4+e4 . . . . f3+a3+c4 . . f3+a3+c4 . . . . g3+b3+d4 . . g3+b3+d4 . . . . c4+e4+g4 . . c4+e4+g4 . . . . e3+g#3+b3 . . e3+g#3+b3 a3+c4+e4 . . .', drum: 'K H N H K K N H K H N H K K N H K H N H K K N H K H N H K K N H K H N H K K N H K H N H K K N H K H N H K K N H K N N N C . . .' } }
  };

  /* ------------------------------------------------------------- voices */
  const FM = { a: [760, 1180, 2550], e: [530, 1850, 2500], i: [310, 2250, 3000], o: [550, 900, 2450], u: [350, 950, 2300] };
  /* f pitch, k size of the head, m how much it sings when it talks, q how nasal, dr how much gravel */
  const VO = {
    odo: { f: 158, k: 1.02, m: .16 }, lutz: { f: 182, k: 1.06, m: .2, cut: 5200 }, hedda: { f: 232, k: 1.17, m: .1 }, griz: { f: 205, k: .98, m: .22, dr: 3, v: 1.15 }, anselm: { f: 92, k: .86, m: .12, v: 1.2 }, crake: { f: 178, k: 1.1, m: .02, r: .84 },
    vorn: { f: 88, k: .8, m: .14, dr: 6, w: 'square', v: .9 }, phil: { f: 204, k: 1.05, m: .2, q: 1.5 }, ione: { f: 250, k: 1.18, m: .12, r: .92, cut: 5200 }, sere: { f: 312, k: 1.24, m: .24, r: .9, cut: 5600 }, tongs: { f: 128, k: .96, m: .05, q: 1.8 }, mayor: { f: 214, k: 1.08, m: .24 }, maud: { f: 372, k: 1.38, m: .2, dr: 1 },
    sesh: { f: 188, k: 1.02, m: .26, dr: 1 }, snibbet: { f: 268, k: 1.34, m: .18, q: 2 }, goat: { f: 118, k: .9, m: .04, trem: 9 }, void: { f: 142, k: 1.12, m: .2, q: 1.6 }, stag: { f: 104, k: .84, m: .04, r: .85 }, umber: { f: 122, k: .98, m: .18, trem: 13 }, wyrm: { f: 74, k: .74, m: .16, v: 1.2 }, attendant: { f: 58, k: .66, m: .06, r: .82, v: 1.3 },
    dagny: { f: 196, k: 1.04, m: .2, dr: 1.5 }, benedikt: { f: 132, k: .97, m: .16 }, solari: { f: 148, k: .94, m: .2, dr: 1.5, v: 1.1 }, marta: { f: 176, k: 1, m: .08, q: 1.4 }, pigeon: { f: 420, k: 1.4, m: .1 }, derek: { f: 120, k: .95, m: .3 }, grubb: { f: 112, k: .92, m: .16, dr: 2 }, clerk: { f: 190, k: 1.1, m: .04 }, letter: { f: 300, k: 1.24, m: .2, r: .9 },
    guard: { f: 108, k: .93, m: .04, r: .9 }, baker: { f: 136, k: .98, m: .2, q: 1.8 }, pim: { f: 262, k: 1.16, m: .24, trem: 7, r: .88 }, granny: { f: 228, k: 1.06, m: .18, dr: 2, trem: 6 }, azmo: { f: 96, k: .88, m: .14, trem: 5, r: .9, v: 1.15 }, keith: { f: 164, k: 1, m: .06, r: .92 },
    /* season two */
    pell: { f: 244, k: 1.14, m: .1, r: .92 }, norbert: { f: 176, k: 1.1, m: .14, q: 1.3, r: .96 }, cassian: { f: 146, k: 1, m: .16, r: .92, cut: 5200 }, ottilie: { f: 206, k: 1.12, m: .1 }, grackle: { f: 116, k: .9, m: .1, r: .84, q: 1.3 }, eclipse: { f: 52, k: .6, m: .03, r: .74, dr: 2, v: 1.5 }, lull: { f: 330, k: 1.3, m: .14, r: .76, v: .9 }
  };
  const MD = { shout: { p: 1.34, v: 1.3, d: 3 }, angry: { p: 1.18, v: 1.15, d: 2 }, horror: { p: 1.6, v: 1.25, d: 2, rise: .3 }, shock: { p: 1.36, rise: .2 }, cry: { p: 1.22, wob: .06, r: .92 }, drunk: { p: .94, wob: .09, r: .8 }, flat: { p: .93, m: .3 }, soft: { p: 1, v: .85, r: .92 }, sparkle: { p: 1.22, m: 1.6 }, evil: { p: .8, d: 2, r: .88 }, sleepy: { p: .84, r: .78, v: .8 }, sick: { p: .88, wob: .05, r: .86 }, laugh: { p: 1.18, m: 1.8, v: 1.1 }, grin: { p: 1.07, m: 1.3 }, blank: { p: .98, m: .15, r: .86 }, smug: { p: .97, r: .94 }, think: { r: .93 } };
  const seed = s => { let h = 7; for (const c of s) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h; };
  const voice = id => VO[id] || (h => ({ f: 110 + h % 150, k: .92 + (h % 7) / 20, m: .16 }))(seed(id || 'x'));

  /* cut a line into syllables and give each one a time. The mouths read this too, so they always agree with the sound */
  function plan(text, dur, id, mood) {
    const out = []; let w = 0; const bits = text.toLowerCase().replace(/™/g, '').match(/[a-z0-9']+|[.,!?]+/g) || [];
    bits.forEach((b, bi) => {
      if (/[.,!?]/.test(b)) { if (out.length) { const l = out[out.length - 1]; l.stop = b[0]; w += b[0] === ',' ? .9 : 1.7; } return; }
      let y = /[0-9]/.test(b) ? ['ta', 'na'] : b.replace(/([^aeiouy])e(s?)$/, (m, c, s) => b.replace(/[^aeiouy]/g, '').length > 1 ? c + s : m).match(/[^aeiouy]*[aeiouy]+(?:[^aeiouy]+$)?/g) || [b];
      y.forEach((s, i) => { const v = (/[aeiouy]/.exec(s) || ['e'])[0].replace('y', 'i'), d = 1 + (i === y.length - 1 ? .12 : 0) + (/[aeiou]{2}/.test(s) ? .15 : 0); out.push({ t: w, d, c: s[0], v, end: i === y.length - 1 }); w += d; }); w += .1;
    });
    const rate = (voice(id).r || 1) * ((MD[mood] || {}).r || 1), nat = w * .142 / rate, len = Math.max(.25, dur * .9), k = (nat > len ? len / w : .142 / rate); out.forEach(s => { s.t *= k; s.d *= k; }); out.len = w * k; return out;
  }
  const open = (p, t) => { if (!p || t < 0 || t > p.len) return 0; if (p.env) return +p.env[t * 24 | 0] || 0; for (const s of p) if (t >= s.t && t < s.t + s.d) { const u = (t - s.t) / s.d; return u < .14 ? 1 : u < .66 ? (/[ui]/.test(s.v) ? 1 : 2) : u < .88 ? 1 : 0; } return 0; };

  let live = [];
  const hush = () => { if (!vb) return; const t = R.ctx.currentTime; live.forEach(l => { try { l.g.gain.cancelScheduledValues(t); l.g.gain.setTargetAtTime(0, t, .02); l.s.forEach(o => o.stop(t + .15)); } catch (e) { } }); live = []; };
  /* a mouth: one source, three resonances, and somebody opening and shutting it */
  function throat(V, o = {}) {
    const c = R.ctx, src = o.breath ? c.createBufferSource() : c.createOscillator(), pre = c.createBiquadFilter(), env = c.createGain(), lvl = c.createGain(), f = [];
    if (o.breath) { const b = c.createBuffer(1, c.sampleRate, c.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * .55; src.buffer = b; src.loop = true; } else src.type = V.w || 'sawtooth';
    pre.type = 'lowpass'; pre.frequency.value = V.cut || 4300; src.connect(pre); let head = pre; const dr = (V.dr || 0) + (o.dr || 0);
    if (dr && !o.breath) { const s = c.createWaveShaper(), cv = new Float32Array(256); for (let i = 0; i < 256; i++) cv[i] = Math.tanh((i / 128 - 1) * (1 + dr)); s.curve = cv; pre.connect(s); head = s; }
    [[1, 7], [.62 * (V.q ? 1.25 : 1), 9], [.3 * (V.q || 1), 10]].forEach(([g, q], i) => { const b = c.createBiquadFilter(), a = c.createGain(); b.type = 'bandpass'; b.Q.value = q; b.frequency.value = FM.e[i] * V.k; a.gain.value = g * 1.6; head.connect(b).connect(a).connect(env); f.push(b); });
    const chest = c.createBiquadFilter(), cg = c.createGain(); chest.type = 'lowpass'; chest.frequency.value = 420 * V.k; cg.gain.value = .28; head.connect(chest).connect(cg).connect(env);
    env.gain.value = 0; let tail = env; const extra = [];
    if (V.trem) { const l = c.createOscillator(), lg = c.createGain(), tr = c.createGain(); l.frequency.value = V.trem; lg.gain.value = .45; tr.gain.value = .6; l.connect(lg).connect(tr.gain); env.connect(tr); tail = tr; extra.push(l); }
    tail.connect(lvl); lvl.gain.value = (V.v || 1) * (o.v || 1) * (o.breath ? 2.4 : .62); lvl.connect(o.bus || vb); return { src, env, lvl, f, extra };
  }
  const consonant = (s, t, V, v, bus) => { const k = V.k; if (/[szcx]/.test(s.c)) noise(t - .02, .075, .085 * v, 'highpass', 4200 * k, 5600 * k, { bus }); else if (/[fhj]/.test(s.c)) noise(t - .02, .06, .05 * v, 'bandpass', 1900 * k, 2600 * k, { bus }); else if (/[tkpqg]/.test(s.c)) noise(t, .018, .1 * v, 'bandpass', 2700 * k, 1900 * k, { bus, q: .7 }); };
  function speak(id, mood, mode, p, at = 0) {
    if (!setup() || !p.length) return; const V = voice(id), M = MD[mood] || {}, sh = mode === '!', wh = mode === '~', c = R.ctx, t0 = c.currentTime + .03 + at, T = throat(V, { breath: wh && !V.w, dr: (M.d || 0) + (sh ? 2 : 0), v: (M.v || 1) * (sh ? 1.25 : wh ? .62 : 1) });
    const f0 = V.f * (M.p || 1) * (sh ? 1.14 : 1), sing = V.m * (M.m ?? 1), n = p.length, fr = T.src.frequency; let r = seed(id + n + mood); const rnd = () => (r = r * 16807 % 2147483647) / 2147483647; if (fr) fr.setValueAtTime(f0, t0);
    p.forEach((s, i) => {
      const t = t0 + s.t, e = t + s.d, u = i / Math.max(1, n - 1), acc = (rnd() * 2 - .8) * sing + (s.end ? 0 : sing * .5), q = s.stop === '?' ? .22 : s.stop === '.' ? -.12 : 0; let f = f0 * (1.07 - u * .16) * (1 + acc) * (1 + (M.rise || 0) * u);
      if (fr) { fr.linearRampToValueAtTime(f, t + Math.min(.05, s.d * .4)); if (M.wob) { fr.linearRampToValueAtTime(f * (1 + M.wob), t + s.d * .5); fr.linearRampToValueAtTime(f * (1 - M.wob), t + s.d * .8); } fr.linearRampToValueAtTime(f * (1 + q), e); }
      T.f.forEach((b, j) => b.frequency.setTargetAtTime(Math.min(7000, FM[s.v][j] * V.k), t - .012, .02));
      const g = T.env.gain, stop = /[ptkbdgq]/.test(s.c), nas = /[mnlrw]/.test(s.c); if (stop) { g.linearRampToValueAtTime(.02, t); g.linearRampToValueAtTime(1, t + .035); } else if (nas) { g.linearRampToValueAtTime(.4, t + .01); g.linearRampToValueAtTime(1, t + .05); } else { g.linearRampToValueAtTime(.12, t); g.linearRampToValueAtTime(1, t + .04); }
      g.linearRampToValueAtTime(.8, t + s.d * .7); g.linearRampToValueAtTime(s.stop ? 0 : s.end ? .22 : .5, e - .004); consonant(s, t, V, wh ? .6 : sh ? 1.5 : 1, vb);
    });
    const end = t0 + p.len + .12; T.env.gain.linearRampToValueAtTime(0, end); [T.src, ...T.extra].forEach(o => { o.start(t0); o.stop(end + .1); }); live.push({ g: T.lvl, s: [T.src, ...T.extra] }); if (live.length > 14) live.shift();
  }
  /* a crowd is five people who all think they started it */
  const crowd = (mood, mode, p) => [['odo', 1.1], ['lutz', .8], ['griz', .9], ['mayor', 1.2], ['anselm', 1.3]].forEach(([id, k], i) => { const V = VO[id], keep = { ...V }; V.f *= k; V.v = (V.v || 1) * .5; speak(id, mood, mode, p, i * .035); Object.assign(VO, { [id]: keep }); });

  /* -------------------------------------------------------------- songs */
  const S8 = (s, n = 8) => s.trim().split(/\s+/);
  const CH = { Am: ['a1', 'a2', 'e3', 'a3', ['a4', 'c5', 'e5']], F: ['f1', 'f2', 'c3', 'f3', ['a4', 'c5', 'f5']], G: ['g1', 'g2', 'd3', 'g3', ['g4', 'b4', 'd5']], C: ['c2', 'c3', 'g3', 'c4', ['g4', 'c5', 'e5']], E: ['e1', 'e2', 'b2', 'e3', ['g#4', 'b4', 'e5']], Dm: ['d2', 'd3', 'a3', 'd4', ['a4', 'd5', 'f5']], Em: ['e1', 'e2', 'b2', 'e3', ['g4', 'b4', 'e5']] };
  const V1 = t => S8(t).map(x => { const [w, n, d] = x.split(':'); return { w: w === '_' ? '' : w, n, d: +d }; });
  const SONGS = {
    op: {
      step: 60 / 168 / 2, bar: 8, bars: 'Am F G E Am F G C Am F G E Dm Em F G F G Em Am F G C E Am'.split(' '),
      riff: 'a4 . c5 b4 a4 . e5 . f5 . e5 c5 a4 . c5 . b4 . d5 c5 b4 . g5 . e5 g#4 b4 e5 g#5 . . .',
      drums: b => b < 3 ? 'KC H N H K K N H' : b === 3 ? 'K . K . N N N N' : b === 4 ? 'KC H N H K K N H' : b < 12 ? (b % 4 === 3 ? 'K H N H K K N N' : 'K H N H K K N H') : b < 15 ? 'K H K H K H K H' : b === 15 ? 'KN N KN N KN NM NM N' : b === 24 ? 'KC . . . K . . .' : b === 23 ? 'K H N H K N N N' : (b % 4 === 0 ? 'KC' : 'K') + ' H N H K K N H',
      voc: V1(`_:_:32 For:a3:1 ty:a3:1 ways:c4:2 to:b3:1 kill:c4:2 a:b3:1 man:a3:4 _:_:4 and:g3:1 we:g3:1 on:a3:1 ly:b3:2 learned:a3:1 the:b3:2 one:c4:4 _:_:4 When:a3:1 it:a3:1 all:c4:2 gets:b3:1 out:c4:2 of:d4:1 hand:f4:4 _:_:4 there's:d4:1 just:d4:1 one:d4:2 thing:c4:1 to:b3:2 be:c4:1 done:b3:4 _:_:4
        Some:d4:1 bo:d4:1 dy:d4:1 drank:f4:2 the:e4:1 moon:d4:2 last:g4:2 night:e4:6 and:f4:1 no:f4:1 bo:f4:1 dy:a4:2 can:g4:1 put:f4:2 it:a4:2 right:b4:6
        LEAVE!:c5:3 LEAVE!:c5:3 out:a4:1 the:c5:1 win:d5:1 dow:d5:1 and:c5:1 a:b4:1 way:d5:4 LEAVE!:b4:3 LEAVE!:b4:3 we'll:g4:1 a:b4:1 po:c5:1 lo:c5:1 gise:b4:1 some:a4:1 day:c5:4 LEAVE!:c5:3 LEAVE!:c5:3 no:a4:1 one:c5:1 saw:d5:1 us:d5:1 no:e5:1 one:d5:1 knows:b4:4 LEAVE!:c5:3 LEAVE!:e5:3 and:e5:1 we've:d5:1 real:c5:1 ly:c5:1 lost:b4:1 our:a4:1 clothes:g#4:4 LEAVE!:a4:7 _:_:1`),
      lines: [['Forty ways to kill a man', 7], ['and we only learned the one', 7], ['When it all gets out of hand', 7], ["there's just one thing to be done", 7], ['Somebody drank the moon last night', 8], ['and nobody can put it right', 8], ['LEAVE! LEAVE! Out the window and away!', 9], ["LEAVE! LEAVE! We'll apologise some day!", 9], ['LEAVE! LEAVE! No-one saw us, no-one knows!', 9], ["LEAVE! LEAVE! And we've really lost our clothes!", 9], ['LEAVE!', 1]],
      who: s => s < 96 ? ['odo'] : s < 128 ? ['odo', 'lutz'] : ['odo', 'griz', 'hedda'], oct: { griz: 1, hedda: 2, odo: 1, lutz: 1, sere: 1 }
    },
    ed: {
      step: 30 / 126, bar: 6, bars: Array(17).fill(''), tune: 'waltz',
      voc: V1(`Thank:a3:2 you:c4:2 for:f4:2 the:e4:4 gut:c4:2 ters:d4:2 they:f4:2 are:a4:2 hold:g4:4 ing:e4:2 Some:f4:2 bo:e4:2 dy:d4:2 comes:c4:2 ev:a3:2 ry:f3:2 night:g3:2 and:bb3:2 falls:d4:2 off:c4:6
        If:a3:2 you:c4:2 are:f4:2 look:a4:2 ing:g4:2 up:e4:2 some:f4:4 times:a4:2 that:bb4:2 is:a4:2 my:g4:2 hand:a4:2 and:f4:2 it's:c4:2 warm:d4:2 my:e4:2 re:g4:2 gards:f4:6 _:_:12`),
      lines: [['Thank you for the gutters, they are holding', 10], ['Somebody comes every night, and falls off', 10], ['If you are looking up sometimes', 8], ["that is my hand, and it's warm. My regards.", 10]],
      who: () => ['sere'], oct: { sere: 1 }
    },
    /* season two. It was meant to be a different song, and then somebody ordered */
    op2: {
      step: 60 / 164 / 2, bar: 8, bars: 'E F E F E F E F Am G F E Am G F E Am G F E Am G F E E'.split(' '), riff: 'e4 . f4 g#4 a4 . g#4 f4 e4 . . d4 e4 . . . a4 . b4 c5 b4 a4 g#4 . f4 g#4 f4 e4 e4 . . .',
      voc: V1(`_:_:32 Mon:e3:2 day:f3:1 came:g#3:2 and:f3:1 Tues:e3:2 day:g#3:2 went:a3:4 _:_:2 Ev:e3:2 ery:f3:1 crown:g#3:2 we:a3:1 had:b3:2 is:a3:2 spent:f3:4 _:_:2 If:a3:2 you:b3:1 see:c4:2 the:b3:1 moon:a3:2 be:g3:2 nice:b3:4 _:_:2 We:a3:2 can't:a3:1 drink:c4:2 the:a3:1 same:f3:2 one:g#3:2 twice:e3:4 _:_:2
        Some:c4:2 day:c4:1 we:d4:2 shall:c4:1 pay:b3:2 the:d4:2 man:g4:4 _:_:2 Some:a4:2 day:a4:1 we:g4:2 shall:f4:1 have:e4:2 a:f4:2 plan:g#4:4 _:_:2
        SAME:e5:2 a:d5:1 GAIN!:c5:3 Pour:a4:1 it:c5:1 out:d5:1 and:c5:1 count:b4:1 to:d5:1 ten:d5:4 SAME:c5:2 a:b4:1 GAIN!:a4:3 We:a4:1 were:c5:1 ne:b4:1 ver:a4:1 here:g#4:1 and:b4:1 then:b4:4 SAME:e5:2 a:d5:1 GAIN!:c5:3 Hold:a4:1 my:c5:1 hand:d5:1 and:c5:1 don't:b4:1 ask:d5:1 when:d5:4 SAME:f5:2 a:e5:1 GAIN!:c5:3 Some:a4:1 day:c5:1 we'll:b4:1 grow:a4:1 up:g#4:1 A:b4:1 men:e5:4 SAME:e5:2 a:f5:1 GAIN!:e5:5`),
      lines: [['Monday came and Tuesday went', 7], ['Every crown we had is spent', 7], ['If you see the moon, be nice', 7], ["We can't drink the same one twice", 7], ['Some day we shall pay the man', 7], ['Some day we shall have a plan', 7], ['SAME AGAIN! Pour it out and count to ten!', 10], ['SAME AGAIN! We were never here! And then', 10], ["SAME AGAIN! Hold my hand and don't ask when!", 10], ['SAME AGAIN! Some day we\'ll grow up. Amen.', 10], ['SAME AGAIN!', 3]],
      who: s => s < 64 ? ['odo'] : s < 96 ? ['odo', 'lutz'] : s < 128 ? ['odo', 'hedda'] : ['odo', 'griz', 'hedda'], oct: { odo: 1, lutz: 1, griz: 1, hedda: 2 },
      play(s, t, B, b, i) {
        const c = CH[this.bars[b]], d = this.step, dar = (n, v = 1) => n === 'D' ? tone('sine', 135, t, .24, .62 * v, { bus: sb, to: 58 }) : n === 'T' ? (noise(t, .06, .26 * v, 'bandpass', 2100, 1600, { bus: sb, q: 1.5 }), tone('triangle', 410, t, .05, .12 * v, { bus: sb })) : n === 't' ? noise(t, .03, .1 * v, 'highpass', 5400, 6400, { bus: sb }) : 0, oud = (f, v = 1, l = .4) => { tone('sawtooth', f, t, l, .2 * v, { bus: sb, cut: 3000, cutTo: 480 }); tone('triangle', f * 2, t, l * .4, .1 * v, { bus: sb }); }, hit = x => x.split('').forEach(k => k !== '.' && kit(k, t, sb, .8));
        if (b === 24) { if (i === 0) { hit('KC'); gtr(hz(c[1]), t, 2, .34); B.deepbass(hz(c[0]), t, 3); c[4].forEach(n => B.strings(hz(n), t, 1.4)); } if (i === 6) hit('KN'); return; }
        const chorus = b >= 16, pre = b >= 12 && !chorus; dar(S8(b % 4 === 3 ? 'D T t T D T T T' : 'D T . T D t T t')[i], chorus ? .7 : 1);
        if (b < 4) { const r = S8(this.riff)[s]; if (r !== '.') { oud(hz(r)); oud(hz(r) * 2, .5, .25); if (b > 1) B.lead(hz(r) * 2, t, d * 2); } if ([0, 3, 6].includes(i)) gtr(hz(c[1]), t, d * 2.4, b < 2 ? .16 : .3); hit(S8(b === 0 ? 'KC . . . K . . .' : b < 3 ? 'K H N H K K N H' : 'KN . KN . N N NM NM')[i]); B.deepbass(hz(c[0]), t, d * 1.8); return; }
        if (b < 12) { B.deepbass(hz(i % 8 === 3 || i % 8 === 6 ? c[1] : c[0]), t, d * 1.7); hit(S8(b === 11 ? 'K H N H K N N N' : 'K H N H K H N H')[i]); if (i % 2 === 1) gtr(hz(c[3]), t, d * .5, .14); if (b % 2 === 1 && i >= 5) oud(hz([['c5', 'b4', 'a4'], ['b4', 'c5', 'b4'], ['d5', 'c5', 'b4'], ['a4', 'g#4', 'f4']][(b >> 1) % 4][i - 5]), .9, .28); return; }
        if (pre) { if (i % 2 === 0) { gtr(hz(c[1]), t, d * 1.6, .2 + (b - 12) * .04); B.deepbass(hz(c[0]), t, d * 2); } if (i === 0) c[4].forEach(n => B.strings(hz(n), t, 1)); hit(S8(b === 15 ? 'KN N KN N KN NM NM N' : 'K H K H K H K H')[i]); if (b === 15 && i > 3) oud(hz(['e5', 'f5', 'g#5', 'b5'][i - 4]), 1, .3); return; }
        B.deepbass(hz(c[0]) * (i % 4 === 3 ? 2 : 1), t, d * 1.8); if ([0, 3, 6].includes(i)) gtr(hz(c[1]), t, d * 2.7, .32); if (i === 0) c[4].forEach(n => B.strings(hz(n), t, 1)); hit(S8((b % 4 === 0 ? 'KC' : 'K') + (b % 4 === 3 ? ' H N H K N N N' : ' H N H K K N H'))[i]); oud(hz(c[4][[2, 1, 0, 1, 2, 1, 0, 1][i]]) * (i % 4 === 0 ? 2 : 1), .55, .22);
      }
    },
    ed2: {
      step: 30 / 92, bar: 8, bars: Array(10).fill(''), ch: [['c2', 'g3', 'c4', 'e4'], ['c2', 'g3', 'c4', 'e4'], ['a1', 'a3', 'c4', 'e4'], ['f1', 'a3', 'c4', 'f4'], ['g1', 'g3', 'b3', 'd4'], ['c2', 'g3', 'c4', 'e4'], ['e1', 'g3', 'b3', 'e4'], ['f1', 'a3', 'c4', 'f4'], ['g1', 'g3', 'b3', 'f4'], ['c2', 'g3', 'c4', 'e4']],
      voc: V1(`_:_:8 Some:g4:1 day:e4:3 I'll:e4:1 say:g4:1 it:a4:2 and:c5:1 you'll:b4:1 un:a4:1 der:g4:1 stand:e4:4 Some:a4:1 day:f4:3 I'll:f4:1 walk:a4:1 on:c5:2 ev:d5:1 ery:c5:1 kind:b4:1 of:a4:1 land:g4:4 Some:g4:1 day:e4:3 you'll:e4:1 look:g4:1 at:a4:2 me:b4:1 the:a4:1 way:g4:1 I:a4:1 planned:b4:4 Some:a4:1 day:f4:3 I'd:f4:1 like:a4:1 to:c5:2 bor:d5:1 row:c5:1 some:b4:1 one's:d5:1 hand:c5:6 _:_:6`),
      lines: [["Some day I'll say it, and you'll understand", 10], ["Some day I'll walk on every kind of land", 10], ["Some day you'll look at me the way I planned", 10], ["Some day I'd like to borrow someone's hand", 10]],
      who: s => s < 24 || (s >= 40 && s < 56) ? ['odo'] : ['sere'], oct: { odo: .5, sere: 1 },
      play(s, t, B, b, i) {
        const c = this.ch[b], bx = (f, v = 1) => { tone('sine', f, t, 1.4, .17 * v, { bus: sb }); tone('sine', f * 3, t, .4, .035 * v, { bus: sb }); }; if (i === 0) { tone('triangle', hz(c[0]) * 2, t, 1.6, .5, { bus: sb }); c.slice(1).forEach(n => [1, 1.004].forEach(k => tone('sawtooth', hz(n) * k, t, 2.4, .04, { bus: sb, cut: 1100, a: .3 }))); } if (i === 4) tone('triangle', hz(c[0]) * 3, t, .9, .26, { bus: sb });
        if (b === 9) { if (i < 5) bx(hz(['c5', 'e5', 'g5', 'c6', 'e6'][i])); return; } bx(hz(c[[1, 2, 3, 2, 1, 3, 2, 3][i]]) * 2, i % 2 ? .6 : 1); if (i === 2 || i === 6) noise(t, .09, .07, 'bandpass', 2400, 1700, { bus: sb, q: .7 }); if (i % 2 === 1) noise(t, .03, .03, 'highpass', 7000, 8000, { bus: sb });
      }
    }
  };
  Object.values(SONGS).forEach(s => {
    let p = 0; s.notes = []; s.voc.forEach(v => { if (v.w) s.notes.push({ s: p, d: v.d, f: hz(v.n), w: v.w }); p += v.d; }); s.len = s.bars.length * s.bar * s.step; let i = 0;
    s.lines = s.lines.map(([t, n]) => { const a = s.notes.slice(i, i += n); return { t, on: a[0].s * s.step, off: (a[a.length - 1].s + a[a.length - 1].d) * s.step, at: a.map(x => x.s * s.step) }; });
  });
  /* somebody sings notes a to b, all in one breath */
  function sing(id, notes, t0, step, oct = 1, v = 1) {
    const V = { ...voice(id), dr: (voice(id).dr || 0) * .5, trem: 0 }, c = R.ctx, T = throat(V, { bus: sb, v: v * .82 }), fr = T.src.frequency, lfo = c.createOscillator(), lg = c.createGain(); lfo.frequency.value = 5.8; lg.gain.value = 0; lfo.connect(lg).connect(fr); const a = t0 + notes[0].s * step; fr.setValueAtTime(notes[0].f * oct * .94, a);
    notes.forEach((n, i) => {
      const t = t0 + n.s * step, d = n.d * step, e = t + d, w = n.w.toLowerCase(), vow = (/[aeiouy]/.exec(w) || ['e'])[0].replace('y', 'i'), s = { c: w[0], v: vow }; if (t < c.currentTime) return; fr.linearRampToValueAtTime(n.f * oct, t + .035); fr.setValueAtTime(n.f * oct, Math.max(t + .036, e - .03)); lg.gain.setValueAtTime(0, t); if (d > .4) lg.gain.linearRampToValueAtTime(n.f * oct * .014, t + d * .6);
      T.f.forEach((b, j) => b.frequency.setTargetAtTime(Math.max(FM[s.v][j] * V.k, j ? 0 : n.f * oct * 1.05), t - .01, .025)); const g = T.env.gain; g.linearRampToValueAtTime(/[ptkbdg]/.test(s.c) ? .03 : .35, t); g.linearRampToValueAtTime(1, t + .04); g.linearRampToValueAtTime(.78, t + d * .7); g.linearRampToValueAtTime(notes[i + 1] && notes[i + 1].s === n.s + n.d ? .4 : 0, e - .005); consonant(s, t, V, .8 * v, sb);
    });
    const l = notes[notes.length - 1], end = t0 + (l.s + l.d) * step + .1; [T.src, lfo].forEach(o => { o.start(Math.max(c.currentTime, a - .02)); o.stop(end); }); songLive.push({ g: T.lvl, s: [T.src, lfo] });
  }
  let songLive = [], job = null;
  function gtr(f, t, len, v) { const c = R.ctx; [1, 1.4983, 2.004].forEach((k, i) => { const o = c.createOscillator(), g = c.createGain(); o.type = 'sawtooth'; o.frequency.value = f * k; g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(v * [1, .8, .5][i], t + .006); g.gain.setValueAtTime(v * [1, .8, .5][i], t + len * .7); g.gain.exponentialRampToValueAtTime(.0004, t + len); o.connect(g).connect(gb); o.start(t); o.stop(t + len + .03); }); }
  /* play one step of the band */
  function beat(name, s, t) {
    const Q = SONGS[name], B = band(() => sb), d = Q.step, b = s / Q.bar | 0, i = s % Q.bar; if (Q.play) return Q.play(s, t, B, b, i);
    if (Q.tune) { const wal = R.TUNES[Q.tune]; if (s < 96) wal.l.forEach(([v, l]) => { const n = l[s % l.length]; if (n && n !== '.') n.split('+').forEach(x => { const f = hz(x); if (v === 'box') { tone('sine', f, t, 1.2, .2, { bus: sb }); tone('sine', f * 3, t, .35, .04, { bus: sb }); } else if (v === 'bass') tone('triangle', f, t, .7, .5, { bus: sb }); else { tone('triangle', f, t, .5, .16, { bus: sb }); } }); }); if (i === 0 && b < 16) [['f3', 'a3'], ['e3', 'g3'], ['d3', 'f3'], ['c3', 'e3'], ['bb2', 'd3'], ['c3', 'f3'], ['d3', 'g3'], ['e3', 'g3'], ['f3', 'a3'], ['e3', 'c#4'], ['f3', 'a3'], ['d3', 'bb3'], ['c3', 'a3'], ['bb2', 'e3'], ['f3', 'a3'], ['e3', 'g3']][b].forEach(n => [1, 1.004].forEach(k => tone('sawtooth', hz(n) * k, t, 1.6, .055, { bus: sb, cut: 1300, a: .25 }))); if (s === 96) ['f3', 'a3', 'c4', 'f4', 'a4', 'f5'].forEach((n, j) => tone('triangle', hz(n), t + j * .07, 2.2, .16, { bus: sb })); return; }
    const c = CH[Q.bars[b]]; if (!c) return; S8(Q.drums(b))[i].split('').forEach(k => k !== '.' && kit(k, t, sb, .8)); const chorus = b >= 16, tail = b === 24;
    if (tail) { if (i === 0) { gtr(hz(c[1]), t, 2.2, .34); B.deepbass(hz(c[0]), t, 3); c[4].forEach(n => B.strings(hz(n), t, 1.4)); } return; }
    if (b === 3 || b === 15 ? i % 2 === 0 : 1) B.deepbass(hz(i === 6 && !chorus ? c[1] : c[0]) * (i === 7 && chorus ? 2 : 1), t, d * 2);
    if (b < 4) { if ([0, 3, 6].includes(i)) gtr(hz(c[1]), t, d * 2.6, .3); const r = S8(Q.riff)[s]; if (r !== '.') B.lead(hz(r) * 2, t, d * 3); }
    else if (b < 12) { gtr(hz(c[1]), t, d * .55, i % 4 === 0 ? .26 : .17); if (i % 2 === 1) tone('triangle', hz(c[4][(i >> 1) % 3]), t, .2, .1, { bus: sb }); if (b % 2 === 1 && i >= 4) B.lead(hz(c[4][(i - 4) % 3]), t, d * 1.4); }
    else if (b < 16) { if (i % 2 === 0) gtr(hz(c[1]), t, d * 1.6, .2 + (b - 12) * .04); if (i === 0) c[4].forEach(n => B.strings(hz(n), t, 1)); if (b === 15 && i > 3) B.lead(hz(['g4', 'a4', 'b4', 'd5'][i - 4]) * 2, t, d * 2); }
    else { if ([0, 3, 6].includes(i)) gtr(hz(c[1]), t, d * 2.7, .32); if (i === 0) c[4].forEach(n => B.strings(hz(n), t, 1)); B.lead(hz(c[4][[0, 1, 2, 1, 0, 1, 2, 1][i]]) * 2, t, d * .9); }
  }
  function song(name, from = 0, vocals = true) {
    stopSong(); if (!setup() || !SONGS[name]) return; Sound.music(null); const Q = SONGS[name], c = R.ctx, t0 = c.currentTime + .06 - from; let s = Math.max(0, Math.ceil(from / Q.step)), li = 0; sb.gain.cancelScheduledValues(c.currentTime); sb.gain.setValueAtTime(.85, c.currentTime);
    const lines = Q.lines.map(l => Q.notes.filter(n => n.s * Q.step >= l.on - .001 && n.s * Q.step < l.off - .001)); while (li < lines.length && Q.lines[li].on < from) li++;
    const run = () => { if (c.state !== 'running' && !(window.OfflineAudioContext && c instanceof OfflineAudioContext)) return; const far = c.currentTime + (run.all ? 1e4 : .45); while (s < Q.bars.length * Q.bar && t0 + s * Q.step < far) { beat(name, s, t0 + s * Q.step); s++; } while (vocals && li < lines.length && t0 + Q.lines[li].on - .1 < far) { const n = lines[li]; Q.who(n[0].s).forEach((id, i, a) => sing(id, n, t0 + i * .012, Q.step, Q.oct[id] || 1, a.length > 1 ? [.8, .62, .3][i] : 1)); li++; } };
    run.all = !!song.all; run(); if (!song.all) job = setInterval(run, 70);
  }
  const stopSong = () => { clearInterval(job); job = null; if (!sb) return; const t = R.ctx.currentTime; if (songLive.length || job) { songLive.forEach(l => { try { l.g.gain.setTargetAtTime(0, t, .03); l.s.forEach(o => o.stop(t + .2)); } catch (e) { } }); songLive = []; } sb.gain.setTargetAtTime(0, t, .04); };

  /* ------------------------------------------------------------- noises */
  const X = f => (...a) => { if (setup()) f(R.ctx.currentTime + .005, ...a); };
  const FXS = {
    crash: X(t => { noise(t, .5, .5, 'highpass', 2600, 1200); [1900, 2700, 3900, 5200].forEach((f, i) => tone('triangle', f, t + i * .03, .3, .06)); tone('sine', 120, t, .3, .7, { to: 40 }); }),
    glass: X(t => { for (let i = 0; i < 9; i++) tone('sine', 2400 + (i * 733) % 3600, t + i * .045, .35, .07); noise(t, .35, .25, 'highpass', 5000, 7000); }),
    slide: X((t, l = 1.4) => tone('sine', 1500, t, l, .13, { to: 190 })), up: X((t, l = .7) => tone('sine', 260, t, l, .12, { to: 1500 })),
    crickets: X(t => { for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) tone('sine', 4300, t + i * .42 + j * .055, .04, .05); }),
    dun: X(t => ['c2', 'c3', 'f#3', 'c4'].forEach(n => tone('sawtooth', hz(n), t, 1.3, .16, { cut: 1500, cutTo: 200 }))), tada: X(t => [['c4', 'e4', 'g4'], ['c5', 'e5', 'g5']].forEach((c, i) => c.forEach(n => tone('sawtooth', hz(n), t + i * .15, i ? .8 : .13, .09, { cut: 2400 })))),
    roll: X((t, l = 1.1) => { for (let i = 0; i < l * 22; i++) noise(t + i / 22, .05, .06 + i / (l * 22) * .16, 'bandpass', 1700, 1300, { q: .7 }); }), doki: X(t => [0, .17, .62, .79].forEach((d, i) => tone('sine', i % 2 ? 62 : 74, t + d, .15, .85, { to: 38 }))),
    shing: X(t => [2637, 3520, 4699, 5588].forEach((f, i) => tone('sine', f, t + i * .05, .8, .06))), cheer: X((t, l = 1.6) => { noise(t, l, .22, 'bandpass', 900, 1500, { q: .5 }); noise(t, l * .8, .12, 'bandpass', 2300, 1800, { q: .9 }); }), gasp: X(t => noise(t, .45, .24, 'bandpass', 700, 2300, { q: 1.4 })),
    rip: X(t => { for (let i = 0; i < 12; i++) noise(t + i * .03, .035, .1 + i * .02, 'bandpass', 1300 + i * 260, 2200 + i * 260, { q: 1.1 }); }), smooch: X(t => { tone('sine', 900, t, .16, .12, { to: 2100, slide: .14 }); noise(t + .15, .05, .3, 'bandpass', 2600, 1400, { q: 1.6 }); }),
    knock: X(t => [0, .17, .34].forEach(d => { tone('sine', 230, t + d, .07, .6, { to: 120 }); noise(t + d, .03, .2, 'lowpass', 1800, 700); })), flap: X(t => [0, .11, .22, .33].forEach(d => noise(t + d, .07, .16, 'bandpass', 900, 500, { q: .8 }))), twang: X(t => { tone('sawtooth', 196, t, .9, .2, { to: 180, cut: 2400, cutTo: 500 }); tone('sawtooth', 208, t + .02, .7, .12, { to: 260, cut: 2000, cutTo: 600 }); }),
    boing: X(t => { tone('triangle', 160, t, .5, .4, { to: 520, slide: .12 }); tone('sine', 300, t + .13, .4, .2, { to: 170 }); }), wind: X((t, l = 2) => noise(t, l, .14, 'bandpass', 420, 700, { q: 1.2 })), steps: X(t => { for (let i = 0; i < 9; i++) noise(t + i * .11, .045, .14, 'lowpass', 900, 300); }), rumble: X((t, l = 1.6) => { noise(t, l, .5, 'lowpass', 240, 70); tone('sine', 46, t, l, .5, { to: 34 }); }),
    bleat: X(t => { for (let i = 0; i < 6; i++) tone('sawtooth', 380 - i * 8, t + i * .07, .06, .16, { cut: 1700 }); }), whine: X(t => tone('sine', 700, t, .8, .1, { to: 420 })), jingle: X(t => S8('c5 e5 g5 c6 b5 g5 c6').forEach((n, i) => { const w = [0, .13, .26, .39, .65, .78, .91][i]; tone('square', hz(n), t + w, i === 6 ? .9 : .16, .1, { cut: 3200 }); tone('triangle', hz(n) / 2, t + w, i === 6 ? .9 : .18, .22); })),
    ghost: X(t => tone('sine', 520, t, 1.4, .1, { to: 300 })), pen: X(t => { for (let i = 0; i < 5; i++) noise(t + i * .09, .06, .07, 'highpass', 3600, 4800); }), quack: X(t => [0, .2].forEach(d => tone('sawtooth', 430, t + d, .13, .2, { to: 290, cut: 1500 })))
  };
  const fx = n => { const f = FXS[n] || Sound[n]; if (f && setup()) f(); };

  /* ---------------------------------------------------------------- dub */
  const say = window.speechSynthesis; let pool = [], utter = null, loud = .8;
  /* who is a woman, who is a child, and who is one of the voices computers keep for a joke */
  const HER = /zira|hazel|susan|samantha|karen|moira|tessa|fiona|victoria|female|google us english|libby|sonia|jenny|aria|catherine|heera|linda|kate|serena|allison|ava|eva|michelle|emma|natasha|clara|yan |emily|neerja|asilia|ezinne|molly|rosa|luna|imani|leah|flo|sandy|shelley|kathy|grandma|nicky|veena|isha|martha|joelle|noelle|stephanie/i,
    KID = /\bana\b|maisie|junior/i, JOKE = /albert|bad news|good news|bahh|bells|boing|bubbles|cellos|jester|organ|superstar|trinoids|whisper|wobble|zarvox|deranged|hysterical|pipe|princess/i;
  const SHE = 'crake hedda griz sere ione mayor dagny marta solari sesh pim granny letter maud pell ottilie lull'.split(' '), HE = 'odo lutz vorn phil anselm snibbet tongs umber void wyrm stag attendant benedikt derek grubb baker clerk guard azmo keith goat pigeon norbert cassian grackle eclipse'.split(' ');
  const LIKE = { crake: /sonia|libby|hazel|serena|kate|susan/i, vorn: /christopher|ryan|george|daniel|roger|guy/i, odo: /andrew|mark|alex|thomas/i, lutz: /brian|steffan|eric|tom/i, anselm: /guy|roger|abeo|david|fred/i, maud: KID, snibbet: /connor|prabhat|ravi|wayne|sam/i, sere: /ava|aria|samantha|zira/i, hedda: /emma|michelle|karen|catherine/i, griz: /emily|moira|natasha|fiona|jenny/i };
  const load = () => { try { const v = (say.getVoices() || []).filter(x => /^en/i.test(x.lang) && !JOKE.test(x.name)), l = v.filter(x => x.localService); pool = l.length ? l : v; part = {}; } catch (e) { pool = []; } }; let part = {}; if (say) { load(); if ('onvoiceschanged' in say) say.addEventListener ? say.addEventListener('voiceschanged', load) : say.onvoiceschanged = load; }
  const actor = id => part[id] || (part[id] = (() => {
    const she = SHE.includes(id), grown = pool.filter(v => !KID.test(v.name)), mine = grown.filter(v => HER.test(v.name) === she), l = mine.length ? mine : grown.length ? grown : pool, w = LIKE[id] && (id === 'maud' ? pool : l).find(v => LIKE[id].test(v.name)); if (w) return w;
    const k = (she ? SHE : HE).indexOf(id), taken = Object.keys(LIKE).filter(q => q !== id && SHE.includes(q) === she).map(q => l.find(v => LIKE[q].test(v.name))), free = l.filter(v => !taken.includes(v)), f = free.length ? free : l; return f[(k < 0 ? seed(id || 'odo') : k) % f.length];
  })());
  /* capitals are for shouting, and a computer reads them out one at a time */
  const calm = t => (t = t.replace(/[*™]/g, ''), /[a-z]/.test(t) ? t : t.toLowerCase().replace(/^\W*[a-z]|[.!?]\s+[a-z]|\bi\b/g, w => w.toUpperCase())).replace(/[A-Z][A-Z']{2,}/g, w => w[0] + w.slice(1).toLowerCase());
  /* Some episodes have a recorded cast. The takes are small mp3s in a script, because a page opened from a folder may not fetch anything. */
  const casts = {}, coming = {}, ready = new Map();
  const cast = (n, rows) => { casts[n] = new Map(rows.map(([k, len, env, b]) => [k, { len, env, b }])); };
  const take = (n, who, mode, text) => casts[n] && casts[n].get(who + '|' + (mode || '') + '|' + text);
  const bring = n => casts[n] ? Promise.resolve(true) : coming[n] || (coming[n] = new Promise(r => { const s = document.createElement('script'); s.src = 'anime/voice/ep-' + String(n).padStart(2, '0') + '.js'; s.onload = () => r(!!casts[n]); s.onerror = () => { delete coming[n]; s.remove(); r(false); }; document.head.append(s); }));
  /* unpacked a moment before it is needed, and thrown away after */
  const unpack = k => { if (!setup()) return Promise.resolve(null); let p = ready.get(k); if (!p) { const q = atob(k.b), u = new Uint8Array(q.length); for (let i = 0; i < q.length; i++) u[i] = q.charCodeAt(i); p = new Promise(r => { const d = R.ctx.decodeAudioData(u.buffer, r, () => r(null)); if (d && d.catch) d.catch(() => r(null)); }); ready.set(k, p); if (ready.size > 16) ready.delete(ready.keys().next().value); } return p; };
  let turn = 0;
  const act = (k, late = 0) => { const mine = turn, a = performance.now(); return unpack(k).then(b => { if (!b || mine !== turn) return false; const c = R.ctx, s = c.createBufferSource(), g = c.createGain(), d = Math.max(0, late + (performance.now() - a) / 1000 - .05); if (d > b.duration - .05) return false; g.gain.value = VOICE; s.buffer = b; s.connect(g).connect(vb); s.start(c.currentTime + .005, d); live.push({ g, s: [s] }); if (live.length > 14) live.shift(); return true; }); }, VOICE = 2.1;
  let pace = 13;
  function dub(id, mood, mode, text, then) {
    if (!say || !pool.length) return 0; try { say.cancel(); } catch (e) { } const V = voice(id), t = calm(text), M = MD[mood] || {}, u = utter = new SpeechSynthesisUtterance(t);
    u.voice = actor(id); u.lang = u.voice.lang; u.pitch = Math.max(.1, Math.min(2, (SHE.includes(id) ? V.f / 215 : V.f / 145) * (M.p || 1))); u.rate = Math.min(1.6, 1.2 * (V.r || 1) * (M.r || 1)); u.volume = Math.min(1, (mode === '~' ? .7 : 1.15) * loud);
    const t0 = performance.now(); let done = false; u.onend = () => { const s = (performance.now() - t0) / 1000; if (!done && s > .4 && t.length > 12) pace = Math.max(6, Math.min(24, pace * .7 + t.length / s * .3)); fin(); }; const fin = () => { if (!done) { done = true; then(); } }; u.onerror = fin; say.speak(u); return Math.max(.7, t.length / pace);
  }
  return { has: n => !!(FXS[n] || Sound[n]), setup, plan, open, speak, crowd, cast, take, bring, unpack, act, hush() { turn++; hush(); if (say && utter) { utter = null; try { say.cancel(); } catch (e) { } } }, song, stopSong, SONGS, fx, dub, get canDub() { return pool.length > 0; }, actor, calm, voice, VO,
    duck(v) { if (vb) R.mus.gain.setTargetAtTime(v ? .17 : .3, R.ctx.currentTime, .12); }, volume(v) { loud = v; if (setup()) R.out.gain.setTargetAtTime(v * .62, R.ctx.currentTime, .02); }, pause() { if (R.ctx) R.ctx.suspend(); if (say && utter) say.pause(); }, resume() { setup(); if (say && utter) say.resume(); return R.ctx ? R.ctx.resume() : Promise.resolve(); }, all(v) { song.all = v; }, get sb() { return sb; } };
})();
