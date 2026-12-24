/**
 * Source of public/music-box.mp3, public/choir.mp3 and public/holy-night.mp3. Bundle it, open it in a browser,
 * call renderSong("box"), renderSong("choir") or renderSong("carol") and encode the returned 44.1 kHz stereo PCM.
 * The first two ring on past their pass length, so the game overlaps passes without a gap.
 */
import { BAR, CUES, SONG } from "../src/cues";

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

/** Struck bells and shaken sleigh bells, dry and into the hall. */
function chimes(ctx: OfflineAudioContext, hall: AudioNode) {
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
  // One set of filters for every shake; it is linear, so the level can be set before it.
  const shaken = new GainNode(ctx);
  for (const frequency of [5200, 7400, 9800]) {
    const band = shaken.connect(new BiquadFilterNode(ctx, { type: "bandpass", frequency, Q: 14 }));
    band.connect(ctx.destination);
    band.connect(hall);
  }
  const sleigh = (t: number, gain: number) => {
    const src = new AudioBufferSourceNode(ctx, { buffer: jingle });
    src.connect(new GainNode(ctx, { gain })).connect(shaken);
    src.start(t);
  };
  return { bell, sleigh };
}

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
  const { bell, sleigh } = chimes(ctx, hall);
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

/** [note, beats]; 0 rests. Melody: Franz Xaver Gruber, 1818, in the public domain. */
type Line = [note: number, beats: number][];
const SILENT: Line = [[67, 1.5], [69, 0.5], [67, 1], [64, 3], [67, 1.5], [69, 0.5], [67, 1], [64, 3], [74, 2], [74, 1], [71, 3], [72, 2], [72, 1], [67, 3]];
const YONDER: Line = [[69, 2], [69, 1], [72, 1.5], [71, 0.5], [69, 1], [67, 1.5], [69, 0.5], [67, 1], [64, 3], [69, 2], [69, 1], [72, 1.5], [71, 0.5], [69, 1], [67, 1.5], [69, 0.5], [67, 1], [64, 3]];
const PEACE: Line = [[74, 2], [74, 1], [77, 1.5], [74, 0.5], [71, 1], [72, 3], [76, 3], [72, 1], [67, 1], [64, 1], [67, 1.5], [65, 0.5], [62, 1], [60, 6]];
const TRIADS = { C: [48, 60, 64, 67], F: [41, 60, 65, 69], G: [43, 59, 62, 67], A: [45, 60, 64, 69] };

/** Song of the ending: three verses of one hymn in one key and at one pace. Only its strength follows the scenes. */
async function carol(): Promise<AudioBuffer> {
  const ctx = new OfflineAudioContext(2, (CUES.end + 4) * RATE, RATE);
  const hall = room(ctx, 4.2, 0.5, 6500);
  const { bell, sleigh } = chimes(ctx, hall);
  const desks = [0, 1, 2, 3].map((k) => {
    const soft = new BiquadFilterNode(ctx, { type: "lowpass", frequency: 1500 });
    const out = soft.connect(new StereoPannerNode(ctx, { pan: -0.5 + k * 0.33 }));
    out.connect(ctx.destination);
    out.connect(hall);
    return soft;
  });
  const strings = (notes: number[], t: number, seconds: number, gain: number) => {
    notes.forEach((note, k) => {
      const env = new GainNode(ctx, { gain: 0 });
      env.gain.setValueAtTime(0, t);
      env.gain.linearRampToValueAtTime(gain, t + Math.min(0.7, seconds * 0.4));
      env.gain.setValueAtTime(gain, t + seconds * 0.8);
      env.gain.linearRampToValueAtTime(0, t + seconds + 0.5);
      env.connect(desks[k]);
      for (const detune of [-8, 7]) {
        const osc = new OscillatorNode(ctx, { type: "sawtooth", frequency: hz(note), detune });
        osc.connect(env);
        osc.start(t);
        osc.stop(t + seconds + 0.6);
      }
    });
  };
  const sing = (line: Line, from: number, beat: number, shift: number, play: (note: number, t: number, length: number) => void) => {
    let t = from;
    for (const [note, beats] of line) {
      play(note + shift, t + Math.random() * 0.008, beats * beat);
      t += beats * beat;
    }
  };

  // A held chord takes over from the walking music, and the stars reach the tree on its last notes.
  strings([48, 55, 60, 64], 1, 2.6, 0.018);
  strings([43, 55, 59, 65], 3.6, 2.4, 0.024);
  [60, 64, 67, 72, 76, 79].forEach((note, i) => bell(note + 12, CUES.lit - 0.95 + i * 0.15, 0.06, 0.5 - i * 0.18, 2));

  /** Strength of each four-bar phrase, and of the sleigh bells under it. */
  const strength = [0.62, 0.66, 0.72, 0.8, 0.92, 1, 1.25, 0.72, 0.6, 0.78, 0.95, 1.1, 1.2, 1.25, 1.25, 0.85, 0.6];
  const shaken = [0, 0, 0, 0, 0, 0, 0.12, 0, 0, 0.1, 0.18, 0.24, 0.24, 0.26, 0.26, 0.08, 0];
  const at = (values: number[], t: number) => {
    const x = Math.max(0, Math.min(values.length - 1.001, (t - SONG) / (4 * BAR) - 0.5));
    const k = Math.floor(x);
    return values[k] + (values[k + 1] - values[k]) * (x - k);
  };
  const beat = BAR / 3;
  const verse: [Line, (keyof typeof TRIADS)[]][] = [
    [SILENT, ["C", "C", "C", "C", "G", "G", "C", "C"]], [YONDER, ["F", "F", "C", "C", "F", "F", "C", "C"]], [PEACE, ["G", "G", "C", "A", "C", "G", "C", "C"]],
  ];
  // The second verse sings its repeated line once, so that the song keeps step with the scenes.
  const [silent, yonder, peace] = verse;
  let from = SONG;
  for (const [line, chords] of [...verse, silent, [yonder[0].slice(0, yonder[0].length / 2), yonder[1].slice(0, 4)] as typeof yonder, peace, ...verse]) {
    sing(line, from, beat, 12, (note, t, length) => {
      const loud = at(strength, t);
      bell(note, t, 0.19 * loud, 0.1, 3);
      bell(note - 12, t, 0.075 * loud, -0.2, Math.max(1.4, length));
      bell(note + 12, t, 0.05 * Math.max(0, loud - 0.8), 0.4, 1.6);
    });
    chords.forEach((name, i) => {
      const [bass, ...upper] = TRIADS[name];
      const t = from + i * BAR;
      const loud = at(strength, t);
      strings([bass, ...upper], t, BAR, 0.026 * loud);
      if (loud > 0.9) strings(upper.map((n) => n + 12), t, BAR, 0.02 * (loud - 0.9));
      [0, 1, 2].forEach((b) => {
        bell(upper[b] + 12, t + b * beat, 0.045 * loud, -0.35, 1.8);
        const shake = at(shaken, t + b * beat);
        if (shake > 0.02) sleigh(t + b * beat, b === 0 ? shake : shake * 0.6);
      });
    });
    from += chords.length * BAR;
  }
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

const make = { box: musicBox, choir: dreamChoir, carol };
Object.assign(window, {
  renderSong: async (name: keyof typeof make) => {
    const began = performance.now();
    const b = await make[name]();
    return { rate: b.sampleRate, seconds: b.duration, ms: Math.round(performance.now() - began), pcm: base64(b) };
  },
});
