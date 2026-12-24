import * as THREE from "three";
import { type Builder, BULB, ICY, MAT, type RGB, v3, WARM } from "./builder";
import { noise2 } from "./noise";

const SNOW: RGB = [0.62, 0.72, 0.95];
const RED: RGB = [0.5, 0.018, 0.02];
const GOLD: RGB = [0.95, 0.52, 0.12];
const WRAPS: [RGB, RGB][] = [
  [RED, GOLD], [[0.03, 0.2, 0.09], RED], [[0.05, 0.09, 0.36], [0.75, 0.8, 0.95]], [GOLD, RED], [[0.65, 0.7, 0.85], RED], [[0.24, 0.04, 0.26], GOLD],
];

/** Glowing five-pointed star; `size` is the length of a ray. */
export function star(b: Builder, x: number, y: number, z: number, size: number): void {
  for (let i = 0; i < 5; i++) {
    b.mesh(new THREE.ConeGeometry(size * 0.26, size, 4).translate(0, size * 0.5, 0).rotateZ((i * Math.PI * 2) / 5).translate(x, y, z), [1, 0.62, 0.22], MAT.glow);
  }
  b.bulb(v3(x, y, z + size * 0.2), [1, 0.66, 0.28], size * 1.8, BULB.twinkle, 0.5, 0.4);
}

/** Wrapped present with crossed ribbons and a bow. */
export function gift(b: Builder, x: number, y: number, z: number, s: number, yaw: number): void {
  const [paper, ribbon] = b.pick(WRAPS);
  const h = s * (0.55 + b.rnd() * 0.6);
  b.within(new THREE.Matrix4().makeRotationY(yaw).setPosition(x, y, z), () => {
    b.box(s, h, s, 0, 0, 0, paper, MAT.plaster, 9);
    b.box(s * 1.05, h * 0.16, s * 1.05, 0, h * 0.9, 0, paper, MAT.plaster, 9);
    b.box(s * 1.07, h * 1.07, s * 0.16, 0, 0, 0, ribbon, MAT.chrome, 9);
    b.box(s * 0.16, h * 1.07, s * 1.07, 0, 0, 0, ribbon, MAT.chrome, 9);
    bow(b, 0, h * 1.12, 0, s * 0.3, ribbon);
  });
}

function bow(b: Builder, x: number, y: number, z: number, r: number, color: RGB): void {
  for (const e of [-1, 1]) {
    b.mesh(new THREE.TorusGeometry(r * 0.62, r * 0.2, 5, 10).scale(1, 0.62, 1).rotateZ(e * 0.35).translate(x + e * r * 0.72, y + r * 0.2, z), color, MAT.plaster);
    b.rod(v3(x, y, z), v3(x + e * r * 0.9, y - r * 1.15, z), r * 0.13, color, MAT.plaster);
  }
  b.ball(r * 0.27, x, y + r * 0.1, z, color, MAT.plaster, 6);
}

/** Red stocking with a snowy cuff, hanging from (x, y, z) and facing +z. */
export function stocking(b: Builder, x: number, y: number, z: number, s: number): void {
  const color = b.pick([RED, RED, [0.03, 0.2, 0.09] as RGB]);
  b.tube([v3(x, y - 0.1 * s, z), v3(x, y - 0.55 * s, z), v3(x + 0.05 * s, y - 0.85 * s, z), v3(x + 0.38 * s, y - 0.98 * s, z)], 0.15 * s, color, MAT.plaster, 8, 12);
  b.ball(0.16 * s, x + 0.38 * s, y - 0.98 * s, z, SNOW, MAT.plaster, 8);
  b.mesh(new THREE.CylinderGeometry(0.2 * s, 0.2 * s, 0.2 * s, 10).translate(x, y - 0.1 * s, z), SNOW, MAT.snow);
}

/** Big green wreath with a red bow, facing +z. */
export function grandWreath(b: Builder, x: number, y: number, z: number, r: number): void {
  b.mesh(new THREE.TorusGeometry(r, r * 0.24, 7, 22).translate(x, y, z), [0.018, 0.075, 0.04], MAT.foliage);
  for (let i = 0; i < 26; i++) {
    const a = (i / 26) * Math.PI * 2;
    const q = r * (0.9 + 0.2 * (i % 2));
    if (i % 4 === 0) b.ball(r * 0.1, x + Math.cos(a) * r, y + Math.sin(a) * r, z + r * 0.24, RED, MAT.chrome, 7);
    b.bulb(v3(x + Math.cos(a) * q, y + Math.sin(a) * q, z + r * 0.25), b.pick(WARM), 0.08);
  }
  bow(b, x, y - r, z + r * 0.3, r * 0.42, RED);
}

/** The town's own tree: layered boughs, swags of lights, a gold ribbon, baubles, star and presents. */
export function grandTree(b: Builder, x: number, y: number, z: number, h: number): void {
  const R = h * 0.34;
  const tiers = 12;
  const radius = (t: number) => R * (1 - t) ** 0.95 + 0.22;
  b.rod(v3(x, y, z), v3(x, y + h * 0.95, z), h * 0.02, [0.05, 0.03, 0.025], MAT.wood, 8);
  for (let i = 0; i < tiers; i++) {
    const t = i / tiers;
    const r = radius(t);
    const base = y + h * (0.09 + t * 0.85);
    const tall = h * 0.17 * (1 - t * 0.35);
    const branches = Math.round(24 - t * 13);
    const bough = (from: number, to: number, lift: number) => (u: number, v: number): [number, number, number] => {
      const w = from + (to - from) * v;
      const a = -u * Math.PI * 2 + i * 0.7;
      const wave = Math.sin(u * Math.PI * 2 * branches);
      const reach = r * (1 - w) * (1 + 0.11 * wave * (1 - w) + 0.12 * (noise2(u * 40, i * 3) - 0.5));
      return [x + Math.cos(a) * reach, base + lift + tall * w ** 0.8 - 0.05 * r * wave * (1 - w) - 0.1 * r * (1 - w) ** 3, z + Math.sin(a) * reach];
    };
    b.sheet(branches * 6, 4, bough(0, 1, 0), [0.022, 0.125, 0.062], MAT.foliage);
    b.sheet(branches * 6, 1, bough(0.01, 0.065 + 0.03 * (i % 2), 0.06), SNOW, MAT.snow);
    const swag = Array.from({ length: branches * 2 + 1 }, (_, k) => {
      const a = (k / (branches * 2)) * Math.PI * 2;
      return v3(x + Math.cos(a) * r * 1.03, base - 0.07 * r + (k % 2 ? -0.26 : 0.12), z + Math.sin(a) * r * 1.03);
    });
    b.garland(swag, { density: 5.6, spread: 0.07, size: 0.13, leafy: false, colors: [...WARM, WARM[3], ICY[1]] });
    const balls = Math.round(24 * (1 - t) + 4);
    for (let k = 0; k < balls; k++) {
      const a = ((k + b.rnd() * 0.5) / balls) * Math.PI * 2;
      const inset = b.rnd() * 0.3;
      const color = b.pick<RGB>([[0.85, 0.03, 0.03], [0.85, 0.03, 0.03], GOLD, GOLD, [0.75, 0.8, 0.95], [0.06, 0.2, 0.7]]);
      b.ball(0.24 + b.rnd() * 0.2, x + Math.cos(a) * r * (1.02 - inset), base + tall * inset - 0.22, z + Math.sin(a) * r * (1.02 - inset), color, MAT.chrome, 9);
    }
  }
  b.sheet(190, 1, (u, v) => {
    const a = u * Math.PI * 2 * 5.2;
    const r = radius(0.03 + u * 0.85) + 0.22;
    return [x + Math.cos(a) * r, y + h * (0.1 + u * 0.78) + v * 0.42 + 0.12 * Math.sin(u * 190), z + Math.sin(a) * r];
  }, [0.8, 0.04, 0.035], MAT.plaster);
  star(b, x, y + h * 1.02, z, h * 0.07);
  b.mesh(new THREE.CylinderGeometry(R * 0.6, R * 0.86, 0.35, 36).translate(x, y + 0.15, z), RED, MAT.plaster);
  for (let i = 0; i < 34; i++) {
    const a = (i / 34) * Math.PI * 2 + b.rnd() * 0.15;
    const r = R * (0.62 + 0.36 * (i % 3) * 0.5);
    gift(b, x + Math.cos(a) * r, y + 0.1, z + Math.sin(a) * r, 0.6 + b.rnd() * 0.65, b.rnd() * 3);
  }
}

/** Strokes of a joined-up hand: x-height 1, baseline 0; `w` is the advance. */
const HAND: Record<string, { w: number; strokes: [number, number][][] }> = {
  M: { w: 1.95, strokes: [[[-0.1, 0.1], [0.15, 0], [0.4, 0.8], [0.62, 2], [0.75, 1.2], [0.95, 0.1], [1.2, 1], [1.5, 2], [1.55, 1], [1.7, 0.1], [1.98, 0.1]]] },
  C: { w: 1.42, strokes: [[[1.35, 1.6], [1.1, 2], [0.6, 1.85], [0.2, 1.1], [0.3, 0.3], [0.8, -0.02], [1.2, 0.05], [1.45, 0.12]]] },
  e: { w: 0.8, strokes: [[[0, 0.1], [0.35, 0.35], [0.62, 0.7], [0.45, 1], [0.18, 0.8], [0.15, 0.35], [0.4, 0], [0.8, 0.12]]] },
  r: { w: 0.95, strokes: [[[0, 0.1], [0.25, 0.6], [0.32, 1.05], [0.42, 0.86], [0.7, 0.88], [0.66, 0.5], [0.7, 0.06], [0.96, 0.12]]] },
  y: { w: 1, strokes: [[[0, 0.1], [0.2, 0.95], [0.22, 0.4], [0.42, 0.05], [0.7, 0.3], [0.85, 0.95], [0.76, 0], [0.5, -0.85], [0.15, -0.8], [0.35, -0.3], [1.05, 0.2]]] },
  h: { w: 1.15, strokes: [[[0, 0.1], [0.4, 1.1], [0.55, 1.95], [0.32, 1.9], [0.24, 1], [0.22, 0]], [[0.22, 0], [0.35, 0.75], [0.62, 1], [0.78, 0.7], [0.78, 0.2], [0.93, 0], [1.15, 0.12]]] },
  i: { w: 0.62, strokes: [[[0, 0.1], [0.25, 0.95], [0.25, 0.3], [0.38, 0], [0.62, 0.12]], [[0.3, 1.42], [0.34, 1.46]]] },
  s: { w: 0.92, strokes: [[[0, 0.1], [0.35, 0.6], [0.5, 1.08], [0.55, 0.65], [0.7, 0.25], [0.45, 0], [0.12, 0.1]], [[0.45, 0], [0.92, 0.12]]] },
  t: { w: 0.75, strokes: [[[0, 0.1], [0.35, 1], [0.42, 1.7], [0.36, 0.6], [0.45, 0.03], [0.75, 0.12]], [[0.1, 1.22], [0.7, 1.32]]] },
  m: { w: 1.5, strokes: [[[0, 0.1], [0.2, 0.98], [0.2, 0]], [[0.2, 0], [0.32, 0.75], [0.5, 1], [0.64, 0.7], [0.62, 0]], [[0.62, 0], [0.75, 0.75], [0.94, 1], [1.08, 0.7], [1.08, 0.2], [1.22, 0], [1.5, 0.12]]] },
  a: { w: 1.15, strokes: [[[0, 0.1], [0.14, 0.35]], [[0.76, 0.85], [0.45, 1], [0.15, 0.6], [0.25, 0.08], [0.55, 0.1], [0.78, 0.85], [0.8, 0.25], [0.93, 0], [1.15, 0.12]]] },
};

/** Pen strokes of a line of handwriting, centred on x = 0 with its baseline at y = 0. */
export function handwriting(text: string, s: number): THREE.Vector3[][] {
  let pen = (-s * [...text].reduce((w, c) => w + HAND[c].w, 0)) / 2;
  return [...text].flatMap((c) => {
    const from = pen;
    pen += HAND[c].w * s;
    return HAND[c].strokes.map((stroke) => stroke.map(([px, py]) => v3(from + px * s, py * s, 0)));
  });
}

/** Handwriting made of bulbs, centred on (x, y, z) and facing +z. */
export function lightWriting(b: Builder, text: string, x: number, y: number, z: number, s: number): void {
  for (const stroke of handwriting(text, s)) {
    const path = stroke.map((p) => p.add(v3(x, y, z)));
    b.mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(path, false, "centripetal"), path.length * 4, 0.075, 4), [1, 0.5, 0.16], MAT.glow);
    b.garland(path, { density: 5.5, spread: 0.02, size: 0.3, leafy: false, colors: [[1, 0.5, 0.17], [1, 0.58, 0.24]] });
  }
}
