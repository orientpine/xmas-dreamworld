import * as THREE from "three";

export type Rng = () => number;

/** Seeded generator (mulberry32): the world is identical on every visit. */
export function rng(seed: number): Rng {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const clamp = (v: number, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const smoothstep = (a: number, b: number, v: number) => {
  const t = clamp((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};

function hash2(x: number, y: number): number {
  let h = Math.imul(x, 374761393) + Math.imul(y, 668265263);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}

/** Value noise in 0..1; a positive period makes it tile. */
export function noise2(x: number, y: number, period = 0): number {
  const xi = Math.floor(x);
  const yi = Math.floor(y);
  const fx = x - xi;
  const fy = y - yi;
  const u = fx * fx * (3 - 2 * fx);
  const v = fy * fy * (3 - 2 * fy);
  const wrap = (n: number) => (period > 0 ? ((n % period) + period) % period : n);
  const x0 = wrap(xi);
  const x1 = wrap(xi + 1);
  const y0 = wrap(yi);
  const y1 = wrap(yi + 1);
  return lerp(
    lerp(hash2(x0, y0), hash2(x1, y0), u),
    lerp(hash2(x0, y1), hash2(x1, y1), u),
    v,
  );
}

/** Rounded mounds, 0..1, about one per square unit. */
export function mounds(x: number, y: number): number {
  const cx = Math.floor(x);
  const cy = Math.floor(y);
  let near = 1;
  for (let j = -1; j <= 1; j++) {
    for (let i = -1; i <= 1; i++) near = Math.min(near, Math.hypot(cx + i + hash2(cx + i + 71, cy + j) - x, cy + j + hash2(cx + i, cy + j + 113) - y));
  }
  return 1 - near ** 1.7;
}

/**
 * Tiling noise shared by every shader.
 * R: soft fbm, G: fine fbm, B: per-texel grain, A: rounded billows (clouds, snow pillows).
 */
export function noiseTexture(): THREE.DataTexture {
  const size = 256;
  const data = new Uint8Array(size * size * 4);
  const fbm = (x: number, y: number, base: number, octaves: number, offset: number) => {
    let sum = 0;
    let amp = 0.5;
    let total = 0;
    for (let o = 0, p = base; o < octaves; o++, p *= 2) {
      sum += amp * noise2((x / size) * p + offset * p, (y / size) * p, p);
      total += amp;
      amp *= 0.5;
    }
    return sum / total;
  };
  const billow = (x: number, y: number) => {
    let sum = 0;
    for (const [cells, weight] of [[6, 0.56], [13, 0.28], [29, 0.16]]) {
      const px = (x / size) * cells;
      const py = (y / size) * cells;
      const cx = Math.floor(px);
      const cy = Math.floor(py);
      let near = 2;
      for (let j = -1; j <= 1; j++) {
        for (let i = -1; i <= 1; i++) {
          const gx = (cx + i + cells) % cells;
          const gy = (cy + j + cells) % cells;
          near = Math.min(near, Math.hypot(cx + i + hash2(gx + cells * 7, gy) - px, cy + j + hash2(gx, gy + cells * 11) - py));
        }
      }
      sum += weight * (1 - clamp(near) ** 1.5);
    }
    return clamp((sum - 0.25) / 0.72);
  };
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const i = (y * size + x) * 4;
      data[i] = fbm(x, y, 4, 5, 0) * 255;
      data[i + 1] = fbm(x, y, 16, 4, 3) * 255;
      data[i + 2] = hash2(x + 911, y + 357) * 255;
      data[i + 3] = billow(x, y) * 255;
    }
  }
  const tex = new THREE.DataTexture(data, size, size);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.magFilter = THREE.LinearFilter;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.generateMipmaps = true;
  tex.anisotropy = 8;
  tex.needsUpdate = true;
  return tex;
}
