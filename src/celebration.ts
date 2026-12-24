import * as THREE from "three";
import { Builder, v3 } from "./builder";
import { CUES } from "./cues";
import { gift, handwriting } from "./festive";
import { fairy } from "./guide";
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
  /** 0 the usual sky, 1 without the cloud behind the writing and the fireworks. */
  clear: number;
  /** How far the visitor may look around on their own, 0 to 1. */
  free: number;
}

/** Bursts alive at once, and the comets in each; a comet is a spark and two dimmer ones on its tail. */
const SLOTS = 10;
const COMETS = 150;
const TAIL = 3;
const RISE = 0.95;
const GIFTS = 16;
const TREETOP = v3(PLAZA.x, 23.4, PLAZA.z);
const LETTERS = 12;
const PEN = { from: CUES.writing + 1.4, to: CUES.writing + 12.2 };
/** The finished writing glints once, then fades as the camera turns to the fireworks. */
const DRY = CUES.fireworks + 0.3;
/** Far below the ground, while others have the stage. */
const AWAY = v3(0, -400, 0);

type Tint = [number, number, number];
/** Burst shapes, numbered as in the shader. */
const FORM = { flower: 0, willow: 1, ring: 2, heart: 3, star: 4, twice: 5, falls: 6 } as const;
const GOLD: Tint = [1, 0.5, 0.12];
const ROSE: Tint = [1, 0.1, 0.24];
const BLUE: Tint = [0.16, 0.4, 1];
const MINT: Tint = [0.12, 0.95, 0.45];
const LILAC: Tint = [0.68, 0.22, 1];
const PEARL: Tint = [0.85, 0.9, 1];
interface Volley { at: number; form: number; x: number; y: number; tint: Tint; heart: Tint; reach: number }
const volley = (at: number, form: number, x: number, y: number, tint: Tint, heart: Tint, reach: number): Volley => ({ at: CUES.fireworks - 1.9 + at, form, x, y, tint, heart, reach });
/** One kind after another on the beat of the carol; then, with the second verse, all of them. Seconds of the burst after the scene begins. */
const VOLLEYS: Volley[] = [
  volley(3.8, FORM.flower, 4, 88, GOLD, ROSE, 47),
  // The slow willows come first, so that their embers are gone when the heart opens.
  volley(5.7, FORM.willow, -18, 98, GOLD, GOLD, 42), volley(6.35, FORM.willow, 26, 94, GOLD, GOLD, 39),
  volley(7.6, FORM.ring, -34, 80, BLUE, PEARL, 35), volley(8, FORM.ring, 34, 92, LILAC, GOLD, 35),
  volley(9.5, FORM.heart, 0, 92, ROSE, [1, 0.45, 0.6], 35),
  volley(11.4, FORM.star, -4, 84, GOLD, PEARL, 39),
  volley(13.3, FORM.twice, -30, 86, MINT, GOLD, 35), volley(13.95, FORM.twice, 32, 90, ROSE, BLUE, 35),
  volley(15.2, FORM.flower, -44, 80, LILAC, PEARL, 39), volley(15.5, FORM.flower, 0, 100, ROSE, GOLD, 49), volley(15.8, FORM.flower, 44, 82, BLUE, PEARL, 39),
  volley(16.6, FORM.ring, -36, 98, GOLD, ROSE, 33), volley(16.9, FORM.heart, 26, 90, ROSE, PEARL, 26),
  volley(17.6, FORM.twice, 0, 88, GOLD, MINT, 44), volley(17.9, FORM.flower, -48, 92, MINT, GOLD, 36), volley(18.2, FORM.flower, 48, 94, LILAC, ROSE, 36),
  volley(19, FORM.falls, 0, 100, GOLD, PEARL, 69), volley(19.1, FORM.willow, -34, 108, GOLD, GOLD, 44), volley(19.2, FORM.willow, 34, 108, GOLD, GOLD, 44),
];

const curve = (...points: [number, number, number][]) => new THREE.CatmullRomCurve3(points.map((p) => v3(...p)), false, "centripetal");
/** Glides in over the visitor's shoulder and comes to rest beside them, level and already facing the way out. */
const LANDING = curve([-92, 72, -240], [-66, 58, -214], [-38, 40, -194], [-20, 25, -176], [-13.6, 16, -158], [-13, 12.6, -149], [-13, 12.5, -144], [-13, 12.5, -140]);
const TOUR = curve(
  [-13, 12.5, -140], [-13, 12.5, -137], [-13, 12.8, -133], [-11.5, 16, -121], [-7, 25.5, -102], [-3, 33, -72], [-1, 38, -36], [5, 42, -2], [22, 46, 25], [48, 50, 32], [74, 54, 12], [84, 56, -32],
  [74, 56, -86], [58, 57, -138], [52, 66, -190], [62, 86, -246], [72, 100, -302], [62, 88, -358], [52, 70, -408], [58, 62, -456], [74, 70, -512], [64, 88, -570], [14, 98, -606], [-38, 106, -580], [-60, 114, -516], [-64, 122, -446], [-60, 128, -386],
);

/** Share of the ride during which the sleigh gathers speed. */
const PULL = 0.16;

/** Point of the sleigh's round flight, from its landing to the cut to the moon and straight on after it. */
export function tourAt(t: number): THREE.Vector3 {
  if (t < CUES.ride) return LANDING.getPointAt(1 - (1 - clamp((t - CUES.landing) / (CUES.boarding - CUES.landing))) ** 2);
  const length = CUES.moon - CUES.ride;
  if (t > CUES.moon) return TOUR.getPointAt(1).addScaledVector(TOUR.getTangentAt(1), (TOUR.getLength() / length / (1 - PULL / 2)) * (t - CUES.moon));
  const s = (t - CUES.ride) / length;
  return TOUR.getPointAt((s < PULL ? s ** 2 / (2 * PULL) : s - PULL / 2) / (1 - PULL / 2));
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
const wrap = (angle: number) => Math.atan2(Math.sin(angle), Math.cos(angle));

/** `half` metres on either side of the point looked at stay in view on any screen; narrow ones step `back` for it. */
interface Shot { at: number; ease: number; fov: number; half?: number; back?: THREE.Vector3; eye: (t: number) => THREE.Vector3; look: (t: number) => THREE.Vector3 }

/** The ending: each part has the stage to itself, and the camera turns to it. */
export class Celebration {
  readonly group = new THREE.Group();
  private t = 0;
  private start?: { eye: THREE.Vector3; yaw: number; pitch: number; fov: number };
  private leaving = Infinity;
  private readonly text = skyText();
  private readonly pen = v3(0, 0, -1);
  private readonly writer: ReturnType<typeof fairy>;
  private readonly dust: Trail;
  private readonly shells = Array.from({ length: SLOTS }, () => new THREE.Vector4(0, 0, 0, -99));
  private readonly tints = Array.from({ length: SLOTS }, () => new THREE.Vector4(1, 1, 1, RISE));
  /** Second colour and shape of each burst, and how far it reaches. */
  private readonly hearts = Array.from({ length: SLOTS }, () => new THREE.Vector4(1, 1, 1, 0));
  private readonly reaches: number[] = Array(SLOTS).fill(30);
  private readonly sparks: THREE.Points;
  private readonly ink: THREE.Points;
  private readonly shards: THREE.Points;
  private readonly glitter: Trail;
  private readonly presents: THREE.InstancedMesh[];
  private readonly drops: { x: number; z: number; from: number; speed: number; spin: number; size: number }[];
  private readonly shardAt = Array.from({ length: 8 }, () => v3(0, 0, 0));
  private readonly shots: Shot[];
  private fired = 0;
  private readonly glow = v3(0, 0, 0);
  private burst = false;
  private turning = { index: -1, by: 0 };

  constructor(private readonly shared: Uniforms, sleigh: Sleigh, private readonly moon: THREE.Vector3, private readonly brief: boolean) {
    const rnd = rng(88);
    const points = (attributes: Record<string, [number[], number]>, vertexShader: string, fragmentShader: string, uniforms: Uniforms, defines = {}) => {
      const g = new THREE.BufferGeometry();
      for (const [name, [data, size]] of Object.entries(attributes)) g.setAttribute(name, new THREE.BufferAttribute(new Float32Array(data), size));
      const p = new THREE.Points(g, new THREE.ShaderMaterial({ vertexShader, fragmentShader, uniforms: { ...shared, ...uniforms }, defines, ...additive }));
      p.frustumCulled = false;
      this.group.add(p);
      return p;
    };

    const sharp = glsl.bulbFragment.replace("varying float vSoft;", "const float vSoft = 0.0;").replace("varying float vPx;", "const float vPx = 99.0;");
    const seeds: number[] = [];
    const slots: number[] = [];
    // Slots take turns, so that drawing fewer points thins every burst alike. Irrational steps spread any
    // number of comets over the whole outline, and the choice of those inside it, so a thinned heart stays whole.
    for (let k = 0; k < COMETS; k++) {
      for (let slot = 0; slot < SLOTS; slot++) {
        const comet = [(k * 0.618034 + rnd() / COMETS) % 1, rnd(), (k * 0.56984 + rnd() / COMETS) % 1];
        for (let tail = 0; tail < TAIL; tail++) {
          seeds.push(...comet, tail);
          slots.push(slot);
        }
      }
    }
    this.sparks = points({ position: [Array(slots.length * 3).fill(0), 3], aSeed: [seeds, 4], aSlot: [slots, 1] }, glsl.fireworkVertex, sharp, { uShell: { value: this.shells }, uTint: { value: this.tints }, uHeart: { value: this.hearts }, uReach: { value: this.reaches } }, { SLOTS });
    this.ink = points({ position: [this.text.ink, 3], aAt: [this.text.marks, 1] }, glsl.inkVertex, sharp, { uPen: { value: this.pen } });
    this.shards = points({ position: [Array(24).fill(0), 3], aSize: [Array(8).fill(0), 1] }, glsl.shardVertex, glsl.shardFragment, {});
    this.glitter = new Trail(shared, 700, 1.5, 0.3);
    this.writer = fairy(shared, v3(0, 0, 0), 0);
    this.dust = new Trail(shared, 280, 1.9, 1.7, 0);
    this.group.add(this.glitter.points, this.writer, this.dust.points);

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
    this.drops = Array.from({ length: GIFTS * 3 }, () => ({ x: (rnd() - 0.5) * 38, z: -118 - rnd() * 34, from: CUES.gifts + 0.6 + rnd() * 3, speed: 4.6 + rnd() * 1.8, spin: rnd() * 6, size: 0.8 + rnd() * 0.7 }));

    /** Arrives above the roofs, in line with the street, and sinks before the tree. */
    const front = (t: number) => { const a = -0.1 + t * 0.022; return v3(-Math.sin(a) * 30, lerp(23, 9.8, smoothstep(4.4, CUES.wave - 4.6, t)), PLAZA.z + Math.cos(a) * 30); };
    /** Once round the tree and up, so that the town turns past instead of the visitor turning on the spot. */
    const round = (t: number) => smoothstep(CUES.wave - 4.6, CUES.wave + 6, t);
    const orbit = (t: number) => {
      const k = round(t);
      const a = -0.1 + (CUES.wave - 4.6) * 0.022 + 2.68 * k;
      // Inside the ring of houses until it is above their roofs.
      const r = lerp(30, 54, k) - 20 * Math.sin(k * Math.PI);
      return v3(-Math.sin(a) * r, lerp(46, 9.8, (1 - k) ** 2), PLAZA.z + Math.cos(a) * r);
    };
    // With reduced motion one still view over the tree and the street shows it all.
    const still: Shot = { at: 0, ease: 0, fov: 66, eye: () => orbit(CUES.wave + 6), look: () => v3(4, 4, -96) };
    /** Nearer to the fairy while she writes, and back again to see all of it. */
    const near = (t: number) => smoothstep(PEN.from - 0.6, PEN.from + 3.6, t) * (1 - smoothstep(PEN.to - 4, PEN.to + 0.2, t));
    this.shots = brief ? [still] : [
      { at: 0, ease: 5.8, fov: 62, eye: front, look: () => v3(0, 12.5, PLAZA.z) },
      { at: CUES.wave - 4.6, ease: 2, fov: 66, eye: orbit, look: (t) => v3(4 * round(t), lerp(12.5, 4, round(t)), lerp(PLAZA.z, -96, round(t))) },
      { at: CUES.writing - 2.2, ease: 4.4, fov: 64, half: 71, back: v3(0, 3, -40), eye: (t) => v3(-12, 20, -122).lerp(v3(-8, 34, -96), near(t)), look: (t) => v3(-1, 66, -18).lerp(this.drift(t), 0.4 * near(t)) },
      { at: CUES.fireworks - 0.6, ease: 4, fov: 68, half: 58, back: v3(0, 3, -40), eye: (t) => v3(-13, 18 + (t - CUES.fireworks) * 0.1, -125), look: () => v3(0, 68, -20) },
      { at: CUES.gifts - 1.6, ease: 4.6, fov: 66, eye: () => v3(-13, 5.5, -164), look: () => v3(-2, 12.5, -139) },
      { at: CUES.landing + 0.4, ease: 4.6, fov: 68, eye: () => v3(-18.5, 18, -170), look: () => v3(-12, 15, -140) },
      { at: CUES.boarding, ease: 2.7, fov: 72, eye: () => sleigh.seat(this.course()), look: (t) => tourAt(t + 1.5).add(v3(0, -1.5, 0)).lerp(tourAt(t + 0.9).add(v3(0, 6, 0)), 0.5) },
    ];
    this.group.visible = false;
  }

  /** The dots of light that make up the writing in the sky. */
  writing(): THREE.Vector3[] {
    return this.text.path.map((e) => e.p.clone());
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
    this.turning = { index: -1, by: 0 };
    this.fired = VOLLEYS.filter((v) => v.at - RISE < at).length;
    this.burst = at > CUES.lit;
    this.glow.set(0, 0, 0);
    for (const s of this.shells) s.w = -99;
    this.group.visible = true;
  }

  /** Fades to black, then ends. */
  leave(): void {
    this.leaving = Math.min(this.leaving, this.t + 0.6);
  }

  /** Moves everything on by `dt` seconds; undefined once it is over. `share` thins the sparks on slower devices. */
  update(dt: number, share: number, aspect: number): Pose | undefined {
    const start = this.start!;
    this.t += dt;
    const { t } = this;
    const end = this.brief ? CUES.writing - 2.2 : CUES.end;
    if (t >= Math.min(end, this.leaving)) {
      this.start = undefined;
      this.group.visible = false;
      this.shared.uWave.value.set(0, 0);
      this.shared.uGrand.value.set(1, 0);
      this.shared.uFlash.value.set(0, 0, 0);
      return undefined;
    }
    const time: number = this.shared.uTime.value;
    this.shared.uGrand.value.set(smoothstep(CUES.lit, CUES.lit + 3.4, t) * 1.1 - 0.05, smoothstep(0, 1.2, t));
    this.shared.uWave.value.set(t - CUES.wave, 1 - smoothstep(CUES.writing - 2, CUES.writing + 0.2, t));
    this.pen.set(clamp((t - PEN.from) / (PEN.to - PEN.from)) * 1.001, 1 - smoothstep(DRY - 1.3, DRY, t), lerp(-0.6, 1.6, clamp((t - PEN.to) / 2)));
    this.ink.visible = t > PEN.from && t < DRY;
    this.fire(time, dt, share);
    this.rain(time, dt);

    const pose = t < CUES.moon ? this.direct(start, aspect) : this.moonrise();
    this.flyStars(time, dt, pose);
    this.write(time, dt, pose);
    pose.fade *= smoothstep(0, 0.6, Math.min(end, this.leaving) - t);
    return pose;
  }

  private direct(start: { eye: THREE.Vector3; yaw: number; pitch: number; fov: number }, aspect: number): Pose {
    const { t } = this;
    const index = this.shots.filter((s) => t >= s.at).length - 1;
    const shot = this.shots[index];
    const view = (s: Shot) => {
      const eye = s.eye(t);
      const look = s.look(t);
      if (s.back) eye.addScaledVector(s.back, smoothstep(1.2, 0.6, aspect));
      const wide = s.half ? 2 * Math.atan(s.half / (eye.distanceTo(look) * aspect)) * (180 / Math.PI) : 0;
      return { eye, ...flat(eye, look), fov: Math.max(s.fov, wide) };
    };
    const from = index > 0 ? view(this.shots[index - 1]) : { ...start, eye: start.eye.clone() };
    const to = view(shot);
    const e = this.brief ? 1 : smoothstep(shot.at, shot.at + shot.ease, t);
    const eye = from.eye.clone().lerp(to.eye, e);
    // The way round is settled when the scene changes; a half turn must not change its mind midway.
    if (index !== this.turning.index) this.turning = { index, by: wrap(to.yaw - from.yaw) };
    const by = this.turning.by + wrap(to.yaw - from.yaw - this.turning.by);
    if (index === 0 && !this.brief) {
      eye.y += clamp(from.eye.distanceTo(to.eye) * 0.14, 26, 46) * Math.sin(e * Math.PI);
      skirtCastle(eye);
    }
    return {
      eye, yaw: from.yaw + by * e, pitch: lerp(from.pitch, to.pitch, e), fov: lerp(from.fov, to.fov, e),
      fade: (this.brief ? smoothstep(0, 0.8, t) : 1) * (1 - smoothstep(CUES.moon - 0.9, CUES.moon - 0.1, t)),
      clear: smoothstep(CUES.writing - 2.2, CUES.writing + 2.2, t) * (1 - smoothstep(CUES.gifts - 1.6, CUES.gifts + 2.4, t)),
      free: smoothstep(CUES.ride, CUES.ride + 1.5, t) * (1 - smoothstep(CUES.moon - 2.6, CUES.moon - 0.9, t)),
    };
  }

  /** A long lens from the summit: the team crosses the moon. */
  private moonrise(): Pose {
    const eye = v3(SUMMIT.x, SUMMIT.y + 5, SUMMIT.z);
    return { eye, ...flat(eye, eye.clone().add(this.moon)), fov: 19, fade: smoothstep(CUES.moon, CUES.moon + 1, this.t), clear: 0, free: 0 };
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
      if (t > CUES.landing) return tourAt(when);
      if (t > CUES.gifts - 0.5 && t < CUES.gifts + 6) {
        const s = (when - CUES.gifts + 0.5) / 6.5;
        return v3(lerp(-95, 95, s), 44 + 6 * s, PLAZA.z + 34 - 12 * Math.sin(s * Math.PI));
      }
      return AWAY.clone();
    };
    const here = at(t);
    const ahead = at(t + 0.12).sub(here).normalize();
    const later = at(t + 0.9).sub(at(t + 0.6)).normalize();
    if (ahead.lengthSq() < 0.5) ahead.set(0, 0, 1);
    return { at: here, ahead, later, scale: t > CUES.moon ? 3 : 1.9 };
  }

  /** The fairy rises from the town, writes, watches the glint pass and flies off. */
  private write(time: number, dt: number, { eye }: Pose): void {
    const { t } = this;
    const { uAt, uSize, uTilt } = this.writer.material.uniforms;
    this.writer.visible = t > CUES.writing - 2 && t < CUES.fireworks;
    this.dust.points.visible = t > CUES.writing - 2 && t < CUES.fireworks + 2.5;
    if (!this.writer.visible) return;
    const tip = this.penAt(t);
    // As large to the eye near the roofs as high up in the sky; upright screens stand further back.
    const size = 0.25 * Math.min(110, tip.distanceTo(eye)) * smoothstep(CUES.writing - 2, CUES.writing - 1, t);
    uSize.value = size;
    uTilt.value = clamp((this.drift(t + 0.3).x - this.drift(t - 0.3).x) * 0.03, -0.4, 0.4);
    this.dust.shed(time, dt, 110, this.penAt(t - dt), tip, 3);
    // The tip of her wand, not she herself, is on the line.
    uAt.value.copy(tip).add(v3(-0.14 * size, 0.16 * size + Math.sin(t * 2.4) * 0.6, -1));
  }

  /** Where the writing has got to, without the ups and downs of the letters. */
  private drift(when: number): THREE.Vector3 {
    const mean = v3(0, 0, 0);
    for (let i = -4; i <= 4; i++) mean.addScaledVector(this.penAt(when + i * 0.35), 1 / 9);
    return mean;
  }

  private penAt(when: number): THREE.Vector3 {
    const { path } = this.text;
    if (when < PEN.from) return v3(8, 8, -98).lerp(path[0].p, smoothstep(CUES.writing - 2, PEN.from, when));
    if (when > PEN.to) return path[path.length - 1].p.clone().lerp(v3(-190, 150, 30), clamp((when - PEN.to - 1) / (CUES.fireworks - PEN.to - 1)) ** 2);
    const at = (when - PEN.from) / (PEN.to - PEN.from);
    // Asked for dozens of times a frame, so the place is found by halving.
    let i = 1;
    for (let end = path.length - 1; i < end;) {
      const mid = (i + end) >> 1;
      if (path[mid].at >= at) end = mid;
      else i = mid + 1;
    }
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

  private launch(slot: number, { form, x, y, tint, heart, reach }: Omit<Volley, "at">, z: number, rise: number): void {
    this.shells[slot].set(x, y, z, this.shared.uTime.value);
    this.tints[slot].set(...tint, rise);
    this.hearts[slot].set(...heart, form);
    this.reaches[slot] = reach;
  }

  private fire(time: number, dt: number, share: number): void {
    const { t } = this;
    if (!this.burst && t > CUES.lit) {
      this.burst = true;
      this.launch(0, { form: FORM.flower, x: TREETOP.x, y: TREETOP.y, tint: PEARL, heart: GOLD, reach: 24 }, TREETOP.z, 0);
    }
    while (this.fired < VOLLEYS.length && t > VOLLEYS[this.fired].at - RISE) {
      const n = this.fired++;
      this.launch(n % SLOTS, VOLLEYS[n], -14 - 8 * Math.cos(n * 3.1), RISE);
    }
    // For a moment sky, snow and town take on the colour of whatever has just burst.
    const flash: THREE.Vector3 = this.shared.uFlash.value.set(0, 0, 0);
    this.shells.forEach((s, i) => {
      const since = time - s.w - this.tints[i].w;
      if (since < 0 || since > 4) return;
      const long = this.hearts[i].w === FORM.falls || this.hearts[i].w === FORM.willow;
      const power = 0.42 * smoothstep(0, 0.45, since) * Math.exp(-since * (long ? 0.9 : 1.5));
      flash.add(v3(this.tints[i].x, this.tints[i].y, this.tints[i].z).multiplyScalar(power));
    });
    // Overlapping bursts blend into one swelling light instead of a string of blinks.
    this.glow.lerp(flash.clampLength(0, 0.6), 1 - Math.exp(-dt * 5));
    flash.copy(this.glow);
    this.sparks.visible = this.shells.some((s) => time - s.w < 5.5);
    this.sparks.geometry.setDrawRange(0, SLOTS * TAIL * Math.ceil(COMETS * share));
  }

  private rain(time: number, dt: number): void {
    const { t } = this;
    const on = t > CUES.gifts && t < CUES.boarding;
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
