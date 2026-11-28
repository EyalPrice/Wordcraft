// Short modern sound effects, made in the browser (no audio files, no background music).
let ctx = null;
let enabled = true;
export function setSound(on) { enabled = on; }

function ac() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, dur, { type = 'sine', vol = 0.18, slide = 0, delay = 0 } = {}) {
  const a = ac();
  if (!a || !enabled) return;
  const t = a.currentTime + delay;
  const o = a.createOscillator();
  const g = a.createGain();
  o.type = type;
  o.frequency.setValueAtTime(freq, t);
  if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(40, freq + slide), t + dur);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(vol, t + 0.012);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(a.destination);
  o.start(t);
  o.stop(t + dur + 0.02);
}

// Animal and object sounds for the "touch it" reactions (round 5). Each one plays once.
function noise(dur, { vol = 0.1, delay = 0, freq = 1200 } = {}) {
  const a = ac();
  if (!a || !enabled) return;
  const t = a.currentTime + delay;
  const buf = a.createBuffer(1, Math.ceil(a.sampleRate * dur), a.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length);
  const src = a.createBufferSource(); src.buffer = buf;
  const f = a.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = freq;
  const g = a.createGain(); g.gain.value = vol;
  src.connect(f).connect(g).connect(a.destination);
  src.start(t);
}
export const voices = {
  meow: () => { tone(700, 0.18, { type: 'sawtooth', slide: 300, vol: 0.06 }); tone(1000, 0.32, { type: 'sawtooth', slide: -520, vol: 0.06, delay: 0.16 }); },
  woof: () => { tone(260, 0.12, { type: 'sawtooth', slide: -110, vol: 0.12 }); tone(240, 0.14, { type: 'sawtooth', slide: -100, vol: 0.12, delay: 0.2 }); },
  chirp: () => [0, 0.1, 0.2].forEach((d) => tone(2200, 0.07, { type: 'sine', slide: 900, vol: 0.07, delay: d })),
  quack: () => { tone(520, 0.14, { type: 'square', slide: -200, vol: 0.06 }); tone(500, 0.16, { type: 'square', slide: -220, vol: 0.06, delay: 0.2 }); },
  bubbles: () => [0, 0.09, 0.2, 0.3].forEach((d, i) => tone(500 + i * 160, 0.07, { type: 'sine', slide: 500, vol: 0.08, delay: d })),
  horn: () => { tone(392, 0.16, { type: 'square', vol: 0.06 }); tone(392, 0.22, { type: 'square', vol: 0.06, delay: 0.22 }); },
  vroom: () => tone(90, 0.7, { type: 'sawtooth', slide: 160, vol: 0.08 }),
  siren: () => [0, 0.3, 0.6].forEach((d) => { tone(700, 0.15, { type: 'triangle', vol: 0.08, delay: d }); tone(950, 0.15, { type: 'triangle', vol: 0.08, delay: d + 0.15 }); }),
  ring: () => [0, 0.12, 0.24, 0.5, 0.62, 0.74].forEach((d) => tone(1300, 0.08, { type: 'square', vol: 0.04, delay: d })),
  tick: () => [0, 0.25, 0.5, 0.75].forEach((d) => tone(2000, 0.02, { type: 'square', vol: 0.05, delay: d })),
  boing: () => tone(180, 0.35, { type: 'sine', slide: 420, vol: 0.14 }),
  magic: () => [0, 0.06, 0.12, 0.18, 0.24, 0.3].forEach((d, i) => tone(1200 + i * 180, 0.1, { type: 'sine', vol: 0.06, delay: d })),
  roar: () => { noise(0.6, { vol: 0.25, freq: 300 }); tone(110, 0.6, { type: 'sawtooth', slide: -40, vol: 0.06 }); },
  crackle: () => [0, 0.12, 0.2, 0.37, 0.5].forEach((d) => noise(0.05, { vol: 0.2, freq: 2500, delay: d })),
  splash: () => noise(0.5, { vol: 0.2, freq: 900 }),
  buzz: () => tone(220, 0.5, { type: 'sawtooth', slide: 30, vol: 0.04 }),
  rocket: () => { noise(0.9, { vol: 0.22, freq: 500 }); tone(80, 0.9, { type: 'sawtooth', slide: 300, vol: 0.05 }); },
  hoot: () => { tone(420, 0.25, { type: 'sine', slide: -40, vol: 0.12 }); tone(400, 0.35, { type: 'sine', slide: -60, vol: 0.12, delay: 0.35 }); },
};

// A short happy tune for the speaker / radio / record player. Tap to start, tap again to stop.
let musicTimer = null;
const TUNE = [[523, 1], [659, 1], [784, 1], [659, 1], [698, 1], [880, 1], [784, 2], [659, 1], [587, 1], [523, 2], [587, 1], [659, 1], [523, 2]];
const BASS = [131, 175, 196, 131];
export function musicPlaying() { return !!musicTimer; }
export function stopMusic() { if (musicTimer) { clearInterval(musicTimer); musicTimer = null; } }
export function startMusic() {
  stopMusic();
  const beat = 0.22;
  const bar = TUNE.reduce((n, x) => n + x[1], 0) * beat;
  const play = () => {
    let t = 0;
    TUNE.forEach(([f, l]) => { tone(f, l * beat * 0.9, { type: 'triangle', vol: 0.07, delay: t }); t += l * beat; });
    BASS.forEach((f, i) => tone(f, bar / 4 * 0.9, { type: 'sine', vol: 0.09, delay: (i * bar) / 4 }));
    for (let i = 0; i < 8; i++) noise(0.04, { vol: 0.05, freq: 6000, delay: (i * bar) / 8 });
  };
  play();
  musicTimer = setInterval(play, bar * 1000);
}

export const sfx = {
  tap: () => tone(660, 0.06, { type: 'triangle', vol: 0.08 }),
  pop: () => { tone(420, 0.09, { slide: 500, vol: 0.2 }); tone(900, 0.06, { type: 'triangle', vol: 0.08, delay: 0.05 }); },
  success: () => { tone(660, 0.12, { type: 'triangle' }); tone(880, 0.14, { type: 'triangle', delay: 0.09 }); tone(1320, 0.18, { type: 'sine', vol: 0.1, delay: 0.18 }); },
  wrong: () => tone(240, 0.16, { type: 'sine', slide: -60, vol: 0.14 }),
  whoosh: () => tone(300, 0.14, { type: 'sine', slide: 600, vol: 0.06 }),
  sparkle: () => [0, 0.07, 0.14, 0.21, 0.3].forEach((d, i) => tone(880 + i * 220, 0.12, { type: 'triangle', vol: 0.09, delay: d })),
  paint: () => { tone(520, 0.08, { type: 'triangle', slide: 200, vol: 0.12 }); tone(780, 0.1, { type: 'sine', vol: 0.08, delay: 0.06 }); },
};
