import { expect, test } from "bun:test";
import { tourAt } from "../src/celebration";
import { CUES } from "../src/cues";
import { ASCENT, CASTLE, terrainHeight, TOWER, TREE } from "../src/layout";

const flight = Array.from({ length: 900 }, (_, i) => tourAt(CUES.ride - 5 + (i / 899) * (CUES.moon - CUES.ride + 5)));

test("the sleigh ride clears the ground and everything tall", () => {
  for (const p of flight) {
    const from = (o: { x: number; z: number }) => Math.hypot(p.x - o.x, p.z - o.z);
    expect(p.y - terrainHeight(p.x, p.z)).toBeGreaterThan(9);
    if (p.y > 55) expect(from(CASTLE)).toBeGreaterThan(58);
    if (p.y < 88) expect(from(TOWER)).toBeGreaterThan(13);
    if (p.y < TREE.y + TREE.h + 6) expect(from({ x: 0, z: TREE.z })).toBeGreaterThan(TREE.r + 5);
    if (p.y < 100) expect(Math.abs(from(ASCENT) - ASCENT.r)).toBeGreaterThan(8);
  }
});

test("the sleigh never jumps between two moments of the ride", () => {
  for (let i = 1; i < flight.length; i++) expect(flight[i].distanceTo(flight[i - 1])).toBeLessThan(5);
});
