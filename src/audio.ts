export type Ground = "snow" | "stone" | "ice";

const hz = (midi: number) => 440 * 2 ** ((midi - 69) / 12);

/** Original lullaby: four-bar loop of chords with a music-box line picked from each chord. */
const CHORDS = [[45, 52, 60, 64, 71], [41, 48, 57, 64, 67], [48, 55, 60, 64, 74], [43, 50, 59, 62, 69]];
const PATTERN = [0, -1, 2, 3, -1, 4, -1, 3, 2, -1, 4, -1];
const STEP = 0.36;

/** Footsteps, wind and a stand-in lullaby, all synthesised; no sound files are loaded. */
export class Sound {
  private music = false;
  private effects = true;
  private ctx?: AudioContext;
  private musicBus!: GainNode;
  private effectBus!: GainNode;
  private noise!: AudioBuffer;
  private step = 0;
  private next = 0;

  start(): void {
    if (this.ctx) return;
    const ctx = (this.ctx = new AudioContext());
    const master = new DynamicsCompressorNode(ctx, { threshold: -14, ratio: 4 });
    master.connect(ctx.destination);

    this.noise = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
    const data = this.noise.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;

    const impulse = ctx.createBuffer(2, ctx.sampleRate * 3.2, ctx.sampleRate);
    for (let c = 0; c < 2; c++) {
      const d = impulse.getChannelData(c);
      for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length) ** 3.2;
    }
    const hall = new ConvolverNode(ctx, { buffer: impulse });
    const wet = new GainNode(ctx, { gain: 0.55 });
    this.musicBus = new GainNode(ctx, { gain: this.music ? 1 : 0 });
    this.effectBus = new GainNode(ctx, { gain: this.effects ? 1 : 0 });
    this.musicBus.connect(master);
    this.musicBus.connect(hall).connect(wet).connect(master);
    this.effectBus.connect(master);

    const wind = new AudioBufferSourceNode(ctx, { buffer: this.noise, loop: true });
    const tone = new BiquadFilterNode(ctx, { type: "bandpass", frequency: 340, Q: 0.6 });
    const level = new GainNode(ctx, { gain: 0.022 });
    const drift = new OscillatorNode(ctx, { frequency: 0.07 });
    drift.connect(new GainNode(ctx, { gain: 150 })).connect(tone.frequency);
    drift.start();
    wind.connect(tone).connect(level).connect(this.effectBus);
    wind.start();

    this.next = ctx.currentTime + 0.4;
    setInterval(() => this.schedule(), 200);
    document.addEventListener("visibilitychange", () => void (document.hidden ? ctx.suspend() : ctx.resume()));
  }

  setMusic(on: boolean): void {
    this.music = on;
    this.fade(this.musicBus, on);
  }

  setEffects(on: boolean): void {
    this.effects = on;
    this.fade(this.effectBus, on);
  }

  footstep(ground: Ground, running: boolean): void {
    if (!this.ctx || !this.effects) return;
    const { frequency, Q, length, gain } = {
      snow: { frequency: 1500, Q: 0.7, length: 0.17, gain: 0.032 },
      stone: { frequency: 620, Q: 0.9, length: 0.09, gain: 0.028 },
      ice: { frequency: 2700, Q: 2.4, length: 0.1, gain: 0.02 },
    }[ground];
    const now = this.ctx.currentTime;
    // Two grains, heel then toe.
    for (const [delay, weight] of [[0, 1], [0.075, 0.6]]) {
      const src = new AudioBufferSourceNode(this.ctx, { buffer: this.noise, playbackRate: 0.8 + Math.random() * 0.4 });
      const filter = new BiquadFilterNode(this.ctx, { type: "bandpass", frequency: frequency * (0.85 + Math.random() * 0.3), Q });
      const env = new GainNode(this.ctx, { gain: 0 });
      const t = now + delay;
      env.gain.setValueAtTime(0, t);
      env.gain.linearRampToValueAtTime(gain * weight * (running ? 1.3 : 1), t + 0.012);
      env.gain.exponentialRampToValueAtTime(0.0005, t + length);
      src.connect(filter).connect(env).connect(this.effectBus);
      src.start(t, Math.random() * 1.5, length + 0.05);
    }
  }

  /** Bright rising arpeggio when a viewpoint is reached. */
  chime(): void {
    if (!this.ctx || !this.effects) return;
    [72, 76, 79, 84, 88].forEach((n, i) => this.pluck(n, this.ctx!.currentTime + i * 0.09, 0.05, this.effectBus));
  }

  swell(on: boolean): void {
    if (this.ctx && this.music) this.musicBus.gain.setTargetAtTime(on ? 2 : 1, this.ctx.currentTime, 1.6);
  }

  private fade(bus: GainNode | undefined, on: boolean): void {
    if (this.ctx && bus) bus.gain.setTargetAtTime(on ? 1 : 0, this.ctx.currentTime, 0.25);
  }

  private schedule(): void {
    const ctx = this.ctx!;
    if (ctx.state !== "running") return;
    if (this.next < ctx.currentTime) this.next = ctx.currentTime + 0.05;
    while (this.next < ctx.currentTime + 0.7) {
      const bar = Math.floor(this.step / PATTERN.length);
      const beat = this.step % PATTERN.length;
      const chord = CHORDS[bar % CHORDS.length];
      if (beat === 0) for (const n of chord.slice(0, 4)) this.pad(n, this.next, STEP * PATTERN.length);
      const pick = PATTERN[(beat + (bar % 8 > 3 ? 5 : 0)) % PATTERN.length];
      if (pick >= 0 && Math.random() < 0.86) this.pluck(chord[pick] + 12, this.next + Math.random() * 0.012, 0.055);
      this.next += STEP;
      this.step++;
    }
  }

  private pluck(note: number, t: number, gain: number, bus = this.musicBus): void {
    for (const [ratio, level, decay] of [[1, 1, 1.9], [2.01, 0.3, 0.9], [5.4, 0.1, 0.25]]) {
      const osc = new OscillatorNode(this.ctx!, { frequency: hz(note) * ratio });
      const env = new GainNode(this.ctx!, { gain: 0 });
      env.gain.setValueAtTime(0, t);
      env.gain.linearRampToValueAtTime(gain * level, t + 0.006);
      env.gain.exponentialRampToValueAtTime(0.0001, t + decay);
      osc.connect(env).connect(bus);
      osc.start(t);
      osc.stop(t + decay + 0.05);
    }
  }

  private pad(note: number, t: number, length: number): void {
    const filter = new BiquadFilterNode(this.ctx!, { type: "lowpass", frequency: 620 });
    const env = new GainNode(this.ctx!, { gain: 0 });
    env.gain.setValueAtTime(0, t);
    env.gain.linearRampToValueAtTime(0.02, t + length * 0.35);
    env.gain.linearRampToValueAtTime(0, t + length * 1.25);
    filter.connect(env).connect(this.musicBus);
    for (const detune of [-7, 6]) {
      const osc = new OscillatorNode(this.ctx!, { type: "sawtooth", frequency: hz(note), detune });
      osc.connect(filter);
      osc.start(t);
      osc.stop(t + length * 1.3);
    }
  }
}
