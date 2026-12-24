import { expect, test } from "bun:test";
import * as THREE from "three";
import { Celebration, tourAt } from "../src/celebration";
import { CUES } from "../src/cues";
import { ASCENT, CASTLE, FINALE_ISLES, MEADOW_ISLES, roadX, terrainHeight, TOWER, TREE } from "../src/layout";
import { TIERS } from "../src/quality";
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

function stage(brief = false) {
  const shared = { uTime: { value: 0 }, uWave: { value: new THREE.Vector2() }, uGrand: { value: new THREE.Vector2(1, 0) }, uFlash: { value: new THREE.Vector3() } };
  const sleigh = new Sleigh(shared);
  const ending = new Celebration(shared, sleigh, new THREE.Vector3(0.06, 0.6, -1).normalize(), brief);
  return { shared, ending, sleigh, begin: (at: number) => ending.begin({ eye: new THREE.Vector3(0, 2, 0), yaw: -2.95, pitch: -0.19, fov: 68 }, at) };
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

test("the fairy stays in view while she writes, on wide and on upright screens", () => {
  for (const aspect of [2.16, 16 / 9, 0.46]) {
    const { ending, begin } = stage();
    const writer = ending.group.children.find((c) => c instanceof THREE.Mesh && c.material.uniforms.uAt) as THREE.Mesh<THREE.PlaneGeometry, THREE.ShaderMaterial>;
    begin(CUES.writing + 1.4);
    for (let pose = ending.update(0.1, 1, aspect)!; ending.time < CUES.fireworks - 2.4; pose = ending.update(0.1, 1, aspect)!) {
      const lens = new THREE.PerspectiveCamera(pose.fov, aspect, 0.1, 1500);
      lens.position.copy(pose.eye);
      lens.rotation.set(pose.pitch, pose.yaw, 0, "YXZ");
      lens.updateMatrixWorld();
      expect(writer.visible).toBe(true);
      const { uAt, uSize } = writer.material.uniforms;
      // Her wings reach a little over a quarter of the size from her middle; beyond them is only a faint halo.
      for (const [x, y] of [[-0.28, 0], [0.28, 0], [0, -0.28], [0, 0.28]]) {
        const edge = new THREE.Vector3(x, y, 0).multiplyScalar(uSize.value).applyQuaternion(lens.quaternion).add(uAt.value).project(lens);
        expect(Math.max(Math.abs(edge.x), Math.abs(edge.y))).toBeLessThan(1);
      }
    }
    ending.update(3, 1, aspect);
    expect(writer.visible).toBe(false);
  }
});

test("hearts, rings and stars keep their whole outline at every quality", () => {
  for (const { scenery } of TIERS) {
    const { ending, begin } = stage();
    begin(CUES.fireworks);
    ending.update(0.1, scenery, 1.6);
    const { geometry } = ending.group.children.find((c) => c instanceof THREE.Points && c.geometry.hasAttribute("aSeed")) as THREE.Points;
    const seed = geometry.getAttribute("aSeed");
    const slot = geometry.getAttribute("aSlot");
    // The other sparks fill the inside: see the shader's hearts and stars, and its rings.
    for (const outline of [(dice: number) => dice >= 0.25, (dice: number) => dice < 0.7]) {
      const along: number[][] = [];
      for (let i = 0; i < Math.min(geometry.drawRange.count, seed.count); i++) {
        if (seed.getW(i) === 0 && outline(seed.getZ(i))) (along[slot.getX(i)] ??= []).push(seed.getX(i));
      }
      expect(along.length).toBe(10);
      for (const places of along) {
        places.sort((a, b) => a - b);
        const gaps = places.map((p, i) => (places[i + 1] ?? places[0] + 1) - p);
        expect(Math.max(...gaps)).toBeLessThan(0.1);
      }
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

test("the light of the ending swells and fades, and never blinks", () => {
  const { shared, ending, begin } = stage();
  begin(0);
  const dt = 1 / 60;
  const read = (pose: { fade: number; clear: number }) => ({ glow: shared.uFlash.value.length(), fade: pose.fade, clear: pose.clear, wave: shared.uWave.value.y });
  let last = read(ending.update(dt, 1, 1.6)!);
  let rise = 0;
  const turns: number[] = [];
  for (let pose = ending.update(dt, 1, 1.6); pose; pose = ending.update(dt, 1, 1.6)) {
    shared.uTime.value += dt;
    const now = read(pose);
    expect(Math.abs(now.glow - last.glow)).toBeLessThan(0.03);
    expect(Math.abs(now.fade - last.fade)).toBeLessThan(0.05);
    expect(Math.abs(now.clear - last.clear)).toBeLessThan(0.02);
    expect(Math.abs(now.wave - last.wave)).toBeLessThan(0.02);
    const way = Math.sign(now.glow - last.glow);
    if (now.glow > 0.02 && way !== 0 && way !== rise) {
      turns.push(ending.time);
      rise = way;
    }
    last = now;
  }
  // A light that turns round more than three times within a second reads as flicker.
  for (let i = 3; i < turns.length; i++) expect(turns[i] - turns[i - 3]).toBeGreaterThan(1);
});

test("from the street the camera reaches the tree over the roofs, not through them", () => {
  const { ending } = stage();
  ending.begin({ eye: new THREE.Vector3(0.8, 1.7, 7), yaw: 0.16, pitch: 0.23, fov: 68 }, 0);
  for (let pose = ending.update(1 / 60, 1, 1.6)!; ending.time < CUES.wave - 4.6; pose = ending.update(1 / 60, 1, 1.6)!) {
    const { x, y, z } = pose.eye;
    if (z > -118 && y < 26) expect(Math.abs(x - roadX(z))).toBeLessThan(4);
  }
});
