/**
 * Source of public/music-box.mp3 and public/choir.mp3. Bundle it, open it in a browser, call
 * renderSong("box") or renderSong("choir") and encode the returned 44.1 kHz stereo PCM.
 * Each file rings on past its pass length, so the game overlaps passes without a gap.
 */
const RATE = 44_100;
const hz = (midi: number) => 440 * 2 ** ((midi - 69) / 12);

function noise(ctx: BaseAudioContext, seconds: number, shape: (t: number) => number, channels = 1): AudioBuffer {
  const buffer = ctx.createBuffer(channels, Math.ceil(seconds * ctx.sampleRate), ctx.sampleRate);
  for (let c = 0; c < channels; c++) {
    const data = buffer.getChannelData(c);
    for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * shape(i / data.length);
  }
  return buffer;
}

function room(ctx: OfflineAudioContext, seconds: number, level: number, dark: number): GainNode {
  const send = new GainNode(ctx);
  send
    .connect(new ConvolverNode(ctx, { buffer: noise(ctx, seconds, (t) => (1 - t) ** 2.8, 2) }))
    .connect(new BiquadFilterNode(ctx, { type: "lowpass", frequency: dark }))
    .connect(new GainNode(ctx, { gain: level }))
    .connect(ctx.destination);
  return send;
}

type Bar = [beat: number, note: number][];
const A: Bar[] = [
  [[0, 74], [1, 79], [2, 83]], [[0, 81], [1.5, 79], [2, 76]], [[0, 79], [1, 76], [2, 72]], [[0, 74], [1.5, 76], [2, 78]],
  [[0, 79], [1, 83], [2, 86]], [[0, 84], [1.5, 83], [2, 79]], [[0, 81], [1, 84], [2, 78]], [[0, 79]],
];
const B: Bar[] = [
  [[0, 88], [1.5, 86], [2, 84]], [[0, 86], [1.5, 84], [2, 81]], [[0, 83], [1, 86], [2, 78]], [[0, 79], [1.5, 83]],
  [[0, 84], [1, 81], [2, 76]], [[0, 78], [1, 81], [2, 84]], [[0, 83], [2, 81]], [[0, 78], [1, 81], [2, 74]],
];
const CHORD_A = [[55, 59, 62], [52, 59, 64], [48, 55, 64], [50, 57, 66], [55, 62, 67], [52, 59, 67], [50, 57, 60], [55, 59, 62]];
const CHORD_B = [[48, 60, 64], [50, 57, 66], [47, 59, 62], [52, 59, 64], [45, 57, 60], [50, 57, 66], [55, 59, 62], [50, 57, 60]];

/** A small waltz for music box, glockenspiel and sleigh bells. */
async function musicBox(): Promise<AudioBuffer> {
  const beat = 60 / 88;
  const bars = [
    // Six eight-bar parts: how full each one is decides bells, sleigh and octave sparkle.
    ...[[A, 0], [A, 1], [B, 1], [A, 2], [B, 0], [A, 2]].flatMap(([tune, part]) =>
      (tune as Bar[]).map((melody, i) => ({ melody, chord: (tune === B ? CHORD_B : CHORD_A)[i], part: part as number }))),
  ];
  const ctx = new OfflineAudioContext(2, Math.ceil((bars.length * 3 * beat + 5) * RATE), RATE);
  const hall = room(ctx, 3.6, 0.42, 7000);
  const bell = (note: number, t: number, gain: number, pan: number, ring: number) => {
    const out = new StereoPannerNode(ctx, { pan });
    out.connect(ctx.destination);
    out.connect(hall);
    for (const [ratio, level, decay] of [[1, 1, 1], [2.0, 0.22, 0.7], [2.76, 0.2, 0.32], [5.4, 0.12, 0.12]]) {
      const osc = new OscillatorNode(ctx, { frequency: hz(note) * ratio });
      const env = new GainNode(ctx, { gain: 0 });
      env.gain.setValueAtTime(0, t);
      env.gain.linearRampToValueAtTime(gain * level, t + 0.004);
      env.gain.exponentialRampToValueAtTime(0.0001, t + ring * decay);
      osc.connect(env).connect(out);
      osc.start(t);
      osc.stop(t + ring * decay + 0.02);
    }
  };
  const jingle = noise(ctx, 0.22, (t) => (1 - t) ** 3);
  const sleigh = (t: number, gain: number) => {
    const src = new AudioBufferSourceNode(ctx, { buffer: jingle });
    const out = new GainNode(ctx, { gain });
    for (const frequency of [5200, 7400, 9800]) src.connect(new BiquadFilterNode(ctx, { type: "bandpass", frequency, Q: 14 })).connect(out);
    out.connect(ctx.destination);
    out.connect(hall);
    src.start(t);
  };
  bars.forEach(({ melody, chord, part }, i) => {
    const at = (b: number) => (i * 3 + b) * beat + Math.random() * 0.012;
    for (const [b, note] of melody) {
      bell(note, at(b), 0.2, 0.12, 2.6);
      if (part === 2) bell(note + 12, at(b) + 0.01, 0.06, -0.35, 1.8);
    }
    [0, 0.5, 1, 1.5, 2, 2.5].forEach((b, k) => bell(chord[[0, 1, 2, 1, 2, 1][k]] + 12, at(b), k === 0 ? 0.085 : 0.05, -0.25, 1.8));
    bell(chord[0], at(0), 0.11, 0, 2.8);
    if (part > 0) for (const b of [0, 1, 1.5, 2]) sleigh(at(b), b === 0 ? 0.5 : 0.28);
    if (i % 4 === 3) [0, 1, 2, 3, 4].forEach((k) => bell(chord[k % 3] + 24 + (k > 2 ? 12 : 0), at(2) + k * 0.075, 0.035, 0.5 - k * 0.2, 1.6));
  });
  return ctx.startRendering();
}

/** Slow wordless choir over wide pads, with a few distant bells. */
async function dreamChoir(): Promise<AudioBuffer> {
  const hold = 7.4;
  const chords = [[38, 57, 61, 64, 66], [35, 57, 61, 62, 66], [43, 59, 62, 66, 69], [45, 57, 59, 62, 64], [38, 57, 62, 66, 73], [43, 59, 62, 66, 71]];
  const ctx = new OfflineAudioContext(2, Math.ceil((chords.length * hold + 9) * RATE), RATE);
  const hall = room(ctx, 6.5, 0.6, 5200);
  const vibrato = new OscillatorNode(ctx, { frequency: 4.6 });
  const depth = new GainNode(ctx, { gain: 7 });
  vibrato.connect(depth);
  vibrato.start();

  const swell = (t: number, gain: number, rise: number, fall: number) => {
    const env = new GainNode(ctx, { gain: 0 });
    env.gain.setValueAtTime(0, t);
    env.gain.linearRampToValueAtTime(gain, t + rise);
    env.gain.setValueAtTime(gain, t + hold - 0.8);
    env.gain.linearRampToValueAtTime(0, t + hold + fall);
    return env;
  };
  const voice = (note: number, t: number, gain: number, pan: number, open: number) => {
    const source = new GainNode(ctx);
    for (const detune of [-11, 1, 9]) {
      const osc = new OscillatorNode(ctx, { type: "sawtooth", frequency: hz(note), detune });
      depth.connect(osc.detune);
      osc.connect(source);
      osc.start(t);
      osc.stop(t + hold + 3);
    }
    const env = swell(t, gain, 2.3, 2.6);
    const out = new StereoPannerNode(ctx, { pan });
    // Vowel resonances move from "oo" towards "ah".
    for (const [closed, wide, Q, level] of [[360, 640, 5, 1], [760, 1080, 7, 0.55], [2300, 2500, 9, 0.12]]) {
      const formant = new BiquadFilterNode(ctx, { type: "bandpass", Q });
      formant.frequency.setValueAtTime(closed, t);
      formant.frequency.linearRampToValueAtTime(closed + (wide - closed) * open, t + hold * 0.6);
      formant.frequency.linearRampToValueAtTime(closed, t + hold + 2);
      source.connect(formant).connect(new GainNode(ctx, { gain: level })).connect(env);
    }
    env.connect(out);
    out.connect(new GainNode(ctx, { gain: 0.45 })).connect(ctx.destination);
    out.connect(hall);
  };
  const glow = (note: number, t: number, gain: number) => {
    const env = swell(t, gain, 3, 2.5);
    for (const [ratio, level] of [[1, 1], [2.003, 0.3], [0.998, 0.8]]) {
      const osc = new OscillatorNode(ctx, { type: "triangle", frequency: hz(note) * ratio });
      osc.connect(new GainNode(ctx, { gain: level })).connect(env);
      osc.start(t);
      osc.stop(t + hold + 3);
    }
    env.connect(ctx.destination);
    env.connect(hall);
  };
  const farBell = (note: number, t: number, gain: number) => {
    for (const [ratio, level, decay] of [[1, 1, 4.5], [2.76, 0.18, 1.4]]) {
      const osc = new OscillatorNode(ctx, { frequency: hz(note) * ratio });
      const env = new GainNode(ctx, { gain: 0 });
      env.gain.setValueAtTime(0, t);
      env.gain.linearRampToValueAtTime(gain * level, t + 0.01);
      env.gain.exponentialRampToValueAtTime(0.0001, t + decay);
      osc.connect(env).connect(hall);
      osc.start(t);
      osc.stop(t + decay);
    }
  };
  chords.forEach(([bass, ...notes], i) => {
    const t = i * hold;
    glow(bass, t, 0.075);
    glow(bass + 12, t, 0.05);
    notes.forEach((n, k) => voice(n, t + k * 0.12, 0.13, -0.6 + k * 0.4, i % 2 === 0 ? 0.6 : 1));
    glow(notes[3] + 12, t, 0.012);
    farBell(notes[(i + 1) % 4] + 24, t + 2.6, 0.09);
    farBell(notes[(i + 3) % 4] + 24, t + 4.1, 0.07);
    if (i % 2 === 1) farBell(notes[2] + 24, t + 5.6, 0.06);
  });
  return ctx.startRendering();
}

function base64(b: AudioBuffer): string {
  const left = b.getChannelData(0);
  const right = b.getChannelData(1);
  let peak = 0;
  for (const side of [left, right]) for (const v of side) peak = Math.max(peak, Math.abs(v));
  const out = new Int16Array(b.length * 2);
  for (let i = 0; i < b.length; i++) {
    out[i * 2] = (left[i] / peak) * 29000;
    out[i * 2 + 1] = (right[i] / peak) * 29000;
  }
  const bytes = new Uint8Array(out.buffer);
  let s = "";
  for (let i = 0; i < bytes.length; i += 32768) s += String.fromCharCode(...bytes.subarray(i, i + 32768));
  return btoa(s);
}

const make = { box: musicBox, choir: dreamChoir };
Object.assign(window, {
  renderSong: async (name: keyof typeof make) => {
    const began = performance.now();
    const b = await make[name]();
    return { rate: b.sampleRate, seconds: b.duration, ms: Math.round(performance.now() - began), pcm: base64(b) };
  },
});
