import * as THREE from "three";
import { v3 } from "./builder";
import { ASCENT, ascentPoint, roadX, SUMMIT, surfaceAt } from "./layout";
import { clamp } from "./noise";
import { fairyFragment, fairyVertex } from "./shaders";
import { Trail } from "./trail";
import { additive } from "./world";

const LEAD = 7.5;
const STEP = 1.5;

/** The way from the first street lamp to the summit, sampled every STEP metres. */
function buildRoute(): THREE.Vector3[] {
  const bends: [number, number][] = [[0.8, 7]];
  for (let z = -4; z > -116; z -= 8) bends.push([roadX(z), z]);
  bends.push(
    [0, -116], [-8, -126], [-12.6, -140], [-8, -154], [0, -165], [0, -212], [0, -350], [0, -384], [4.7, -388.5], [4.7, -395.5], [0, -400],
    [0, -430], [9, -440], [17, -446], [8, -456], [0, -463], [0, -473.6],
  );
  const route: THREE.Vector3[] = [];
  let y = 0;
  const push = (x: number, z: number) => {
    y = surfaceAt(x, z, y);
    route.push(v3(x, y, z));
  };
  for (let i = 1; i < bends.length; i++) {
    const [x0, z0] = bends[i - 1];
    const [x1, z1] = bends[i];
    const n = Math.max(1, Math.round(Math.hypot(x1 - x0, z1 - z0) / STEP));
    for (let k = 0; k < n; k++) push(x0 + ((x1 - x0) * k) / n, z0 + ((z1 - z0) * k) / n);
  }
  const turns = Math.round((Math.PI * 2 * ASCENT.r) / STEP);
  for (let k = 1; k <= turns; k++) {
    const p = ascentPoint((k / turns) * Math.PI * 2);
    route.push(v3(p.x, p.y, p.z));
  }
  route.push(v3(SUMMIT.x, SUMMIT.y, SUMMIT.z), v3(SUMMIT.x + 1.6, SUMMIT.y, SUMMIT.z + 7.3));
  return route;
}

/** The fairy's figure, always facing the camera: `uAt` where she is, `uTilt` how far she leans, `uSize` in metres. */
export function fairy(shared: Record<string, THREE.IUniform>, at: THREE.Vector3, size: number): THREE.Mesh<THREE.PlaneGeometry, THREE.ShaderMaterial> {
  const uniforms = { ...shared, uAt: { value: at }, uTilt: { value: 0 }, uSize: { value: size } };
  const body = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.ShaderMaterial({ vertexShader: fairyVertex, fragmentShader: fairyFragment, uniforms, ...additive, side: THREE.DoubleSide }));
  body.frustumCulled = false;
  return body;
}

/** A small fairy that flies ahead along the route, waits, and sheds glittering dust. */
export class Guide {
  readonly group = new THREE.Group();
  private readonly route = buildRoute();
  private readonly position = v3(0, 2, 0);
  private readonly velocity = v3(0, 0, 0);
  private readonly body: ReturnType<typeof fairy>;
  private readonly dust: Trail;
  private readonly before = v3(0, 0, 0);
  private here = 0;

  constructor(shared: Record<string, THREE.IUniform>) {
    this.body = fairy(shared, this.position, 1.05);
    this.dust = new Trail(shared, 110, 2.4, 0.11);
    this.group.add(this.body, this.dust.points);
  }

  /** Puts the fairy beside the player after a jump. */
  gather(feet: THREE.Vector3): void {
    this.here = this.nearest(feet, 0, this.route.length - 1);
    this.position.copy(this.goal(feet, this.here + 2));
    this.before.copy(this.position);
    this.velocity.set(0, 0, 0);
  }

  /** `targets` are the places still to be found; the fairy heads for the closest one ahead. */
  update(time: number, dt: number, feet: THREE.Vector3, targets: { x: number; z: number; y: number }[]): void {
    this.here = this.nearest(feet, this.here - 14, this.here + 22);
    const stops = targets.map((t) => this.nearest(v3(t.x, t.y, t.z), 0, this.route.length - 1));
    const ahead = stops.filter((s) => s > this.here + 1);
    const stop = ahead.length > 0 ? Math.min(...ahead) : stops.length > 0 ? Math.max(...stops) : this.route.length - 1;
    const lead = clamp(stop - this.here, -LEAD / STEP, LEAD / STEP);
    const goal = this.goal(feet, this.here + lead);
    goal.x += Math.sin(time * 1.3) * 0.7;
    goal.y += Math.sin(time * 2.1) * 0.28;
    goal.z += Math.cos(time * 1.1) * 0.5;

    const pull = goal.sub(this.position);
    this.velocity.addScaledVector(pull, dt * 5.5).multiplyScalar(Math.exp(-dt * 3.1));
    this.position.addScaledVector(this.velocity, dt);
    this.body.material.uniforms.uTilt.value = clamp(this.velocity.length() * 0.06, 0, 0.5);

    this.dust.shed(time, dt, Math.min(30, 12 + this.velocity.length() * 2), this.before, this.position, 0.16);
    this.before.copy(this.position);
  }

  private goal(feet: THREE.Vector3, index: number): THREE.Vector3 {
    const at = this.route[clamp(Math.round(index), 0, this.route.length - 1)];
    return v3(at.x, Math.max(at.y, feet.y - 1) + 1.75, at.z);
  }

  private nearest(p: THREE.Vector3, from: number, to: number): number {
    let best = 0;
    let least = Infinity;
    for (let i = Math.max(0, from); i <= Math.min(this.route.length - 1, to); i++) {
      const d = this.route[i].distanceToSquared(p);
      if (d < least) {
        least = d;
        best = i;
      }
    }
    return best;
  }
}
