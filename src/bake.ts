/**
 * Bakes the light of tens of thousands of bulbs onto vertices once, at load time.
 * Bulbs are merged into 2 m clusters; each vertex then sums the clusters around it.
 */
const CELL = 2;
const REACH = 8;
const GAIN = 0.15;

const key = (x: number, y: number, z: number) => x + 500 + (y + 200) * 1000 + (z + 800) * 1_000_000;

export class LightField {
  private readonly buckets = new Map<number, number[]>();

  constructor(sources: readonly number[][]) {
    const clusters = new Map<number, number[]>();
    for (const l of sources) {
      for (let i = 0; i < l.length; i += 6) {
        const w = l[i + 3] + l[i + 4] + l[i + 5];
        const k = key(Math.floor(l[i] / CELL), Math.floor(l[i + 1] / CELL), Math.floor(l[i + 2] / CELL));
        let c = clusters.get(k);
        if (!c) clusters.set(k, (c = [0, 0, 0, 0, 0, 0, 0]));
        c[0] += l[i] * w;
        c[1] += l[i + 1] * w;
        c[2] += l[i + 2] * w;
        c[3] += l[i + 3];
        c[4] += l[i + 4];
        c[5] += l[i + 5];
        c[6] += w;
      }
    }
    for (const c of clusters.values()) {
      const x = c[0] / c[6];
      const y = c[1] / c[6];
      const z = c[2] / c[6];
      const k = key(Math.floor(x / REACH), Math.floor(y / REACH), Math.floor(z / REACH));
      let bucket = this.buckets.get(k);
      if (!bucket) this.buckets.set(k, (bucket = []));
      bucket.push(x, y, z, c[3], c[4], c[5]);
    }
  }

  /** Irradiance per vertex for flat position and normal arrays. */
  bake(pos: ArrayLike<number>, nor: ArrayLike<number>): Float32Array {
    const out = new Float32Array(pos.length);
    const near: number[][] = [];
    let last = NaN;
    for (let i = 0; i < pos.length; i += 3) {
      const x = pos[i];
      const y = pos[i + 1];
      const z = pos[i + 2];
      const bx = Math.floor(x / REACH);
      const by = Math.floor(y / REACH);
      const bz = Math.floor(z / REACH);
      const k = key(bx, by, bz);
      if (k !== last) {
        last = k;
        near.length = 0;
        for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) for (let c = -1; c <= 1; c++) {
          const bucket = this.buckets.get(key(bx + a, by + b, bz + c));
          if (bucket) near.push(bucket);
        }
      }
      let r = 0;
      let g = 0;
      let b = 0;
      for (const bucket of near) {
        for (let j = 0; j < bucket.length; j += 6) {
          const dx = bucket[j] - x;
          const dy = bucket[j + 1] - y;
          const dz = bucket[j + 2] - z;
          const d2 = dx * dx + dy * dy + dz * dz;
          if (d2 > REACH * REACH) continue;
          const facing = (dx * nor[i] + dy * nor[i + 1] + dz * nor[i + 2]) / Math.sqrt(d2 + 0.01);
          const window = 1 - d2 / (REACH * REACH);
          const w = ((0.25 + 0.75 * Math.max(0, facing)) * window * window) / (0.9 + d2);
          r += bucket[j + 3] * w;
          g += bucket[j + 4] * w;
          b += bucket[j + 5] * w;
        }
      }
      const soft = GAIN / (1 + 0.22 * r);
      out[i] = r * soft;
      out[i + 1] = g * soft;
      out[i + 2] = b * soft;
    }
    return out;
  }
}
