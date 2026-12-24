import { expect, test } from "bun:test";
import * as THREE from "three";
import { Celebration, tourAt } from "../src/celebration";
import { CUES } from "../src/cues";
import { ASCENT, CASTLE, FINALE_ISLES, MEADOW_ISLES, terrainHeight, TOWER, TREE } from "../src/layout";
import { Sleigh } from "../src/sleigh";

const flight = Array.from({ length: 900 }, (_, i) => tourAt(CUES.landing + (i / 899) * (CUES.moon - CUES.landing)));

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

function stage(brief = false): { ending: Celebration; sleigh: Sleigh; begin: (at: number) => void } {
  const shared = { uTime: { value: 0 }, uWave: { value: new THREE.Vector2() }, uGrand: { value: new THREE.Vector2(1, 0) }, uFlash: { value: new THREE.Vector3() } };
  const sleigh = new Sleigh(shared);
  const ending = new Celebration(shared, sleigh, new THREE.Vector3(0.06, 0.6, -1).normalize(), brief);
  return { ending, sleigh, begin: (at) => ending.begin({ eye: new THREE.Vector3(0, 2, 0), yaw: -2.95, pitch: -0.19, fov: 68 }, at) };
}

test("nothing of the ending is on stage before it begins, after it is skipped, or once it is over", () => {
  const { ending, begin } = stage();
  expect(ending.group.visible).toBe(false);
  begin(0);
  expect(ending.group.visible).toBe(true);
  ending.leave();
  while (ending.update(0.1, 1, 1.6));
  expect(ending.group.visible).toBe(false);
  begin(CUES.end - 0.5);
  while (ending.update(0.1, 1, 1.6));
  expect(ending.group.visible).toBe(false);
});

test("the passenger rides with the sleigh of the same moment, clear of the ground", () => {
  const { ending, sleigh, begin } = stage();
  begin(CUES.ride + 2);
  for (let t = CUES.ride + 2; t < CUES.moon - 1; t += 0.1) {
    const { eye } = ending.update(0.1, 1, 1.6)!;
    expect(eye.distanceTo(sleigh.seat(ending.course()))).toBeLessThan(0.01);
    expect(eye.y - terrainHeight(eye.x, eye.z)).toBeGreaterThan(9);
  }
});

test("the view glides through the whole ending, with one cut to the moon", () => {
  const { ending, sleigh, begin } = stage();
  begin(0);
  const dt = 1 / 60;
  let last = ending.update(dt, 1, 1.6)!;
  let steepest = { move: 0, turn: 0, at: 0 };
  for (let pose = ending.update(dt, 1, 1.6); pose; last = pose, pose = ending.update(dt, 1, 1.6)) {
    sleigh.update(ending.time, dt, pose.eye, ending.course());
    if (Math.abs(ending.time - CUES.moon) < dt * 1.5) continue;
    const move = pose.eye.distanceTo(last.eye);
    const turn = Math.hypot(Math.atan2(Math.sin(pose.yaw - last.yaw), Math.cos(pose.yaw - last.yaw)), pose.pitch - last.pitch);
    if (move > steepest.move || turn > steepest.turn) steepest = { move: Math.max(move, steepest.move), turn: Math.max(turn, steepest.turn), at: ending.time };
  }
  // At sixty frames a second: never faster than 65 degrees a second.
  expect(steepest.turn).toBeLessThan(0.019);
  expect(steepest.move).toBeLessThan(2.6);
});

test("the writing in the sky fits on wide and on upright screens", () => {
  for (const aspect of [16 / 9, 0.46]) {
    const { ending, begin } = stage();
    begin(CUES.fireworks - 4);
    const pose = ending.update(0.1, 1, aspect)!;
    const lens = new THREE.PerspectiveCamera(pose.fov, aspect, 0.1, 1500);
    lens.position.copy(pose.eye);
    lens.rotation.set(pose.pitch, pose.yaw, 0, "YXZ");
    lens.updateMatrixWorld();
    for (const p of ending.writing()) {
      p.project(lens);
      expect(Math.max(Math.abs(p.x), Math.abs(p.y))).toBeLessThan(0.98);
    }
  }
});

test("with reduced motion the ending stops before the empty sky", () => {
  const { ending, begin } = stage(true);
  begin(0);
  while (ending.update(0.1, 1, 1.6)) expect(ending.time).toBeLessThan(CUES.writing - 2);
  expect(ending.active).toBe(false);
});

test("with reduced motion the camera stands still", () => {
  const { ending, begin } = stage(true);
  begin(0);
  const first = ending.update(0.1, 1, 1.6)!;
  for (let pose = ending.update(0.1, 1, 1.6); pose; pose = ending.update(0.1, 1, 1.6)) {
    expect(pose.eye.distanceTo(first.eye)).toBeLessThan(1e-6);
    expect([pose.yaw, pose.pitch, pose.fov]).toEqual([first.yaw, first.pitch, first.fov]);
  }
});
