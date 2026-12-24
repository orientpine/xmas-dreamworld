import * as THREE from "three";
import { Builder, v3 } from "./builder";
import { BAR, CUES } from "./cues";
import { gift, handwriting } from "./festive";
import { CASTLE, PLAZA, SUMMIT, terrainHeight } from "./layout";
import { clamp, lerp, rng, smoothstep } from "./noise";
import * as glsl from "./shaders";
import type { Course, Sleigh } from "./sleigh";
import { Trail } from "./trail";
import { additive, surface, type Uniforms } from "./world";

/** What the camera and the sky do at one moment of the ending. */
export interface Pose {
  eye: THREE.Vector3;
  yaw: number;
  pitch: number;
  fov: number;
  /** 0 black, 1 clear. */
  fade: number;
  /** 0 the usual sky, 1 covered by northern lights. */
  aurora: number;
  /** The ground is out of sight, so scenery and reflections may rest. */
  skyward: boolean;
}

const SLOTS = 6;
const SPARKS = 240;
const RISE = 0.95;
const GIFTS = 16;
const TREETOP = v3(PLAZA.x, 23.4, PLAZA.z);
const LETTERS = 12;
const PEN = { from: CUES.writing + 0.6, to: CUES.writing + 14.6 };
/** Far below the ground, while others have the stage. */
const AWAY = v3(0, -400, 0);

/** Launches in bars of the song: single shells, then small volleys. */
const VOLLEYS = [0, 1, 2, 2.35, 3.5, 4, 4.3, 4.6, 6, 6.5, 7.2, 8, 8.25, 8.5, 8.75, 10.2, 10.7, 12, 12.2, 12.4, 12.6, 12.8];
const TINTS: [number, number, number][] = [[1, 0.42, 0.1], [1, 0.12, 0.2], [0.25, 0.5, 1], [1, 0.7, 0.28], [0.2, 0.9, 0.42], [0.75, 0.25, 1]];

const curve = (...points: [number, number, number][]) => new THREE.CatmullRomCurve3(points.map((p) => v3(...p)), false, "centripetal");
/** Comes in along the line on which the tour leaves, so that the passenger feels no jolt. */
const BOARDING = curve([-120, 96, -300], [-80, 74, -240], [-48, 50, -196], [-19.6, 17.5, -167], [-17, 18, -152]);
const TOUR = curve(
  [-17, 18, -152], [-12, 21, -122], [-5, 29, -84], [0, 33, -36], [6, 36, 6], [36, 44, 10], [60, 52, -48], [50, 47, -128], [30, 48, -192],
  [58, 86, -246], [74, 108, -304], [38, 74, -368], [10, 57, -404], [58, 50, -440], [72, 64, -510], [38, 88, -592], [-42, 102, -566], [-54, 112, -484], [-62, 124, -410],
);

/** Point of the sleigh's round flight, from boarding to the cut to the moon and straight on after it. */
export function tourAt(t: number): THREE.Vector3 {
  if (t < CUES.ride) return BOARDING.getPointAt(1 - (1 - clamp((t - CUES.ride + 5) / 5)) ** 1.7);
  const length = CUES.moon - CUES.ride;
  if (t > CUES.moon) return TOUR.getPointAt(1).addScaledVector(TOUR.getTangentAt(1), (TOUR.getLength() / length) * (t - CUES.moon));
  const s = (t - CUES.ride) / length;
  return TOUR.getPointAt(lerp(s * s, s, smoothstep(0, 0.12, s)));
}

/** The text in the sky as one long pen path; lights are left only where the pen touches. */
function skyText(): { path: { p: THREE.Vector3; at: number }[]; ink: number[]; marks: number[] } {
  const place = (stroke: THREE.Vector3[], y: number) => {
    const line = new THREE.CatmullRomCurve3(stroke.map((p) => v3(PLAZA.x - p.x, y + p.y, -18)), false, "centripetal");
    return line.getSpacedPoints(Math.max(2, Math.round(line.getLength() / 0.55)));
  };
  const strokes = [...handwriting("Merry", LETTERS).map((s) => place(s, 80)), ...handwriting("Christmas", LETTERS).map((s) => place(s, 48))];
  const path: { p: THREE.Vector3; at: number }[] = [];
  const dots: { p: THREE.Vector3; at: number }[] = [];
  let run = 0;
  let last: THREE.Vector3 | undefined;
  for (const stroke of strokes) {
    for (const p of stroke) {
      run += last ? last.distanceTo(p) : 0;
      last = p;
      path.push({ p, at: run });
      dots.push({ p, at: run });
    }
  }
  for (const e of path) e.at /= run;
  return { path, ink: dots.flatMap((d) => d.p.toArray()), marks: dots.map((d) => d.at / run) };
}

/** Clears the castle's isle on high flights; returns how close it is, 0 to 1. */
export function skirtCastle(p: THREE.Vector3): number {
  const beside = smoothstep(135, 25, Math.abs(p.z - CASTLE.z)) * smoothstep(45, 68, p.y);
  p.x -= 74 * beside;
  return beside;
}

const flat = (a: THREE.Vector3, b: THREE.Vector3) => ({ yaw: Math.atan2(a.x - b.x, a.z - b.z), pitch: Math.asin(clamp((b.y - a.y) / Math.max(0.01, a.distanceTo(b)), -1, 1)) });
const turn = (from: number, to: number, t: number) => from + Math.atan2(Math.sin(to - from), Math.cos(to - from)) * t;

interface Shot { at: number; ease: number; fov: number; eye: (t: number) => THREE.Vector3; look: (t: number) => THREE.Vector3 }

/** The ending: each part has the stage to itself, and the camera turns to it. */
export class Celebration {
  readonly group = new THREE.Group();
  private t = 0;
  private start?: { eye: THREE.Vector3; yaw: number; pitch: number; fov: number };
  private leaving = Infinity;
  private readonly text = skyText();
  private readonly pen = new THREE.Vector2(0, 0);
  private readonly shells = Array.from({ length: SLOTS }, () => new THREE.Vector4(0, 0, 0, -99));
  private readonly tints = Array.from({ length: SLOTS }, () => new THREE.Vector4(1, 1, 1, RISE));
  private readonly sparks: THREE.Points;
  private readonly ink: THREE.Points;
  private readonly shards: THREE.Points;
  private readonly glitter: Trail;
  private readonly presents: THREE.InstancedMesh[];
  private readonly drops: { x: number; z: number; from: number; speed: number; spin: number; size: number }[];
  private readonly shardAt = Array.from({ length: 8 }, () => v3(0, 0, 0));
  private readonly shots: Shot[];
  private fired = 0;
  private burst = false;

  constructor(private readonly shared: Uniforms, sleigh: Sleigh, private readonly moon: THREE.Vector3, private readonly brief: boolean, private readonly boom: () => void) {
    const rnd = rng(88);
    const points = (attributes: Record<string, [number[], number]>, vertexShader: string, fragmentShader: string, uniforms: Uniforms, defines = {}) => {
      const g = new THREE.BufferGeometry();
      for (const [name, [data, size]] of Object.entries(attributes)) g.setAttribute(name, new THREE.BufferAttribute(new Float32Array(data), size));
      const p = new THREE.Points(g, new THREE.ShaderMaterial({ vertexShader, fragmentShader, uniforms: { ...shared, ...uniforms }, defines, ...additive }));
      p.frustumCulled = false;
      this.group.add(p);
      return p;
    };

    const dir: number[] = [];
    const spark: number[] = [];
    // Slots take turns, so that drawing fewer points thins every burst alike.
    for (let i = 0; i < SPARKS * SLOTS; i++) {
      const slot = i % SLOTS;
      const k = Math.floor(i / SLOTS);
      const y = rnd() * 2 - 1;
      const a = rnd() * Math.PI * 2;
      const ring = slot % 3 === 1 && k % 3 === 0;
      const v = ring ? v3(Math.cos(a), 0.35 * Math.sin(a), Math.sin(a)).multiplyScalar(1.35) : v3(Math.cos(a) * Math.sqrt(1 - y * y), y, Math.sin(a) * Math.sqrt(1 - y * y));
      v.multiplyScalar(ring ? 1 : k % 4 === 0 ? 0.3 + 0.5 * rnd() : 0.86 + 0.14 * rnd());
      dir.push(v.x, v.y, v.z);
      spark.push(slot, rnd(), [33, 28, 21][slot % 3]);
    }
    this.sparks = points({ position: [dir, 3], aDir: [dir, 3], aSpark: [spark, 3] }, glsl.fireworkVertex, glsl.bulbFragment.replace("varying float vSoft;", "const float vSoft = 0.0;"), { uShell: { value: this.shells }, uTint: { value: this.tints } }, { SLOTS });
    this.ink = points({ position: [this.text.ink, 3], aAt: [this.text.marks, 1] }, glsl.inkVertex, glsl.bulbFragment.replace("varying float vSoft;", "const float vSoft = 0.0;"), { uPen: { value: this.pen } });
    this.shards = points({ position: [Array(24).fill(0), 3], aSize: [Array(8).fill(0), 1] }, glsl.shardVertex, glsl.shardFragment, {});
    this.glitter = new Trail(shared, 700, 1.5, 0.3);
    this.group.add(this.glitter.points);

    const paper = new THREE.ShaderMaterial({ vertexShader: glsl.worldVertex, fragmentShader: glsl.worldFragment, uniforms: shared, side: THREE.DoubleSide, defines: { SCATTER: "" } });
    this.presents = [7, 9, 14].map((seed) => {
      const b = new Builder(seed);
      gift(b, 0, -0.4, 0, 1, 0);
      const g = surface(b, new Float32Array(b.pos.length));
      g.setAttribute("aWarm", new THREE.InstancedBufferAttribute(new Float32Array(GIFTS * 3).map((_, i) => [0.75, 0.48, 0.3][i % 3]), 3));
      const mesh = new THREE.InstancedMesh(g, paper, GIFTS);
      mesh.frustumCulled = false;
      this.group.add(mesh);
      return mesh;
    });
    this.drops = Array.from({ length: GIFTS * 3 }, () => ({ x: (rnd() - 0.5) * 38, z: -118 - rnd() * 34, from: CUES.gifts + 0.6 + rnd() * 5, speed: 4.6 + rnd() * 1.8, spin: rnd() * 6, size: 0.8 + rnd() * 0.7 }));

    const front = (t: number) => { const a = -0.22 + t * 0.022; return v3(-Math.sin(a) * 30, 8.5 + t * 0.12, PLAZA.z + Math.cos(a) * 30); };
    this.shots = [
      { at: 0, ease: 5.6, fov: 62, eye: front, look: () => v3(0, 12.5, PLAZA.z) },
      { at: CUES.wave - 1.5, ease: 3, fov: 66, eye: (t) => v3(-30 + (t - CUES.wave) * 0.5, 50, -186), look: () => v3(4, 4, -82) },
      { at: CUES.writing - 1.9, ease: 2.6, fov: 64, eye: () => v3(0, 20, -120), look: () => v3(0, 68, -18) },
      { at: CUES.fireworks - 1.9, ease: 3, fov: 66, eye: (t) => v3(0, 17 + (t - CUES.fireworks) * 0.12, -102), look: () => v3(0, 66, -222) },
      { at: CUES.aurora - 1.6, ease: 3, fov: 78, eye: () => v3(0, 19.8, -102), look: (t) => v3(-66 + (t - CUES.aurora) * 7, 132, -196) },
      { at: CUES.gifts - 1.9, ease: 3, fov: 66, eye: () => v3(0, 3.4, -108), look: () => v3(0, 13.5, PLAZA.z) },
      { at: CUES.ride - 1.6, ease: 3.2, fov: 72, eye: () => sleigh.seat(this.course()), look: (t) => tourAt(t + 1.5).add(v3(0, -1.5, 0)).lerp(tourAt(t + 0.9).add(v3(0, 6, 0)), 0.5) },
    ];
    this.group.visible = false;
  }

  get active(): boolean {
    return this.start !== undefined;
  }

  get time(): number {
    return this.t;
  }

  begin(from: { eye: THREE.Vector3; yaw: number; pitch: number; fov: number }, at = 0): void {
    this.start = from;
    this.t = at;
    this.leaving = Infinity;
    this.fired = VOLLEYS.filter((v) => CUES.fireworks + 0.2 + v * BAR < at).length;
    this.burst = at > CUES.lit;
    for (const s of this.shells) s.w = -99;
    this.group.visible = true;
  }

  /** Fades to black, then ends. */
  leave(): void {
    this.leaving = Math.min(this.leaving, this.t + 0.6);
  }

  /** Moves everything on by `dt` seconds; undefined once it is over. `share` thins the sparks on slower devices. */
  update(dt: number, share: number): Pose | undefined {
    const start = this.start!;
    this.t += dt;
    const { t } = this;
    const end = this.brief ? CUES.writing : CUES.end;
    if (t >= Math.min(end, this.leaving)) {
      this.start = undefined;
      this.group.visible = false;
      this.shared.uWave.value.set(0, 0);
      this.shared.uGrand.value.set(1, 0);
      return undefined;
    }
    const time: number = this.shared.uTime.value;
    this.shared.uGrand.value.set(smoothstep(CUES.lit, CUES.lit + 3.4, t) * 1.1 - 0.05, smoothstep(0, 1.2, t));
    this.shared.uWave.value.set(t - CUES.wave, 1 - smoothstep(CUES.writing - 2, CUES.writing + 0.2, t));
    this.pen.set(clamp((t - PEN.from) / (PEN.to - PEN.from)) * 1.001, 1 - smoothstep(CUES.fireworks - 1.6, CUES.fireworks - 0.2, t));
    this.ink.visible = t > PEN.from && t < CUES.fireworks;
    this.fire(time, share);
    this.rain(time, dt);

    const pose = t < CUES.moon ? this.direct(start) : this.moonrise();
    this.flyStars(time, dt, pose);
    pose.fade *= smoothstep(0, 0.6, Math.min(end, this.leaving) - t);
    return pose;
  }

  private direct(start: { eye: THREE.Vector3; yaw: number; pitch: number; fov: number }): Pose {
    const { t } = this;
    const index = this.shots.filter((s) => t >= s.at).length - 1;
    const shot = this.shots[index];
    const view = (s: Shot) => { const eye = s.eye(t); return { eye, ...flat(eye, s.look(t)), fov: s.fov }; };
    const from = index > 0 ? view(this.shots[index - 1]) : { ...start, eye: start.eye.clone() };
    const to = view(shot);
    const e = this.brief ? 1 : smoothstep(shot.at, shot.at + shot.ease, t);
    const eye = from.eye.clone().lerp(to.eye, e);
    if (index === 0) {
      eye.y += Math.min(46, from.eye.distanceTo(to.eye) * 0.14) * Math.sin(e * Math.PI);
      skirtCastle(eye);
    }
    return {
      eye, yaw: turn(from.yaw, to.yaw, e), pitch: lerp(from.pitch, to.pitch, e), fov: lerp(from.fov, to.fov, e),
      fade: 1 - smoothstep(CUES.moon - 0.9, CUES.moon - 0.1, t),
      aurora: smoothstep(CUES.aurora, CUES.aurora + 3.5, t) * (1 - smoothstep(CUES.gifts - 1.5, CUES.gifts + 1, t)),
      skyward: t > CUES.writing && t < CUES.gifts - 1.9,
    };
  }

  /** A long lens from the summit: the team crosses the moon. */
  private moonrise(): Pose {
    const eye = v3(SUMMIT.x, SUMMIT.y + 5, SUMMIT.z);
    return { eye, ...flat(eye, eye.clone().add(this.moon)), fov: 19, fade: smoothstep(CUES.moon, CUES.moon + 1, this.t), aurora: 0, skyward: true };
  }

  /** Where the sleigh flies while it takes part; out of sight while others have the stage. */
  course(): Course {
    const { t } = this;
    // The scene is chosen by the present moment, so that looking ahead never strays onto the next one's path.
    const at = (when: number): THREE.Vector3 => {
      if (t >= CUES.moon) {
        const s = (when - CUES.moon) / (CUES.end - CUES.moon);
        const side = v3(0, 1, 0).cross(this.moon).normalize();
        return v3(SUMMIT.x, SUMMIT.y + 5, SUMMIT.z).addScaledVector(this.moon, 460).addScaledVector(side, lerp(120, -120, s)).add(v3(0, 9 * Math.sin(s * Math.PI) - 5, 0));
      }
      if (t > CUES.ride - 5) return tourAt(when);
      if (t > CUES.writing - 2 && t < CUES.fireworks) return this.penAt(when);
      if (t > CUES.gifts - 0.5 && t < CUES.gifts + 6) {
        const s = (when - CUES.gifts + 0.5) / 6.5;
        return v3(lerp(-95, 95, s), 40 + 8 * s, PLAZA.z + 6 - 26 * Math.sin(s * Math.PI));
      }
      return AWAY.clone();
    };
    const writing = t < CUES.fireworks;
    const here = at(t);
    const step = writing ? 0.32 : 0.12;
    const ahead = at(t + step).sub(here).normalize();
    const later = writing ? ahead : at(t + 0.9).sub(at(t + 0.6)).normalize();
    if (ahead.lengthSq() < 0.5) ahead.set(0, 0, 1);
    return { at: here, ahead, later, scale: writing ? 0.62 : t > CUES.moon ? 3 : 1.9 };
  }

  private penAt(when: number): THREE.Vector3 {
    const { path } = this.text;
    if (when < PEN.from) return v3(110, 104, -60).lerp(path[0].p, smoothstep(CUES.writing - 2, PEN.from, when));
    if (when > PEN.to) return path[path.length - 1].p.clone().lerp(v3(-190, 150, 30), ((when - PEN.to) / (CUES.fireworks - PEN.to)) ** 1.5);
    const at = (when - PEN.from) / (PEN.to - PEN.from);
    const i = Math.max(1, path.findIndex((e) => e.at >= at));
    const [a, b] = [path[i - 1], path[i]];
    return a.p.clone().lerp(b.p, clamp((at - a.at) / Math.max(1e-6, b.at - a.at)));
  }

  /** The shards leave one by one from in front of the visitor and spiral into the tree's tip. */
  private flyStars(time: number, dt: number, pose: Pose): void {
    const { t } = this;
    this.shards.visible = t < CUES.lit + 0.2;
    if (!this.shards.visible) return;
    const where = this.shards.geometry.getAttribute("position") as THREE.BufferAttribute;
    const size = this.shards.geometry.getAttribute("aSize") as THREE.BufferAttribute;
    const right = v3(Math.cos(pose.yaw), 0, -Math.sin(pose.yaw));
    const ahead = v3(-Math.sin(pose.yaw) * Math.cos(pose.pitch), Math.sin(pose.pitch), -Math.cos(pose.yaw) * Math.cos(pose.pitch));
    this.shardAt.forEach((from, i) => {
      const leave = 0.9 + i * 0.22;
      const arrive = 5 + i * 0.13;
      if (t < leave) from.copy(pose.eye).addScaledVector(ahead, 5).addScaledVector(right, (i - 3.5) * 0.75).add(v3(0, 0.5 + 0.5 * Math.sin((i / 7) * Math.PI), 0));
      const s = clamp((t - leave) / (arrive - leave));
      const p = from.clone().lerp(TREETOP, s * s * (3 - 2 * s));
      const swirl = Math.sin(s * Math.PI) * Math.min(7, from.distanceTo(TREETOP) * 0.1);
      p.add(v3(Math.cos(t * 3 + i) * swirl, Math.sin(t * 3 + i) * swirl * 0.6 + swirl, Math.sin(t * 3 + i) * swirl));
      const before = v3(where.getX(i), where.getY(i), where.getZ(i));
      where.setXYZ(i, p.x, p.y, p.z);
      size.setX(i, s >= 1 ? 0 : smoothstep(i * 0.1, i * 0.1 + 0.4, t) * lerp(0.7, 4.5, s));
      if (s > 0 && s < 1 && before.distanceTo(p) < 30) this.glitter.shed(time, dt, 45, before, p, 0.4);
    });
    where.needsUpdate = size.needsUpdate = true;
  }

  private launch(slot: number, x: number, y: number, z: number, tint: [number, number, number], rise: number): void {
    this.shells[slot].set(x, y, z, this.shared.uTime.value);
    this.tints[slot].set(...tint, rise);
  }

  private fire(time: number, share: number): void {
    const { t } = this;
    if (!this.burst && t > CUES.lit) {
      this.burst = true;
      this.launch(0, TREETOP.x, TREETOP.y, TREETOP.z, [0.7, 0.85, 1], 0);
    }
    while (this.fired < VOLLEYS.length && t > CUES.fireworks + 0.2 + VOLLEYS[this.fired] * BAR) {
      const n = this.fired++;
      this.launch(n % SLOTS, Math.sin(n * 2.4) * 62, 82 + 24 * Math.sin(n * 1.7 + 1), -216 - 14 * Math.cos(n * 3.1), TINTS[(n * 5) % TINTS.length], RISE);
      this.boom();
    }
    this.sparks.visible = this.shells.some((s) => time - s.w < 4);
    this.sparks.geometry.setDrawRange(0, SLOTS * Math.ceil(SPARKS * share));
  }

  private rain(time: number, dt: number): void {
    const { t } = this;
    const on = t > CUES.gifts && t < CUES.ride + 1;
    const m = new THREE.Matrix4();
    const turned = new THREE.Euler();
    this.presents.forEach((mesh) => { mesh.visible = on; });
    if (!on) return;
    this.drops.forEach((d, i) => {
      const age = t - d.from;
      const y = 32 - d.speed * age;
      const shown = age > 0 && y > terrainHeight(d.x, d.z) - 1;
      const s = shown ? d.size : 0;
      const x = d.x + Math.sin(age * 1.3 + d.spin) * 0.8;
      this.presents[i % 3].setMatrixAt(Math.floor(i / 3), m.makeRotationFromEuler(turned.set(age * 0.7 + d.spin, age * 1.1, 0.4)).scale(v3(s, s, s)).setPosition(x, y, d.z));
      if (shown) this.glitter.shed(time, dt, 9, v3(x, y + 0.6, d.z), v3(x, y + 1.6, d.z), 0.7);
    });
    for (const mesh of this.presents) mesh.instanceMatrix.needsUpdate = true;
  }
}
