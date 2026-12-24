import * as THREE from "three";
import { downFragment, finalFragment, quadVertex, shadeFragment, upFragment } from "./shaders";

const LEVELS = 6;

const target = (samples = 0, depth = false) =>
  new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, samples, depthBuffer: depth, generateMipmaps: false });

/** HDR scene target, a blur-pyramid bloom, and the final film look. */
export class Post {
  scene: THREE.WebGLRenderTarget = target(0, true);
  private readonly shade = new THREE.WebGLRenderTarget(1, 1, { depthBuffer: false });
  private readonly shadePass = pass(shadeFragment, { uMap: null, uTexel: new THREE.Vector2(), uLens: new THREE.Vector4() });
  private shading = false;
  private readonly down = Array.from({ length: LEVELS }, () => target());
  private readonly up = Array.from({ length: LEVELS - 1 }, () => target());
  private readonly camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  private readonly quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2));
  private readonly stage = new THREE.Scene().add(this.quad);
  private readonly downPass = pass(downFragment, { uMap: null, uTexel: new THREE.Vector2(), uFirst: 0 });
  private readonly upPass = pass(upFragment, { uMap: null, uTexel: new THREE.Vector2(), uGain: 0.86 });
  private readonly finalPass = pass(finalFragment, { uMap: null, uBloom: null, uShade: null, uShading: 0, uTime: 0, uFade: 0 });

  constructor(private readonly renderer: THREE.WebGLRenderer) {
    this.quad.frustumCulled = false;
    this.upPass.blending = THREE.CustomBlending;
    this.upPass.blendSrc = THREE.OneFactor;
    this.upPass.blendDst = THREE.OneFactor;
  }

  resize(w: number, h: number, samples: number, shading: boolean): void {
    if (this.scene.samples !== samples || this.shading !== shading) {
      this.scene.dispose();
      this.scene = target(samples, true);
      this.shading = shading;
      if (shading) this.scene.depthTexture = new THREE.DepthTexture(w, h, THREE.UnsignedIntType);
    }
    this.shade.setSize(Math.max(2, w >> 1), Math.max(2, h >> 1));
    this.scene.setSize(w, h);
    this.down.forEach((t, i) => t.setSize(Math.max(2, w >> (i + 1)), Math.max(2, h >> (i + 1))));
    this.up.forEach((t, i) => t.setSize(Math.max(2, w >> (i + 1)), Math.max(2, h >> (i + 1))));
  }

  render(time: number, fade: number, lens: THREE.PerspectiveCamera): void {
    if (this.shading) {
      const e = lens.projectionMatrix.elements;
      this.shadePass.uniforms.uLens.value.set(lens.near, lens.far, 1 / e[0], 1 / e[5]);
      this.draw(this.shadePass, { texture: this.scene.depthTexture!, width: this.scene.width, height: this.scene.height }, this.shade);
    }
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
    u.uShade.value = this.shade.texture;
    u.uShading.value = this.shading ? 1 : 0;
    u.uTime.value = time;
    u.uFade.value = fade;
    this.draw(this.finalPass, this.scene, null);
  }

  private copyInto(from: THREE.WebGLRenderTarget, to: THREE.WebGLRenderTarget): void {
    this.downPass.uniforms.uFirst.value = 0;
    this.draw(this.downPass, from, to);
  }

  private draw(material: THREE.ShaderMaterial, from: { texture: THREE.Texture; width: number; height: number }, to: THREE.WebGLRenderTarget | null, clear = true): void {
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
