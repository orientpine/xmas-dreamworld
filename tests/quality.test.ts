import { expect, test } from "bun:test";
import { Quality, TIERS } from "../src/quality";

/** Feeds `seconds` of frames whose rate depends on the current tier. */
function run(q: Quality, seconds: number, fps: (tier: number) => number): void {
  for (let t = 0; t < seconds; ) {
    const dt = 1 / fps(q.tier);
    q.tick(dt);
    t += dt;
  }
}

test("steps down until the frame rate recovers, then stays", () => {
  const q = new Quality(3, TIERS.length - 1, false, () => {});
  run(q, 40, (tier) => [70, 60, 36, 22][tier]);
  expect(q.tier).toBe(1);
});

test("a display capped at 30 fps gets its original quality back", () => {
  const q = new Quality(3, TIERS.length - 1, false, () => {});
  run(q, 40, () => 30);
  expect(q.tier).toBe(3);
});

test("a device that needs two steps is not mistaken for a capped display", () => {
  const q = new Quality(3, TIERS.length - 1, false, () => {});
  run(q, 40, (tier) => [60, 58, 30, 30][tier]);
  expect(q.tier).toBe(1);
});

test("a device slower than two frames a second still steps down", () => {
  const q = new Quality(2, TIERS.length - 1, false, () => {});
  run(q, 60, () => 1.5);
  expect(q.tier).toBe(0);
});

test("a fast device climbs, a fixed one does not", () => {
  const free = new Quality(2, TIERS.length - 1, false, () => {});
  const fixed = new Quality(2, TIERS.length - 1, true, () => {});
  run(free, 30, () => 60);
  run(fixed, 30, () => 60);
  expect(free.tier).toBeGreaterThan(2);
  expect(fixed.tier).toBe(2);
});

test("the picture keeps its size while it is held, and may change again afterwards", () => {
  const q = new Quality(2, TIERS.length - 1, false, () => {});
  for (let i = 0; i < 900; i++) q.tick(1 / 25, true);
  expect(q.tier).toBe(2);
  run(q, 10, (tier) => [70, 60, 36][tier]);
  expect(q.tier).toBeLessThan(2);
});

test("a capped display gets its original quality back even if the picture is held midway", () => {
  const q = new Quality(3, TIERS.length - 1, false, () => {});
  while (q.tier === 3) q.tick(1 / 30);
  for (let i = 0; i < 300; i++) q.tick(1 / 30, true);
  run(q, 20, () => 30);
  expect(q.tier).toBe(3);
});
