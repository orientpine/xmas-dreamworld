import * as THREE from "three";
import { Builder, MAT, PARTY, type RGB, v3, WARM } from "./builder";
import { smoothstep } from "./noise";
import * as glsl from "./shaders";
import { Trail } from "./trail";
import { additive, bulbGeometry, surface, type Uniforms } from "./world";

const LAP = 42;
/** Larger than life, so the team reads as a silhouette against the moon. */
const SCALE = 1.9;
const FUR: RGB = [0.16, 0.085, 0.05];
const PALE: RGB = [0.6, 0.55, 0.5];
const HORN: RGB = [0.32, 0.2, 0.1];
const RED: RGB = [0.55, 0.02, 0.025];
const GOLD: RGB = [0.95, 0.52, 0.12];
const WHITE: RGB = [0.75, 0.78, 0.9];
const DARK: RGB = [0.02, 0.015, 0.02];

/** Galloping reindeer facing +z, hooves around y = 0. */
function reindeer(b: Builder, x: number, z: number, stride: number, rudolph: boolean): void {
  b.floating(0.28, stride * 2.4, () => {
    b.within((v) => { v.x += x; v.z += z; }, () => {
      b.mesh(new THREE.SphereGeometry(1, 12, 9).scale(0.42, 0.48, 1.05).translate(0, 1.75, 0), FUR, MAT.plaster);
      b.mesh(new THREE.SphereGeometry(1, 9, 7).scale(0.36, 0.44, 0.5).translate(0, 1.95, 0.75), FUR, MAT.plaster);
      b.tube([v3(0, 2.05, 0.85), v3(0, 2.55, 1.25), v3(0, 2.95, 1.4)], 0.2, FUR, MAT.plaster, 7, 6);
      b.mesh(new THREE.SphereGeometry(1, 9, 7).scale(0.2, 0.21, 0.42).rotateX(0.25).translate(0, 3.02, 1.68), FUR, MAT.plaster);
      b.ball(0.17, 0, 2.05, -1.1, PALE, MAT.plaster, 7);
      for (const s of [-1, 1]) {
        const reach = 0.9 + 0.12 * stride;
        b.tube([v3(s * 0.24, 1.6, 0.75), v3(s * 0.26, 1.1, 0.75 + reach), v3(s * 0.26, 0.62 + 0.2 * s, 1.05 + reach)], 0.085, FUR, MAT.plaster, 5, 7);
        b.tube([v3(s * 0.24, 1.6, -0.75), v3(s * 0.26, 1.05, -1.05 - reach * 0.6), v3(s * 0.26, 0.5 - 0.15 * s, -1.5 - reach * 0.7)], 0.09, FUR, MAT.plaster, 5, 7);
        b.rod(v3(s * 0.15, 3.15, 1.45), v3(s * 0.38, 3.2, 1.35), 0.06, FUR, MAT.plaster);
        const beam = [v3(s * 0.1, 3.18, 1.45), v3(s * 0.42, 3.6, 1.2), v3(s * 0.62, 4.15, 1.3), v3(s * 0.48, 4.6, 1.62)];
        b.tube(beam, 0.055, HORN, MAT.plaster, 5, 9);
        b.rod(beam[1], v3(s * 0.5, 3.75, 1.65), 0.04, HORN, MAT.plaster);
        b.rod(beam[2], v3(s * 0.95, 4.45, 1.2), 0.04, HORN, MAT.plaster);
        b.rod(beam[2], v3(s * 0.66, 4.45, 0.95), 0.035, HORN, MAT.plaster);
      }
      b.mesh(new THREE.TorusGeometry(0.47, 0.06, 5, 14).scale(0.9, 1.05, 1).translate(0, 1.76, 0.35), RED, MAT.plaster);
      for (let k = 0; k < 9; k++) {
        const a = (k / 9) * Math.PI * 2;
        b.bulb(v3(Math.cos(a) * 0.46, 1.76 + Math.sin(a) * 0.52, 0.42), b.pick(k % 3 ? WARM : PARTY), 0.2, 0, b.rnd(), 0);
      }
      if (rudolph) {
        b.ball(0.12, 0, 2.95, 2.1, [1, 0.05, 0.02], MAT.glow, 8);
        b.bulb(v3(0, 2.95, 2.16), [1, 0.05, 0.025], 1.7, 0, 0.5, 0);
      }
    });
  });
}

function sled(b: Builder): void {
  const profile = [[1.5, 0.75], [1.35, 0.55], [0, 0.5], [-1.5, 0.55], [-1.95, 1.2], [-2.05, 2.5]];
  for (const s of [-1, 1]) {
    b.sheet(5, 2, (u, v) => { const [z, y] = profile[Math.round(u * 5)]; return [s * (0.95 + 0.12 * v), y + v * (0.55 + 0.75 * u * u), z]; }, RED, MAT.plaster);
    b.tube([v3(s * 0.85, 0.02, -2.3), v3(s * 0.85, 0, 0), v3(s * 0.85, 0.02, 1.9), v3(s * 0.85, 0.55, 2.7), v3(s * 0.85, 1.25, 2.55), v3(s * 0.85, 1.2, 2.15)], 0.075, GOLD, MAT.chrome, 6, 26);
    for (const z of [-1.4, 0, 1.2]) b.rod(v3(s * 0.85, 0, z), v3(s * 0.9, 0.6, z), 0.05, GOLD, MAT.chrome);
    b.garland(profile.map(([z, y], i) => v3(s * 1.1, y + 0.55 + 0.75 * (i / 5) ** 2, z)), { density: 6, spread: 0.03, size: 0.2, leafy: false, colors: [...WARM, ...PARTY] });
  }
  b.sheet(5, 1, (u, v) => { const [z, y] = profile[Math.round(u * 5)]; return [(v - 0.5) * 2, y, z]; }, [0.3, 0.012, 0.018], MAT.plaster);
  // The back is what a passenger walks up to: a gilded frame and a garland.
  b.rod(v3(-1, 2.5, -2.07), v3(1, 2.5, -2.07), 0.06, GOLD, MAT.chrome);
  for (const s of [-1, 1]) b.rod(v3(s, 1.2, -1.98), v3(s, 2.5, -2.08), 0.05, GOLD, MAT.chrome);
  b.garland([v3(-0.95, 2.42, -2.16), v3(-0.5, 2.08, -2.16), v3(0, 1.95, -2.16), v3(0.5, 2.08, -2.16), v3(0.95, 2.42, -2.16)], { density: 9, spread: 0.05, size: 0.16, colors: [...WARM, ...PARTY] });
  // Santa, his sack, and one waving arm.
  b.mesh(new THREE.SphereGeometry(1, 12, 9).scale(0.62, 0.78, 0.58).translate(0, 1.75, -0.1), RED, MAT.plaster);
  b.mesh(new THREE.TorusGeometry(0.58, 0.08, 5, 16).rotateX(Math.PI / 2).translate(0, 1.6, -0.1), DARK, MAT.plaster);
  b.ball(0.31, 0, 2.68, 0, [0.42, 0.2, 0.14], MAT.plaster, 10);
  b.mesh(new THREE.SphereGeometry(1, 10, 8).scale(0.3, 0.36, 0.2).translate(0, 2.45, 0.2), WHITE, MAT.plaster);
  b.mesh(new THREE.TorusGeometry(0.29, 0.085, 6, 14).rotateX(Math.PI / 2).translate(0, 2.85, 0), WHITE, MAT.plaster);
  b.mesh(new THREE.ConeGeometry(0.29, 0.8, 10).rotateX(-0.4).translate(0, 3.2, -0.14), RED, MAT.plaster);
  b.ball(0.12, 0, 3.55, -0.34, WHITE, MAT.plaster, 7);
  b.tube([v3(-0.5, 2.1, 0), v3(-0.95, 2.5, 0.15), v3(-1.05, 3.1, 0.2)], 0.17, RED, MAT.plaster, 6, 6);
  b.ball(0.17, -1.06, 3.22, 0.2, WHITE, MAT.plaster, 7);
  b.tube([v3(0.5, 2.1, 0), v3(0.75, 1.8, 0.5), v3(0.4, 1.75, 0.95)], 0.17, RED, MAT.plaster, 6, 6);
  b.mesh(new THREE.SphereGeometry(1, 12, 9).scale(0.85, 1.05, 0.7).translate(0, 1.95, -1.3), [0.2, 0.1, 0.05], MAT.plaster);
  b.bulb(v3(0, 1.6, 1.6), [1, 0.5, 0.16], 1.6, 0, 0.5, 0);
}

/** Where the team is told to fly: position, direction, the direction a moment later, and its size. */
export interface Course { at: THREE.Vector3; ahead: THREE.Vector3; later: THREE.Vector3; scale: number }

/** Santa's team circles the visitor in a figure of eight: low overhead, then far off across the moon. */
export class Sleigh {
  readonly body: THREE.Mesh;
  readonly lamps: THREE.Points;
  readonly trail: THREE.Points;
  private readonly dust: Trail;
  private readonly placed = new THREE.Matrix4();
  private readonly centre = new THREE.Vector3();
  private readonly tail = new THREE.Vector3();
  private phase = Math.PI * 0.7;
  private started = false;

  constructor(shared: Uniforms) {
    const b = new Builder(2412);
    b.within((v) => { v.z -= 9; }, () => sled(b));
    reindeer(b, -1, -2.8, 0, false);
    reindeer(b, 1, -2.8, 1, false);
    reindeer(b, -1, 1.6, 2, false);
    reindeer(b, 1, 1.6, 3, false);
    reindeer(b, 0, 6, 4, true);
    for (const s of [-1, 1]) b.rod(v3(s * 0.5, 1.5, -7.6), v3(s * 0.35, 1.9, 6), 0.035, GOLD, MAT.glow, 3);

    const uniforms = { ...shared, uPlace: { value: this.placed } };
    this.body = new THREE.Mesh(
      surface(b, new Float32Array(b.pos.length).map((_, i) => [0.5, 0.22, 0.09][i % 3])),
      new THREE.ShaderMaterial({ vertexShader: glsl.worldVertex, fragmentShader: glsl.worldFragment, uniforms, side: THREE.DoubleSide, defines: { PLACED: "" } }),
    );
    this.lamps = new THREE.Points(bulbGeometry(b), new THREE.ShaderMaterial({ vertexShader: glsl.bulbVertex, fragmentShader: glsl.bulbFragment, uniforms, defines: { PLACED: "" }, ...additive }));
    this.dust = new Trail(shared, 1500, 11, 1.35);
    this.trail = this.dust.points;
    this.body.frustumCulled = this.lamps.frustumCulled = false;
  }

  private at(phase: number, out: THREE.Vector3): THREE.Vector3 {
    const far = (1 - Math.cos(phase)) / 2;
    return out.set(this.centre.x + 105 * Math.sin(phase * 2) + 8 * far, this.centre.y + 21 + 53 * far, this.centre.z - 124 * far + 6);
  }

  /** Place of the passenger, behind Santa, at this very moment of the course. */
  seat(course: Course): THREE.Vector3 {
    this.place(course);
    return v3(0, 4.7, -12.6).applyMatrix4(this.placed);
  }

  private place({ at, ahead, later, scale }: Course): void {
    const side = v3(0, 1, 0).cross(ahead).normalize();
    const up = ahead.clone().cross(side).addScaledVector(side, later.dot(side) * 1.6).normalize();
    side.copy(up).cross(ahead).normalize();
    this.placed.makeBasis(side.multiplyScalar(scale), up.multiplyScalar(scale), ahead.clone().multiplyScalar(scale)).setPosition(at);
  }

  /** The usual figure of eight around the visitor. */
  private loop(): Course {
    const at = this.at(this.phase, v3(0, 0, 0));
    const towards = (lead: number) => this.at(this.phase + lead, v3(0, 0, 0)).sub(at).normalize();
    return { at, ahead: towards(0.02), later: towards(0.12), scale: SCALE };
  }

  update(time: number, dt: number, eye: THREE.Vector3, course?: Course): void {
    // Beside the hanging village the loop swings wide so the team never flies through it.
    const aside = 80 * smoothstep(-205, -235, eye.z) * smoothstep(-370, -340, eye.z);
    const goal = v3(eye.x + aside, eye.y, eye.z);
    if (!this.started || this.centre.distanceTo(goal) > 160) this.centre.copy(goal);
    else this.centre.lerp(goal, 1 - Math.exp(-dt * 0.25));
    this.phase += (dt * Math.PI * 2) / LAP;

    this.place(course ?? this.loop());

    const tail = v3(0, 0.9, -11.5).applyMatrix4(this.placed);
    if (this.started && this.tail.distanceTo(tail) < 20) this.dust.shed(time, dt, 130, this.tail, tail, 2.6);
    this.tail.copy(tail);
    this.started = true;
  }
}
