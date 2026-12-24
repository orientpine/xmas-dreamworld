import { expect, test } from "bun:test";
import * as THREE from "three";
import { Celebration, tourAt } from "../src/celebration";
import { CUES } from "../src/cues";
import { ASCENT, CASTLE, FINALE_ISLES, MEADOW_ISLES, terrainHeight, TOWER, TREE } from "../src/layout";
import { Sleigh } from "../src/sleigh";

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

test("the sleigh passes every floating house at a distance", () => {
  for (const [x, y, z, s] of [...MEADOW_ISLES, ...FINALE_ISLES]) {
    const house = new THREE.Vector3(x, y + 3 * s, z);
    for (const p of flight) expect(p.distanceTo(house) - 8 * s).toBeGreaterThan(3);
  }
});

test("the sleigh never jumps between two moments of the ride", () => {
  for (let i = 1; i < flight.length; i++) expect(flight[i].distanceTo(flight[i - 1])).toBeLessThan(5);
});

function stage(): { ending: Celebration; sleigh: Sleigh; begin: (at: number) => void } {
  const shared = { uTime: { value: 0 }, uWave: { value: new THREE.Vector2() }, uGrand: { value: new THREE.Vector2(1, 0) } };
  const sleigh = new Sleigh(shared);
  const ending = new Celebration(shared, sleigh, new THREE.Vector3(0.06, 0.6, -1).normalize(), false, () => {});
  return { ending, sleigh, begin: (at) => ending.begin({ eye: new THREE.Vector3(0, 2, 0), yaw: 0, pitch: 0, fov: 68 }, at) };
}

test("nothing of the ending is on stage before it begins, after it is skipped, or once it is over", () => {
  const { ending, begin } = stage();
  expect(ending.group.visible).toBe(false);
  begin(0);
  expect(ending.group.visible).toBe(true);
  ending.leave();
  while (ending.update(0.1, 1));
  expect(ending.group.visible).toBe(false);
  begin(CUES.end - 0.5);
  while (ending.update(0.1, 1));
  expect(ending.group.visible).toBe(false);
});

test("the passenger rides with the sleigh of the same moment, clear of the ground", () => {
  const { ending, sleigh, begin } = stage();
  begin(CUES.ride + 2);
  for (let t = CUES.ride + 2; t < CUES.moon - 1; t += 0.1) {
    const { eye } = ending.update(0.1, 1)!;
    expect(eye.distanceTo(sleigh.seat(ending.course()))).toBeLessThan(0.01);
    expect(eye.y - terrainHeight(eye.x, eye.z)).toBeGreaterThan(9);
  }
});

test("the view glides through the whole ending, with one cut to the moon", () => {
  const { ending, sleigh, begin } = stage();
  begin(0);
  const dt = 1 / 60;
  let last = ending.update(dt, 1)!;
  let steepest = { move: 0, turn: 0, at: 0 };
  for (let pose = ending.update(dt, 1); pose; last = pose, pose = ending.update(dt, 1)) {
    sleigh.update(ending.time, dt, pose.eye, ending.course());
    if (Math.abs(ending.time - CUES.moon) < dt * 1.5) continue;
    const move = pose.eye.distanceTo(last.eye);
    const turn = Math.hypot(Math.atan2(Math.sin(pose.yaw - last.yaw), Math.cos(pose.yaw - last.yaw)), pose.pitch - last.pitch);
    if (move > steepest.move || turn > steepest.turn) steepest = { move: Math.max(move, steepest.move), turn: Math.max(turn, steepest.turn), at: ending.time };
  }
  expect(steepest.move).toBeLessThan(1.6);
  expect(steepest.turn).toBeLessThan(0.05);
});
