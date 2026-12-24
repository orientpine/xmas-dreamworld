import * as THREE from "three";
import { dustFragment, dustVertex } from "./shaders";

/** Ring buffer of glittering dust that is shed at a moving point and fades out. */
export class Trail {
  readonly points: THREE.Points;
  private readonly geometry = new THREE.BufferGeometry();
  private readonly at: Float32Array;
  private readonly born: Float32Array;
  private next = 0;
  private due = 0;

  /** `life` in seconds, `size` in metres. */
  constructor(shared: Record<string, THREE.IUniform>, private readonly count: number, life: number, size: number, mint = 0.14) {
    this.at = new Float32Array(count * 3);
    this.born = new Float32Array(count).fill(-999);
    this.geometry.setAttribute("position", new THREE.BufferAttribute(this.at, 3));
    this.geometry.setAttribute("aBorn", new THREE.BufferAttribute(this.born, 1));
    this.geometry.setAttribute("aSeed", new THREE.BufferAttribute(Float32Array.from({ length: count }, () => Math.random()), 1));
    this.points = new THREE.Points(
      this.geometry,
      new THREE.ShaderMaterial({
        vertexShader: dustVertex, fragmentShader: dustFragment, uniforms: { ...shared, uLife: { value: life }, uSize: { value: size }, uMint: { value: mint } },
        transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor,
      }),
    );
    this.points.frustumCulled = false;
  }

  /** Sheds dust along the way from `from` to `to`, scattered by `spread` metres. */
  shed(time: number, dt: number, rate: number, from: THREE.Vector3, to: THREE.Vector3, spread: number): void {
    this.due += dt * rate;
    const n = Math.floor(this.due);
    this.due -= n;
    for (let k = 0; k < n; k++) {
      const i = this.next++ % this.count;
      const t = Math.random();
      for (const [axis, key] of (["x", "y", "z"] as const).entries()) {
        this.at[i * 3 + axis] = from[key] + (to[key] - from[key]) * t + (Math.random() - 0.5) * spread;
      }
      this.born[i] = time;
    }
    this.geometry.getAttribute("position").needsUpdate = true;
    this.geometry.getAttribute("aBorn").needsUpdate = true;
  }
}
