import * as THREE from "three";
import { quadVertex, skyFragment } from "./shaders";

const WIDTH = 1536;
const HEIGHT = 512;
const STRIPS = 12;

/**
 * Clouds, streaks and aurora painted onto one unrolled picture of the sky.
 * They drift slowly, so a twelfth of the picture is refreshed per frame instead of the whole screen.
 */
export class Panorama {
  readonly target = new THREE.WebGLRenderTarget(WIDTH, HEIGHT, { type: THREE.HalfFloatType, depthBuffer: false, generateMipmaps: false });
  private readonly camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  private readonly stage = new THREE.Scene();
  private strip = -1;

  constructor(private readonly renderer: THREE.WebGLRenderer, uniforms: Record<string, THREE.IUniform>) {
    this.target.texture.wrapS = THREE.RepeatWrapping;
    const quad = new THREE.Mesh(
      new THREE.PlaneGeometry(2, 2),
      new THREE.ShaderMaterial({ vertexShader: quadVertex, fragmentShader: skyFragment, uniforms, depthTest: false, depthWrite: false, defines: { AURORA_STEPS: 12, SKY_BAKE: "" } }),
    );
    quad.frustumCulled = false;
    this.stage.add(quad);
  }

  /** While `parting`, the cloud behind the fireworks moves too fast to wait its turn; it lies across the picture's seam. */
  refresh(parting: boolean): void {
    const whole = this.strip < 0;
    this.strip = whole ? 0 : (this.strip + 1) % STRIPS;
    this.target.scissorTest = !whole;
    for (const strip of parting && !whole ? new Set([this.strip, 0, STRIPS - 1]) : [this.strip]) {
      this.target.scissor.set((strip * WIDTH) / STRIPS, 0, WIDTH / STRIPS, HEIGHT);
      this.renderer.setRenderTarget(this.target);
      this.renderer.render(this.stage, this.camera);
    }
  }
}
