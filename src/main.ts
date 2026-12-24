import * as THREE from "three";
import { type Ground, Sound } from "./audio";
import { Beanie } from "./beanie";
import { Controls } from "./controls";
import { BALL, BRIDGE, bridgeHeight, iceAt, roadX, terrainHeight, TREE, VIEWPOINTS, WALK_Z, walkHalf, walkRight, wetAt } from "./layout";
import { clamp, noiseTexture, smoothstep } from "./noise";
import { Post } from "./post";
import { Quality, type Tier, TIERS } from "./quality";
import { skyFragment, skyVertex } from "./shaders";
import { buildWorld, type Uniforms, type World } from "./world";

const EYE = 1.62;
const WALK_SPEED = 4.2;
const RUN_SPEED = 8.6;

const $ = <T extends HTMLElement>(q: string) => document.querySelector<T>(q)!;
const canvas = $<HTMLCanvasElement>("#view");
const intro = $("#intro");
const startButton = $<HTMLButtonElement>("#start");
const startLabel = $("#start span");
const hud = $("#hud");
const place = $("#place");
const params = new URLSearchParams(location.search);
const touch = matchMedia("(hover: none) and (pointer: coarse)").matches;
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

async function main(): Promise<void> {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: false, stencil: false, powerPreference: "high-performance" });
  renderer.setPixelRatio(1);
  renderer.setClearColor(0x000000, 1);

  const moon = new THREE.Vector3(0.06, 0.6, -1).normalize();
  const mirrorTarget = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, generateMipmaps: false });
  const shared: Uniforms = {
    uMoon: { value: moon },
    uSun: { value: new THREE.Vector3(1, 0.17, -0.12).normalize() },
    uEye: { value: new THREE.Vector3() },
    uTime: { value: 0 },
    uFog: { value: 1 / 175 },
    uNoise: { value: noiseTexture() },
    uMirror: { value: 0 },
    uMirrorMatrix: { value: new THREE.Matrix4() },
    uReflection: { value: mirrorTarget.texture },
    uPixels: { value: 600 },
    uBall: { value: new THREE.Vector3(0, BALL.y, BALL.z) },
    uTree: { value: new THREE.Vector3(0, TREE.y, TREE.z) },
    uAurora: { value: 0.35 },
    uMeteorHead: { value: new THREE.Vector3(0, 1, 0) },
    uMeteorTail: { value: new THREE.Vector3(0, 1, 0.1) },
    uMeteor: { value: 0 },
  };

  const world: World = await buildWorld(shared, moon, (done, label) => {
    startButton.style.setProperty("--done", `${Math.round(done * 100)}%`);
    if (label) startLabel.textContent = label;
  });
  const sky = new THREE.Mesh(
    new THREE.IcosahedronGeometry(1, 4),
    new THREE.ShaderMaterial({ vertexShader: skyVertex, fragmentShader: skyFragment, uniforms: shared, side: THREE.DoubleSide, depthWrite: false, defines: { AURORA_STEPS: touch ? 9 : 16 } }),
  );
  sky.frustumCulled = false;
  sky.renderOrder = 5;
  const scene = new THREE.Scene().add(world.solid, world.lights, world.unmirrored, sky);
  for (const group of [world.solid, world.lights, world.unmirrored]) group.updateMatrixWorld(true);

  const camera = new THREE.PerspectiveCamera(70, 1, 0.12, 1500);
  camera.rotation.order = "YXZ";
  const mirror = new THREE.PerspectiveCamera();
  const post = new Post(renderer);
  let tier: Tier = TIERS[0];
  let height = 1;

  const resize = () => {
    const w = innerWidth;
    const h = innerHeight;
    const ratio = Math.min(devicePixelRatio || 1, Math.sqrt((tier.budget * 1e6) / (w * h)));
    const pw = Math.round(w * ratio);
    height = Math.round(h * ratio);
    renderer.setSize(pw, height, false);
    post.resize(pw, height, tier.samples);
    mirrorTarget.setSize(Math.round(pw * tier.mirror), Math.round(height * tier.mirror));
    camera.aspect = w / h;
    camera.fov = w < h ? 80 : 68;
    camera.updateProjectionMatrix();
  };
  const forced = params.get("q");
  const quality = new Quality(forced ? clamp(Number(forced), 0, TIERS.length - 1) : touch ? 2 : 3, forced !== null, (t) => {
    tier = t;
    resize();
  });
  addEventListener("resize", resize);

  const controls = new Controls(canvas);
  const sound = new Sound();
  const beanie = new Beanie($("#song"), () => sound.setMusic(true));
  const spot = VIEWPOINTS[clamp(Number(params.get("spot") ?? 1) - 1, 0, VIEWPOINTS.length - 1)];
  const feet = new THREE.Vector3(spot.x, 0, spot.z);
  feet.y = surfaceAt(feet.x, feet.z, 99);
  controls.yaw = spot.yaw;
  controls.pitch = spot.pitch;
  const speed = new THREE.Vector2();
  const found = new Set<string>();
  let started = false;
  let stride = 0;
  let bob = 0;
  let caption = 0;

  const announce = (index: number) => {
    const v = VIEWPOINTS[index];
    if (found.has(v.name)) return;
    if (found.size > 0) sound.chime();
    found.add(v.name);
    $("#place strong").textContent = v.name;
    $("#place span").textContent = v.line;
    place.classList.add("on");
    caption = 6;
    $("#found").textContent = `전망 지점 ${found.size} / ${VIEWPOINTS.length}`;
  };

  const move = (dt: number) => {
    const input = controls.walk();
    const pace = input.run ? RUN_SPEED : WALK_SPEED;
    const s = Math.sin(controls.yaw);
    const c = Math.cos(controls.yaw);
    const ease = 1 - Math.exp(-dt * 9);
    speed.x += ((input.x * c - input.y * s) * pace - speed.x) * ease;
    speed.y += ((-input.x * s - input.y * c) * pace - speed.y) * ease;

    const from = feet.clone();
    feet.x += speed.x * dt;
    feet.z = clamp(feet.z + speed.y * dt, WALK_Z.min, WALK_Z.max);
    const centre = roadX(feet.z);
    feet.x = clamp(feet.x, centre - walkHalf(feet.z), centre + walkRight(feet.z));
    const deck = bridgeHeight(feet.z);
    const rail = BRIDGE.half - 0.4;
    if (deck > 0.5 && from.y > deck - 0.9) feet.x = clamp(feet.x, -rail, rail);
    else if (deck > 0.7 && deck < 2.3 && Math.abs(feet.x) < BRIDGE.half + 0.5) feet.x = Math.sign(from.x || 1) * (BRIDGE.half + 0.5);
    for (const o of world.solids) {
      const dx = feet.x - o.x;
      const dz = feet.z - o.z;
      const r = o.r + 0.35;
      const d = Math.hypot(dx, dz);
      if (d < r && d > 0.001 && feet.y < 3) {
        feet.x = o.x + (dx / d) * r;
        feet.z = o.z + (dz / d) * r;
      }
    }
    const goal = surfaceAt(feet.x, feet.z, feet.y);
    feet.y += (goal - feet.y) * (1 - Math.exp(-dt * 14));

    const moved = Math.hypot(feet.x - from.x, feet.z - from.z);
    stride += moved;
    bob += moved;
    if (stride > (input.run ? 1.25 : 0.82)) {
      stride = 0;
      const onDeck = deck > 0 && Math.abs(feet.y - deck) < 0.4 && Math.abs(feet.x) < BRIDGE.half;
      const ground: Ground = onDeck || iceAt(feet.x, feet.z) > 0.5 ? "ice" : wetAt(feet.x, feet.z) > 0.6 ? "stone" : "snow";
      sound.footstep(ground, input.run);
    }
    VIEWPOINTS.forEach((v, i) => {
      if (Math.hypot(feet.x - v.x, feet.z - v.z) < 3.2) announce(i);
    });
  };

  let meteorAge = 9;
  let meteorWait = 2;
  const meteorFrom = new THREE.Vector3();
  const meteorPath = new THREE.Vector3();
  const meteor = (dt: number) => {
    meteorAge += dt;
    if (meteorAge > meteorWait) {
      meteorAge = 0;
      meteorWait = 2.5 + Math.random() * 5;
      const a = controls.yaw + (Math.random() - 0.5) * 1.6;
      meteorFrom.set(-Math.sin(a), 0.55 + Math.random() * 0.6, -Math.cos(a)).normalize();
      meteorPath.set(Math.cos(a) * (Math.random() < 0.5 ? -1 : 1), -0.4 - Math.random() * 0.5, Math.sin(a) * 0.3).multiplyScalar(0.55);
    }
    const t = meteorAge / 1.1;
    shared.uMeteor.value = t < 1 ? Math.sin(t * Math.PI) : 0;
    shared.uMeteorHead.value.copy(meteorFrom).addScaledVector(meteorPath, t).normalize();
    shared.uMeteorTail.value.copy(meteorFrom).addScaledVector(meteorPath, Math.max(0, t - 0.32)).normalize();
    if (shared.uMeteorHead.value.distanceToSquared(shared.uMeteorTail.value) < 1e-6) shared.uMeteor.value = 0;
  };

  const look = new THREE.Vector3();
  const bias = new THREE.Matrix4().set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1);
  const drawMirror = () => {
    camera.getWorldDirection(look);
    mirror.position.set(camera.position.x, -camera.position.y, camera.position.z);
    mirror.up.set(0, 1, 0);
    mirror.lookAt(mirror.position.x + look.x, mirror.position.y - look.y, mirror.position.z + look.z);
    mirror.updateMatrixWorld();
    mirror.projectionMatrix.copy(camera.projectionMatrix);
    mirror.projectionMatrixInverse.copy(camera.projectionMatrixInverse);
    shared.uMirrorMatrix.value.copy(bias).multiply(mirror.projectionMatrix).multiply(mirror.matrixWorldInverse);
    shared.uMirror.value = 1;
    shared.uEye.value.copy(mirror.position);
    shared.uPixels.value = (mirrorTarget.height / 2) * camera.projectionMatrix.elements[5];
    world.unmirrored.visible = false;
    world.solid.visible = tier.mirrorWorld;
    // The texture being written must not stay bound for reading.
    shared.uReflection.value = null;
    renderer.setRenderTarget(mirrorTarget);
    renderer.render(scene, mirror);
    shared.uReflection.value = mirrorTarget.texture;
    world.unmirrored.visible = world.solid.visible = true;
    shared.uMirror.value = 0;
  };

  let last = performance.now();
  let time = 0;
  let fade = 0;
  const frame = (now: number) => {
    const real = (now - last) / 1000;
    last = now;
    const dt = Math.min(real, 0.05);
    time += dt;
    fade = Math.min(1, fade + dt * 0.8);
    if (started) move(dt);
    if (caption > 0 && (caption -= dt) <= 0) place.classList.remove("on");

    const sway = started || calm ? 0 : 1;
    camera.position.set(feet.x + Math.sin(time * 0.21) * 0.5 * sway, feet.y + EYE + (calm ? 0 : Math.sin(bob * 3.8) * 0.028), feet.z);
    camera.rotation.set(controls.pitch + Math.sin(time * 0.17) * 0.025 * sway, controls.yaw + Math.sin(time * 0.13) * 0.07 * sway, 0);
    camera.updateMatrixWorld();
    world.walkPeople(time, dt);
    meteor(dt);
    shared.uTime.value = time;
    shared.uAurora.value = 0.25 + 0.75 * smoothstep(-110, -230, feet.z) * (1 - 0.97 * smoothstep(-415, -440, feet.z));

    if (feet.z > -432) drawMirror();
    shared.uEye.value.copy(camera.position);
    shared.uPixels.value = (height / 2) * camera.projectionMatrix.elements[5];
    renderer.setRenderTarget(post.scene);
    renderer.render(scene, camera);
    post.render(time, fade);
    quality.tick(real);
  };
  renderer.compile(scene, camera);
  renderer.setAnimationLoop(frame);

  // Read by the on-page checks and handy in the console.
  Object.assign(window, {
    dreamworld: () => ({ fps: Math.round(quality.fps), tier: quality.tier, x: feet.x, y: feet.y, z: feet.z, yaw: controls.yaw, pitch: controls.pitch, found: [...found] }),
  });

  startLabel.textContent = "걷기 시작";
  startButton.disabled = false;
  startButton.addEventListener("click", () => {
    started = true;
    controls.enabled = true;
    sound.start();
    if ($("#music").getAttribute("aria-pressed") === "true") beanie.play();
    if (!touch) controls.lock();
    intro.classList.add("leaving");
    intro.addEventListener("transitionend", () => { intro.hidden = true; }, { once: true });
    hud.hidden = false;
    announce(VIEWPOINTS.indexOf(spot));
    startButton.blur();
  });
  document.addEventListener("pointerlockchange", () => hud.classList.toggle("paused", started && document.pointerLockElement === null));
  const toggle = (id: string, apply: (on: boolean) => void) => {
    const button = $<HTMLButtonElement>(id);
    button.addEventListener("click", () => {
      const on = button.getAttribute("aria-pressed") !== "true";
      button.setAttribute("aria-pressed", String(on));
      apply(on);
      button.blur();
    });
  };
  toggle("#music", (on) => {
    if (!on) {
      beanie.stop();
      sound.setMusic(false);
    } else if (started) beanie.play();
  });
  toggle("#steps", (on) => sound.setEffects(on));
}

/** Highest surface that can be stepped onto from height y. */
function surfaceAt(x: number, z: number, y: number): number {
  const land = terrainHeight(x, z);
  const deck = Math.abs(x) < BRIDGE.half + 0.1 ? bridgeHeight(z) : 0;
  return deck > land && deck <= y + 0.8 ? deck : land;
}

main().catch((e: Error) => {
  console.error(e);
  startLabel.textContent = "이 브라우저에서는 3D 화면을 열 수 없어요";
});
