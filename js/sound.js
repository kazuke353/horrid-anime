/* All sound is made on the spot: a small band, a few percussionists, one teacup. */
const Sound = (() => {
  let ctx, out, mus, on = true, tune = null, want = null, step = 0, next = 0, timer = null;
  const init = () => {
    if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return true; }
    try {
      ctx = new (window.AudioContext || window.webkitAudioContext)();
      out = ctx.createGain(); out.gain.value = on ? .6 : 0;
      const c = ctx.createDynamicsCompressor(); out.connect(c).connect(ctx.destination);
      mus = ctx.createGain(); mus.gain.value = .32; mus.connect(out);
      timer = setInterval(tick, 90);
      return true;
    } catch (e) { return false; }
  };
  const N = { c: 0, d: 2, e: 4, f: 5, g: 7, a: 9, b: 11 }, hz = n => { const m = /^([a-g])(#|b)?(\d)$/.exec(n); return m ? 440 * 2 ** ((N[m[1]] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0) + (+m[3] + 1) * 12 - 69) / 12) : 0; };
  function tone(type, f, t, len, vol, o = {}) {
    const a = ctx.createOscillator(), g = ctx.createGain(); let n = a;
    a.type = type; a.frequency.setValueAtTime(f, t); if (o.to) a.frequency.exponentialRampToValueAtTime(o.to, t + (o.slide || len));
    if (o.cut) { const l = ctx.createBiquadFilter(); l.type = 'lowpass'; l.frequency.setValueAtTime(o.cut, t); if (o.cutTo) l.frequency.exponentialRampToValueAtTime(o.cutTo, t + len); a.connect(l); n = l; }
    g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(vol, t + (o.a || .006)); g.gain.exponentialRampToValueAtTime(.0005, t + len);
    n.connect(g).connect(o.bus || out); a.start(t); a.stop(t + len + .05);
  }
  let nb; const noise = (t, len, vol, type, f0, f1, o = {}) => {
    if (!nb) { nb = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate); const d = nb.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
    const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain(); s.buffer = nb; s.loop = true;
    f.type = type; f.Q.value = o.q || .8; f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(f1, t + len);
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0006, t + len); s.connect(f).connect(g).connect(o.bus || out); s.start(t); s.stop(t + len + .05);
  };
  /* the band */
  const V = {
    pluck: (f, t) => { tone('triangle', f, t, .5, .3, { bus: mus }); tone('sawtooth', f, t, .16, .07, { bus: mus, cut: f * 6 }); },
    oud: (f, t) => { tone('sawtooth', f, t, .42, .17, { bus: mus, cut: 2600, cutTo: 400 }); tone('triangle', f * 2, t, .16, .08, { bus: mus }); },
    tuba: (f, t) => tone('sawtooth', f, t, .3, .3, { bus: mus, cut: 420, cutTo: 160, a: .015 }),
    bass: (f, t) => tone('triangle', f, t, .42, .4, { bus: mus }),
    reed: (f, t) => tone('square', f, t, .24, .085, { bus: mus, cut: 1500, a: .014 }),
    box: (f, t) => { tone('sine', f, t, 1.3, .2, { bus: mus }); tone('sine', f * 3, t, .4, .04, { bus: mus }); },
    pad: (f, t, d) => { tone('sine', f, t, d * 2.2, .12, { bus: mus, a: d * .6 }); tone('triangle', f * 1.003, t, d * 2.2, .05, { bus: mus, a: d * .7 }); },
    squeeze: (f, t, d) => { tone('sawtooth', f, t, d * 1.5, .05, { bus: mus, cut: 1400, a: .03 }); tone('sawtooth', f * 1.006, t, d * 1.5, .05, { bus: mus, cut: 1400, a: .03 }); },
    drum: (n, t) => { if (n === 'D') tone('sine', 130, t, .22, .5, { bus: mus, to: 62 }); if (n === 'T') noise(t, .07, .16, 'bandpass', 1900, 1500, { bus: mus, q: 1.4 }); if (n === 't') noise(t, .035, .06, 'highpass', 5200, 6200, { bus: mus }); if (n === 'S') noise(t, .13, .16, 'bandpass', 1100, 700, { bus: mus }); }
  };
  /* one line per instrument, a column per eighth note, + for a chord */
  const TUNES = {
    march: { bpm: 116, p: { tuba: 'c2 . g2 . c2 . g2 . f2 . c2 . g2 . g2 . c2 . g2 . a2 . e2 . f2 . g2 . c2 . c2 .', reed: '. c4+e4 . c4+e4 . c4+e4 . c4+e4 . c4+f4 . c4+e4 . b3+d4 . b3+d4 . c4+e4 . c4+e4 . c4+e4 . b3+e4 . c4+f4 . b3+d4 . c4+e4 . .', pluck: 'g4 . . g4 a4 g4 e4 . f4 . . d4 e4 . . . g4 . . g4 a4 g4 c5 . b4 a4 g4 f4 e4 . . .', drum: 'D t T t D t T t D t T t D t T T D t T t D t T t D t T t D T T .' } },
    bazaar: { bpm: 104, p: { drum: 'D T . T D . T . D T . T D . T t D T . T D . T . D T T T D . T .', bass: 'e2 . . e2 . . e2 . e2 . . b2 . . e2 . f2 . . f2 . . c3 . e2 . . b2 . . e2 .', oud: 'e4 . f4 g#4 a4 . g#4 f4 e4 . . d4 e4 . . . a4 . b4 c5 b4 a4 g#4 . f4 g#4 f4 e4 e4 . . . e5 . d5 c5 b4 . c5 b4 a4 . g#4 a4 b4 . . . c5 b4 a4 g#4 f4 . g#4 f4 e4 . b3 . e4 . . .' } },
    party: { bpm: 138, p: { tuba: 'd2 . a2 . d2 . a2 . g2 . d2 . a2 . a2 . d2 . a2 . b2 . f#2 . g2 . a2 . d2 . d2 .', squeeze: '. f#4+a4 . f#4+a4 . f#4+a4 . f#4+a4 . g4+b4 . f#4+a4 . e4+c#4 . e4+c#4 . f#4+a4 . f#4+a4 . f#4+b4 . f#4+a4 . g4+b4 . e4+g4 . f#4+a4 . .', pluck: 'a4 d5 d5 e5 f#5 . d5 . b4 d5 d5 b4 a4 . . . a4 d5 d5 e5 f#5 . a5 . g5 f#5 e5 c#5 d5 . . .', drum: 'D . T . D . T T D . T . D D T . D . T . D . T T D T T T D . T .' } },
    night: { bpm: 74, p: { pad: 'a2+e3+c4 . . . . . . . f2+c3+a3 . . . . . . . g2+d3+b3 . . . . . . . e2+b2+g3 . . . . . . .', pluck: 'a4 . . c5 . b4 . . a4 . . . e4 . . . g4 . . b4 . a4 . . g4 . e4 . . . . .' } },
    wood: { bpm: 84, p: { pad: 'd3+a3 . . . . . . . . . . . . . . . c3+g3 . . . . . . . . . . . . . . .', box: 'd5 . . a4 . . . e5 . . g5 . . . . . c5 . . g4 . . . d5 . . e5 . a4 . . .', drum: 'D . . . . . t . . . . . D . . . D . . . . . t . . . t . . . . .' } },
    snow: { bpm: 126, p: { box: 'g5 . e5 c5 . e5 g5 . c6 b5 . . a5 . f5 d5 . f5 g5 . . . . . g5 . e5 c5 . e5 a5 . g5 f5 . . e5 . d5 b4 . d5 c5 . . . . .', bass: 'c3 . . . . . g2 . . . . . f2 . . . . . g2 . . . . . c3 . . . . . f2 . . . . . g2 . . . . . c3 . . . . .' } },
    sea: { bpm: 178, p: { squeeze: 'd4 . d4 f4 . a4 g4 . e4 c4 . . d4 . d4 f4 . a4 g4 f4 e4 d4 . . a4 . a4 c5 . a4 g4 . e4 c4 . e4 f4 . a4 g4 . e4 d4 . . . . .', bass: 'd2 . . a2 . . c2 . . g2 . . d2 . . a2 . . c2 . . d2 . . f2 . . c3 . . c2 . . g2 . . d2 . . a2 . . d2 . . d2 . .', drum: 'D . . T . t D . . T . t D . . T . t D . t T . t D . . T . t D . . T . t D . . T . t D . . T T .' } },
    deep: { bpm: 52, p: { pad: 'd2+a2+f3 . . . . . . . b1+f3+d4 . . . . . . . g2+d3+bb3 . . . . . . . a2+e3+c4 . . . . . . .', box: '. . a4 . . . . f5 . . . . e5 . . . . . d5 . . . . . . . c5 . . . a4 .' } },
    waltz: { bpm: 126, p: { box: 'a4 . c5 . f5 . e5 . . . c5 . d5 . f5 . a5 . g5 . . . e5 . f5 . e5 . d5 . c5 . a4 . f4 . g4 . bb4 . d5 . c5 . . . . . a4 . c5 . f5 . a5 . g5 . e5 . f5 . . . a5 . bb5 . a5 . g5 . a5 . f5 . c5 . d5 . e5 . g5 . f5 . . . . . . . c5 . . .', bass: 'f2 . . . . . e2 . . . . . d2 . . . . . a2 . . . . . bb2 . . . . . f2 . . . . . g2 . . . . . c2 . . . . . f2 . . . . . a2 . . . . . d2 . . . . . bb2 . . . . . f2 . . . . . c2 . . . . . f2 . . . . . c2 . . . . .', pluck: '. . a3+c4 . a3+c4 . . . g3+c4 . g3+c4 . . . f3+a3 . f3+a3 . . . e3+c4 . e3+c4 . . . f3+d4 . f3+d4 . . . f3+c4 . f3+c4 . . . g3+d4 . g3+d4 . . . e3+bb3 . e3+bb3 . . . a3+c4 . a3+c4 . . . a3+c#4 . a3+c#4 . . . a3+d4 . a3+d4 . . . bb3+d4 . bb3+d4 . . . a3+c4 . a3+c4 . . . g3+bb3 . g3+bb3 . . . a3+c4 . a3+c4 . . . e3+bb3 . e3+bb3 .' } },
    rise: { bpm: 72, p: { pad: 'c3+g3+e4 . . . g2+d3+b3 . . . a2+e3+c4 . . . f2+c3+a3 . . . c3+g3+e4 . . . e3+b3+g4 . . . f2+c3+a3 . . . g2+d3+b3 . . .', box: 'e5 . g5 . d5 . . b4 c5 . e5 . a4 . . . g5 . c6 . b5 . . g5 a5 . g5 f5 d5 . . .', bass: 'c2 . . . g2 . . . a2 . . . f2 . . . c2 . . . e2 . . . f2 . . . g2 . . .' } }
  };
  Object.values(TUNES).forEach(t => { t.l = Object.entries(t.p).map(([v, s]) => [v, s.split(' ').filter(Boolean)]); });
  function tick() {
    if (!ctx || ctx.state !== 'running' || document.hidden) { next = 0; return; }
    if (tune !== want) { tune = want; step = 0; next = ctx.currentTime + .15; }
    if (!tune) return;
    const T = TUNES[tune], d = 30 / T.bpm; if (!next || next < ctx.currentTime - .3) next = ctx.currentTime + .05;
    while (next < ctx.currentTime + .3) { T.l.forEach(([v, s]) => { const n = s[step % s.length]; if (n !== '.') n.split('+').forEach(x => v === 'drum' ? V.drum(x, next) : V[v](hz(x), next, d * 4)); }); step++; next += d; }
  }
  const S = f => (...a) => { if (init() && on) f(ctx.currentTime + .005, ...a); };
  return {
    init, get on() { return on; }, raw: { get ctx() { return ctx; }, get out() { return out; }, get mus() { return mus; }, TUNES, V, hz, tone, noise },
    set(v) { on = v; if (ctx) out.gain.setTargetAtTime(on ? .6 : 0, ctx.currentTime, .03); }, toggle() { init(); this.set(!on); return on; },
    music(n) { want = TUNES[n] ? n : null; }, tunes: Object.keys(TUNES),
    blip: S((t, f = 1) => tone('square', 340 * f, t, .035, .035, { cut: 1400 })),
    page: S(t => noise(t, .09, .07, 'highpass', 1600, 4200)),
    pop: S(t => tone('sine', 420, t, .09, .2, { to: 900 })),
    hit: S(t => { noise(t, .3, .5, 'lowpass', 2600, 160); tone('sine', 150, t, .34, .7, { to: 40 }); }),
    boom: S(t => { noise(t, .9, .6, 'lowpass', 900, 60); tone('sine', 90, t, .8, .8, { to: 28 }); }),
    whoosh: S(t => noise(t, .4, .22, 'bandpass', 400, 2600, { q: 1.2 })),
    stamp: S(t => { tone('sine', 190, t, .12, .6, { to: 70 }); noise(t, .06, .3, 'lowpass', 1600, 500); }),
    coin: S(t => { tone('square', 988, t, .08, .08); tone('square', 1319, t + .08, .28, .08); }),
    harp: S(t => ['f4', 'a4', 'c5', 'f5', 'a5', 'c6', 'f6', 'a6'].forEach((n, i) => { tone('triangle', hz(n), t + i * .055, 1.1 - i * .07, .13); tone('sine', hz(n) * 2, t + i * .055, .5, .04); })),
    plip: S(t => { tone('sine', 900, t, .08, .22, { to: 1700 }); tone('sine', 1500, t + .09, .06, .08, { to: 2300 }); }),
    honk: S(t => { tone('sawtooth', 330, t, .16, .2, { to: 250, cut: 1300 }); tone('sawtooth', 300, t + .2, .26, .22, { to: 210, cut: 1200 }); }),
    clink: S(t => [2093, 3322, 4870].forEach((f, i) => tone('sine', f, t, 1.4 - i * .35, .16 / (i + 1)))),
    good: S(t => ['c5', 'e5', 'g5', 'c6'].forEach((n, i) => tone('triangle', hz(n), t + i * .08, .3, .22))),
    bad: S(t => ['e4', 'eb4', 'd4', 'c#4'].forEach((n, i) => tone('sawtooth', hz(n), t + i * .19, i === 3 ? .7 : .2, .13, { cut: 1000 }))),
    splash: S(t => { noise(t, .6, .4, 'bandpass', 2600, 500, { q: .5 }); tone('sine', 300, t, .2, .2, { to: 90 }); }),
    creak: S(t => tone('sawtooth', 95, t, .7, .1, { to: 190, cut: 1100 })),
    burp: S(t => tone('sawtooth', 105, t, .5, .34, { to: 62, cut: 640 })),
    gulp: S(t => { tone('sine', 210, t, .12, .5, { to: 90 }); tone('sine', 160, t + .16, .16, .5, { to: 380 }); }),
    thunder: S(t => { noise(t, 1.6, .5, 'lowpass', 1400, 50); }),
    bell: S(t => [880, 1760, 2640].forEach((f, i) => tone('sine', f, t, 1.6 - i * .4, .2 / (i + 1)))),
    bubble: S(t => tone('sine', 260 + Math.random() * 200, t, .1, .13, { to: 700 }))
  };
})();
