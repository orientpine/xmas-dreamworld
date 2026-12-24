import * as THREE from "three";
import { LightField } from "./bake";
import { Builder, MAT, type RGB, v3 } from "./builder";
import { BALL, iceAt, LAKE, PLAZA, roadX, terrainHeight, wetAt } from "./layout";
import { rng } from "./noise";
import type { Tier } from "./quality";
import { Scenery } from "./scatter";
import * as glsl from "./shaders";
import { type Circle, type Shade, ZONES } from "./zones";

export type Uniforms = Record<string, THREE.IUniform>;

export interface World {
  /** Houses, trees and people: skipped in the cheap reflection. */
  solid: THREE.Group;
  /** Bulbs, always reflected. */
  lights: THREE.Group;
  /** Ground, glass and snowfall: never reflected. */
  unmirrored: THREE.Group;
  solids: Circle[];
  /** Decides by distance from the eye what is drawn whole, simplified, or not at all. */
  prune: (eye: THREE.Vector3, tier: Tier) => void;
  walkPeople: (time: number, dt: number) => void;
}

const breathe = () => new Promise<void>((done) => setTimeout(done));

/** Drops the CPU copies once the GPU holds them; phones have little memory to spare. Bounds must exist first. */
function releaseAfterUpload(root: THREE.Object3D): void {
  root.traverse((o) => {
    if (!(o instanceof THREE.Mesh || o instanceof THREE.Points)) return;
    const g: THREE.BufferGeometry = o.geometry;
    g.computeBoundingSphere();
    for (const a of [...Object.values(g.attributes), g.index]) {
      if (a instanceof THREE.BufferAttribute && a.usage === THREE.StaticDrawUsage) a.onUpload(function (this: THREE.BufferAttribute) { this.array = new Float32Array(0); });
    }
  });
}

const attr = (data: ArrayLike<number>, size: number) =>
  new THREE.BufferAttribute(data instanceof Float32Array ? data : new Float32Array(data), size);

function material(vertexShader: string, fragmentShader: string, uniforms: Uniforms, extra: THREE.ShaderMaterialParameters = {}): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({ vertexShader, fragmentShader, uniforms, ...extra });
}

export const additive: THREE.ShaderMaterialParameters = {
  transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor,
};

export function bulbGeometry(b: Builder): THREE.BufferGeometry {
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", attr(b.bPos, 3));
  g.setAttribute("aCol", attr(b.bCol, 3));
  g.setAttribute("aInfo", attr(b.bInfo, 3));
  g.setAttribute("aBob", attr(b.bBob, 2));
  return g;
}

export function surface(b: Builder, glow: Float32Array): THREE.BufferGeometry {
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", attr(b.pos, 3));
  g.setAttribute("normal", attr(b.nor, 3));
  g.setAttribute("aCol", attr(b.col, 3));
  g.setAttribute("aGlow", attr(glow, 3));
  g.setAttribute("uv", attr(b.uv, 2));
  g.setAttribute("aInfo", attr(b.info, 4));
  g.setIndex(new THREE.BufferAttribute(new Uint32Array([...b.idx, ...b.fineIdx]), 1));
  return g;
}

const CELL = { x: 160, y: 400, z: 64 };
const cellOf = (x: number, y: number, z: number) => `${Math.floor(x / CELL.x + 0.5)}:${Math.floor(y / CELL.y)}:${Math.floor(z / CELL.z)}`;

/** One cell of a zone: its main shapes, and the small trim that is dropped with distance. */
interface Tile { main?: THREE.Mesh; trim?: THREE.Mesh; bounds: THREE.Sphere; landmark: boolean }
/** One cell of bulbs in shuffled order, so that any leading part covers the cell evenly. */
interface Glitter { points: THREE.Points; total: number; share: number; bounds: THREE.Sphere; landmark: boolean }

/** Cuts a zone into cells, so that what is behind the camera or far away costs nothing. */
function tiles(b: Builder, glow: Float32Array, material: THREE.ShaderMaterial): Tile[] {
  const cells = new Map<string, [number[], number[]]>();
  [b.idx, b.fineIdx].forEach((idx, fine) => {
    for (let i = 0; i < idx.length; i += 3) {
      const a = idx[i] * 3;
      const key = cellOf(b.pos[a], b.pos[a + 1], b.pos[a + 2]);
      let cell = cells.get(key);
      if (!cell) cells.set(key, (cell = [[], []]));
      cell[fine].push(idx[i], idx[i + 1], idx[i + 2]);
    }
  });
  return [...cells.values()].map((lists) => {
    const renamed = new Map<number, number>();
    const [main, trim] = lists.map((list) => new Uint32Array(list.map((v) => {
      let n = renamed.get(v);
      if (n === undefined) renamed.set(v, (n = renamed.size));
      return n;
    })));
    const gather = (from: ArrayLike<number>, size: number) => {
      const out = new Float32Array(renamed.size * size);
      for (const [v, n] of renamed) for (let k = 0; k < size; k++) out[n * size + k] = from[v * size + k];
      return new THREE.BufferAttribute(out, size);
    };
    const shared = { position: gather(b.pos, 3), normal: gather(b.nor, 3), aCol: gather(b.col, 3), aGlow: gather(glow, 3), uv: gather(b.uv, 2), aInfo: gather(b.info, 4) };
    const part = (index: Uint32Array) => {
      if (index.length === 0) return undefined;
      const g = new THREE.BufferGeometry();
      for (const [name, a] of Object.entries(shared)) g.setAttribute(name, a);
      g.setIndex(new THREE.BufferAttribute(index, 1));
      g.computeBoundingSphere();
      return new THREE.Mesh(g, material);
    };
    const meshes = { main: part(main), trim: part(trim) };
    return { ...meshes, bounds: (meshes.main ?? meshes.trim)!.geometry.boundingSphere!, landmark: b.landmark };
  });
}

function glitter(b: Builder, material: THREE.ShaderMaterial): Glitter[] {
  const cells = new Map<string, number[]>();
  for (let i = 0; i < b.bPos.length / 3; i++) {
    const key = cellOf(b.bPos[i * 3], b.bPos[i * 3 + 1], b.bPos[i * 3 + 2]);
    const cell = cells.get(key);
    if (cell) cell.push(i);
    else cells.set(key, [i]);
  }
  const mix = rng(23);
  return [...cells.values()].map((cell) => {
    const order = cell.map((v) => ({ v, k: mix() })).sort((p, q) => p.k - q.k).map((e) => e.v);
    const gather = (from: number[], size: number) => attr(order.flatMap((v) => from.slice(v * size, v * size + size)), size);
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", gather(b.bPos, 3));
    g.setAttribute("aCol", gather(b.bCol, 3));
    g.setAttribute("aInfo", gather(b.bInfo, 3));
    g.setAttribute("aBob", gather(b.bBob, 2));
    g.computeBoundingSphere();
    const points = new THREE.Points(g, material);
    const entry: Glitter = { points, total: order.length, share: 1, bounds: g.boundingSphere!, landmark: b.landmark };
    points.onBeforeRender = () => {
      material.uniforms.uBoost.value = entry.share ** -0.75;
      material.uniformsNeedUpdate = true;
    };
    return entry;
  });
}

/** Fraction of moonlight that reaches a ground point past the houses and trees. */
function moonlight(x: number, z: number, shades: Shade[], moon: THREE.Vector3): number {
  const flat = Math.hypot(moon.x, moon.z);
  const dx = moon.x / flat;
  const dz = moon.z / flat;
  const climb = moon.y / flat;
  let light = 1;
  for (const s of shades) {
    const ox = s.x - x;
    const oz = s.z - z;
    const along = ox * dx + oz * dz;
    const reach = s.h / climb;
    if (along < -s.r || along > reach + s.r) continue;
    const off = Math.abs(ox * dz - oz * dx);
    const soft = 0.4 + Math.max(0, along) * 0.05;
    const side = THREE.MathUtils.smoothstep(off, s.r - soft, s.r + soft);
    const over = THREE.MathUtils.smoothstep(along, reach - 2, reach + 2);
    light *= Math.max(side, over, 0.12);
  }
  return light;
}

/** Snowfield around its viewpoint, meshed finely enough to show every mound. */
const FINE = { x0: 11, x1: 66, z0: -479, z1: -424 };

function groundPatch(xs: number[], zs: number[], field: LightField, shades: Shade[], moon: THREE.Vector3, canopy: (x: number, z: number) => number, sink = 0): THREE.BufferGeometry {
  const nx = xs.length;
  const nz = zs.length;
  const pos = new Float32Array(nx * nz * 3);
  const info = new Float32Array(nx * nz * 3);
  const idx: number[] = [];
  for (let j = 0; j < nz; j++) {
    for (let i = 0; i < nx; i++) {
      const k = (j * nx + i) * 3;
      const z = zs[j];
      const x = xs[i] + roadX(z);
      pos[k] = x;
      const covered = sink > 0 && x > FINE.x0 + 2 && x < FINE.x1 - 2 && z > FINE.z0 + 2 && z < FINE.z1 - 2;
      pos[k + 1] = terrainHeight(x, z) - (covered ? sink : 0);
      pos[k + 2] = z;
      info[k] = wetAt(x, z);
      info[k + 1] = iceAt(x, z);
      info[k + 2] = moonlight(x, z, shades, moon) * canopy(x, z);
      if (i < nx - 1 && j < nz - 1) {
        const a = j * nx + i;
        idx.push(a, a + 1, a + nx, a + 1, a + nx + 1, a + nx);
      }
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", attr(pos, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  g.setAttribute("aGround", attr(info, 3));
  g.setAttribute("aGlow", attr(field.bake(pos, g.getAttribute("normal").array), 3));
  return g;
}

const range = (from: number, to: number, n: number, bend = 1) =>
  Array.from({ length: n + 1 }, (_, i) => {
    const t = i / n;
    if (bend === 1) return from + (to - from) * t;
    const u = t * 2 - 1;
    return ((to - from) / 2) * Math.sign(u) * Math.abs(u) ** bend + (from + to) / 2;
  });

interface Crowd { mesh: THREE.InstancedMesh; bounds: THREE.Sphere }

export function people(uniforms: Uniforms): { crowds: Crowd[]; walk: World["walkPeople"] } {
  const b = new Builder(77);
  const limb: number[] = [];
  const COAT: RGB = [1, 0, 0];
  const DARK: RGB = [0.012, 0.012, 0.02];
  const KNIT: RGB = [0.35, 0.025, 0.025];
  const WOOL: RGB = [0.55, 0.58, 0.7];
  const part = (swing: number, make: () => void) => {
    make();
    while (limb.length < b.pos.length / 3) limb.push(swing);
  };
  part(0, () => {
    const coat = [[0.36, 0.48], [0.33, 0.56], [0.25, 0.95], [0.2, 1.14], [0.23, 1.36], [0.17, 1.47], [0.07, 1.52]].map(([r, y]) => new THREE.Vector2(r, y));
    b.mesh(new THREE.LatheGeometry(coat, 9).scale(1, 1, 0.78), COAT, MAT.plaster);
    b.ball(0.125, 0, 1.63, 0, [0.2, 0.1, 0.075], MAT.plaster, 8, 1.15);
    b.mesh(new THREE.ConeGeometry(0.15, 0.3, 9).translate(0, 1.84, -0.01), KNIT, MAT.plaster);
    b.mesh(new THREE.TorusGeometry(0.125, 0.035, 4, 9).rotateX(Math.PI / 2).translate(0, 1.71, -0.005), WOOL, MAT.snow);
    b.ball(0.055, 0, 2, -0.01, WOOL, MAT.snow, 6);
    b.mesh(new THREE.TorusGeometry(0.11, 0.05, 4, 9).rotateX(Math.PI / 2).translate(0, 1.49, 0), KNIT, MAT.plaster);
    b.box(0.1, 0.42, 0.04, 0.07, 1.06, -0.17, KNIT, MAT.plaster, 3);
  });
  for (const s of [-1, 1]) {
    part(s, () => b.box(0.13, 0.8, 0.17, s * 0.1, 0, 0, DARK, MAT.plaster, 0.4));
    part(-s * 0.7, () => b.mesh(new THREE.CapsuleGeometry(0.065, 0.5, 2, 5).rotateZ(s * 0.14).translate(s * 0.29, 1.08, 0), COAT, MAT.plaster));
  }
  const geometry = surface(b, new Float32Array(b.pos.length).map((_, i) => [0.42, 0.17, 0.05][i % 3]));
  geometry.setAttribute("aLimb", attr(limb, 1));

  const rnd = rng(5);
  const coats: RGB[] = [[0.03, 0.045, 0.11], [0.12, 0.02, 0.02], [0.05, 0.05, 0.06], [0.1, 0.06, 0.03], [0.025, 0.06, 0.06]];
  const folk: { x: number; z: number; dir: number; speed: number; size: number }[] = [];
  const pair = (x: number, z: number, dir: number, speed: number, child: boolean) => {
    folk.push({ x, z, dir, speed, size: 0.95 + rnd() * 0.1 });
    folk.push({ x: x + 0.62, z: z + 0.1, dir, speed, size: child ? 0.62 : 0.92 + rnd() * 0.08 });
  };
  pair(-4.6, -9, -1, 0.85, true);
  pair(-2.7, -21, -1, 0.95, false);
  pair(3.4, -16, 1, 0.8, true);
  pair(4, -40, -1, 0.9, false);
  pair(-4.4, -52, 1, 0.75, true);
  pair(1.4, -70, 1, 0.9, false);
  pair(-3.9, -88, -1, 0.8, false);
  for (const z of [-30, -61, -97]) folk.push({ x: 3.9 - rnd() * 7.5, z, dir: rnd() < 0.5 ? -1 : 1, speed: 1.1, size: 1 });
  const standing = [[8.6, -146, 2.3], [9.2, -146.4, 2.6]];
  // Onlookers around the town tree, by the candy arches and on the lake shore.
  for (let i = 0; i < 30; i++) {
    const a = 0.5 + i * 0.187 + rnd() * 0.12;
    const r = 12 + rnd() * 4.5;
    standing.push([PLAZA.x + Math.cos(a) * r, PLAZA.z + Math.sin(a) * r, Math.atan2(-Math.cos(a), -Math.sin(a))]);
  }
  for (let i = 0; i < 16; i++) standing.push([(i % 2 ? 1 : -1) * (5.5 + rnd() * 9), -172 - i * 2.4, rnd() * 6]);
  const skaters = Array.from({ length: 46 }, (_, i) => {
    const side = i % 2 === 0 ? -1 : 1;
    return { x: side * (24 + rnd() * 14), z: LAKE.z + (rnd() - 0.5) * 62, r: 3 + rnd() * 11, a: rnd() * 6.28, pace: (rnd() < 0.5 ? -1 : 1) * (1.8 + rnd() * 2), size: rnd() < 0.25 ? 0.68 : 0.98 };
  });

  const look = material(glsl.worldVertex, glsl.worldFragment, uniforms, { side: THREE.DoubleSide, defines: { PEOPLE: "" } });
  const crowd = (gaits: number[], centre: THREE.Vector3, radius: number): Crowd => {
    const g = new THREE.BufferGeometry();
    for (const [name, a] of Object.entries(geometry.attributes)) g.setAttribute(name, a);
    g.setIndex(geometry.index);
    g.setAttribute("aCoat", new THREE.InstancedBufferAttribute(new Float32Array(gaits.flatMap(() => coats[Math.floor(rnd() * coats.length)])), 3));
    g.setAttribute("aWalk", new THREE.InstancedBufferAttribute(new Float32Array(gaits.flatMap((pace) => [rnd() * 6, pace])), 2));
    const mesh = new THREE.InstancedMesh(g, look, gaits.length);
    mesh.boundingSphere = new THREE.Sphere(centre, radius);
    return { mesh, bounds: mesh.boundingSphere };
  };
  const strollers = crowd(folk.map((p) => p.speed), v3(0, 1, -51), 63);
  const onlookers = crowd(standing.map(() => 0), v3(0, 1, -170), 42);
  const viewers = crowd([0, 0], v3(15.8, 15, -443), 3);
  const skating = crowd(skaters.map(() => 0.45), v3(0, 1, LAKE.z), 64);
  const m = new THREE.Matrix4();
  const set = ({ mesh }: Crowd, i: number, x: number, z: number, yaw: number, s: number) =>
    mesh.setMatrixAt(i, m.makeRotationY(yaw).scale(v3(s, s, s)).setPosition(x, Math.max(0, terrainHeight(x, z)), z));
  standing.forEach(([x, z, yaw], i) => set(onlookers, i, x, z, yaw, 0.98));
  [[15.5, -443.4, 1.35], [16.1, -443.1, 1.5]].forEach(([x, z, yaw], i) => set(viewers, i, x, z, yaw, 0.98));
  for (const { mesh } of [onlookers, viewers]) mesh.computeBoundingSphere();
  return {
    crowds: [strollers, onlookers, viewers, skating],
    walk: (_, dt) => {
      folk.forEach((p, i) => {
        p.z += p.dir * p.speed * dt;
        if (p.z < -112) p.dir = 1;
        else if (p.z > 9) p.dir = -1;
        set(strollers, i, p.x + roadX(p.z), p.z, p.dir < 0 ? Math.PI : 0, p.size);
      });
      skaters.forEach((p, i) => {
        p.a += (p.pace / p.r) * dt;
        const turn = p.pace > 0 ? 0 : Math.PI;
        set(skating, i, p.x + Math.cos(p.a) * p.r, p.z + Math.sin(p.a) * p.r, -p.a + turn, p.size);
      });
      for (const { mesh } of [strollers, skating]) mesh.instanceMatrix.needsUpdate = mesh.visible;
    },
  };
}

export async function buildWorld(shared: Uniforms, moon: THREE.Vector3, lite: boolean, progress: (done: number) => void): Promise<World> {
  const defines = lite ? { LITE: "" } : {};
  const solids: Circle[] = [];
  const shades: Shade[] = [];
  const builders: Builder[] = [];
  const steps = ZONES.length * 2 + 5;
  let step = 0;
  const report = async () => {
    progress(step++ / steps);
    await breathe();
  };

  for (const [i, zone] of ZONES.entries()) {
    await report();
    const b = new Builder(1200 + i * 17, zone.landmark);
    zone.build(b, solids, shades);
    builders.push(b);
  }

  await report();
  const planted = new Builder(4242);
  const scenery = new Scenery(planted, solids);
  builders.push(planted);
  const canopy = scenery.shade(moon);
  const field = new LightField(builders.map((b) => b.lights));
  const solid = new THREE.Group();
  const lights = new THREE.Group();
  const unmirrored = new THREE.Group();
  const houses = material(glsl.worldVertex, glsl.worldFragment, shared, { side: THREE.DoubleSide, defines });
  const bulbs = material(glsl.bulbVertex, glsl.bulbFragment, { ...shared, uBoost: { value: 1 } }, { ...additive, defines });
  const structures: Tile[] = [];
  const sparks: Glitter[] = [];
  let horizon = true;
  for (let b = builders.shift(); b; b = builders.shift()) {
    await report();
    // The first zone is the horizon: always in view, never thinned.
    if (horizon) {
      solid.add(new THREE.Mesh(surface(b, field.bake(b.pos, b.nor)), houses));
      const far = new THREE.Points(bulbGeometry(b), bulbs);
      far.onBeforeRender = () => {
        bulbs.uniforms.uBoost.value = 1;
        bulbs.uniformsNeedUpdate = true;
      };
      lights.add(far);
      horizon = false;
      continue;
    }
    structures.push(...tiles(b, field.bake(b.pos, b.nor), houses));
    sparks.push(...glitter(b, bulbs));
  }

  for (const t of structures) solid.add(...[t.main, t.trim].filter((m) => m !== undefined));
  lights.add(...sparks.map((s) => s.points));

  const ground = material(glsl.groundVertex, glsl.groundFragment, shared, { side: THREE.DoubleSide, defines });
  const pitch = lite ? 1.7 : 1.1;
  const across = range(-104, 104, lite ? 124 : 190, 1.35);
  const cuts = [92, 0, -60, -120, -200, -300, -400, -516];
  for (let i = 0; i < cuts.length - 1; i++) {
    if (i % 3 === 0) await report();
    unmirrored.add(new THREE.Mesh(groundPatch(across, range(cuts[i], cuts[i + 1], Math.round((cuts[i] - cuts[i + 1]) / pitch)), field, shades, moon, canopy, 1.5), ground));
  }
  unmirrored.add(new THREE.Mesh(groundPatch(range(FINE.x0, FINE.x1, lite ? 110 : 165), range(FINE.z1, FINE.z0, lite ? 110 : 165), field, shades, moon, canopy), ground));
  unmirrored.add(new THREE.Mesh(groundPatch(range(104, 560, 70), range(-300, -860, 90), field, [], moon, canopy), ground));
  unmirrored.add(new THREE.Mesh(groundPatch(range(36, 104, 30), range(-516, -860, 60), field, [], moon, canopy), ground));

  const glass = new THREE.Mesh(new THREE.SphereGeometry(BALL.r, 72, 48), material(glsl.glassVertex, glsl.glassFragment, shared, { ...additive, side: THREE.DoubleSide }));
  glass.position.set(0, BALL.y, BALL.z);
  unmirrored.add(glass);

  const flakes = lite ? 1300 : 2600;
  const rnd = rng(3);
  const snow = new THREE.BufferGeometry();
  snow.setAttribute("position", attr(Array.from({ length: flakes * 3 }, rnd), 3));
  snow.setAttribute("aSeed", attr(Array.from({ length: flakes * 3 }, rnd), 3));
  const snowfall = new THREE.Points(snow, material(glsl.snowVertex, glsl.snowFragment, shared, additive));
  snowfall.frustumCulled = false;
  unmirrored.add(snowfall);

  const blocks = scenery.blocks(material(glsl.worldVertex, glsl.worldFragment, shared, { side: THREE.DoubleSide, defines: { ...defines, SCATTER: "" } }), field);
  for (const { mesh, simple } of blocks) unmirrored.add(mesh, ...(simple ? [simple] : []));

  const crowd = people(shared);
  solid.add(...crowd.crowds.map((c) => c.mesh));

  const gap = (eye: THREE.Vector3, s: THREE.Sphere) => eye.distanceTo(s.center) - s.radius;
  const prune: World["prune"] = (eye, { scenery: share, reach, detail }) => {
    // A landmark is large enough for its trim to show from much farther than a door wreath.
    const landmarkDetail = reach * 0.5;
    for (const { main, trim, bounds, landmark } of structures) {
      const away = gap(eye, bounds);
      if (main) main.visible = landmark || away < reach;
      if (trim) trim.visible = away < (landmark ? landmarkDetail : detail);
    }
    for (const s of sparks) {
      s.share = Math.min(1, Math.max(0.1, (s.landmark ? landmarkDetail : detail) / Math.max(1, gap(eye, s.bounds))));
      s.points.geometry.setDrawRange(0, Math.ceil(s.total * s.share));
    }
    for (const block of blocks) block.arrange(eye, share, reach * 0.16);
    for (const { mesh, bounds } of crowd.crowds) mesh.visible = gap(eye, bounds) < reach * 0.45;
  };

  for (const group of [solid, lights, unmirrored]) releaseAfterUpload(group);
  progress(1);
  return { solid, lights, unmirrored, solids, prune, walkPeople: crowd.walk };
}
