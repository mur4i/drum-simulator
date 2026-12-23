// Real drum hits, backing songs and crowd. Every call takes a time on the audio clock.
const MIX = { kick: 1.05, snare: 0.95, rim: 0.9, hhTip: 0.34, hhClosed: 0.42, hhHalf: 0.42, hhOpen: 0.42, hhFoot: 0.34, tom1: 0.95, tom2: 0.95, tom3: 1, crashL: 0.62, crashR: 0.62, ride: 0.44, bell: 0.46 };
export function createAudio(Ctx = window.AudioContext || window.webkitAudioContext, rnd = Math.random) {
  const ctx = new Ctx({ latencyHint: 'interactive' }), G = (v, to) => { const g = ctx.createGain(); g.gain.value = v; if (to) g.connect(to); return g; };
  const lim = ctx.createDynamicsCompressor(); lim.threshold.value = -7; lim.ratio.value = 8; lim.attack.value = 0.002; lim.release.value = 0.12; lim.connect(ctx.destination);
  const master = G(0.9, lim), drums = G(0.95, master), music = G(0.72, master), crowd = G(0, master), fx = G(0.6, master);
  // Arena tail: decaying noise, darker as it fades.
  const n = ctx.sampleRate * 1.9 | 0, ir = ctx.createBuffer(2, n, ctx.sampleRate); for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); let lp = 0; for (let i = 0; i < n; i++) { const t = i / n, k = 0.55 - 0.47 * t; lp += (rnd() * 2 - 1 - lp) * k; d[i] = lp * Math.pow(1 - t, 3.2) * (i < 900 ? i / 900 : 1); } }
  const rev = ctx.createConvolver(); rev.buffer = ir; const pre = ctx.createDelay(0.1); pre.delayTime.value = 0.028; pre.connect(rev); rev.connect(G(0.9, master)); drums.connect(G(0.11, pre));
  const buf = {}; let idx = null, shift = 0, hats = [], last = {}, song = null, bed = null; const cym = {};
  const get = async (u) => ctx.decodeAudioData(await (await fetch(u)).arrayBuffer());
  const src = (b, to, at, off, dur, rate = 1) => { const s = ctx.createBufferSource(); s.buffer = b; s.playbackRate.value = rate; s.connect(to); if (dur) s.start(at, off, dur); else s.start(at, off || 0); return s; };
  return {
    ctx, buses: { master, drums, music, crowd },
    async load(tick) {
      const [k, j] = await Promise.all([get('./assets/kit.mp3'), fetch('./assets/kit.json').then((r) => r.json())]); buf.kit = k; idx = j; tick?.();
      // Decoders disagree on MP3 padding, so line the first hit up with its mark.
      const d = k.getChannelData(0), sr = k.sampleRate, want = Math.min(...Object.values(j).flat(2).map((x) => x[0])); let i = 0; while (i < sr * 0.4 && Math.abs(d[i]) < 0.02) i++; const f = i / sr - want; shift = f > 0.012 && f < 0.12 ? f : 0;
      await Promise.all(['applause', 'crowd', 'ooh'].map(async (n) => { buf[n] = await get(`./assets/${n}.mp3`); tick?.(); }));
    },
    async loadSong(id) { return (buf['s_' + id] ??= await get(`./assets/${id}.mp3`)); },
    hit(name, v, at = ctx.currentTime) {
      const L = idx?.[name]; if (!L) return; const l = Math.min(L.length - 1, Math.floor(Math.pow(v, 0.9) * L.length)), R = L[l]; let r = (rnd() * R.length) | 0; if (R.length > 1 && last[name] === l * 9 + r) r = (r + 1) % R.length; last[name] = l * 9 + r;
      const g = G(MIX[name] * (0.12 + 0.88 * Math.pow(v, 1.5)) * (0.96 + rnd() * 0.08), drums), s = src(buf.kit, g, at, R[r][0] + shift, R[r][1], 0.994 + rnd() * 0.012);
      const fade = (q, t) => { q.g.gain.setTargetAtTime(0, at, t); q.s.stop(at + t * 7); };
      if (name.startsWith('hh')) { hats.forEach((q) => fade(q, 0.018)); hats = [{ g, s }]; }
      if (/crash|ride|bell/.test(name)) { const q = (cym[name] ??= []); q.push({ g, s }); if (q.length > 4) fade(q.shift(), 0.08); }
    },
    choke(at = ctx.currentTime) { hats.forEach((q) => { q.g.gain.setTargetAtTime(0, at, 0.02); q.s.stop(at + 0.2); }); hats = []; },
    playSong(id, at) { const g = G(1, music); song = { g, s: src(buf['s_' + id], g, at) }; },
    stopSong(at = ctx.currentTime) { if (!song) return; song.g.gain.setTargetAtTime(0, at, 0.12); try { song.s.stop(at + 0.9); } catch {} song = null; },
    click(at, hi) { const o = ctx.createOscillator(), g = G(0, fx); o.type = 'square'; o.frequency.value = hi ? 2100 : 1600; g.gain.setValueAtTime(0.0001, at); g.gain.exponentialRampToValueAtTime(0.35, at + 0.002); g.gain.exponentialRampToValueAtTime(0.0001, at + 0.05); o.connect(g); o.start(at); o.stop(at + 0.07); },
    bedOn(at = ctx.currentTime) { if (bed || !buf.crowd) return; bed = src(buf.crowd, crowd, at); bed.loop = true; bed.loopStart = 0.5; bed.loopEnd = buf.crowd.duration - 0.5; },
    bedLevel(v, at = ctx.currentTime) { crowd.gain.setTargetAtTime(v, at, 0.35); },
    cheer(v, at = ctx.currentTime, dur = 5) { if (!buf.applause) return; const g = G(0, master); g.gain.setTargetAtTime(v, at, 0.25); g.gain.setTargetAtTime(0, at + dur * 0.45, dur * 0.22); const o = 1 + rnd() * 6; src(buf.applause, g, at, o, dur * 1.6); src(buf.crowd, g, at, 1 + rnd() * 12, dur * 1.6); },
    ooh(v, at = ctx.currentTime) { if (buf.ooh) src(buf.ooh, G(v, master), at); },
    boom(v, at = ctx.currentTime) { // Flame burst: filtered noise, no recording needed.
      const L = ctx.sampleRate * 0.9 | 0, b = ctx.createBuffer(1, L, ctx.sampleRate), d = b.getChannelData(0); for (let i = 0; i < L; i++) d[i] = (rnd() * 2 - 1) * Math.pow(1 - i / L, 2); const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.setValueAtTime(1800, at); f.frequency.exponentialRampToValueAtTime(140, at + 0.8); f.connect(G(v, fx)); src(b, f, at); },
  };
}
