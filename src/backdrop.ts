import * as THREE from "three";
import { type Builder, BULB, ICY, MAT, PARTY, type RGB, v3, WARM } from "./builder";
import { terrainHeight } from "./layout";
import { lerp, noise2, smoothstep } from "./noise";

/**
 * Everything beyond the walkable world: silhouettes and distant lights.
 * These surfaces skip the scene fog; each carries its own fixed haze (0 near, 1 lost in the sky).
 */
const SNOW: RGB = [0.5, 0.6, 0.88];
const STONE: RGB = [0.11, 0.12, 0.2];

interface Range { away: number; height: number; haze: number; seed: number; lamps: number }
const RANGES: Range[] = [
  { away: 175, height: 62, haze: 0.2, seed: 4, lamps: 1500 },
  { away: 285, height: 112, haze: 0.45, seed: 21, lamps: 1000 },
  { away: 420, height: 170, haze: 0.68, seed: 47, lamps: 420 },
];

/** 1 towards the open snowfield, where the horizon stays low and far for the golden sun. */
const openness = (a: number) => smoothstep(0, 0.45, Math.cos(a)) * smoothstep(0.2, -0.15, Math.sin(a)) * smoothstep(-1, -0.9, Math.sin(a));

/** Point on an oval that keeps `away` metres from the whole path. */
function around(a: number, away: number): { x: number; z: number } {
  return { x: Math.cos(a) * (30 + away) * (1 + 2.1 * openness(a)), z: -235 + Math.sin(a) * (235 + away * 0.9) };
}

function ridge(r: Range, a: number): number {
  const c = Math.cos(a) * 9 + r.seed;
  const s = Math.sin(a) * 9 + r.seed;
  const shape = noise2(c, s) * 0.62 + noise2(c * 2.7, s * 2.7) * 0.27 + noise2(c * 7, s * 7) * 0.11;
  return r.height * (0.34 + 0.95 * shape) * (1 - 0.62 * openness(a));
}

function mountains(b: Builder, r: Range): void {
  b.sheet(460, 16, (u, v) => {
    const a = u * Math.PI * 2;
    const p = around(a, r.away + 46 * v + 16 * noise2(Math.cos(a) * 30 + r.seed, Math.sin(a) * 30 + v * 5));
    const gully = (k: number) => 1 - Math.abs(noise2(Math.cos(a) * k + v * k * 0.13 + r.seed, Math.sin(a) * k - v * k * 0.1) * 2 - 1);
    const crag = v < 1 ? (gully(26) * 0.6 + gully(61) * 0.3 + gully(140) * 0.12 - 0.55) * 0.3 * Math.min(1, v * 4) : 0;
    return [p.x, -46 + (ridge(r, a) + 46) * Math.min(1, v ** 0.85 + crag * v), p.z];
  }, SNOW, MAT.far, r.haze);
  // Villages gather in the folds of the slopes.
  let placed = 0;
  for (let i = 0; placed < r.lamps && i < r.lamps * 12; i++) {
    const a = b.rnd() * Math.PI * 2;
    if (noise2(Math.cos(a) * 16 + r.seed * 3, Math.sin(a) * 16) < 0.5 + b.rnd() * 0.2) continue;
    const climb = 0.06 + b.rnd() ** 1.6 * 0.5;
    const p = around(a, r.away - 4);
    b.bulb(v3(p.x, lerp(-4, ridge(r, a), climb), p.z), b.pick(WARM), (0.5 + b.rnd() * 0.65) * (r.away / 200) ** 0.8, BULB.far, b.rnd(), 0);
    placed++;
  }
}

/** Ground point of the lowland: `a` around the walk, `v` from its inner to its outer edge. */
export function valleyPoint(a: number, v: number): { x: number; y: number; z: number } {
  const p = around(a, 58 + 135 * v);
  const roll = 9 * noise2(Math.cos(a) * 14 + v * 4, Math.sin(a) * 14) + 5 * noise2(p.x * 0.045, p.z * 0.045) + 1.8 * noise2(p.x * 0.13, p.z * 0.13);
  return { x: p.x, y: -16 * v + roll - 60 * smoothstep(-0.55, -0.85, Math.sin(a)), z: p.z };
}

/** Snowy lowland between the walkable strip and the first range, seen from the summit. */
function valley(b: Builder): void {
  b.sheet(300, 22, (u, v) => { const p = valleyPoint(u * Math.PI * 2, v); return [p.x, p.y, p.z]; }, SNOW, MAT.far, 0.12);
  for (let i = 0; i < 2800; i++) {
    const a = b.rnd() * Math.PI * 2;
    const v = b.rnd();
    if (Math.sin(a) < -0.5 || noise2(Math.cos(a) * 20 + v * 6, Math.sin(a) * 20) < 0.4) continue;
    const p = valleyPoint(a, v);
    b.bulb(v3(p.x, p.y + 2.5, p.z), b.pick(WARM), 0.45 + b.rnd() * 0.5, BULB.far, b.rnd(), 0);
  }
}

export function castle(b: Builder, x: number, y: number, z: number, s: number, haze: number): void {
  const yaw = Math.atan2(-x, -235 - z);
  b.within(new THREE.Matrix4().makeRotationY(yaw).scale(v3(s, s, s)).setPosition(x, y, z), () => {
    b.mesh(new THREE.BoxGeometry(26, 11, 9).translate(0, 5.5, 0), STONE, MAT.far, haze);
    const towers: [number, number, number, number][] = [[-14, 1, 3, 19], [14, 1, 3, 22], [-6, -2, 3.4, 29], [6.5, -1, 3, 25], [0.5, -4, 4.4, 40]];
    for (const [tx, tz, r, h] of towers) {
      b.mesh(new THREE.CylinderGeometry(r * 0.9, r, h, 18, 4).translate(tx, h / 2, tz), STONE, MAT.far, haze);
      b.mesh(new THREE.ConeGeometry(r * 1.35, r * 4, 18, 3).translate(tx, h + r * 2, tz), SNOW, MAT.far, haze);
      b.bulb(v3(tx, h + r * 4.2, tz), [1, 0.6, 0.24], 1.5 * s, BULB.far, 0.5, 0);
      for (let k = 0; k < 8; k++) {
        const a = (k / 8) * Math.PI * 2;
        b.bulb(v3(tx + Math.cos(a) * r * 1.3, h + 0.2, tz + Math.sin(a) * r * 1.3), b.pick(WARM), 0.5 * s, BULB.far, b.rnd(), 0);
      }
      for (let q = 5; q < h - 2; q += 4.5) b.bulb(v3(tx + (b.rnd() - 0.5) * r, q, tz + r + 0.4), b.pick(WARM), 0.8 * s, BULB.far, b.rnd(), 0);
    }
    for (let k = -5; k <= 5; k++) b.bulb(v3(k * 2.3, 5.2, 4.9), b.pick(WARM), 0.7 * s, BULB.far, b.rnd(), 0);
  });
}

/** Breaks up a smooth rock with bumps, leaving its seams closed. */
function rough(g: THREE.BufferGeometry, amount: number): THREE.BufferGeometry {
  const p = g.getAttribute("position") as THREE.BufferAttribute;
  for (let i = 0; i < p.count; i++) {
    const k = 1 + (noise2(p.getX(i) * 0.5 + 40, p.getY(i) * 0.4 + p.getZ(i) * 0.5 + 40) - 0.5) * 0.26 * amount;
    p.setXYZ(i, p.getX(i) * k, p.getY(i), p.getZ(i) * k);
  }
  return g;
}

function isle(b: Builder, x: number, y: number, z: number, s: number, haze: number): void {
  b.floating(2.4, b.rnd() * 6, () => {
    b.within(new THREE.Matrix4().makeRotationY(b.rnd() * 6).scale(v3(s, s, s)).setPosition(x, y, z), () => {
      b.mesh(rough(new THREE.ConeGeometry(11, 17, 26, 8).rotateX(Math.PI).translate(0, -8.5, 0), 1.5), STONE, MAT.far, haze);
      b.mesh(new THREE.SphereGeometry(11.3, 26, 8, 0, Math.PI * 2, 0, Math.PI / 2).scale(1, 0.16, 1), SNOW, MAT.far, haze);
      for (let k = 0; k < 5; k++) {
        const a = k * 1.26 + b.rnd() * 0.5;
        const r = k === 0 ? 0 : 6.2;
        const h = k === 0 ? 9 : 3 + b.rnd() * 2.5;
        const w = k === 0 ? 4 : 3;
        const px = Math.cos(a) * r;
        const pz = Math.sin(a) * r;
        b.mesh(new THREE.BoxGeometry(w, h, w).translate(px, 1.2 + h / 2, pz), STONE, MAT.far, haze);
        b.mesh(new THREE.ConeGeometry(w * 0.95, w * 1.5, 4).rotateY(Math.PI / 4).translate(px, 1.2 + h + w * 0.75, pz), SNOW, MAT.far, haze);
        for (const e of [-1, 1]) {
          b.bulb(v3(px + (e * w) / 2 + e * 0.2, 1.2 + h * 0.55, pz), b.pick(WARM), 0.75 * s, BULB.far, b.rnd(), 0);
          b.bulb(v3(px, 1.2 + h * 0.4, pz + (e * w) / 2 + e * 0.2), b.pick(WARM), 0.75 * s, BULB.far, b.rnd(), 0);
        }
      }
      for (let k = 0; k < 22; k++) { const a = (k / 22) * Math.PI * 2; b.bulb(v3(Math.cos(a) * 11.2, 0.8, Math.sin(a) * 11.2), b.pick(WARM), 0.45 * s, BULB.far, b.rnd(), 0); }
      for (let q = 0; q < 12; q++) b.bulb(v3(0, -18 - q * 1.8, 0), b.pick(ICY), 0.5 * s * (1 - q / 15), BULB.farChase, q / 12, 0);
    });
  });
}

/** Colossal wheel of light with spokes, hub and lit cabins. */
function wheel(b: Builder, x: number, y: number, z: number, r: number, yaw: number): void {
  b.within(new THREE.Matrix4().makeRotationY(yaw).setPosition(x, y, z), () => {
    for (const [q, n, size, color] of [[r, 170, 1.5, WARM], [r * 0.93, 150, 0.9, ICY], [r * 0.5, 80, 1, WARM], [r * 0.12, 24, 1.3, WARM]] as [number, number, number, RGB[]][]) {
      for (let k = 0; k < n; k++) { const a = (k / n) * Math.PI * 2; b.bulb(v3(Math.cos(a) * q, Math.sin(a) * q, 0), b.pick(color), size, BULB.farChase, k / n, 0); }
    }
    for (let s = 0; s < 16; s++) {
      const a = (s / 16) * Math.PI * 2;
      for (let k = 2; k < 15; k++) b.bulb(v3(Math.cos(a) * r * (k / 15), Math.sin(a) * r * (k / 15), 0), b.pick(WARM), 0.8, BULB.farChase, k / 15, 0);
      b.bulb(v3(Math.cos(a) * r * 1.05, Math.sin(a) * r * 1.05 - 2, 0), [1, 0.16, 0.06], 3, BULB.far, b.rnd(), 0);
    }
    for (const e of [-1, 1]) b.mesh(new THREE.CylinderGeometry(0.8, 1.6, r * 1.5, 6).rotateZ(e * 0.3).translate(e * r * 0.23, -r * 0.72, 0), STONE, MAT.far, 0.3);
  });
}

/** Distant relative of the plaza's spiral tower. */
function spire(b: Builder, x: number, z: number, h: number, colors: RGB[]): void {
  for (let s = 0; s < 3; s++) {
    for (let k = 0; k < 190; k++) {
      const t = k / 190;
      const a = t * Math.PI * 2 * 5 + (s * Math.PI * 2) / 3;
      const r = h * 0.11 * (1 - t) ** 1.2 + 1;
      b.bulb(v3(x + Math.cos(a) * r, -6 + t * h, z + Math.sin(a) * r), b.pick(colors), 1.25, BULB.farChase, t, 0);
    }
  }
  b.bulb(v3(x, h - 3, z), [1, 0.72, 0.4], 8, BULB.far, 0.5, 0);
}

export function backdrop(b: Builder): void {
  valley(b);
  for (const r of RANGES) mountains(b, r);

  const seats: [number, number, number][] = [[2.62, 0, 1.25], [3.5, 1, 1.9], [0.42, 0, 1.2], [4.32, 1, 1.7], [1.72, 1, 1.8], [5.02, 1, 1.75], [3.08, 0, 1.1], [0.95, 1, 1.9], [5.62, 2, 1.7]];
  for (const [a, layer, s] of seats) {
    const r = RANGES[layer];
    const p = around(a, r.away + 34);
    castle(b, p.x, ridge(r, a) * 0.84 - 9 * s, p.z, s, r.haze * 0.8 + 0.08);
  }
  for (let i = 0; i < 20; i++) {
    const a = (i / 20) * Math.PI * 2 + b.rnd() * 0.2;
    const away = 105 + b.rnd() * 190;
    const p = around(a, away);
    isle(b, p.x, 46 + b.rnd() * 88 + away * 0.12, p.z, 0.75 + b.rnd() * 1.1, 0.12 + away * 0.0013);
  }
  wheel(b, -178, 62, -236, 52, 1.25);
  wheel(b, 172, 58, -60, 40, -1.05);
  spire(b, -92, -640, 150, WARM);
  spire(b, 108, -655, 175, ICY);
  spire(b, -150, -395, 130, ICY);
  spire(b, 150, -262, 140, WARM);
  spire(b, -140, -40, 120, WARM);

  // Hamlets on the snowy plain, and a river of coloured sparks across the sky.
  for (let i = 0; i < 1100; i++) {
    const x = 120 + b.rnd() * 420;
    const z = -310 - b.rnd() * 420;
    if (noise2(x * 0.024, z * 0.024) < 0.55) continue;
    b.bulb(v3(x, terrainHeight(x, z) + 1.6, z), b.pick(b.rnd() < 0.2 ? PARTY : WARM), 0.5 + b.rnd() * 0.5, BULB.far, b.rnd(), 0);
  }
  for (let i = 0; i < 1100; i++) {
    const t = b.rnd() * 2 - 1;
    const wide = (b.rnd() + b.rnd() + b.rnd() - 1.5) * 95;
    b.bulb(v3(-560 + t * 330 + wide * 0.5, 250 + 210 * (1 - t * t) + wide, -240 - t * 620), b.pick(b.rnd() < 0.6 ? PARTY : ICY), 0.9 + b.rnd() ** 4 * 2.4, BULB.far, b.rnd(), 0);
  }

  // Sky lanterns rise for ever; the shader wraps them back to the ground.
  for (let i = 0; i < 1050; i++) {
    const side = b.rnd() < 0.5 ? -1 : 1;
    b.bulb(v3(side * (26 + b.rnd() ** 1.5 * 250), b.rnd() * 170, 60 - b.rnd() * 760), b.pick([WARM[0], WARM[1], WARM[3]]), 0.75 + b.rnd() * 0.7, BULB.lantern, b.rnd(), 0);
  }
}
