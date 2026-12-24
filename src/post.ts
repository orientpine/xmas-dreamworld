import * as THREE from "three";
import { downFragment, finalFragment, quadVertex, upFragment } from "./shaders";

const LEVELS = 6;

const target = (samples = 0, depth = false) =>
  new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, samples, depthBuffer: depth, generateMipmaps: false });

/** HDR scene target, a blur-pyramid bloom, and the final film look. */
export class Post {
  scene: THREE.WebGLRenderTarget = target(0, true);
  private readonly down = Array.from({ length: LEVELS }, () => target());
  private readonly up = Array.from({ length: LEVELS - 1 }, () => target());
  private readonly camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  private readonly quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2));
  private readonly stage = new THREE.Scene().add(this.quad);
  private readonly downPass = pass(downFragment, { uMap: null, uTexel: new THREE.Vector2(), uFirst: 0 });
  private readonly upPass = pass(upFragment, { uMap: null, uTexel: new THREE.Vector2(), uGain: 0.86 });
  private readonly finalPass = pass(finalFragment, { uMap: null, uBloom: null, uTime: 0, uFade: 0 });

  constructor(private readonly renderer: THREE.WebGLRenderer) {
    this.quad.frustumCulled = false;
    this.upPass.blending = THREE.CustomBlending;
    this.upPass.blendSrc = THREE.OneFactor;
    this.upPass.blendDst = THREE.OneFactor;
  }

  resize(w: number, h: number, samples: number): void {
    if (this.scene.samples !== samples) {
      this.scene.dispose();
      this.scene = target(samples, true);
    }
    this.scene.setSize(w, h);
    this.down.forEach((t, i) => t.setSize(Math.max(2, w >> (i + 1)), Math.max(2, h >> (i + 1))));
    this.up.forEach((t, i) => t.setSize(Math.max(2, w >> (i + 1)), Math.max(2, h >> (i + 1))));
  }

  render(time: number, fade: number): void {
    let source = this.scene;
    this.down.forEach((t, i) => {
      this.downPass.uniforms.uFirst.value = i === 0 ? 1 : 0;
      this.draw(this.downPass, source, t);
      source = t;
    });
    for (let i = LEVELS - 2; i >= 0; i--) {
      this.copyInto(this.down[i], this.up[i]);
      this.draw(this.upPass, source, this.up[i], false);
      source = this.up[i];
    }
    const u = this.finalPass.uniforms;
    u.uBloom.value = source.texture;
    u.uTime.value = time;
    u.uFade.value = fade;
    this.draw(this.finalPass, this.scene, null);
  }

  private copyInto(from: THREE.WebGLRenderTarget, to: THREE.WebGLRenderTarget): void {
    this.downPass.uniforms.uFirst.value = 0;
    this.draw(this.downPass, from, to);
  }

  private draw(material: THREE.ShaderMaterial, from: THREE.WebGLRenderTarget, to: THREE.WebGLRenderTarget | null, clear = true): void {
    material.uniforms.uMap.value = from.texture;
    material.uniforms.uTexel?.value.set(1 / from.width, 1 / from.height);
    this.quad.material = material;
    this.renderer.setRenderTarget(to);
    this.renderer.autoClear = clear;
    this.renderer.render(this.stage, this.camera);
    this.renderer.autoClear = true;
  }
}

function pass(fragmentShader: string, values: Record<string, unknown>): THREE.ShaderMaterial {
  const uniforms = Object.fromEntries(Object.entries(values).map(([k, value]) => [k, { value }]));
  return new THREE.ShaderMaterial({ vertexShader: quadVertex, fragmentShader, uniforms, depthTest: false, depthWrite: false });
}
