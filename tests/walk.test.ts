import { expect, test } from "bun:test";
import { ASCENT, ascentPoint, BRIDGE, bridgeHeight, confine, SUMMIT, surfaceAt, terrainHeight } from "../src/layout";

const TURN = Math.PI * 2;

/** Moves like the game does: step, stay on the path, then settle on the surface below. */
function step(p: { x: number; y: number; z: number }, x: number, z: number): void {
  const fromX = p.x;
  p.x = x;
  p.z = z;
  confine(p, fromX);
  p.y = surfaceAt(p.x, p.z, p.y);
}

test("the bridge carries a walker over the lake and its rails hold", () => {
  const p = { x: 0, y: 0, z: BRIDGE.from + 2 };
  for (let z = p.z; z > (BRIDGE.from + BRIDGE.to) / 2; z -= 0.2) step(p, 0, z);
  expect(p.y).toBeCloseTo(bridgeHeight(p.z), 5);
  expect(p.y).toBeGreaterThan(13);
  step(p, 30, p.z);
  expect(Math.abs(p.x)).toBeLessThan(BRIDGE.half);
});

test("the spiral leads from the hill to the summit", () => {
  const start = ascentPoint(0);
  const p = { x: start.x, y: terrainHeight(start.x, start.z), z: start.z };
  for (let a = 0; a < TURN - 0.05; a += 0.01) {
    const next = ascentPoint(a);
    step(p, next.x, next.z);
  }
  expect(p.y).toBeGreaterThan(SUMMIT.y - 1);
});

test("nobody falls off the spiral or the summit", () => {
  const half = ascentPoint(Math.PI);
  const p = { ...half };
  step(p, ASCENT.x + (half.x - ASCENT.x) * 1.1, ASCENT.z + (half.z - ASCENT.z) * 1.1);
  expect(p.y).toBeGreaterThan(half.y - 1);

  const top = { x: SUMMIT.x, y: SUMMIT.y, z: SUMMIT.z };
  for (let i = 0; i < 200; i++) step(top, top.x - 0.14, top.z);
  expect(top.y).toBe(SUMMIT.y);
  expect(Math.hypot(top.x - SUMMIT.x, top.z - SUMMIT.z)).toBeLessThan(SUMMIT.r);
});

test("the lake can be entered beside the bridge from both shores", () => {
  for (const [from, to] of [[-208, -232], [-352, -328]]) {
    for (const x of [-15, 15]) {
      const p = { x, y: terrainHeight(x, from), z: from };
      const dir = Math.sign(to - from);
      for (let z = from; dir * (to - z) >= 0; z += dir * 0.1) step(p, x, z);
      expect(p.x).toBeCloseTo(x, 5);
      expect(p.z).toBeCloseTo(to, 0);
    }
  }
});
