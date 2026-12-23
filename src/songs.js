// One bar is 16 steps. Drums: X accent, x normal, g ghost. Strings: <midi><c chord|p muted chord|s single>, '-' holds, '.' rests.
const bar = (s) => s.trim().split(/\s+/);
const D = (o) => o;
const E = 40, G_ = 43, A = 45, B = 47, C = 48, Dn = 50;

const drums = {
  count: D({ c4: 'x...x...x...x...' }),
  none: D({}),
  rock: D({ k: 'X.....x.X.......', s: '....X.......X...', h: 'X.x.X.x.X.x.X.x.' }),
  rock2: D({ k: 'X.....x.X.x.....', s: '....X..g.g..X...', h: 'X.x.X.x.X.x.X.o.' }),
  rockC: D({ k: 'X.....x.X.......', s: '....X.......X...', c: 'X...............', h: '..x.X.x.X.x.X.x.' }),
  ride: D({ k: 'X.....x.X.x.....', s: '....X.......X...', r: 'X.x.X.x.X.x.X.x.' }),
  rideC: D({ k: 'X.....x.X.x.....', s: '....X.......X...', c: 'X...............', r: '..x.X.x.X.x.X.x.' }),
  fillA: D({ k: 'X.....x.........', s: '....X...XxXx....', 1: '............Xx..', 3: '..............Xx', h: 'X.x.X.x.........' }),
  fillB: D({ k: 'X...............', s: 'XxXx............', 1: '....XxXx........', 2: '........XxXx....', 3: '............XxXx' }),
  toms: D({ k: 'X...X...X...X...', 3: 'X.xxX.x.X.xxX.x.' }),
  toms2: D({ k: 'X...X...X...X...', 3: 'X.xxX.x.........', 2: '........X.xx....', 1: '............X.xx' }),
  stop: D({ k: 'X...............', c: 'X...............', s: '............XxXX' }),
  end: D({ k: 'X...............', c: 'X...............' }),
  punk: D({ k: 'X.....X.X.....X.', s: '....X.......X...', h: 'X.x.X.x.X.x.X.x.' }),
  punkC: D({ k: 'X.....X.X.....X.', s: '....X.......X...', c: 'X...............', h: '..x.X.x.X.x.X.x.' }),
  punkO: D({ k: 'X.X...X.X.X...X.', s: '....X.......X...', r: 'X...X...X...X...' }),
  punkOC: D({ k: 'X.X...X.X.X...X.', s: '....X.......X...', c: 'X...............', r: '....X...X...X...' }),
  punkF: D({ k: 'X.......X.......', s: '....X...X.X.X.X.', h: 'X.x.X.x.........' }),
  punkF2: D({ s: 'X.X.X.X.........', 1: '........X.X.....', 3: '............X.X.', k: 'X...X...X...X...' }),
  half: D({ k: 'X.........x.....', s: '........X.......', h: 'X...x...X...x...' }),
  halfC: D({ k: 'X.........x.....', s: '........X.......', c: 'X...............', h: '....x...X...x...' }),
  heavy: D({ k: 'X..x......X.....', s: '........X.....g.', r: 'X...X...X...X...' }),
  heavyC: D({ k: 'X..x......X.....', s: '........X.....g.', c: 'X.......', r: '....X...X...X...' }),
  heavyF: D({ k: 'X..x............', s: '........XxXx....', 2: '............Xx..', 3: '..............Xx', r: 'X...X...........' }),
  rim: D({ k: 'X.........x.....', m: '........X.......', h: 'x...x...x...x...' }),
};

const r1a = '40c - - 40p 40p 40p 43c - - - 45c - 43c - 40p 40p', r1b = '40c - - 40p 40p 40p 47c - - - 45c - 43c - 45c -';
const v1a = '40p . 40p . 40p . 40p 40p 40p . 40p . 43p . 45p .', v1b = '40p . 40p . 40p . 40p 40p 38p . 38p . 43c - - -';
const hold = (n) => `${n}c` + ' -'.repeat(15), half = (a, b) => `${a}c` + ' -'.repeat(7) + ` ${b}c` + ' -'.repeat(7), eight = (n) => Array(8).fill(`${n}c -`).join(' '), pm8 = (n) => Array(8).fill(`${n}p .`).join(' ');
const b8 = (n) => Array(8).fill(`${n}s -`).join(' '), bh = (a, b) => Array(4).fill(`${a}s -`).join(' ') + ' ' + Array(4).fill(`${b}s -`).join(' ');
// Bass mirrors a guitar line one octave down.
const low = (g) => g.replace(/ \./g, ' -').replace(/(\d+)[cp]/g, (_, n) => `${n - 12}s`);
const S = (d, g, b, l) => ({ d, g, b: b ?? (g && low(g)), l });
const seq = (ds, gs, bs, ls) => ds.map((d, i) => S(d, gs?.[i % gs.length], bs === 0 ? '' : bs?.[i % bs.length], ls?.[i % ls.length]));

const song1 = [
  S('count'), ...seq(['none', 'none', 'none', 'stop'], [r1a, r1b], 0), ...seq(['rockC', 'rock', 'rock2', 'fillA'], [r1a, r1b]),
  ...seq(['rockC', 'rock', 'rock', 'rock2', 'rock', 'rock', 'rock2', 'fillA'], [v1a, v1a, v1a, v1b]),
  ...seq(['rideC', 'ride', 'rideC', 'ride', 'rideC', 'ride', 'ride', 'fillB'], [hold(C), hold(G_), hold(Dn), hold(E + 0)], [b8(36), b8(31), b8(38), b8(28)], ['76s - - - 74s - - - 72s - - - 71s - 72s -', '74s - - - - - - - 71s - - - 67s - 69s -', '74s - - - 78s - - - 76s - - - 74s - 72s -', '71s - - - - - - - - - - - . . . .']),
  ...seq(['rockC', 'rock2', 'rock', 'fillA'], [r1a, r1b]),
  ...seq(['toms', 'toms2', 'toms', 'toms2', 'toms', 'toms2', 'toms', 'fillB'], ['', '', '', '', pm8(E), pm8(E), pm8(G_), pm8(A)], [b8(28), b8(28), b8(31), b8(33)]),
  ...seq(['rideC', 'ride', 'rideC', 'ride', 'rideC', 'ride', 'rideC', 'fillB'], [hold(C), hold(G_), hold(Dn), hold(E)], [b8(36), b8(31), b8(38), b8(28)], ['76s - - - 79s - 78s - 76s - 74s - 72s - 71s -', '74s - - - 71s - 67s - 71s - 74s - - - - -', '78s - - - 81s - - - 78s - 76s - 74s - 78s -', '76s - - - - - - - 71s - 74s - 76s - - -']),
  ...seq(['rockC', 'rock2', 'rockC', 'fillB'], [r1a, r1b]), S('end', hold(E)), S('none', '- - - - - - - - - - - - . . . .', '- - - - - - - - - - - - . . . .'),
];
const pa = [eight(A), eight(C), eight(G_), eight(Dn)], pb = [b8(33), b8(36), b8(31), b8(38)], ca = [eight(Dn), eight(A), eight(C), eight(G_)], cb = [b8(38), b8(33), b8(36), b8(31)];
const song2 = [
  S('count'), ...seq(['none', 'none', 'none', 'punkF2'], pa, 0), ...seq(['punkC', 'punk', 'punk', 'punkF'], pa, pb),
  ...seq(['punkC', 'punk', 'punk', 'punk', 'punk', 'punk', 'punk', 'punkF'], [pm8(A), pm8(A), pm8(C), pm8(G_)], [b8(33), b8(33), b8(36), b8(31)]),
  ...seq(['punkOC', 'punkO', 'punkOC', 'punkO', 'punkOC', 'punkO', 'punkO', 'punkF2'], ca, cb, ['78s - - - 78s - 76s - 74s - - - 73s - 74s -', '76s - - - - - - - 73s - - - 69s - - -', '76s - - - 76s - 74s - 72s - - - 71s - 72s -', '74s - - - - - - - - - - - . . . .']),
  ...seq(['punkC', 'punk', 'punk', 'punkF'], pa, pb), ...seq(['toms', 'toms', 'toms2', 'fillB', 'toms', 'toms', 'toms2', 'stop'], [pm8(A), pm8(A), pm8(G_), pm8(G_)], [b8(33), b8(33), b8(31), b8(31)]),
  ...seq(['punkOC', 'punkO', 'punkOC', 'punkF2', 'punkOC', 'punkO', 'punkOC', 'fillB'], ca, cb, ['78s - 81s - 78s - 76s - 74s - 76s - 78s - 74s -', '76s - 73s - 69s - 73s - 76s - - - 73s - - -', '76s - 79s - 76s - 74s - 72s - 74s - 76s - 72s -', '74s - 71s - 67s - 71s - 74s - - - . . . .']),
  ...seq(['punkC', 'punk', 'punkC', 'punkF2'], pa, pb), S('end', hold(A)), S('none', '- - - - - - - - . . . . . . . .', '- - - - - - - - . . . . . . . .'),
];
const arp = (a, b, c, d) => `${a}s - ${b}s - ${c}s - ${d}s - ${c}s - ${b}s - ${c}s - ${b}s -`, cl = [arp(50, 57, 65, 69), arp(46, 53, 62, 65), arp(41, 53, 60, 65), arp(48, 55, 64, 67)], hv = [half(50, 50), half(46, 46), half(41, 41), half(48, 48)], hb = ['38s - - 38s - - - - 38s - - - 38s - 36s -', '34s - - 34s - - - - 34s - - - 34s - 33s -', '29s - - 29s - - - - 29s - - - 29s - 33s -', '36s - - 36s - - - - 36s - - - 36s - 37s -'];
const song3 = [
  S('count'), ...cl.map((l) => ({ d: 'none', a: l })), ...['rim', 'rim', 'rim', 'half'].map((d, i) => ({ d, a: cl[i], b: `${[38, 34, 29, 36][i]}s` + ' -'.repeat(15) })),
  ...['halfC', 'half', 'half', 'heavyF'].map((d, i) => ({ d, a: cl[i], b: hb[i] })),
  ...seq(['heavyC', 'heavy', 'heavyC', 'heavyF', 'heavyC', 'heavy', 'heavyC', 'heavyF'], hv, hb, ['77s - - - - - 76s - 74s - - - 69s - 72s -', '74s - - - - - - - 70s - 72s - 74s - 77s -', '81s - - - - - 79s - 77s - - - 76s - 77s -', '79s - - - - - - - 76s - - - 72s - - -']),
  ...['rim', 'rim', 'toms', 'fillB'].map((d, i) => ({ d, a: cl[i], b: hb[i] })),
  ...seq(['heavyC', 'heavy', 'heavyC', 'heavyF'], hv, hb, ['81s - 77s - 74s - 77s - 81s - 82s - 81s - 77s -', '77s - 74s - 70s - 74s - 77s - 79s - 77s - 74s -', '72s - 77s - 81s - 84s - 81s - 77s - 72s - 77s -', '79s - - - 76s - - - 72s - - - - - - -']),
  { d: 'end', g: hold(50), b: `38s` + ' -'.repeat(15) }, { d: 'none' },
];
export const SONGS = [
  { id: 'fogo', name: 'Fogo na Ponte', style: 'rock', bpm: 118, bars: song1 },
  { id: 'meianoite', name: 'Meia-Noite', style: 'balada pesada', bpm: 80, bars: song3 },
  { id: 'altatensao', name: 'Alta Tensão', style: 'punk', bpm: 172, bars: song2 },
];
export const stepLen = (s) => 60 / s.bpm / 4;
export const songLen = (s) => s.bars.length * 16 * stepLen(s);
/** Notes of one string line across the song: { step, len, midi, kind }. */
export function line(song, key) {
  const out = []; let cur = null;
  song.bars.forEach((b, i) => { const t = b[key] ? bar(b[key]) : Array(16).fill('.'); for (let k = 0; k < 16; k++) { const x = t[k] ?? '.'; if (x === '-') { if (cur) cur.len++; continue; } cur = null; const m = x.match(/^(\d+)([cps])$/); if (m) out.push(cur = { step: i * 16 + k, len: 1, midi: +m[1], kind: m[2] }); } });
  return out;
}
const VEL = { X: 1, x: 0.72, g: 0.3 }, PIECE = { k: 'kick', s: 'snare', m: 'rim', h: 'hat', c: 'crash', r: 'ride', 1: 'tom1', 2: 'tom2', 3: 'tom3' };
/** Drum chart. level: 0 easy, 1 normal, 2 full. */
export function chart(song, level) {
  const st = stepLen(song), out = [];
  song.bars.forEach((b, i) => { for (const [key, pat] of Object.entries(drums[b.d])) { if (key === 'c4') continue; for (let k = 0; k < pat.length; k++) { const ch = pat[k]; if (ch === '.') continue; const open = ch === 'o', v = VEL[ch] ?? 0.85, fast = song.bpm > 140;
    if (level < 2 && (ch === 'g' || (k % 2 && level < 2))) continue;
    if (level === 1 && fast && 'hr'.includes(key) && k % 4) continue;
    if (level === 0 && (k % 4 || ('hr'.includes(key) && fast && k % 8))) continue;
    out.push({ t: (i * 16 + k) * st, p: PIECE[key], v, open }); } } });
  return out.sort((a, b2) => a.t - b2.t);
}
export const countIn = (song) => [0, 4, 8, 12].map((k) => k * stepLen(song));
