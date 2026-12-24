import * as THREE from "three";
import { type Rng, rng } from "./noise";

export type RGB = [number, number, number];
type Transform = (v: THREE.Vector3) => void;

/** Surface kinds understood by the world shader. */
export const MAT = {
  plaster: 0, snow: 1, wood: 2, window: 3, ice: 4, chrome: 5, stone: 6, foliage: 7, glow: 8, candy: 9, far: 10, fir: 11,
} as const;

/** How a bulb moves: twinkle, chasing wave, circling the glass ball or the light tree, rising lantern, chimney smoke; `far` kinds ignore fog. */
export const BULB = { twinkle: 0, chase: 1, ball: 2, tree: 3, lantern: 4, far: 5, farChase: 6, smoke: 7 } as const;

export const WARM: RGB[] = [[1, 0.22, 0.025], [1, 0.27, 0.035], [1, 0.17, 0.015], [1, 0.36, 0.08]];
export const PARTY: RGB[] = [[1, 0.08, 0.4], [0.1, 0.28, 1], [1, 0.3, 0.05], [0.48, 0.1, 1], [0.06, 0.85, 0.3], [1, 0.1, 0.28]];
export const ICY: RGB[] = [[0.35, 0.75, 1], [0.6, 0.85, 1], [0.3, 0.55, 1]];

const v3 = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);

/** Vertex pairs along the line where a closed round surface meets itself. */
function seam(g: THREE.BufferGeometry): [number, number][] {
  const rows = (count: number, stride: number) => Array.from({ length: count }, (_, j): [number, number] => [j * stride, (j + 1) * stride - 1]);
  if (g instanceof THREE.SphereGeometry) return rows(g.parameters.heightSegments + 1, g.parameters.widthSegments + 1);
  if (g instanceof THREE.CylinderGeometry) return rows(g.parameters.heightSegments + 1, g.parameters.radialSegments + 1);
  if (g instanceof THREE.LatheGeometry) {
    const { points, segments } = g.parameters;
    return points.map((_, j) => [j, segments * points.length + j]);
  }
  return g.userData.stride ? rows(g.getAttribute("position").count / g.userData.stride, g.userData.stride) : [];
}

/** Collects one zone of the world into a single mesh and a single point cloud. */
export class Builder {
  readonly pos: number[] = [];
  readonly nor: number[] = [];
  readonly col: number[] = [];
  readonly uv: number[] = [];
  readonly info: number[] = [];
  readonly idx: number[] = [];
  /** Triangles of small trim, worth drawing only from nearby. */
  readonly fineIdx: number[] = [];
  private trim = false;
  readonly bPos: number[] = [];
  readonly bCol: number[] = [];
  readonly bInfo: number[] = [];
  readonly bBob: number[] = [];
  /** x, y, z, r, g, b for every light that is baked onto surfaces. */
  readonly lights: number[] = [];
  readonly rnd: Rng;
  private readonly stack: Transform[] = [];
  private bob: [number, number] = [0, 0];

  /** A landmark keeps its shape and its lights at any distance. */
  constructor(seed: number, readonly landmark = false) {
    this.rnd = rng(seed);
  }

  /** Runs `body` with a transform applied inside the current ones. */
  within(transform: Transform | THREE.Matrix4, body: () => void): void {
    this.stack.push(transform instanceof THREE.Matrix4 ? (v) => void v.applyMatrix4(transform) : transform);
    body();
    this.stack.pop();
  }

  /** Everything made in `body` is small trim. */
  fine(body: () => void): void {
    const before = this.trim;
    this.trim = true;
    body();
    this.trim = before;
  }

  floating(amplitude: number, phase: number, body: () => void): void {
    this.bob = [amplitude, phase];
    body();
    this.bob = [0, 0];
  }

  toWorld(v: THREE.Vector3): THREE.Vector3 {
    for (let i = this.stack.length - 1; i >= 0; i--) this.stack[i](v);
    return v;
  }

  mesh(g: THREE.BufferGeometry, color: RGB, mat: number, emissive = 0): void {
    const p = g.getAttribute("position") as THREE.BufferAttribute;
    const uv = g.getAttribute("uv") as THREE.BufferAttribute | undefined;
    const v = v3(0, 0, 0);
    for (let i = 0; i < p.count; i++) {
      this.toWorld(v.fromBufferAttribute(p, i));
      p.setXYZ(i, v.x, v.y, v.z);
    }
    g.computeVertexNormals();
    const n = g.getAttribute("normal") as THREE.BufferAttribute;
    const w = v3(0, 0, 0);
    for (const [i, j] of seam(g)) {
      if (v.fromBufferAttribute(p, i).distanceToSquared(w.fromBufferAttribute(p, j)) > 1e-6) continue;
      v.fromBufferAttribute(n, i).add(w.fromBufferAttribute(n, j)).normalize();
      n.setXYZ(i, v.x, v.y, v.z);
      n.setXYZ(j, v.x, v.y, v.z);
    }
    const base = this.pos.length / 3;
    for (let i = 0; i < p.count; i++) {
      this.pos.push(p.getX(i), p.getY(i), p.getZ(i));
      this.nor.push(n.getX(i), n.getY(i), n.getZ(i));
      this.col.push(color[0], color[1], color[2]);
      this.uv.push(uv ? uv.getX(i) : 0, uv ? uv.getY(i) : 0);
      this.info.push(mat, this.bob[0], this.bob[1], emissive);
    }
    g.computeBoundingSphere();
    const idx = this.trim || g.boundingSphere!.radius < 0.62 ? this.fineIdx : this.idx;
    if (g.index) for (let i = 0; i < g.index.count; i++) idx.push(base + g.index.getX(i));
    else for (let i = 0; i < p.count; i++) idx.push(base + i);
    g.dispose();
  }

  /** Box centred on x and z, standing on y; subdivided so that warps bend it smoothly. */
  box(w: number, h: number, d: number, x: number, y: number, z: number, color: RGB, mat: number, step = 1.3): void {
    const seg = (s: number) => Math.max(1, Math.min(10, Math.round(s / step)));
    const g = new THREE.BoxGeometry(w, h, d, seg(w), seg(h), seg(d));
    g.translate(x, y + h / 2, z);
    this.mesh(g, color, mat);
  }

  /** Grid surface from a parametric function of (u, v) in 0..1. */
  sheet(nu: number, nv: number, f: (u: number, v: number) => [number, number, number], color: RGB, mat: number, emissive = 0): void {
    const pos: number[] = [];
    const uv: number[] = [];
    const idx: number[] = [];
    for (let j = 0; j <= nv; j++) {
      for (let i = 0; i <= nu; i++) {
        pos.push(...f(i / nu, j / nv));
        uv.push(i / nu, j / nv);
      }
    }
    const same = (p: number, q: number) => Math.abs(pos[p * 3] - pos[q * 3]) + Math.abs(pos[p * 3 + 1] - pos[q * 3 + 1]) + Math.abs(pos[p * 3 + 2] - pos[q * 3 + 2]) < 1e-6;
    for (let j = 0; j < nv; j++) {
      for (let i = 0; i < nu; i++) {
        const a = j * (nu + 1) + i;
        const c = a + nu + 1;
        // Rows that shrink to a point leave one triangle per step, not two.
        if (!same(a, a + 1)) idx.push(a, a + 1, c);
        if (!same(c, c + 1)) idx.push(a + 1, c + 1, c);
      }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
    g.setIndex(idx);
    g.userData.stride = nu + 1;
    this.mesh(g, color, mat, emissive);
  }

  ball(r: number, x: number, y: number, z: number, color: RGB, mat: number, detail = 12, squash = 1): void {
    const g = new THREE.SphereGeometry(r, detail, Math.round(detail * 0.7));
    g.scale(1, squash, 1);
    g.translate(x, y, z);
    this.mesh(g, color, mat);
  }

  tube(points: THREE.Vector3[], r: number, color: RGB, mat: number, sides = 6, steps = points.length * 3): void {
    this.mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points), steps, r, sides), color, mat);
  }

  /** Straight thin rod between two points. */
  rod(a: THREE.Vector3, b: THREE.Vector3, r: number, color: RGB, mat: number, sides = 4): void {
    this.mesh(new THREE.TubeGeometry(new THREE.LineCurve3(a, b), Math.max(1, Math.round(a.distanceTo(b) / 1.5)), r, sides), color, mat);
  }

  bulb(p: THREE.Vector3, color: RGB, size: number, kind: number = BULB.twinkle, phase = this.rnd(), lit = 1): void {
    const w = this.toWorld(p.clone());
    this.bPos.push(w.x, w.y, w.z);
    this.bCol.push(color[0], color[1], color[2]);
    this.bInfo.push(size, phase, kind);
    this.bBob.push(this.bob[0], this.bob[1]);
    if (lit > 0) this.pushLight(w, color, size * lit);
  }

  /** Invisible light, used for windows and lanterns. */
  light(p: THREE.Vector3, color: RGB, power: number): void {
    this.pushLight(this.toWorld(p.clone()), color, power);
  }

  private pushLight(w: THREE.Vector3, c: RGB, power: number): void {
    this.lights.push(w.x, w.y, w.z, c[0] * power, c[1] * power, c[2] * power);
  }

  pick<T>(list: readonly T[]): T {
    return list[Math.floor(this.rnd() * list.length)];
  }

  /** Garland along a path: many small bulbs scattered around a dark leafy core. */
  garland(path: THREE.Vector3[], o: { density?: number; spread?: number; size?: number; colors?: RGB[]; leafy?: boolean; kind?: number } = {}): void {
    const { density = 9, spread = 0.13, size = 0.08, colors = WARM, leafy = true, kind = BULB.twinkle } = o;
    const curve = new THREE.CatmullRomCurve3(path, false, "centripetal");
    const length = curve.getLength();
    if (leafy) {
      this.fine(() => this.mesh(new THREE.TubeGeometry(curve, Math.max(2, Math.round(length / 0.7)), spread * 0.75, 4), [0.012, 0.03, 0.028], MAT.foliage));
    }
    const count = Math.round(length * density);
    for (let i = 0; i < count; i++) {
      const t = (i + this.rnd() * 0.8) / count;
      const p = curve.getPoint(Math.min(1, t));
      const a = this.rnd() * Math.PI * 2;
      const r = spread * (0.75 + this.rnd() * 0.6);
      p.add(v3(Math.cos(a) * r, Math.sin(a) * r, Math.abs(Math.sin(a * 1.7)) * r));
      const big = this.rnd() < 0.05 ? 1.9 : 1;
      this.bulb(p, this.pick(colors), size * (0.75 + this.rnd() * 0.5) * big, kind, kind === BULB.chase ? t : this.rnd());
    }
  }

  /** Wire hanging between two points, with evenly spaced round bulbs. */
  wire(a: THREE.Vector3, b: THREE.Vector3, sag: number, o: { density?: number; size?: number; colors?: RGB[]; drops?: boolean } = {}): void {
    const { density = 4, size = 0.135, colors = WARM, drops = false } = o;
    const at = (t: number) => a.clone().lerp(b, t).add(v3(0, -sag * 4 * t * (1 - t), 0));
    const length = a.distanceTo(b);
    this.mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([0, 0.17, 0.33, 0.5, 0.67, 0.83, 1].map(at)), 14, 0.02, 3), [0.01, 0.01, 0.015], MAT.wood);
    const count = Math.round(length * density);
    for (let i = 0; i <= count; i++) {
      const p = at(i / count);
      p.y -= 0.09;
      this.bulb(p, this.pick(colors), size);
      if (drops && i % 4 === 2) {
        const n = 2 + Math.floor(this.rnd() * 3);
        for (let k = 1; k <= n; k++) this.bulb(p.clone().add(v3(0, -0.2 * k, 0)), this.pick(colors), size * 0.55);
        const end = p.clone().add(v3(0, -0.2 * n - 0.24, 0));
        this.mesh(new THREE.OctahedronGeometry(0.1).scale(0.7, 1.5, 0.7).translate(end.x, end.y, end.z), [0.5, 0.68, 1], MAT.glow);
      }
    }
  }
}

export { v3 };
