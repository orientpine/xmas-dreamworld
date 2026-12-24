import * as THREE from "three";
import { type Builder, BULB, ICY, MAT, type RGB, v3, WARM } from "./builder";
import { stocking } from "./festive";
import { noise2 } from "./noise";

const SNOW: RGB = [0.62, 0.72, 0.95];
const TIMBER: RGB = [0.035, 0.024, 0.024];
const LAMP: RGB = [1, 0.45, 0.13];
const GLASS: RGB = [0.62, 0.23, 0.055];
const SHUTTERS: RGB[] = [[0.03, 0.12, 0.09], [0.22, 0.03, 0.03], [0.04, 0.07, 0.17], [0.2, 0.13, 0.06], [0.12, 0.04, 0.13]];
const WALLS: RGB[] = [[0.2, 0.05, 0.035], [0.13, 0.075, 0.05], [0.06, 0.075, 0.1], [0.17, 0.1, 0.05], [0.055, 0.09, 0.08], [0.2, 0.13, 0.09]];

type Profile = (s: number) => number;
/** Roof cross-sections for s in -1..1: pointed with flared eaves, and a horseshoe curve. */
const POINTED: Profile = (s) => (1 - Math.abs(s)) ** 1.3;
const ROUND: Profile = (s) => Math.sqrt(Math.max(0, 1 - s * s)) * 0.86 + 0.14 * (1 - Math.abs(s));

/** Roof whose gable faces +z, with a thick rounded layer of snow. */
function gableRoof(b: Builder, hw: number, y: number, z0: number, z1: number, rise: number, profile: Profile, wall: RGB, density: number, detail = 1): void {
  const over = 0.55;
  const w = hw + over;
  const nu = Math.round(14 * detail);
  const nv = Math.max(2, Math.round(6 * detail));
  const top = (s: number) => y - 0.25 + rise * profile(s);
  const zAt = (v: number) => z0 - over + (z1 - z0 + over * 1.9) * v;
  b.sheet(nu, nv, (u, v) => { const s = u * 2 - 1; return [s * w, top(s), zAt(v)]; }, TIMBER, MAT.wood);
  b.sheet(nu + 6, nv + 4, (u, v) => {
    const s = u * 2 - 1;
    const edge = (1 - Math.abs(s) ** 9) * (1 - Math.abs(v * 2 - 1) ** 9);
    const lump = 0.75 + 0.5 * noise2(s * 4 + z0 * 3, v * 5 + hw);
    const droop = Math.abs(s) > 0.85 ? (noise2(v * 14, hw * 3) - 0.3) * 0.3 : 0;
    return [s * (w + 0.12), top(s) + 0.05 + 0.5 * edge * lump - droop * (1 - edge), zAt(v) + (v - 0.5) * 0.16];
  }, SNOW, MAT.snow);
  for (const s of [-1, 1]) {
    for (let z = z0; z < z1 + over * 0.8; z += 0.42 / detail) {
      const long = 0.18 + b.rnd() ** 2 * 0.75;
      b.mesh(new THREE.ConeGeometry(0.05, long, 4).rotateX(Math.PI).translate(s * (w + 0.06), top(s) - long / 2 + 0.03, z + b.rnd() * 0.2), [0.35, 0.5, 0.8], MAT.ice);
    }
  }
  for (const [z, flip] of [[z1, 1], [z0, -1]] as const) {
    b.sheet(nu, 3, (u, v) => { const s = (u * 2 - 1) * flip; return [s * hw, y - 0.25 + rise * profile(s) * v, z]; }, wall, MAT.plaster);
  }
  if (density > 0) {
    const verge: THREE.Vector3[] = [];
    for (let i = 0; i <= 16; i++) { const s = -1 + i / 8; verge.push(v3(s * w, top(s) - 0.08, z1 + over * 0.95)); }
    b.garland(verge, { density, spread: 0.15 });
    for (const s of [-1, 1]) b.garland([v3(s * w, top(s), z0 - over * 0.5), v3(s * w, top(s), (z0 + z1) / 2), v3(s * w, top(s), z1 + over)], { density: density * 0.6 });
  }
}

/** Tall witch-hat roof that curls over at the tip. */
function hatRoof(b: Builder, r: number, x: number, y: number, z: number, height: number, curl: number, density: number): void {
  const steps = 18;
  const spine: { p: THREE.Vector3; a: number; r: number }[] = [];
  const p = v3(x, y - 0.2, z);
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const a = curl * t * t * t;
    spine.push({ p: p.clone(), a, r: Math.max(0.05, r * (1.28 * (1 - t) ** 1.7 + 0.1 * (1 - t))) });
    p.add(v3(0, Math.cos(a), Math.sin(a)).multiplyScalar(height / steps));
  }
  const at = (t: number, ang: number, out = 0): [number, number, number] => {
    const k = Math.min(steps - 1, Math.floor(t * steps));
    const f = t * steps - k;
    const s = spine[k];
    const e = spine[k + 1];
    const rr = s.r + (e.r - s.r) * f + out;
    const a = s.a + (e.a - s.a) * f;
    const c = Math.cos(ang) * rr;
    const q = Math.sin(ang) * rr;
    return [s.p.x + (e.p.x - s.p.x) * f + c, s.p.y + (e.p.y - s.p.y) * f - Math.sin(a) * q, s.p.z + (e.p.z - s.p.z) * f + Math.cos(a) * q];
  };
  b.sheet(30, 34, (u, v) => at(v, -u * Math.PI * 2, 0.1 * noise2(u * 9, v * 12) * (1 - v)), SNOW, MAT.snow);
  b.sheet(18, 1, (u, v) => { const q = at(0, u * Math.PI * 2, 0); return [x + (q[0] - x) * v, y - 0.2, z + (q[2] - z) * v]; }, TIMBER, MAT.wood);
  const spiral: THREE.Vector3[] = [];
  const brim: THREE.Vector3[] = [];
  for (let i = 0; i <= 70; i++) spiral.push(v3(...at((i / 70) ** 0.8 * 0.98, i * 0.42, 0.1)));
  for (let i = 0; i <= 24; i++) brim.push(v3(...at(0.004, (i / 24) * Math.PI * 2, 0.06)));
  b.garland(spiral, { density: density * 0.75, kind: BULB.chase, spread: 0.09 });
  b.garland(brim, { density });
  const tip = spine[steps].p;
  b.bulb(tip, [1, 0.62, 0.25], 0.75);
}

function framedWindow(b: Builder, w: number, h: number, x: number, y: number, z: number, density: number): void {
  const glow = 0.55 + b.rnd() * 0.75;
  b.box(w + 0.28, h + 0.28, 0.12, x, y - 0.14, z, TIMBER, MAT.wood, 3);
  b.sheet(1, 2, (u, v) => [x + (u - 0.5) * w, y + v * h, z + 0.1], [b.rnd(), b.rnd(), b.rnd()], MAT.window, glow);
  b.box(w + 0.45, 0.13, 0.34, x, y - 0.25, z + 0.13, SNOW, MAT.snow, 3);
  b.light(v3(x, y + h * 0.5, z + 0.7), LAMP, 0.5 * glow * w);
  if (density > 0) {
    const l = x - w / 2 - 0.2;
    const r = x + w / 2 + 0.2;
    b.garland([v3(l, y - 0.1, z + 0.16), v3(l, y + h * 0.5, z + 0.16), v3(l, y + h + 0.12, z + 0.18), v3(x, y + h + 0.3, z + 0.2), v3(r, y + h + 0.12, z + 0.18), v3(r, y + h * 0.5, z + 0.16), v3(r, y - 0.1, z + 0.16)], { density, spread: 0.1, size: 0.09 });
  }
}

function wreath(b: Builder, x: number, y: number, z: number, r: number): void {
  const ring: THREE.Vector3[] = [];
  for (let i = 0; i <= 12; i++) { const a = (i / 12) * Math.PI * 2; ring.push(v3(x + Math.cos(a) * r, y + Math.sin(a) * r, z)); }
  b.garland(ring, { density: 14, spread: r * 0.24, size: 0.08 });
}

function chimney(b: Builder, x: number, y: number, z: number, h: number): void {
  b.box(0.8, h, 0.8, x, y, z, [0.17, 0.065, 0.05], MAT.stone);
  b.box(1.02, 0.18, 1.02, x, y + h, z, [0.12, 0.06, 0.055], MAT.stone, 3);
  b.ball(0.6, x, y + h + 0.16, z, SNOW, MAT.snow, 9, 0.45);
  // Smoke has one size and always rises: none from chimneys that hang down or belong to a miniature.
  const rise = b.toWorld(v3(x, y + h + 1, z)).y - b.toWorld(v3(x, y + h, z)).y;
  if (rise > 0.7) for (let k = 0; k < 7; k++) b.bulb(v3(x, y + h + 0.5, z), [0.15, 0.17, 0.25], 1.1, BULB.smoke, k / 7, 0);
}

export interface TownhouseOptions {
  width: number;
  depth: number;
  floors: number;
  roof: "pointed" | "round" | "hat";
  /** Forward lean over the street, bulge of the middle, twist in radians, sideways drift. */
  lean: number;
  bulge: number;
  twist: number;
  drift: number;
  /** Bulbs per metre of garland. */
  density: number;
}

/** Bent half-timbered shop house. Local space: front at z = 0 facing +z, ground at y = 0. */
export function townhouse(b: Builder, o: TownhouseOptions): void {
  const { width: W, depth: D, floors, density } = o;
  const wall = b.pick(WALLS);
  const heights = Array.from({ length: floors }, (_, f) => (f === 0 ? 3.7 : 3 - f * 0.08));
  const bodyH = heights.reduce((a, h) => a + h, 0);
  const total = bodyH + W * 0.8;
  const wobble = b.rnd() * 6;
  const shutter = SHUTTERS[Math.floor(wobble) % SHUTTERS.length];
  const warp = (v: THREE.Vector3) => {
    const t = Math.max(0, v.y / total);
    const swell = 1 + o.bulge * Math.sin(Math.min(1, t * 1.25) * Math.PI);
    const a = o.twist * t * t;
    const x = v.x * swell;
    const z = (v.z + D / 2) * swell;
    v.x = x * Math.cos(a) + z * Math.sin(a) + o.drift * total * t * t + Math.sin(v.y * 0.45 + wobble) * 0.16 * t;
    v.z = -x * Math.sin(a) + z * Math.cos(a) - D / 2 + o.lean * total * t * t;
  };
  b.within(warp, () => {
    let y = 0;
    heights.forEach((h, f) => {
      const jut = f * 0.42;
      const w = W + jut * 0.7;
      const front = jut;
      b.box(w, h, D + jut, 0, y, front - (D + jut) / 2, wall, f === 0 ? MAT.stone : MAT.plaster);
      b.box(w + 0.3, 0.26, D + jut + 0.3, 0, y + h - 0.2, front - (D + jut) / 2, TIMBER, MAT.wood);
      for (const s of [-1, 1]) b.box(0.3, h, 0.3, s * (w / 2 - 0.1), y, front, TIMBER, MAT.wood);
      if (f === 0) shopfront(b, w, h, front, density);
      else {
        const n = Math.max(2, Math.floor(w / 2.7));
        const pitch = w / n;
        for (let i = 0; i < n; i++) {
          const x = (i + 0.5 - n / 2) * pitch;
          framedWindow(b, pitch * 0.5, h * 0.52, x, y + h * 0.24, front + 0.05, density);
          for (const s of [-1, 1]) b.box(pitch * 0.15, h * 0.56, 0.08, x + s * pitch * 0.38, y + h * 0.22, front + 0.07, shutter, MAT.wood, 3);
          if (i > 0) b.box(0.17, h, 0.14, x - pitch / 2, y, front + 0.04, TIMBER, MAT.wood);
        }
        for (const s of [-1, 1]) {
          b.within(new THREE.Matrix4().makeRotationY((s * Math.PI) / 2).setPosition((s * w) / 2, 0, front - (D + jut) / 2), () => {
            for (const e of [-0.27, 0.27]) framedWindow(b, 1.05, h * 0.48, e * D, y + h * 0.26, 0.04, 0);
            for (const e of [-0.5, 0, 0.5]) b.box(0.18, h, 0.12, e * (D + jut) * 0.98, y, 0.03, TIMBER, MAT.wood);
          });
        }
        for (const s of [-1, 1]) b.rod(v3(s * w * 0.48, y + 0.1, front + 0.05), v3(s * (w * 0.48 - 0.65), y + h - 0.2, front + 0.05), 0.08, TIMBER, MAT.wood);
      }
      const swags = Math.max(2, Math.round(w / 2.6));
      const line: THREE.Vector3[] = [];
      for (let i = 0; i <= swags * 4; i++) {
        const t = i / (swags * 4);
        line.push(v3((t - 0.5) * (w + 0.3), y + h - 0.02 - Math.abs(Math.sin(t * swags * Math.PI)) * 0.42, front + 0.3));
      }
      b.garland(line, { density: density * 1.5, spread: 0.17 });
      if (f > 0) b.sheet(Math.round(w), 2, (u, v) => [(u - 0.5) * (w + 0.4), y + 0.12 + 0.16 * Math.sin(v * Math.PI), front - 0.05 + 0.5 * v], SNOW, MAT.snow);
      y += h;
    });
    const jut = (floors - 1) * 0.42;
    const w = W + jut * 0.7;
    if (o.roof === "hat") {
      const r = Math.min(w, D + jut) * 0.5;
      b.box(w + 0.7, 0.5, D + jut + 0.7, 0, y - 0.05, jut - (D + jut) / 2, SNOW, MAT.snow);
      b.mesh(new THREE.CylinderGeometry(r * 0.96, r * 0.9, 2.2, 16, 2).translate(0, y + 1.1, jut - r), wall, MAT.plaster);
      for (const a of [-0.8, 0, 0.8]) b.within(new THREE.Matrix4().makeRotationY(a).setPosition(0, 0, jut - r), () => framedWindow(b, 0.8, 1.1, 0, y + 0.75, r * 0.93, density));
      hatRoof(b, r, 0, y + 2.2, jut - r, W * 1.65, 1.5 + b.rnd() * 0.9, density);
    } else {
      const profile = o.roof === "round" ? ROUND : POINTED;
      const rise = W * (o.roof === "round" ? 0.62 : 0.82);
      gableRoof(b, w / 2, y, -D, jut, rise, profile, wall, density * 1.5);
      framedWindow(b, 1.2, 1.3, 0, y + rise * 0.22, jut + 0.05, density);
      wreath(b, 0, y + rise * 0.22 + 2.1, jut + 0.12, 0.42);
      chimney(b, w * 0.27, y + rise * 0.25, -D * 0.5, rise * 0.62);
    }
  });
}

function shopfront(b: Builder, w: number, h: number, front: number, density: number): void {
  const side = b.rnd() < 0.5 ? -1 : 1;
  const doorX = side * w * 0.3;
  const shopX = -side * w * 0.17;
  framedWindow(b, w * 0.44, 1.75, shopX, 0.85, front + 0.06, density * 1.4);
  b.box(1.3, 2.4, 0.16, doorX, 0.3, front + 0.05, [0.12, 0.02, 0.018], MAT.wood);
  b.sheet(1, 1, (u, v) => [doorX + (u - 0.5) * 0.75, 1.4 + v * 0.95, front + 0.15], [0.3, 0.4, 0.5], MAT.window, 0.9);
  wreath(b, doorX, 1.5, front + 0.22, 0.27);
  for (let i = 0; i < 3; i++) b.box(2.1 + i * 0.3, 0.14, 0.45, doorX, 0.28 - i * 0.12, front + 0.3 + i * 0.35, [0.5, 0.6, 0.85], MAT.snow, 0.7);
  const arch: THREE.Vector3[] = [];
  for (let i = 0; i <= 14; i++) {
    const a = (i / 14) * Math.PI;
    arch.push(v3(doorX - Math.cos(a) * 1.05, 0.2 + (i === 0 || i === 14 ? 0 : 1.7 + Math.sin(a) * 1.05), front + 0.32));
  }
  b.garland(arch, { density: density * 2.6, spread: 0.24 });
  for (const s of [-1, 1]) b.garland([v3(s * w * 0.48, 0.2, front + 0.25), v3(s * w * 0.48, h * 0.5, front + 0.25), v3(s * w * 0.48, h - 0.3, front + 0.25)], { density: density * 2.4, spread: 0.27 });
  b.sheet(8, 3, (u, v) => [shopX + (u - 0.5) * w * 0.52, 3.1 - v * 0.42 + 0.08 * Math.sin(u * Math.PI * 8) * v, front + 0.1 + v * 1.05], SNOW, MAT.snow);
  b.garland([v3(shopX - w * 0.26, 2.65, front + 1.15), v3(shopX, 2.6, front + 1.2), v3(shopX + w * 0.26, 2.65, front + 1.15)], { density: density * 1.8 });
  for (let i = 0; i < 4; i++) stocking(b, shopX + (i - 1.5) * w * 0.12, 2.62, front + 1.22, 0.62);
  for (const s of [-1, 1]) lantern(b, doorX + s * 1.35, 2.2, front + 0.45, 0.9);
}

/** Six-sided lantern: glass in a dark frame under a snow-capped hood. */
export function lantern(b: Builder, x: number, y: number, z: number, s: number): void {
  b.mesh(new THREE.CylinderGeometry(0.21 * s, 0.14 * s, 0.44 * s, 6, 1, true).translate(x, y + 0.21 * s, z), GLASS, MAT.glow);
  b.mesh(new THREE.CylinderGeometry(0.17 * s, 0.1 * s, 0.09 * s, 6).translate(x, y - 0.05 * s, z), TIMBER, MAT.wood);
  b.mesh(new THREE.ConeGeometry(0.34 * s, 0.24 * s, 6).translate(x, y + 0.55 * s, z), TIMBER, MAT.wood);
  b.mesh(new THREE.ConeGeometry(0.27 * s, 0.2 * s, 6).translate(x, y + 0.63 * s, z), SNOW, MAT.snow);
  for (let k = 0; k < 6; k++) {
    const a = (k / 6) * Math.PI * 2;
    b.rod(v3(x + Math.sin(a) * 0.145 * s, y, z + Math.cos(a) * 0.145 * s), v3(x + Math.sin(a) * 0.215 * s, y + 0.44 * s, z + Math.cos(a) * 0.215 * s), 0.016 * s, TIMBER, MAT.wood, 3);
  }
  b.bulb(v3(x, y + 0.2 * s, z), [1, 0.5, 0.16], 0.5 * s, BULB.twinkle, 0.5, 3.74);
}

export function lampPost(b: Builder, x: number, y: number, z: number, armX: number): void {
  const post = [[0.3, 0], [0.3, 0.14], [0.2, 0.24], [0.17, 0.75], [0.22, 0.85], [0.1, 1], [0.075, 3.4], [0.13, 3.5], [0.07, 3.62], [0.06, 6.7]].map(([r, h]) => new THREE.Vector2(r, h));
  b.mesh(new THREE.LatheGeometry(post, 8).translate(x, y - 0.1, z), TIMBER, MAT.wood);
  const curl = [[0, 4.1], [0.45, 4.35], [0.86, 4.72], [1.02, 4.95], [0.92, 5.08], [0.8, 4.98], [0.8, 4.6]].map(([u, h]) => v3(x + armX * u, y + h, z));
  b.tube(curl, 0.035, TIMBER, MAT.wood, 5, 16);
  lantern(b, x + armX * 0.8, y + 3.75, z, 1.15);
  const twist: THREE.Vector3[] = [];
  for (let i = 0; i <= 28; i++) twist.push(v3(x + Math.cos(i * 0.9) * 0.13, y + 0.6 + i * 0.13, z + Math.sin(i * 0.9) * 0.13));
  b.garland(twist, { density: 7, spread: 0.05, size: 0.085, leafy: false });
  b.sheet(2, 5, (u, v) => [x - armX * (0.12 + u * 0.8), y + 5.9 - v * 1.7, z + Math.sin(v * 4 + u) * 0.07], [0.09, 0.015, 0.05], MAT.plaster);
  b.ball(0.2, x, y + 6.8, z, SNOW, MAT.snow, 8);
}

/** Little snowed-up gable on two posts over a cottage door. */
function porch(b: Builder, z: number): void {
  const gable = (u: number) => 2.45 + 0.75 * (1 - Math.abs(u * 2 - 1)) ** 1.2;
  b.sheet(8, 1, (u, v) => [(u - 0.5) * 2.3, gable(u) + 0.12, z - 0.05 + v * 1.25], SNOW, MAT.snow);
  b.sheet(8, 1, (u, v) => [(u - 0.5) * 2.2, gable(u) - 0.14 * (1 - v), z + 1.2], TIMBER, MAT.wood);
  for (const s of [-1, 1]) b.box(0.13, 2.5, 0.13, s * 0.95, 0, z + 1.05, TIMBER, MAT.wood, 4);
  b.box(2.3, 0.16, 1.25, 0, 0, z + 0.6, SNOW, MAT.snow, 4);
  b.bulb(v3(0, 2.25, z + 0.7), LAMP, 0.3, BULB.twinkle, 0.5, 2);
}

/** Small cottage with lit windows on every side, for places seen from all round. */
export function cottage(b: Builder, o: { w: number; d: number; h: number; density: number; round?: boolean; wall?: RGB; colors?: RGB[] }): void {
  const { w, d, h, density } = o;
  const wall = o.wall ?? b.pick(WALLS);
  b.box(w, h, d, 0, 0, 0, wall, MAT.plaster, 2.5);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) b.box(0.24, h, 0.24, (sx * w) / 2, 0, (sz * d) / 2, TIMBER, MAT.wood, 4);
  for (let side = 0; side < 4; side++) {
    const face = side % 2 === 0 ? d : w;
    const span = side % 2 === 0 ? w : d;
    b.within(new THREE.Matrix4().makeRotationY((side * Math.PI) / 2), () => {
      const z = face / 2 + 0.03;
      if (side === 0) {
        b.box(1.05, 2, 0.12, 0, 0, z, [0.12, 0.025, 0.02], MAT.wood, 4);
        wreath(b, 0, 1.4, z + 0.12, 0.25);
        b.garland([v3(-0.75, 0.1, z + 0.1), v3(-0.72, 1.7, z + 0.1), v3(0, 2.35, z + 0.1), v3(0.72, 1.7, z + 0.1), v3(0.75, 0.1, z + 0.1)], { density: density * 1.4 });
        for (const s of [-1, 1]) framedWindow(b, w * 0.2, h * 0.36, s * w * 0.32, h * 0.32, z, 0);
        porch(b, z);
      } else for (const s of [-1, 1]) framedWindow(b, span * 0.2, h * 0.38, s * span * 0.24, h * 0.3, z, side === 2 ? 0 : density * 0.5);
    });
  }
  gableRoof(b, w / 2, h, -d / 2, d / 2, w * (o.round ? 0.6 : 0.85), o.round ? ROUND : POINTED, wall, density, 0.7);
  framedWindow(b, w * 0.17, w * 0.2, 0, h + w * 0.12, d / 2 + 0.04, 0);
  chimney(b, w * 0.25, h + w * 0.2, -d * 0.15, w * 0.6);
}

/** Domestic spire, used by the hanging village. */
export function church(b: Builder, density: number): void {
  const wall: RGB = [0.13, 0.12, 0.17];
  b.box(8, 9, 15, 0, 0, -6, wall, MAT.stone);
  gableRoof(b, 4, 9, -13.5, 1.5, 7, POINTED, wall, density);
  b.box(5, 17, 5, 0, 0, 3, wall, MAT.stone);
  for (let i = 0; i < 4; i++) {
    b.within(new THREE.Matrix4().makeRotationY((i * Math.PI) / 2).setPosition(0, 0, 3), () => {
      framedWindow(b, 1.4, 4, 0, 9.5, 2.52, density);
      if (i !== 2) framedWindow(b, 1.1, 2.6, 0, 4, 2.52, 0);
      b.garland([v3(-2.6, 16.8, 2.6), v3(0, 16.3, 2.7), v3(2.6, 16.8, 2.6)], { density: density * 1.6 });
      b.garland([v3(2.55, 0.5, 2.55), v3(2.55, 8, 2.55), v3(2.55, 17, 2.55)], { density });
    });
  }
  hatRoof(b, 3, 0, 17, 3, 17, 0, density);
}

export function pine(b: Builder, x: number, y: number, z: number, h: number, bulbs: number, colors: RGB[] = WARM): void {
  const tiers = 5;
  b.rod(v3(x, y - 0.2, z), v3(x, y + h * 0.25, z), h * 0.03, TIMBER, MAT.wood, 5);
  for (let i = 0; i < tiers; i++) {
    const t = i / tiers;
    const r = h * 0.3 * (1 - t * 0.85);
    const base = y + h * (0.12 + t * 0.72);
    const tall = h * 0.3 * (1 - t * 0.25);
    const spin = b.rnd() * 6;
    b.sheet(14, 2, (u, v) => {
      const a = -u * Math.PI * 2 + spin;
      const jag = 0.16 * Math.sin(u * Math.PI * 2 * 7);
      const rr = r * (1 - v) * (1 + jag * (1 - v));
      return [x + Math.cos(a) * rr, base + tall * v - jag * r * 0.5 * (1 - v), z + Math.sin(a) * rr];
    }, [0.012, 0.035, 0.04], MAT.fir);
  }
  for (let i = 0; i < bulbs; i++) {
    const t = (i + 0.5) / bulbs;
    const a = t * Math.PI * 14 + b.rnd() * 0.4;
    const r = h * 0.3 * (1 - t) * 1.02 + 0.08;
    b.bulb(v3(x + Math.cos(a) * r, y + h * (0.14 + t * 0.84), z + Math.sin(a) * r), b.pick(colors), 0.1 + h * 0.006);
  }
  if (bulbs > 0) b.bulb(v3(x, y + h * 1.12, z), [1, 0.7, 0.3], 0.3 + h * 0.05);
}

export function snowman(b: Builder, x: number, y: number, z: number, s: number, yaw: number): void {
  const m = new THREE.Matrix4().makeRotationY(yaw).scale(v3(s, s, s)).setPosition(x, y, z);
  b.within(m, () => {
    b.ball(0.62, 0, 0.5, 0, SNOW, MAT.snow, 26, 0.92);
    b.ball(0.44, 0, 1.27, 0.02, SNOW, MAT.snow, 22);
    b.ball(0.31, 0, 1.86, 0.04, SNOW, MAT.snow, 20);
    b.ball(0.74, 0, -0.04, 0, SNOW, MAT.snow, 16, 0.24);
    b.mesh(new THREE.TorusGeometry(0.36, 0.05, 5, 18).rotateX(Math.PI / 2).translate(0, 2.13, 0.04), SNOW, MAT.snow);
    for (let k = -2; k <= 2; k++) b.ball(0.022, k * 0.05, 1.755 + 0.012 * k * k, 0.335 - 0.006 * k * k, [0.005, 0.005, 0.008], MAT.wood, 5);
    for (const e of [-1, 1]) {
      b.ball(0.045, e * 0.17, 1.83, 0.285, [0.6, 0.16, 0.16], MAT.plaster, 6, 0.8);
      b.mesh(new THREE.ConeGeometry(0.045, 0.16, 4).rotateZ(e * 1.2).translate(0.12 + e * 0.07, 2.17, 0.31), [0.02, 0.16, 0.06], MAT.plaster);
    }
    b.ball(0.035, 0.12, 2.17, 0.33, [0.7, 0.02, 0.02], MAT.chrome, 6);
    b.mesh(new THREE.TorusGeometry(0.29, 0.085, 6, 16).rotateX(Math.PI / 2).translate(0, 1.6, 0.03), [0.35, 0.02, 0.02], MAT.plaster);
    b.box(0.15, 0.5, 0.05, 0.14, 1.1, 0.42, [0.35, 0.02, 0.02], MAT.plaster, 3);
    b.mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.05, 16).translate(0, 2.08, 0.04), TIMBER, MAT.wood);
    b.mesh(new THREE.CylinderGeometry(0.26, 0.24, 0.42, 16).translate(0, 2.3, 0.04), TIMBER, MAT.wood);
    b.mesh(new THREE.CylinderGeometry(0.263, 0.25, 0.09, 16).translate(0, 2.14, 0.04), [0.4, 0.02, 0.02], MAT.plaster);
    b.mesh(new THREE.ConeGeometry(0.055, 0.36, 7).rotateX(Math.PI / 2).translate(0, 1.84, 0.48), [0.9, 0.25, 0.03], MAT.plaster);
    for (const e of [-0.11, 0.11]) b.ball(0.035, e, 1.94, 0.32, [0.005, 0.005, 0.008], MAT.wood, 6);
    for (const q of [1.12, 1.28, 1.44]) b.ball(0.04, 0, q, 0.46, [0.005, 0.005, 0.008], MAT.wood, 6);
    for (const e of [-1, 1]) {
      b.rod(v3(e * 0.35, 1.36, 0), v3(e * 0.98, 1.72, 0.12), 0.026, TIMBER, MAT.wood);
      b.rod(v3(e * 0.8, 1.62, 0.09), v3(e * 0.95, 1.52, 0.2), 0.018, TIMBER, MAT.wood);
    }
  });
}

/** Snowy rock with a pointed, icicle-hung underside. */
export function floatingRock(b: Builder, r: number, depth: number): void {
  const seed = b.rnd() * 50;
  const edge = (u: number) => r * (0.88 + 0.28 * noise2(Math.cos(u * Math.PI * 2) * 2 + seed, Math.sin(u * Math.PI * 2) * 2 + 9));
  b.sheet(44, 14, (u, v) => {
    const a = -u * Math.PI * 2;
    const rr = edge(u % 1) * (1 - v) ** 0.7;
    const rough = 1 + 0.3 * (noise2(Math.cos(a) * 4 + seed, v * 7 + Math.sin(a) * 4) - 0.5) * Math.sin(v * Math.PI);
    return [Math.cos(a) * rr * rough, -v * depth * (0.9 + 0.2 * rough), -Math.sin(a) * rr * rough];
  }, [0.13, 0.13, 0.2], MAT.stone);
  b.sheet(44, 8, (u, v) => {
    const a = -u * Math.PI * 2;
    const rr = edge(u % 1) * 1.1 * (1 - v);
    return [Math.cos(a) * rr, 0.45 * (1 - (1 - v) ** 6) - 0.75 * (1 - v) ** 12 + 0.12 * noise2(Math.cos(a) * rr + seed, Math.sin(a) * rr), Math.sin(a) * rr];
  }, SNOW, MAT.snow);
  for (let i = 0; i < 16; i++) {
    const u = b.rnd();
    const a = u * Math.PI * 2;
    const rr = edge(u) * (0.75 + 0.2 * b.rnd());
    const len = 0.6 + b.rnd() * 1.6;
    b.mesh(new THREE.ConeGeometry(0.12, len, 5).rotateX(Math.PI).translate(Math.cos(a) * rr, -0.3 - len / 2, -Math.sin(a) * rr), [0.3, 0.5, 0.8], MAT.ice);
  }
  // Clusters of ice crystals grow out of the underside.
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 + b.rnd();
    const down = 0.12 + b.rnd() * 0.4;
    const out = r * 0.78 * (1 - down) ** 0.7;
    for (let k = 0; k < 4; k++) {
      const long = r * (k === 0 ? 0.5 : 0.24 + b.rnd() * 0.14);
      b.mesh(new THREE.ConeGeometry(long * 0.17, long, 5).translate(0, long / 2, 0).rotateZ(-2.35 + (k - 1.5) * 0.28).rotateY(a + (k % 2 ? 0.14 : -0.1) * k).translate(Math.cos(a) * out, -down * depth, -Math.sin(a) * out), [0.3, 0.6, 1], MAT.ice);
    }
  }
  const rim: THREE.Vector3[] = [];
  for (let i = 0; i <= 30; i++) { const u = i / 30; const a = u * Math.PI * 2; rim.push(v3(Math.cos(a) * edge(u % 1) * 1.02, 0.02, -Math.sin(a) * edge(u % 1) * 1.02)); }
  b.garland(rim, { density: 3.2, leafy: false, colors: [...WARM, ICY[1]] });
}
