import * as THREE from "three";
import { valleyPoint } from "./backdrop";
import type { LightField } from "./bake";
import { Builder, BULB, ICY, MAT, PARTY, type RGB, v3, WARM } from "./builder";
import { ASCENT, BALL, fieldAt, LAKE, PLAZA, roadX, terrainHeight, VIEWPOINTS, wetAt } from "./layout";
import { noise2, rng } from "./noise";
import { surface } from "./world";
import type { Circle } from "./zones";

/** One thing standing on the slopes; `h` is its height, `tone` varies its look. */
interface Item { x: number; y: number; z: number; yaw: number; s: number; h: number }

const SNOW: RGB = [0.6, 0.7, 0.95];
const NEEDLES: RGB = [0.014, 0.04, 0.046];
const LAMPLIGHT: RGB = [1, 0.42, 0.12];

/** Distance from the road that must stay clear of scenery at each part of the walk. */
function clearance(z: number): number {
  if (z > -118) return 25;
  if (z > -172) return 36;
  if (z > -214) return 27;
  if (z > -350) return 0;
  if (z > -424) return 29;
  return 14;
}

function free(x: number, z: number, room: number): boolean {
  if (Math.abs(x - roadX(z)) < clearance(z) + room || wetAt(x, z) > 0.01) return false;
  if (Math.hypot(x / LAKE.rx, (z - LAKE.z) / LAKE.rz) < 1.07) return false;
  if (Math.hypot(x, z - BALL.z) < BALL.r + 4 || Math.hypot(x - PLAZA.x, z - PLAZA.z) < 38) return false;
  if (fieldAt(x, z) > 0.02 || (z < -470 && x < 45)) return false;
  return z < 14 || Math.abs(x) > 14;
}

/** A stretch of scenery; `simple` stands in for `mesh` when seen from afar. */
export interface Block {
  mesh: THREE.InstancedMesh;
  simple?: THREE.InstancedMesh;
  /** Draws the first `share` of the items, whole within `ring` metres of the eye and simplified beyond. */
  arrange: (eye: THREE.Vector3, share: number, ring: number) => void;
}

/** Forests, hamlets and lamplit lanes that cover every slope around the walk. */
export class Scenery {
  readonly near: Item[] = [];
  readonly far: Item[] = [];
  readonly houses: Item[] = [];

  constructor(b: Builder, solids: Circle[]) {
    const rnd = b.rnd;
    const CELL = 3.9;
    for (let gz = 88; gz > -512; gz -= CELL) {
      for (let gx = -103; gx < 103; gx += CELL) {
        const x = gx + rnd() * CELL;
        const z = gz - rnd() * CELL;
        if (!free(x, z, 0)) continue;
        const wood = noise2(x * 0.034 + 3, z * 0.034) * 0.7 + noise2(x * 0.11, z * 0.11 + 6) * 0.3;
        if (wood < 0.44 && rnd() < 0.24 && free(x, z, 4) && !this.houses.some((o) => Math.hypot(o.x - x, o.z - z) < 7.5)) this.house(b, x, z);
        else if (rnd() < (wood > 0.46 ? 0.97 : 0.8)) this.tree(b, x, z, wood);
      }
    }
    this.thicket(b, solids);
    // The eastern plain: groves and hamlets thin out towards the open snowfield.
    for (let gz = -180; gz > -640; gz -= 5.4) {
      for (let gx = 58; gx < 330; gx += 5.4) {
        const x = gx + rnd() * 5.4;
        const z = gz - rnd() * 5.4;
        const open = fieldAt(x, z);
        if ((x < 104 && open < 0.5) || (x > 104 && z > -302) || (Math.abs(z + 448) < 26 && x < 150)) continue;
        const wood = noise2(x * 0.026 + 8, z * 0.026) * 0.7 + noise2(x * 0.09, z * 0.09) * 0.3;
        if (wood < 0.43 && rnd() < 0.13 && !this.houses.some((o) => Math.hypot(o.x - x, o.z - z) < 10)) this.house(b, x, z, true);
        else if (wood > 0.45 && rnd() < 0.85) this.far.push({ x, y: terrainHeight(x, z) - 0.3, z, yaw: rnd() * 6, s: 0.55 + rnd() * 0.6, h: 7 });
      }
    }
    for (let i = 0; i < 5200; i++) {
      const p = valleyPoint(rnd() * Math.PI * 2, rnd());
      if (noise2(p.x * 0.017, p.z * 0.017) < 0.42 + rnd() * 0.16 || p.y < -14) continue;
      this.far.push({ ...p, y: p.y - 0.4, yaw: rnd() * 6, s: 0.9 + rnd() * 0.9, h: 9 });
    }
  }

  /** Clumps of young firs that fill the open snow beside the path. */
  private thicket(b: Builder, solids: Circle[]): void {
    const taken = [...solids];
    const STEP = 2.1;
    for (let gz = -160; gz > -482; gz -= STEP) {
      if (gz < -214 && gz > -344) continue;
      for (let gx = -30; gx < 96; gx += STEP) {
        const x = gx + b.rnd() * STEP;
        const z = gz - b.rnd() * STEP;
        const field = x > 14 && z < -424;
        const lane = field ? Math.abs(z + 444.5 + (x - 21) * 0.1) - 1.2 : Math.abs(x) - (z < -424 ? 1.6 : 0);
        if (lane < 4 || (!field && Math.abs(x) > 29) || wetAt(x, z) > 0.01) continue;
        if (Math.hypot(x, z - BALL.z) < BALL.r + 2.5 || Math.abs(Math.hypot(x - ASCENT.x, z - ASCENT.z) - ASCENT.r) < 4.5 || z < -478) continue;
        if (VIEWPOINTS.some((v) => Math.hypot(v.x - x, v.z - z) < 4)) continue;
        const clump = noise2(x * 0.16 + 11, z * 0.16);
        if (clump < (field ? 0.36 : 0.26) || b.rnd() > 0.88) continue;
        const s = 0.15 + b.rnd() * 0.15 + Math.max(0, clump - 0.45) * 0.55;
        const r = 2.4 * s;
        if (taken.some((o) => Math.hypot(o.x - x, o.z - z) < o.r + r)) continue;
        this.near.push({ x, y: terrainHeight(x, z) - 0.9 * s, z, yaw: b.rnd() * 6.28, s, h: 9 * s });
        solids.push({ x, z, r: r * 0.55 });
        if (b.rnd() > 0.22) continue;
        const colors = b.pick([WARM, PARTY, ICY]);
        for (let k = 0; k < 16; k++) {
          const t = (k + 0.5) / 16;
          const a = t * 17;
          const q = r * 1.05 * (1 - t) + 0.05;
          b.bulb(v3(x + Math.cos(a) * q, terrainHeight(x, z) + 9 * s * (0.06 + t * 0.86), z + Math.sin(a) * q), b.pick(colors), 0.09, BULB.twinkle, b.rnd(), 1);
        }
      }
    }
  }

  private tree(b: Builder, x: number, z: number, wood: number): void {
    if (this.houses.some((o) => Math.hypot(o.x - x, o.z - z) < 4.6)) return;
    const s = 0.42 + b.rnd() * 0.5 + Math.max(0, wood - 0.5) * 0.8;
    const item = { x, y: terrainHeight(x, z) - 0.25, z, yaw: b.rnd() * 6.28, s, h: 9 * s };
    const close = Math.abs(x) < 66;
    (close ? this.near : this.far).push(item);
    if (!close || b.rnd() > 0.15) return;
    const colors = b.pick([WARM, WARM, PARTY, ICY]);
    for (let k = 0; k < 26; k++) {
      const t = (k + 0.5) / 26;
      const a = t * 22 + item.yaw;
      const r = item.h * 0.27 * (1 - t) + 0.1;
      b.bulb(v3(x + Math.cos(a) * r, item.y + item.h * (0.14 + t * 0.84), z + Math.sin(a) * r), b.pick(colors), 0.17, BULB.twinkle, b.rnd(), 1);
    }
  }

  private house(b: Builder, x: number, z: number, plain = false): void {
    const s = 0.8 + b.rnd() * 0.55;
    const yaw = (-Math.sign(x) * Math.PI) / 2 + (b.rnd() - 0.5) * 1.5;
    const y = terrainHeight(x, z) - 0.35;
    this.houses.push({ x, y, z, yaw, s, h: 6 * s });
    const at = (lx: number, ly: number, lz: number) => v3(x + (Math.cos(yaw) * lx + Math.sin(yaw) * lz) * s, y + ly * s, z + (Math.cos(yaw) * lz - Math.sin(yaw) * lx) * s);
    for (const [lx, lz] of [[0, 3.7], [-3.1, 0], [3.1, 0], [0, -3.7]]) b.light(at(lx, 1.5, lz), LAMPLIGHT, 5);
    b.bulb(at(0, 2.3, 3.4), b.pick(WARM), 0.62, BULB.far, b.rnd(), 2);
    for (let k = 0; k < 9; k++) b.bulb(at(-2.9 + k * 0.72, 3 + 2.6 * (1 - Math.abs(k - 4) / 4), 3.25), b.pick(WARM), 0.2, BULB.twinkle, b.rnd(), 0.6);
    for (let k = 0; k < 4; k++) b.bulb(at(1.4, 6.7, -1), [0.15, 0.17, 0.25], 1.3 * s, BULB.smoke, k / 4 + x, 0);
    const lane = at(2.6, 0, 6.5);
    if (!plain && !free(lane.x, lane.z, 0)) return;
    lane.y = terrainHeight(lane.x, lane.z) + 2.7;
    b.bulb(lane, b.pick(WARM), 0.6, BULB.far, b.rnd(), 2.6);
  }

  /** Soft shade that trees and houses throw on the snow, 1 where nothing stands. */
  shade(moon: THREE.Vector3): (x: number, z: number) => number {
    const SIZE = 8;
    const grid = new Map<number, [number, number, number][]>();
    const key = (x: number, z: number) => Math.floor(x / SIZE) + 100 + (Math.floor(z / SIZE) + 200) * 1000;
    const flat = Math.hypot(moon.x, moon.z);
    for (const o of [...this.near, ...this.far, ...this.houses]) {
      const r = o.h * 0.3 + 0.7;
      for (const [t, k] of [[0, 1], [0.5, 0.85], [1, 0.65]]) {
        const x = o.x - (moon.x / flat) * o.h * t;
        const z = o.z - (moon.z / flat) * o.h * t;
        const cell = key(x, z);
        const list = grid.get(cell);
        if (list) list.push([x, z, r * k]);
        else grid.set(cell, [[x, z, r * k]]);
      }
    }
    return (x, z) => {
      let light = 1;
      for (let a = -1; a <= 1; a++) {
        for (let c = -1; c <= 1; c++) {
          for (const [sx, sz, r] of grid.get(key(x + a * SIZE, z + c * SIZE)) ?? []) {
            const d = Math.hypot(sx - x, sz - z) / r;
            if (d < 1.25) light = Math.min(light, 0.22 + 0.78 * Math.min(1, d / 1.25) ** 2);
          }
        }
      }
      return light;
    };
  }

  blocks(material: THREE.ShaderMaterial, field: LightField): Block[] {
    const distant = model(distantPine);
    return [
      ...instanced(this.near, model(snowyPine), material, field, distant),
      ...instanced(this.far, distant, material, field),
      ...instanced(this.houses, model(hamletHouse), material, field),
    ];
  }
}

function model(build: (b: Builder) => void): THREE.BufferGeometry {
  const b = new Builder(9);
  build(b);
  return surface(b, new Float32Array(b.pos.length));
}

/** Nine-metre fir of drooping, fingered boughs. */
function snowyPine(b: Builder): void {
  b.rod(v3(0, -0.3, 0), v3(0, 2, 0), 0.2, [0.03, 0.02, 0.02], MAT.wood, 5);
  const layers = 7;
  for (let i = 0; i < layers; i++) {
    const t = i / layers;
    const r = 2.75 * (1 - t) ** 0.9 + 0.25;
    const tall = 2.7 - t * 1.1;
    b.sheet(14, 2, (u, v) => {
      const a = -u * Math.PI * 2 + i * 1.9;
      const finger = Math.sin(u * Math.PI * 2 * 7);
      const out = r * (1 - v) * (1 + 0.2 * finger * (1 - v));
      return [Math.cos(a) * out, 0.9 + t * 7 + tall * v ** 1.25 - (0.35 - 0.16 * finger) * (1 - v) * r * 0.42, Math.sin(a) * out];
    }, NEEDLES, MAT.fir);
  }
}

function distantPine(b: Builder): void {
  for (let i = 0; i < 4; i++) {
    const r = 2.65 - i * 0.6;
    b.sheet(7, 1, (u, v) => {
      const a = -u * Math.PI * 2 + i;
      return [Math.cos(a) * r * (1 - v), 0.7 + i * 1.85 + 3.1 * v, Math.sin(a) * r * (1 - v)];
    }, NEEDLES, MAT.fir);
  }
}

/** Compact lit cottage for the slopes: about a tenth of the detail of a real one. */
function hamletHouse(b: Builder): void {
  const wood: RGB = [0.1, 0.045, 0.035];
  b.box(5.4, 3.2, 6, 0, 0, 0, wood, MAT.plaster, 9);
  const roof = (s: number) => 2.9 + 3 * (1 - Math.abs(s)) ** 1.15;
  for (const z of [3, -3]) b.sheet(6, 1, (u, v) => { const s = (u * 2 - 1) * Math.sign(z); return [s * 2.7, 2.9 + (roof(s) - 2.9) * v, z]; }, wood, MAT.plaster);
  b.sheet(12, 5, (u, v) => {
    const s = u * 2 - 1;
    const edge = (1 - Math.abs(s) ** 8) * (1 - Math.abs(v * 2 - 1) ** 8);
    return [s * 3.3, roof(s) - 0.12 + 0.5 * edge, (v - 0.5) * 7.2];
  }, SNOW, MAT.snow);
  b.box(0.8, 2.2, 0.8, 1.4, 4, -1, [0.09, 0.05, 0.045], MAT.stone, 9);
  b.box(1, 0.3, 1, 1.4, 6.2, -1, SNOW, MAT.snow, 9);
  const pane = (x: number, y: number, z: number, turn: number) => b.within(new THREE.Matrix4().makeRotationY(turn).setPosition(x, y, z), () => {
    b.sheet(1, 1, (u, v) => [(u - 0.5) * 1.1, v * 1.25, 0.05], [0.4, 0.6, 0.5], MAT.window, 3.4);
  });
  for (const x of [-1.55, 1.55]) { pane(x, 1, 3, 0); pane(x, 1, -3, Math.PI); }
  for (const z of [-1.5, 1.5]) { pane(2.7, 1, z, Math.PI / 2); pane(-2.7, 1, z, -Math.PI / 2); }
  pane(0, 3.4, 3, 0);
  b.box(0.95, 1.9, 0.1, 0, 0, 3.02, [0.16, 0.03, 0.02], MAT.wood, 9);
}

/** Splits items into blocks along the walk so that whole blocks behind the camera are skipped. */
function instanced(items: Item[], shape: THREE.BufferGeometry, material: THREE.ShaderMaterial, field: LightField, simple?: THREE.BufferGeometry): Block[] {
  const blocks = new Map<string, Item[]>();
  for (const o of items) {
    const key = `${Math.sign(o.x)}:${Math.floor(o.z / 70)}`;
    const block = blocks.get(key);
    if (block) block.push(o);
    else blocks.set(key, [o]);
  }
  const mix = rng(17);
  return [...blocks.values()].map((block) => {
    // Shuffled, so that drawing only the first part thins the block evenly.
    const order = block.map((o) => ({ o, k: mix() })).sort((a, b) => a.k - b.k).map((e) => e.o);
    const spots = new Float32Array(order.flatMap((o) => [o.x, o.y + 1.2, o.z]));
    const up = new Float32Array(order.flatMap(() => [0, 1, 0]));
    const warm = field.bake(spots, up);
    const m = new THREE.Matrix4();
    const places = new Float32Array(order.length * 16);
    order.forEach((o, i) => m.makeRotationY(o.yaw).scale(v3(o.s, o.s, o.s)).setPosition(o.x, o.y, o.z).toArray(places, i * 16));
    const spawn = (from: THREE.BufferGeometry) => {
      const g = new THREE.BufferGeometry();
      for (const [name, a] of Object.entries(from.attributes)) g.setAttribute(name, a);
      g.setIndex(from.index);
      g.setAttribute("aWarm", new THREE.InstancedBufferAttribute(warm.slice(), 3).setUsage(THREE.DynamicDrawUsage));
      const mesh = new THREE.InstancedMesh(g, material, order.length);
      (mesh.instanceMatrix.array as Float32Array).set(places);
      return mesh;
    };
    const mesh = spawn(shape);
    mesh.computeBoundingSphere();
    if (!simple) return { mesh, arrange: (_, share) => { mesh.count = Math.ceil(order.length * share); } };
    const plain = spawn(simple);
    plain.boundingSphere = mesh.boundingSphere;
    const fill = (to: THREE.InstancedMesh, picks: number[]) => {
      const glow = to.geometry.getAttribute("aWarm") as THREE.InstancedBufferAttribute;
      picks.forEach((from, i) => {
        (to.instanceMatrix.array as Float32Array).set(places.subarray(from * 16, from * 16 + 16), i * 16);
        (glow.array as Float32Array).set(warm.subarray(from * 3, from * 3 + 3), i * 3);
      });
      to.count = picks.length;
      to.visible = picks.length > 0;
      to.instanceMatrix.needsUpdate = glow.needsUpdate = true;
    };
    let before = "";
    return {
      mesh, simple: plain,
      arrange: (eye, share, ring) => {
        const total = Math.ceil(order.length * share);
        const all = order.slice(0, total).map((_, i) => i);
        const close = all.filter((i) => Math.hypot(order[i].x - eye.x, order[i].y - eye.y, order[i].z - eye.z) < ring);
        const now = `${total}:${close.join()}`;
        if (now === before) return;
        before = now;
        const whole = new Set(close);
        fill(mesh, close);
        fill(plain, all.filter((i) => !whole.has(i)));
      },
    };
  });
}
