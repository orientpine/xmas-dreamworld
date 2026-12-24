import { expect, test } from "bun:test";
import { Sound } from "../src/audio";

/** Keeps the scheduled targets as a browser would, so that the one in force at any time can be read. */
class Param {
  value = 1;
  private events: { at: number; to: number }[] = [];
  setValueAtTime(to: number, at: number) { this.events.push({ at, to }); }
  setTargetAtTime(to: number, at: number) { this.events.push({ at, to }); }
  linearRampToValueAtTime(to: number, at: number) { this.events.push({ at, to }); }
  exponentialRampToValueAtTime(to: number, at: number) { this.events.push({ at, to }); }
  cancelScheduledValues(from: number) { this.events = this.events.filter((e) => e.at < from); }
  headingFor(time: number): number {
    return this.events.filter((e) => e.at <= time).sort((a, b) => a.at - b.at).at(-1)?.to ?? this.value;
  }
}
class Node {
  gain = new Param();
  frequency = new Param();
  connect<T>(to: T): T { return to; }
  start() {}
  stop() {}
}
class Context extends Node {
  currentTime = 0;
  sampleRate = 32_000;
  state = "running";
  createBuffer() { return { getChannelData: () => new Float32Array(8) }; }
  async decodeAudioData() { return {}; }
}

test("a replay right after the ending keeps the walking music out of the carol", async () => {
  const nodes = ["DynamicsCompressorNode", "GainNode", "AudioBufferSourceNode", "BiquadFilterNode", "OscillatorNode"];
  Object.assign(globalThis, Object.fromEntries(nodes.map((name) => [name, Node])), {
    AudioContext: Context,
    document: { addEventListener() {}, hidden: false },
    fetch: async () => ({ ok: true, arrayBuffer: async () => new ArrayBuffer(8) }),
  });
  const sound = new Sound();
  sound.start();
  const ctx = sound["ctx"] as unknown as Context;
  const bed = sound["bed"].gain as unknown as Param;
  await sound.playCarol(() => 0);
  expect(bed.headingFor(1)).toBe(0);
  ctx.currentTime = 10;
  sound.stopCarol();
  expect(bed.headingFor(20)).toBe(1);
  ctx.currentTime = 10.5;
  await sound.playCarol(() => 0);
  expect(bed.headingFor(20)).toBe(0);
});
