export type Ground = "snow" | "stone" | "ice";

const hz = (midi: number) => 440 * 2 ** ((midi - 69) / 12);

const RETRY = 8000;

/** Music file; `pass` seconds after one round starts the next begins, under the last echoes. */
class Track {
  readonly level: GainNode;
  private bytes: Promise<ArrayBuffer>;
  private next = 0;
  private buffer?: AudioBuffer;
  private loading = false;

  constructor(private readonly ctx: AudioContext, out: AudioNode, private readonly file: string, private readonly pass: number) {
    this.level = new GainNode(ctx, { gain: 0 });
    this.level.connect(out);
    this.bytes = this.download();
    this.bytes.catch(() => {});
  }

  private async download(): Promise<ArrayBuffer> {
    const r = await fetch(this.file);
    if (!r.ok) throw new Error(`${this.file}: ${r.status}`);
    return r.arrayBuffer();
  }

  /** Call about once a second while the track may be heard. */
  keepPlaying(): void {
    if (!this.buffer) {
      if (this.loading) return;
      this.loading = true;
      this.bytes.then((b) => this.ctx.decodeAudioData(b)).then((b) => {
        this.buffer = b;
        this.keepPlaying();
      }, (e: Error) => {
        console.warn("music:", e.message);
        setTimeout(() => {
          this.bytes = this.download();
          this.loading = false;
        }, RETRY);
      });
      return;
    }
    if (this.next > this.ctx.currentTime + 3) return;
    this.next = Math.max(this.next, this.ctx.currentTime + 0.05);
    const source = new AudioBufferSourceNode(this.ctx, { buffer: this.buffer });
    source.connect(this.level);
    source.start(this.next);
    this.next += this.pass;
  }
}

/** Music box in the town, a choir at the summit; footsteps, wind and chimes are synthesised. */
export class Sound {
  private music = true;
  private effects = true;
  private ctx?: AudioContext;
  private musicBus!: GainNode;
  private effectBus!: GainNode;
  private noise!: AudioBuffer;
  private town?: Track;
  private summit?: Track;
  private closeness = 0;
  /** Everything that plays while walking; it steps back for the carol. */
  private bed!: GainNode;
  private carolBytes?: Promise<ArrayBuffer>;
  private carol?: { source: AudioBufferSourceNode; level: GainNode };
  private carolTurn = 0;

  start(): void {
    if (this.ctx) return;
    const ctx = (this.ctx = new AudioContext({ sampleRate: 32_000 }));
    const master = new DynamicsCompressorNode(ctx, { threshold: -14, ratio: 4 });
    master.connect(ctx.destination);

    this.noise = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
    const data = this.noise.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;

    this.musicBus = new GainNode(ctx, { gain: this.music ? 1 : 0 });
    this.effectBus = new GainNode(ctx, { gain: this.effects ? 1 : 0 });
    this.musicBus.connect(master);
    this.bed = new GainNode(ctx);
    this.bed.connect(this.musicBus);
    this.effectBus.connect(master);

    const wind = new AudioBufferSourceNode(ctx, { buffer: this.noise, loop: true });
    const tone = new BiquadFilterNode(ctx, { type: "bandpass", frequency: 340, Q: 0.6 });
    const level = new GainNode(ctx, { gain: 0.022 });
    const drift = new OscillatorNode(ctx, { frequency: 0.07 });
    drift.connect(new GainNode(ctx, { gain: 150 })).connect(tone.frequency);
    drift.start();
    wind.connect(tone).connect(level).connect(this.effectBus);
    wind.start();

    this.town = new Track(ctx, this.bed, "music-box.mp3", (48 * 3 * 60) / 88);
    this.blend(this.closeness);
    setInterval(() => this.blend(this.closeness), 1000);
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

  /** Fetches the carol ahead of time. */
  prepareCarol(): void {
    if (this.carolBytes) return;
    this.carolBytes = fetch("carol.mp3").then((r) => {
      if (!r.ok) throw new Error(`carol.mp3: ${r.status}`);
      return r.arrayBuffer();
    });
    this.carolBytes.catch(() => { this.carolBytes = undefined; });
  }

  /** Crossfades from the walking music to the carol; `now` tells how far the ending has come. */
  async playCarol(now: () => number): Promise<void> {
    const ctx = this.ctx;
    if (!ctx) return;
    this.stopCarol();
    const turn = this.carolTurn;
    this.prepareCarol();
    this.swell(false);
    try {
      const buffer = await ctx.decodeAudioData((await this.carolBytes!).slice(0));
      if (turn !== this.carolTurn) return;
      this.bed.gain.setTargetAtTime(0, ctx.currentTime, 0.5);
      const source = new AudioBufferSourceNode(ctx, { buffer });
      const level = new GainNode(ctx, { gain: 0 });
      level.gain.setTargetAtTime(1, ctx.currentTime, 0.12);
      source.connect(level).connect(this.musicBus);
      source.start(ctx.currentTime + 0.02, now() + 0.02);
      this.carol = { source, level };
    } catch (e) {
      console.warn("music:", String(e));
    }
  }

  stopCarol(): void {
    this.carolTurn++;
    if (!this.ctx) return;
    this.bed.gain.setTargetAtTime(1, this.ctx.currentTime, 1.2);
    this.carol?.level.gain.setTargetAtTime(0, this.ctx.currentTime, 0.35);
    this.carol?.source.stop(this.ctx.currentTime + 2.5);
    this.carol = undefined;
  }

  /** Soft thud of a far firework. */
  boom(): void {
    if (!this.ctx || !this.effects) return;
    const t = this.ctx.currentTime + 1.3;
    const src = new AudioBufferSourceNode(this.ctx, { buffer: this.noise, playbackRate: 0.5 });
    const env = new GainNode(this.ctx, { gain: 0 });
    env.gain.setValueAtTime(0, t);
    env.gain.linearRampToValueAtTime(0.1, t + 0.02);
    env.gain.exponentialRampToValueAtTime(0.0005, t + 0.9);
    src.connect(new BiquadFilterNode(this.ctx, { type: "lowpass", frequency: 190 })).connect(env).connect(this.effectBus);
    src.start(t, Math.random(), 1);
  }

  swell(on: boolean): void {
    if (this.ctx && this.music) this.musicBus.gain.setTargetAtTime(on ? 2 : 1, this.ctx.currentTime, 1.6);
  }

  private fade(bus: GainNode | undefined, on: boolean): void {
    if (this.ctx && bus) bus.gain.setTargetAtTime(on ? 1 : 0, this.ctx.currentTime, 0.25);
  }

  /** 0 far from the summit, 1 on it: the music box gives way to the choir. */
  blend(closeness: number): void {
    this.closeness = closeness;
    const ctx = this.ctx;
    if (!ctx || ctx.state !== "running") return;
    if (closeness > 0) this.summit ??= new Track(ctx, this.bed, "choir.mp3", 6 * 7.4);
    for (const [track, part] of [[this.town, 1 - closeness], [this.summit, closeness]] as const) {
      if (!track) continue;
      if (part > 0) track.keepPlaying();
      track.level.gain.setTargetAtTime(Math.sin((part * Math.PI) / 2), ctx.currentTime, 0.9);
    }
  }

  private pluck(note: number, t: number, gain: number, bus: GainNode): void {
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
}
