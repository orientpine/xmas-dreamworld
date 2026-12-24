import * as THREE from "three";
import { type Builder, BULB, ICY, MAT, PARTY, type RGB, v3, WARM } from "./builder";
import { pine } from "./buildings";
import { noise2 } from "./noise";

/**
 * A winter castle of round towers. Local space: gate facing +z, courtyard at y = 0, about 45 wide and 66 tall.
 * `castle` is the full model; `castleOutline` keeps only its towers and walls, for the horizon.
 */
const SNOW: RGB = [0.62, 0.72, 0.95];
const PEARL: RGB = [0.36, 0.35, 0.47];
const TRIM: RGB = [0.52, 0.5, 0.62];
const SLATE: RGB = [0.3, 0.035, 0.07];
const ROCK: RGB = [0.1, 0.105, 0.17];
const TIMBER: RGB = [0.09, 0.035, 0.025];
const GOLD: RGB = [0.95, 0.52, 0.12];
const LAMP: RGB = [1, 0.45, 0.13];
const FROST: RGB = [0.35, 0.5, 0.8];
const FAR_SNOW: RGB = [0.5, 0.6, 0.88];
const FAR_STONE: RGB = [0.13, 0.14, 0.23];

interface Tower {
  x: number;
  z: number;
  r: number;
  h: number;
  roof: number;
  /** Foot above the courtyard; such a turret grows out of its neighbour on a pointed corbel. */
  y?: number;
  /** A battlement walk with a narrower lantern room above it. */
  crown?: boolean;
  flag?: RGB;
}

const TOWERS: Tower[] = [
  { x: 1.5, z: -3, r: 4, h: 36, roof: 19, crown: true },
  { x: -6.8, z: -5, r: 2.9, h: 29, roof: 14, crown: true },
  { x: 9, z: -5, r: 2.6, h: 23.5, roof: 13, flag: [0.5, 0.03, 0.05] },
  { x: -15.5, z: -2, r: 2.6, h: 20, roof: 12, crown: true, flag: [0.5, 0.03, 0.05] },
  { x: 15, z: -1.5, r: 2.3, h: 15, roof: 11 },
  { x: -4.2, z: 4, r: 1.7, h: 20, roof: 9.5 },
  { x: 6.6, z: 3.6, r: 1.6, h: 16.5, roof: 9 },
  { x: 5.8, z: -0.8, r: 1.25, h: 8.5, roof: 7, y: 24 },
  { x: -9.9, z: -3.6, r: 1.05, h: 6.5, roof: 5.8, y: 18 },
  { x: -19.5, z: 5, r: 2, h: 10.5, roof: 8 },
  { x: 19, z: 6, r: 2.3, h: 9, roof: 8.5, crown: true, flag: [0.7, 0.36, 0.06] },
  { x: 2.6, z: -11.5, r: 2.2, h: 18, roof: 11 },
  { x: -10, z: -12, r: 1.9, h: 12.5, roof: 9 },
  { x: 11.5, z: -12, r: 2, h: 13.5, roof: 9.5 },
  { x: -3.7, z: 12.5, r: 1.65, h: 9.5, roof: 7.5, flag: [0.7, 0.36, 0.06] },
  { x: 3.7, z: 12.5, r: 1.65, h: 9.5, roof: 7.5, flag: [0.7, 0.36, 0.06] },
];
/** Corner towers joined by the outer wall, in order; the gap between the last and the first is the gate. */
const WALL = [15, 10, 13, 11, 12, 9, 14];

/** Where the roof starts, and how wide its eaves are. */
const lantern = (t: Tower) => (t.crown ? { r: t.r * 0.8, eave: t.r * 1.16, y: (t.y ?? 0) + t.h + t.r * 1.15 } : { r: t.r * 0.94, eave: t.r * 1.42, y: (t.y ?? 0) + t.h });
/** Witch-bell outline: 1 at the eaves, 0 at the tip. */
const bell = (t: number) => 0.76 * (1 - t) + 0.24 * (1 - t) ** 5;

function turned(b: Builder, x: number, z: number, outline: [number, number][], sides: number, color: RGB, mat: number, haze = 0): void {
  b.mesh(new THREE.LatheGeometry(outline.map(([r, y]) => new THREE.Vector2(r, y)), sides).translate(x, 0, z), color, mat, haze);
}

const ring = (n: number, body: (a: number) => void) => {
  for (let i = 0; i < n; i++) body((i / n) * Math.PI * 2);
};

/** Pointed-arch opening on the +z side of the current frame, lit from within. */
function archWindow(b: Builder, w: number, h: number, y: number, z: number, glow: number): void {
  const pane = (grow: number, out: number, color: RGB, mat: number) => {
    const top = (s: number) => h + grow * 1.4 - w * 0.75 * Math.abs(s) ** 1.7;
    b.sheet(6, 1, (u, v) => { const s = u * 2 - 1; return [s * (w / 2 + grow), y - grow + (top(s) + grow) * v, z + out]; }, color, mat, glow);
  };
  pane(0, 0.14, [b.rnd(), b.rnd(), b.rnd()], MAT.window);
  b.fine(() => {
    pane(w * 0.2, 0.07, TRIM, MAT.plaster);
    b.box(w * 1.6, 0.16, 0.4, 0, y - 0.3, z + 0.14, SNOW, MAT.snow, 3);
  });
  b.light(v3(0, y + h * 0.4, z + 0.9), LAMP, w * 1.1);
}

/** Runs `body` with +z pointing outwards from the axis at angle `a` around (x, z). */
const facing = (b: Builder, x: number, z: number, a: number, body: () => void) =>
  b.within(new THREE.Matrix4().makeRotationY(a).setPosition(x, 0, z), body);

function merlons(b: Builder, n: number, at: (i: number) => [x: number, z: number, yaw: number], y: number): void {
  b.fine(() => {
    for (let i = 0; i < n; i++) {
      const [x, z, yaw] = at(i);
      facing(b, x, z, yaw, () => {
        b.box(0.62, 0.85, 0.42, 0, y, 0, PEARL, MAT.stone, 3);
        b.box(0.74, 0.2, 0.54, 0, y + 0.85, 0, SNOW, MAT.snow, 3);
      });
    }
  });
}

function icicles(b: Builder, n: number, at: (i: number) => THREE.Vector3, size = 1): void {
  b.fine(() => {
    for (let i = 0; i < n; i++) {
      const p = at(i);
      const long = (0.35 + b.rnd() ** 2 * 1.3) * size;
      b.mesh(new THREE.ConeGeometry(0.09 * size, long, 4, 1, true).rotateX(Math.PI).translate(p.x, p.y - long / 2, p.z), FROST, MAT.ice);
    }
  });
}

/** Steep slate cone under a torn blanket of snow, with a gilded tip. */
function coneRoof(b: Builder, t: Tower): void {
  const { r, eave, y } = lantern(t);
  const on = (k: number, a: number, out: number): [number, number, number] => [t.x + Math.sin(a) * (eave * bell(k) + out), y + t.roof * k, t.z + Math.cos(a) * (eave * bell(k) + out)];
  const steps = [0, 0.05, 0.12, 0.22, 0.36, 0.54, 0.76, 1];
  turned(b, t.x, t.z, [[r * 0.9, y - 0.1], ...steps.map((k): [number, number] => [eave * bell(k), y + t.roof * k])], 18, SLATE, MAT.stone);
  // Bare slate shows in ragged tongues between the snowed-up eaves and the cap.
  const seed = b.rnd() * 40;
  b.sheet(24, 6, (u, v) => {
    const a = u * Math.PI * 2;
    const tear = 0.13 + 0.42 * noise2(Math.sin(a) * 2.6 + seed, Math.cos(a) * 2.6 + seed) ** 1.5;
    const k = tear + (0.985 - tear) * v;
    return on(k, a, 0.05 + 0.12 * Math.min(1, v * 5) * (1 - v));
  }, SNOW, MAT.snow);
  turned(b, t.x, t.z, [[eave * 0.93, y - 0.14], [eave + 0.16, y - 0.04], [eave + 0.12, y + 0.24], [eave * bell(0.07) + 0.02, y + t.roof * 0.07 + 0.05]], 18, SNOW, MAT.snow);

  const tip = y + t.roof;
  const s = 0.5 + t.r * 0.18;
  turned(b, t.x, t.z, [[0.1 * s, tip - 1.1 * s], [0.34 * s, tip - 0.7 * s], [0.1 * s, tip - 0.3 * s], [0.42 * s, tip + 0.15 * s], [0.12 * s, tip + 0.6 * s], [0, tip + 2.6 * s]], 8, GOLD, MAT.chrome);
  b.bulb(v3(t.x, tip + 2.7 * s, t.z), [1, 0.62, 0.25], 0.55 + t.r * 0.16, BULB.far, 0.5, 0);
  if (t.flag) {
    const pole = tip + 2.4 * s;
    b.rod(v3(t.x, tip, t.z), v3(t.x, pole + 2.6, t.z), 0.07, GOLD, MAT.chrome);
    b.sheet(8, 2, (u, v) => [t.x + u * 3.6, pole + 2.5 - 1.7 * (v * (1 - u * 0.8) + u * 0.4) + 0.2 * Math.sin(u * 7), t.z + 0.42 * Math.sin(u * 6 + t.x) * u], t.flag, MAT.plaster);
  }

  const n = Math.round(eave * 8);
  icicles(b, n, (i) => { const a = ((i + b.rnd() * 0.5) / n) * Math.PI * 2; return v3(t.x + Math.sin(a) * (eave + 0.08), y - 0.02, t.z + Math.cos(a) * (eave + 0.08)); });
  ring(Math.round(eave * 6), (a) => b.bulb(v3(t.x + Math.sin(a) * (eave + 0.2), y + 0.02, t.z + Math.cos(a) * (eave + 0.2)), b.pick(WARM), 0.2, BULB.twinkle, b.rnd(), 0.6));
}

function tower(b: Builder, t: Tower, strung: boolean): void {
  const y = t.y ?? 0;
  const top = y + t.h;
  const girth = (h: number) => t.r * (1 - 0.08 * ((h - y) / t.h));
  const foot: [number, number][] = t.y === undefined ? [[t.r * 1.22, y - 1], [t.r * 1.18, y + 0.7], [t.r * 1.02, y + 1.8]] : [[0.05, y - t.r * 3.2], [t.r * 0.45, y - t.r * 1.9], [t.r * 0.8, y - t.r * 0.8], [t.r * 1.12, y], [t.r, y + 0.35]];
  const rows = Math.max(2, Math.round(t.h / 3.2));
  for (let i = 1; i < rows; i++) { const h = y + 1.8 + (t.h - 1.8 - t.r * 0.9) * (i / rows); foot.push([girth(h), h]); }
  const room = lantern(t);
  if (t.crown) {
    const walk = t.r * 1.24;
    turned(b, t.x, t.z, [...foot, [girth(top), top - t.r * 0.8], [walk, top - 0.3], [walk, top + 0.25]], 20, PEARL, MAT.stone);
    turned(b, t.x, t.z, [[walk + 0.05, top + 0.2], [walk - 0.2, top + 0.42], [room.r, top + 0.46]], 20, SNOW, MAT.snow);
    turned(b, t.x, t.z, [[room.r, top], [room.r, top + t.r * 0.6], [room.r, room.y]], 16, PEARL, MAT.stone);
    const n = Math.round(walk * 4.4);
    merlons(b, n, (i) => { const a = (i / n) * Math.PI * 2; return [t.x + Math.sin(a) * (walk - 0.22), t.z + Math.cos(a) * (walk - 0.22), a]; }, top + 0.25);
    ring(Math.round(walk * 5), (a) => b.bulb(v3(t.x + Math.sin(a) * (walk + 0.12), top - 0.25, t.z + Math.cos(a) * (walk + 0.12)), b.pick(WARM), 0.22, BULB.twinkle, b.rnd(), 0.8));
    ring(8, (a) => facing(b, t.x, t.z, a, () => archWindow(b, t.r * 0.32, t.r * 0.62, top + t.r * 0.3, room.r, 2.2)));
  } else {
    turned(b, t.x, t.z, [...foot, [girth(top), top - t.r * 0.7], [t.r * 1.14, top - t.r * 0.2], [room.r, top + 0.1]], 18, PEARL, MAT.stone);
  }
  // Stone belts with a lip of snow.
  for (let h = y + 6; h < top - t.r * 2; h += 7.5) turned(b, t.x, t.z, [[girth(h), h - 0.4], [girth(h) + 0.24, h - 0.1], [girth(h) + 0.2, h + 0.12], [girth(h), h + 0.3]], 18, SNOW, MAT.snow);

  // Windows climb the shaft like a stair.
  const w = 0.42 + t.r * 0.16;
  const around = t.r > 2.4 ? 5 : t.r > 1.4 ? 4 : 3;
  let level = 0;
  for (let h = y + (t.y === undefined ? 3 : 1.6); h < top - t.r * 0.9 - w * 2; h += 3.75) {
    ring(around, (a) => facing(b, t.x, t.z, a + level * 0.42, () => archWindow(b, w, w * 2.1, h, girth(h) * 0.985, 1.3 + b.rnd() * 1.1)));
    level++;
  }

  coneRoof(b, t);
  if (strung) {
    const turns = t.h / 4.6;
    const n = Math.round(t.h * t.r * 1.75);
    for (let i = 0; i < n; i++) {
      const k = i / n;
      const h = y + 1 + (t.h - 1.6 - t.r * 0.6) * k;
      const a = k * turns * Math.PI * 2 + t.x;
      b.bulb(v3(t.x + Math.sin(a) * (girth(h) + 0.16), h, t.z + Math.cos(a) * (girth(h) + 0.16)), b.pick(WARM), 0.19, BULB.chase, k, 0.7);
    }
  }
  // Floodlights at the foot and beneath the battlements.
  for (let h = y + 2; h < top; h += 6) ring(4, (a) => b.light(v3(t.x + Math.sin(a) * (t.r + 1.5), h, t.z + Math.cos(a) * (t.r + 1.5)), LAMP, h < y + 3 ? 15 : 5));
}

/** Gabled hall facing +z with a stained-glass rose. */
function hall(b: Builder, x: number, z: number, w: number, d: number, h: number, rise: number, rose: number): void {
  b.within(new THREE.Matrix4().setPosition(x, 0, z), () => {
    b.box(w, h + 1, d, 0, -1, 0, PEARL, MAT.stone, 2);
    const slope = (s: number) => h + rise * (1 - Math.abs(s)) ** 1.12;
    b.sheet(12, 4, (u, v) => { const s = u * 2 - 1; return [s * (w / 2 + 0.55), slope(s) - 0.2 + 0.35 * (1 - s ** 8), (0.5 - v) * (d + 1.1)]; }, SNOW, MAT.snow);
    for (const e of [-1, 1]) {
      b.sheet(8, 3, (u, v) => { const s = (u * 2 - 1) * e; return [(s * w) / 2, h + (slope(s) - h) * v - 0.05, (e * d) / 2]; }, PEARL, MAT.stone);
      b.within(new THREE.Matrix4().makeRotationY(e < 0 ? Math.PI : 0), () => {
        const n = Math.max(2, Math.round(w / 2.2));
        for (let i = 0; i < n; i++) b.within((v) => { v.x += ((i + 0.5) / n - 0.5) * w * 0.86; }, () => archWindow(b, 0.95, h * 0.46, h * 0.3, d / 2, 2));
        const glass: RGB[] = [[0.3, 0.085, 0.01], [0.22, 0.012, 0.03], [0.02, 0.05, 0.2], [0.3, 0.085, 0.01]];
        for (let i = 0; i < 12; i++) b.sheet(2, 1, (u, v) => { const a = ((i + 0.08 + u * 0.84) / 12) * Math.PI * 2; const r = rose * (0.3 + 0.7 * v); return [Math.cos(a) * r, h + rise * 0.3 - Math.sin(a) * r, d / 2 + 0.12]; }, glass[i % 4], MAT.glow);
        b.mesh(new THREE.TorusGeometry(rose * 1.12, 0.14, 5, 24).translate(0, h + rise * 0.3, d / 2 + 0.1), TRIM, MAT.plaster);
        const verge = Array.from({ length: 13 }, (_, i) => { const s = i / 6 - 1; return v3(s * (w / 2 + 0.55), slope(s), d / 2 + 0.6); });
        b.garland(verge, { density: 4.5, size: 0.2, spread: 0.1, leafy: false });
      });
      b.within(new THREE.Matrix4().makeRotationY((e * Math.PI) / 2), () => {
        const n = Math.max(2, Math.round(d / 2.6));
        for (let i = 0; i < n; i++) b.within((v) => { v.x += ((i + 0.5) / n - 0.5) * d * 0.9; }, () => archWindow(b, 0.9, h * 0.4, h * 0.34, w / 2, 1.8));
      });
      const eaves = Math.round(d * 1.8);
      icicles(b, eaves, (i) => v3(e * (w / 2 + 0.52), h - 0.2, (i / eaves - 0.5) * d));
      b.light(v3((e * w) / 3, 1.5, d / 2 + 2), LAMP, 9);
    }
  });
}

/** Battlemented wall between two points, bulbs looped along its outer face. */
function rampart(b: Builder, from: Tower, to: Tower, h: number): void {
  const dx = to.x - from.x;
  const dz = to.z - from.z;
  const long = Math.hypot(dx, dz);
  // Local x runs along the wall and +z points out of the castle.
  const yaw = Math.atan2(-dz, dx);
  b.within(new THREE.Matrix4().makeRotationY(yaw).setPosition((from.x + to.x) / 2, 0, (from.z + to.z) / 2), () => {
    b.box(long, h + 1, 1.3, 0, -1, 0, PEARL, MAT.stone, 2);
    b.box(long, 0.28, 1.6, 0, h, 0, SNOW, MAT.snow, 2.5);
    const n = Math.round(long / 1.25);
    merlons(b, n, (i) => [((i + 0.5) / n - 0.5) * long, 0.5, 0], h + 0.2);
    const loops = Math.max(2, Math.round((long - 3) / 2.6));
    const sag = Array.from({ length: loops * 6 + 1 }, (_, i) => v3((i / (loops * 6) - 0.5) * (long - 2.4), h - 0.25 - 0.75 * Math.abs(Math.sin((i / 6) * Math.PI)), 0.85));
    b.garland(sag, { density: 3, size: 0.18, spread: 0.05, leafy: false, colors: [...WARM, ...WARM, PARTY[0], PARTY[1]] });
    for (let i = 0; i < loops; i++) {
      const x = ((i + 0.5) / loops - 0.5) * (long - 3);
      if (i % 2 === 0) b.within((v) => { v.x += x; }, () => archWindow(b, 0.6, 1.7, h * 0.36, 0.65, 1.5));
      b.light(v3(x, 0.8, 2), LAMP, 6);
    }
  });
}

function gate(b: Builder): void {
  const z = 12.5;
  const arch = (w: number, h: number, out: number, color: RGB, mat: number, y = 0) =>
    b.sheet(12, 1, (u, v) => { const s = u * 2 - 1; return [s * w, y + (h - w * 1.1 * Math.abs(s) ** 2.2 - y) * v, z + out]; }, color, mat);
  b.box(5.6, 9, 2.2, 0, -1, z, PEARL, MAT.stone, 1.5);
  b.box(6, 0.3, 2.6, 0, 8, z, SNOW, MAT.snow, 2);
  merlons(b, 5, (i) => [(i - 2) * 1.05, z + 0.95, 0], 8.2);
  arch(1.95, 5.9, 1.16, TRIM, MAT.plaster);
  arch(1.6, 5.4, 1.24, [0.2, 0.06, 0.01], MAT.glow);
  // Doors stand open on the lit courtyard.
  for (const s of [-1, 1]) b.sheet(2, 3, (u, v) => [s * (1.6 + 0.35 * u), (4.1 - 0.5 * u) * v, z + 1.25 + 1.5 * u], TIMBER, MAT.wood);
  b.garland(Array.from({ length: 15 }, (_, i) => { const a = (i / 14) * Math.PI; return v3(-Math.cos(a) * 2.1, i % 14 === 0 ? 0.2 : 3.4 + Math.sin(a) * 2.8, z + 1.35); }), { density: 6, size: 0.22, spread: 0.18 });
  b.garland(Array.from({ length: 13 }, (_, i) => { const a = (i / 12) * Math.PI * 2; return v3(Math.cos(a) * 0.65, 7 + Math.sin(a) * 0.65, z + 1.3); }), { density: 9, size: 0.17, spread: 0.16, colors: [...PARTY, WARM[3]] });
  b.light(v3(0, 2.5, z + 3), LAMP, 22);
}

/** Half-round balcony on the great tower, above the hall. */
function balcony(b: Builder): void {
  const t = TOWERS[0];
  const y = 24.5;
  facing(b, t.x, t.z, 0, () => {
    const z = t.r * 0.94;
    turned(b, 0, z, [[0.1, y - 3], [0.9, y - 1.9], [2.3, y - 0.5], [2.5, y - 0.3], [2.5, y]], 20, TRIM, MAT.stone);
    turned(b, 0, z, [[2.6, y - 0.05], [2.4, y + 0.14], [0, y + 0.16]], 20, SNOW, MAT.snow);
    archWindow(b, 1.7, 3.3, y + 0.15, z, 2.6);
    const rail = Array.from({ length: 17 }, (_, i) => { const a = (i / 16 - 0.5) * Math.PI; return v3(Math.sin(a) * 2.35, y + 1.1, z + Math.cos(a) * 2.35); });
    b.tube(rail, 0.09, SNOW, MAT.snow, 5, 20);
    b.fine(() => rail.forEach((p) => b.rod(v3(p.x, y, p.z), p, 0.06, TRIM, MAT.plaster)));
    b.garland(rail, { density: 5, size: 0.2, spread: 0.06, leafy: false });
    b.light(v3(0, y + 1.5, z + 2), LAMP, 10);
  });
}

/** Covered-in-snow footbridge between two towers, on a single high arch. */
function skyBridge(b: Builder, from: Tower, to: Tower, y: number): void {
  const long = Math.hypot(to.x - from.x, to.z - from.z);
  b.within(new THREE.Matrix4().makeRotationY(Math.atan2(from.z - to.z, to.x - from.x)).setPosition((from.x + to.x) / 2, y, (from.z + to.z) / 2), () => {
    const under = (u: number) => -0.7 - 2.6 * Math.abs(u * 2 - 1) ** 2.4;
    for (const s of [-1, 1]) {
      b.sheet(12, 1, (u, v) => [(u - 0.5) * long * s, under(u) * (1 - v) + 0.8 * v, s * 0.9], PEARL, MAT.stone);
      b.garland([v3(-long / 2, 0.6, s * 1.02), v3(0, 0.3, s * 1.02), v3(long / 2, 0.6, s * 1.02)], { density: 4, size: 0.18, spread: 0.05, leafy: false });
    }
    b.sheet(12, 1, (u, v) => [(u - 0.5) * long, under(u), (v - 0.5) * 1.8], PEARL, MAT.stone);
    b.box(long, 0.3, 2.1, 0, 0.75, 0, SNOW, MAT.snow, 2);
    icicles(b, 14, (i) => v3((i / 13 - 0.5) * long * 0.7, under(0.15 + (i / 13) * 0.7), i % 2 ? 0.85 : -0.85));
  });
}

/** Arched causeway that descends from the gate to the slope below. */
function causeway(b: Builder): void {
  const from = 13.6;
  const long = 23;
  const half = 1.7;
  const deck = (u: number) => -9.5 * u * u * (3 - 2 * u) * 0.95;
  const under = (u: number) => deck(u) - 0.8 - 9 * (1 - Math.abs(Math.sin(u * Math.PI * 4)) ** 0.55);
  const zAt = (u: number) => from + long * u;
  for (const s of [-1, 1]) {
    b.sheet(48, 1, (u, v) => { const k = s > 0 ? 1 - u : u; return [s * half, under(k) * (1 - v) + (deck(k) + 0.75) * v, zAt(k)]; }, PEARL, MAT.stone);
    const rail = Array.from({ length: 13 }, (_, i) => v3(s * half, deck(i / 12) + 0.85, zAt(i / 12)));
    b.tube(rail, 0.24, SNOW, MAT.snow, 6, 26);
    b.garland(rail.map((p) => p.clone().setX(s * (half + 0.28))), { density: 3.4, size: 0.2, spread: 0.06, leafy: false, kind: BULB.chase });
    for (let i = 1; i <= 4; i++) {
      const u = i / 4;
      const p = v3(s * half, deck(u) + 0.9, zAt(u));
      b.rod(p, p.clone().add(v3(0, 1.9, 0)), 0.08, TIMBER, MAT.wood);
      b.bulb(p.clone().add(v3(0, 2.1, 0)), LAMP, 0.85, BULB.twinkle, 0.5, 5);
    }
  }
  b.sheet(48, 1, (u, v) => [(v - 0.5) * 2 * half, under(u), zAt(u)], PEARL, MAT.stone);
  b.sheet(24, 2, (u, v) => [(0.5 - v) * 2 * half, deck(u) + 0.1, zAt(u)], SNOW, MAT.snow);
}

/** Crag under the castle: `depth` metres of rock below the courtyard, spreading by `flare` towards its foot. */
function crag(b: Builder, depth: number, flare: number, sides: number, rows: number, color: RGB, mat: number, haze = 0): void {
  b.sheet(sides, rows, (u, v) => {
    const [x, z] = cragEdge(-u * Math.PI * 2);
    const down = 1 - v;
    const jut = 1 + flare * down + 0.3 * (noise2(x * 0.32 + 30, z * 0.32 + down * 7) - 0.5) * Math.min(1, down * 4);
    return [x * jut, -depth * down, z * jut];
  }, color, mat, haze);
}

const cragEdge = (a: number): [number, number] => {
  const r = 1 + 0.16 * (noise2(Math.cos(a) * 3 + 9, Math.sin(a) * 3 + 9) - 0.5);
  return [Math.cos(a) * 24 * r, Math.sin(a) * 18.5 * r];
};

/** Snow over the courtyard, folded down past the rim of the crag. */
function courtyard(b: Builder, sides: number, color: RGB, mat: number, haze = 0): void {
  const folds = [[1.02, -1.3], [1.06, -0.5], [1.02, 0.12], [0.94, 0.2], [0, 0.1]];
  b.sheet(sides, folds.length - 1, (u, v) => {
    const [x, z] = cragEdge(-u * Math.PI * 2);
    const [r, y] = folds[Math.round(v * (folds.length - 1))];
    return [x * r, y < 0 ? y * (0.5 + 1.3 * noise2(x * 0.5 + 60, z * 0.5 + 60)) : y, z * r];
  }, color, mat, haze);
}

/** The whole castle, with everything that is worth seeing on the way past. */
export function castle(b: Builder): void {
  crag(b, 13, 0.24, 64, 9, ROCK, MAT.plaster);
  courtyard(b, 64, SNOW, MAT.snow);
  icicles(b, 130, (i) => { const [x, z] = cragEdge(((i + b.rnd()) / 130) * Math.PI * 2); return v3(x * 1.045, -0.6, z * 1.045); }, 2.2);
  TOWERS.forEach((t, i) => tower(b, t, i < 7 || i > 13));
  WALL.slice(1).forEach((to, i) => rampart(b, TOWERS[WALL[i]], TOWERS[to], 5.4));
  hall(b, 1.2, 2.4, 8, 9, 12, 8.5, 1.55);
  hall(b, -10, 0.5, 6.4, 8, 8.5, 6.5, 1.1);
  hall(b, 11.2, -1.5, 5.6, 7.5, 7.5, 6, 1);
  gate(b);
  balcony(b);
  skyBridge(b, TOWERS[3], TOWERS[1], 14.5);
  causeway(b);
  for (const [x, z, h] of [[-9.5, 8, 6.5], [9.8, 7.6, 5.4], [-14, 4.8, 4.4], [14.6, 5, 4.6]]) pine(b, x, 0, z, h, 90, h > 5 ? PARTY : WARM);
  // Faint golden air around the walls.
  for (const [x, y, z, size] of [[1, 5, 9, 7], [-13, 4, 7, 5], [13, 4, 7, 5], [1, 26, 3, 6], [-7, 20, -1, 5]]) b.bulb(v3(x, y, z), [0.11, 0.045, 0.012], size, BULB.far, 0.5, 0);
}

function outlineTower(b: Builder, t: Tower, sides: number, haze: number): void {
  const y = t.y ?? 0;
  const { eave } = lantern(t);
  const roofY = lantern(t).y;
  turned(b, t.x, t.z, [[t.y === undefined ? t.r * 1.15 : 0.1, y - 2], [t.r * 0.93, roofY]], sides, FAR_STONE, MAT.far, haze);
  turned(b, t.x, t.z, [[t.r * 0.9, roofY - 0.1], [eave, roofY], [eave * bell(0.22), roofY + t.roof * 0.22], [0, roofY + t.roof * 1.06]], sides, FAR_SNOW, MAT.far, haze);
}

/** The same castle seen from hundreds of metres away: shapes and a few lights. */
export function castleOutline(b: Builder, s: number, haze: number): void {
  crag(b, 26, 1.1, 18, 3, FAR_SNOW, MAT.far, haze);
  courtyard(b, 18, FAR_SNOW, MAT.far, haze);
  for (const t of TOWERS) {
    outlineTower(b, t, 9, haze);
    const y = t.y ?? 0;
    b.bulb(v3(t.x, lantern(t).y + t.roof * 1.1, t.z), [1, 0.6, 0.24], 0.3 * t.r * s + 0.5 * s, BULB.far, 0.5, 0);
    for (let h = y + 3; h < y + t.h - 1; h += 5) b.bulb(v3(t.x + (b.rnd() - 0.5) * t.r, h, t.z + t.r + 0.4), b.pick(WARM), 0.8 * s, BULB.far, b.rnd(), 0);
  }
  WALL.slice(1).forEach((to, i) => {
    const p = TOWERS[WALL[i]];
    const q = TOWERS[to];
    b.sheet(1, 1, (u, v) => [p.x + (q.x - p.x) * u, 5.5 * v, p.z + (q.z - p.z) * u], FAR_STONE, MAT.far, haze);
    if (q.z > 0 || p.z > 0) for (let k = 1; k < 5; k++) b.bulb(v3(p.x + ((q.x - p.x) * k) / 5, 4.8, p.z + ((q.z - p.z) * k) / 5 + 0.9), b.pick(WARM), 0.55 * s, BULB.far, b.rnd(), 0);
  });
  b.mesh(new THREE.BoxGeometry(8, 12, 9).translate(1.2, 6, 2.4), FAR_STONE, MAT.far, haze);
  b.mesh(new THREE.ConeGeometry(6.2, 8.5, 4).rotateY(Math.PI / 4).translate(1.2, 16.2, 2.4), FAR_SNOW, MAT.far, haze);
}

/** A handful of slim towers for the small drifting islands. */
export function keepOutline(b: Builder, s: number, haze: number): void {
  const spin = b.rnd() * 6;
  for (let k = 0; k < 6; k++) {
    const a = spin + k * 1.26;
    const r = k === 0 ? 0 : 4.2 + b.rnd() * 2;
    const t: Tower = { x: Math.cos(a) * r, z: Math.sin(a) * r, r: k === 0 ? 1.9 : 0.95 + b.rnd() * 0.5, h: k === 0 ? 11 : 3.5 + b.rnd() * 5, roof: k === 0 ? 8.5 : 4 + b.rnd() * 2.5, y: 1.2 };
    outlineTower(b, { ...t, y: undefined, h: t.h + 1.2 }, 8, haze);
    b.bulb(v3(t.x, t.h + 1.2 + t.roof * 1.1, t.z), [1, 0.6, 0.24], 0.7 * s, BULB.far, 0.5, 0);
    for (const e of [-1, 1]) {
      b.bulb(v3(t.x + e * (t.r + 0.2), 1.2 + t.h * 0.6, t.z), b.pick(WARM), 0.7 * s, BULB.far, b.rnd(), 0);
      b.bulb(v3(t.x, 1.2 + t.h * 0.35, t.z + e * (t.r + 0.2)), b.pick(k % 3 ? WARM : ICY), 0.7 * s, BULB.far, b.rnd(), 0);
    }
  }
}
