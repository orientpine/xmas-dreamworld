import * as THREE from "three";
import { type Ground, Sound } from "./audio";
import { Celebration, type Pose, skirtCastle } from "./celebration";
import { Controls } from "./controls";
import { Guide } from "./guide";
import { BALL, BRIDGE, bridgeHeight, confine, iceAt, SUMMIT, surfaceAt, terrainHeight, TREE, VIEWPOINTS, wetAt } from "./layout";
import { clamp, lerp, noiseTexture, smoothstep } from "./noise";
import { Panorama } from "./panorama";
import { Post } from "./post";
import { PHONE_BEST, PHONE_START, Quality, type Tier, TIERS } from "./quality";
import { skyFragment, skyVertex } from "./shaders";
import { Sleigh } from "./sleigh";
import { buildWorld, type Uniforms, type World } from "./world";

const EYE = 1.62;
const WALK_SPEED = 4.2;
const RUN_SPEED = 8.6;
/** Passing this close to a viewpoint counts as having found it. */
const FIND = 9;

const $ = <T extends HTMLElement>(q: string) => document.querySelector<T>(q)!;
const canvas = $<HTMLCanvasElement>("#view");
const intro = $("#intro");
const startButton = $<HTMLButtonElement>("#start");
const startLabel = $("#start span");
const hud = $("#hud");
const params = new URLSearchParams(location.search);
const option = (name: string): number | undefined => {
  const value = Number.parseFloat(params.get(name) ?? "");
  return Number.isFinite(value) ? value : undefined;
};

const touch = matchMedia("(hover: none) and (pointer: coarse)").matches;
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

$("#upright").addEventListener("click", () => document.body.classList.add("upright"));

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
    uBoost: { value: 1 },
    uBall: { value: new THREE.Vector3(0, BALL.y, BALL.z) },
    uTree: { value: new THREE.Vector3(0, TREE.y, TREE.z) },
    uAurora: { value: 0.35 },
    uClear: { value: 0 },
    uMeteorHead: { value: new THREE.Vector3(0, 1, 0) },
    uMeteorTail: { value: new THREE.Vector3(0, 1, 0.1) },
    uMeteor: { value: 0 },
    uReveal: { value: 0 },
    uWave: { value: new THREE.Vector2(0, 0) },
    uGrand: { value: new THREE.Vector2(1, 0) },
    uFlash: { value: new THREE.Vector3(0, 0, 0) },
  };

  const world: World = await buildWorld(shared, moon, touch, (done) => {
    startButton.style.setProperty("--done", `${Math.round(done * 100)}%`);
  });
  const panorama = touch ? new Panorama(renderer, shared) : undefined;
  const sky = new THREE.Mesh(
    new THREE.IcosahedronGeometry(1, 4),
    new THREE.ShaderMaterial({ vertexShader: skyVertex, fragmentShader: skyFragment, uniforms: { ...shared, uPanorama: { value: panorama?.target.texture ?? null } }, side: THREE.DoubleSide, depthWrite: false, defines: panorama ? { SKY_READ: "" } : { AURORA_STEPS: 16 } }),
  );
  sky.frustumCulled = false;
  sky.renderOrder = 5;
  const guide = new Guide(shared);
  world.unmirrored.add(guide.group);
  const sleigh = new Sleigh(shared);
  world.solid.add(sleigh.body);
  world.lights.add(sleigh.lamps, sleigh.trail);
  const sound = new Sound();
  const ending = new Celebration(shared, sleigh, moon, calm);
  const scene = new THREE.Scene().add(world.solid, world.lights, world.unmirrored, sky, ending.group);
  for (const group of [world.solid, world.lights, world.unmirrored]) group.updateMatrixWorld(true);

  const camera = new THREE.PerspectiveCamera(70, 1, 0.12, 1500);
  camera.rotation.order = "YXZ";
  const mirror = new THREE.PerspectiveCamera();
  const post = new Post(renderer);
  let tier: Tier = TIERS[0];
  let height = 1;
  let lens = 68;

  const resize = () => {
    const w = innerWidth;
    const h = innerHeight;
    const ratio = Math.min(devicePixelRatio || 1, Math.sqrt((tier.budget * 1e6) / (w * h)));
    const pw = Math.round(w * ratio);
    height = Math.round(h * ratio);
    renderer.setSize(pw, height, false);
    post.resize(pw, height, tier.samples, tier.shading);
    mirrorTarget.setSize(Math.round(pw * tier.mirror), Math.round(height * tier.mirror));
    camera.aspect = w / h;
    lens = w < h ? 80 : 68;
    camera.fov = lens;
    camera.updateProjectionMatrix();
  };
  const forced = option("q");
  const quality = new Quality(forced !== undefined ? clamp(Math.trunc(forced), 0, TIERS.length - 1) : touch ? PHONE_START : PHONE_BEST + 1, touch ? PHONE_BEST : TIERS.length - 1, forced !== undefined, (t) => {
    tier = t;
    resize();
  });
  /** Taken up by the next frame: a resized canvas is empty until it is drawn again. */
  let resized = false;
  addEventListener("resize", () => { resized = true; });

  const controls = new Controls(canvas);
  const spot = VIEWPOINTS[clamp(Math.trunc(option("spot") ?? 1) - 1, 0, VIEWPOINTS.length - 1)];
  const feet = new THREE.Vector3(spot.x, 0, spot.z);
  feet.y = surfaceAt(feet.x, feet.z, 99);
  controls.yaw = option("yaw") ?? spot.yaw;
  controls.pitch = spot.pitch;
  guide.gather(feet);
  const speed = new THREE.Vector2();
  const found = new Set<string>();
  let started = false;
  const list = $("#list");
  const places = $<HTMLButtonElement>("#places");
  const openList = (open: boolean) => {
    list.hidden = !open;
    places.setAttribute("aria-expanded", String(open));
  };
  const placeButtons = VIEWPOINTS.map((v, i) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = v.name;
    button.addEventListener("click", () => {
      openList(false);
      if (!touch) controls.lock();
      flyTo(i);
    });
    list.append(button);
    return button;
  });
  places.addEventListener("click", () => openList(Boolean(list.hidden)));
  canvas.addEventListener("pointerdown", () => openList(false));
  addEventListener("keydown", (e) => {
    const n = Number(e.key);
    if (started && !e.ctrlKey && !e.metaKey && n >= 1 && n <= VIEWPOINTS.length) flyTo(n - 1);
    if (e.key === "Escape") openList(false);
  });
  const shards = $("#shards");
  shards.append(...VIEWPOINTS.map(() => $("#shard").cloneNode(true) as SVGElement));
  $("#shard").remove();
  /** All shards are found and the ending waits for the visitor to come to rest. */
  let due = false;
  let home = { feet: new THREE.Vector3(), yaw: 0, pitch: 0 };
  const celebrate = (at = 0) => {
    due = false;
    openList(false);
    home = { feet: feet.clone(), yaw: controls.yaw, pitch: controls.pitch };
    controls.enabled = false;
    speed.set(0, 0);
    document.body.classList.add("ending");
    controls.unlock();
    ending.begin({ eye: camera.position.clone(), yaw: controls.yaw, pitch: controls.pitch, fov: camera.fov }, at);
    void sound.playCarol(() => ending.time);
  };
  const returnToWalk = () => {
    controls.easeGlance(0, false);
    Object.assign(controls.glance, { yaw: 0, pitch: 0 });
    feet.copy(home.feet);
    Object.assign(controls, { yaw: home.yaw, pitch: home.pitch, enabled: true });
    fade = 0;
    camera.fov = lens;
    camera.updateProjectionMatrix();
    guide.gather(feet);
    sound.stopCarol();
    document.body.classList.remove("ending");
    document.body.classList.add("ended");
  };
  $("#skip").addEventListener("click", () => ending.leave());
  $("#again").addEventListener("click", () => { if (started && !flight && !reveal && !ending.active) celebrate(); });
  addEventListener("keydown", (e) => { if (e.key === "Escape" && ending.active) ending.leave(); });
  let stride = 0;
  let bob = 0;

  const spots = VIEWPOINTS.map((v) => new THREE.Vector3(v.x, surfaceAt(v.x, v.z, 99), v.z));

  /** The climax: from the moon, past the golden clouds, to every light of the way here. */
  const REVEAL = 13;
  const GRACE = 2;
  const PANORAMA = { yaw: -2.95, pitch: -0.19 };
  let reveal: { t: number; yaw: number; pitch: number; from: THREE.Vector3 } | undefined;
  const openView = () => {
    const turn = Math.PI * 2;
    if (calm) {
      feet.copy(spots[spots.length - 1]);
      Object.assign(controls, PANORAMA);
    } else reveal = { t: 0, yaw: ((((controls.yaw + 1.6) % turn) + turn) % turn) - 1.6, pitch: controls.pitch, from: feet.clone() };
    speed.set(0, 0);
    sound.swell(true);
    setTimeout(() => {
      sound.swell(false);
    }, (REVEAL + 9) * 1000);
  };
  const pan = (dt: number) => {
    if (!reveal) return;
    reveal.t += dt;
    // Someone who walks in is still holding a key; only what they do after a moment counts.
    if (reveal.t < GRACE) controls.stir = 0;
    if (controls.stir > 0.35 || reveal.t >= REVEAL) {
      reveal = undefined;
      return;
    }
    const t = smoothstep(0, 1, reveal.t / REVEAL);
    feet.lerpVectors(reveal.from, spots[spots.length - 1], smoothstep(0, 0.4, reveal.t / REVEAL));
    controls.yaw = lerp(reveal.yaw, PANORAMA.yaw, t);
    controls.pitch = lerp(reveal.pitch, PANORAMA.pitch, t) + 0.16 * Math.sin(t * Math.PI);
  };

  /** Flight to a viewpoint: up over the roofs, along, and down again. */
  let flight: { t: number; length: number; from: THREE.Vector3; yaw: number; pitch: number; heading: number; to: number } | undefined;
  const nearestTurn = (from: number, to: number) => from + Math.atan2(Math.sin(to - from), Math.cos(to - from));
  const flyTo = (to: number) => {
    if (!started || flight || ending.active) return;
    const distance = feet.distanceTo(spots[to]);
    const heading = distance < 4 ? controls.yaw : nearestTurn(controls.yaw, Math.atan2(feet.x - spots[to].x, feet.z - spots[to].z));
    reveal = undefined;
    flight = { t: 0, length: calm ? 0.01 : clamp(1.6 + distance / 130, 1.6, 5), from: feet.clone(), yaw: controls.yaw, pitch: controls.pitch, heading, to };
    speed.set(0, 0);
  };
  const fly = (dt: number) => {
    const f = flight!;
    f.t = Math.min(1, f.t + dt / f.length);
    const v = VIEWPOINTS[f.to];
    const e = smoothstep(0, 1, f.t);
    const rise = Math.min(46, 6 + f.from.distanceTo(spots[f.to]) * 0.14);
    feet.lerpVectors(f.from, spots[f.to], e);
    feet.y += rise * Math.sin(e * Math.PI);
    // High flights sweep round the castle instead of through it, with a glance at its walls.
    const beside = skirtCastle(feet);
    const out = smoothstep(0, 0.35, f.t);
    const home = smoothstep(0.6, 1, f.t);
    const along = lerp(f.yaw, f.heading, out);
    controls.yaw = lerp(along, nearestTurn(f.heading, v.yaw), home) - 0.5 * beside * Math.sign(Math.cos(f.heading));
    controls.pitch = lerp(lerp(f.pitch, -0.2, out), v.pitch, home);
    if (f.t < 1) return;
    feet.copy(spots[f.to]);
    flight = undefined;
    guide.gather(feet);
    announce(f.to);
  };

  const announce = (index: number) => {
    const v = VIEWPOINTS[index];
    if (found.has(v.name)) return;
    if (found.size > 0) sound.chime();
    found.add(v.name);
    placeButtons[index].classList.add("seen");
    shards.children[found.size - 1].classList.add("on");
    if (found.size === VIEWPOINTS.length - 2) sound.prepareCarol();
    due = found.size === VIEWPOINTS.length;
    document.body.classList.toggle("complete", due);
    if (index === VIEWPOINTS.length - 1) openView();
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
    feet.z += speed.y * dt;
    confine(feet, from.x);
    const deck = bridgeHeight(feet.z);
    const height = feet.y - terrainHeight(feet.x, feet.z);
    for (const o of world.solids) {
      const dx = feet.x - o.x;
      const dz = feet.z - o.z;
      const r = o.r + 0.35;
      const d = Math.hypot(dx, dz);
      if (d < r && d > 0.001 && height < 3) {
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
      const last = i === VIEWPOINTS.length - 1;
      const reached = last ? Math.hypot(feet.x - SUMMIT.x, feet.z - SUMMIT.z) < SUMMIT.r : Math.hypot(feet.x - v.x, feet.z - v.z) < FIND;
      if (reached && Math.abs(feet.y - spots[i].y) < 3) announce(i);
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
  let frames = 0;
  const frame = (now: number) => {
    const real = (now - last) / 1000;
    last = now;
    const dt = Math.min(real, 0.05);
    // Before anything is drawn: a new size empties the canvas.
    if (resized) resize();
    resized = false;
    quality.tick(real, ending.active);
    time += dt;
    fade = Math.min(1, fade + dt * 0.8);
    let pose: Pose | undefined;
    if (ending.active) {
      pose = ending.update(Math.min(real, 0.25), tier.scenery, camera.aspect);
      if (pose) {
        feet.set(pose.eye.x, pose.eye.y - EYE, pose.eye.z);
        controls.easeGlance(dt, pose.free > 0);
        controls.yaw = pose.yaw + controls.glance.yaw * pose.free;
        controls.pitch = clamp(pose.pitch + controls.glance.pitch * pose.free, -1.35, 1.45);
        camera.fov = pose.fov;
        camera.updateProjectionMatrix();
      } else returnToWalk();
    } else if (flight) fly(dt);
    else if (due && !reveal) celebrate();
    else if (started) {
      if (reveal) pan(dt);
      else move(dt);
    }

    const sway = started || calm ? 0 : 1;
    camera.position.set(feet.x + Math.sin(time * 0.21) * 0.5 * sway, feet.y + EYE + (calm || pose ? 0 : Math.sin(bob * 3.8) * 0.028), feet.z);
    camera.rotation.set(controls.pitch + Math.sin(time * 0.17) * 0.025 * sway, controls.yaw + Math.sin(time * 0.13) * 0.07 * sway, 0);
    camera.updateMatrixWorld();
    world.walkPeople(time, dt);
    meteor(dt);
    sleigh.update(time, dt, camera.position, pose && ending.course());
    guide.group.visible = !pose;
    guide.update(time, dt, feet, flight ? [] : spots.filter((_, i) => !found.has(VIEWPOINTS[i].name)));
    const high = smoothstep(26, 58, feet.y) * smoothstep(-300, -440, feet.z);
    shared.uReveal.value = high;
    shared.uFog.value = lerp(1 / 175, 1 / 520, high);
    const wide = lens + 11 * high * smoothstep(SUMMIT.r + 6, SUMMIT.r - 2, Math.hypot(feet.x - SUMMIT.x, feet.z - SUMMIT.z));
    if (!pose && Math.abs(wide - camera.fov) > 0.01) {
      camera.fov += (wide - camera.fov) * (1 - Math.exp(-dt * 0.7));
      camera.updateProjectionMatrix();
    }
    shared.uTime.value = time;
    const aurora = (0.45 + 0.55 * smoothstep(-110, -230, feet.z)) * (1 - 0.95 * smoothstep(-415, -440, feet.z) * (1 - high)) + 0.35 * high;
    shared.uAurora.value += (aurora * (pose ? 0.5 : 1) - shared.uAurora.value) * (1 - Math.exp(-dt * 1.2));
    const clear = pose?.clear ?? 0;
    const parting = clear !== shared.uClear.value;
    shared.uClear.value = clear;

    if (frames++ % 20 === 0) {
      world.prune(camera.position, tier);
      if (!pose) sound.blend(smoothstep(80, 14, Math.hypot(feet.x - SUMMIT.x, feet.y - SUMMIT.y, feet.z - SUMMIT.z)));
    }
    panorama?.refresh(parting);
    if (feet.z > -432 || feet.y > 20) drawMirror();
    shared.uEye.value.copy(camera.position);
    shared.uPixels.value = (height / 2) * camera.projectionMatrix.elements[5];
    renderer.setRenderTarget(post.scene);
    renderer.render(scene, camera);
    post.render(time, fade * (pose?.fade ?? 1), camera);
  };
  renderer.compile(scene, camera);
  renderer.setAnimationLoop(frame);

  // Read by the on-page checks and handy in the console.
  Object.assign(window, {
    dreamworld: () => ({ fps: Math.round(quality.fps), tier: quality.tier, x: feet.x, y: feet.y, z: feet.z, yaw: controls.yaw, pitch: controls.pitch, found: [...found], ending: ending.active ? ending.time : null }),
  });

  // Geometry leaves main memory once uploaded, so a lost graphics context needs a fresh start.
  canvas.addEventListener("webglcontextrestored", () => location.reload());

  let rest = 0;
  /** Lets the controls surface for a moment. */
  const wake = (ms = 2600) => {
    document.body.classList.remove("quiet");
    clearTimeout(rest);
    rest = window.setTimeout(() => document.body.classList.add("quiet"), ms);
  };
  addEventListener("pointerdown", () => { if (started) wake(); });
  startLabel.textContent = "들어가기";
  startButton.classList.add("ready");
  startButton.disabled = false;
  startButton.addEventListener("click", () => {
    started = true;
    document.body.classList.add("playing");
    controls.enabled = true;
    sound.start();
    if (!touch) controls.lock();
    intro.classList.add("leaving");
    intro.addEventListener("transitionend", (e) => {
      if (e.target === intro && e.propertyName === "opacity") intro.hidden = true;
    });
    hud.hidden = false;
    wake(6000);
    announce(VIEWPOINTS.indexOf(spot));
    startButton.blur();
    const jump = option("ending");
    if (jump !== undefined) celebrate(Math.max(0, jump));
  });
  document.addEventListener("pointerlockchange", () => {
    // A lock asked for just before the ending may be granted late; the skip button needs the cursor.
    if (ending.active) controls.unlock();
    document.body.classList.toggle("paused", started && document.pointerLockElement === null);
    if (started) wake();
  });
  const toggle = (id: string, apply: (on: boolean) => void) => {
    const button = $<HTMLButtonElement>(id);
    button.addEventListener("click", () => {
      const on = button.getAttribute("aria-pressed") !== "true";
      button.setAttribute("aria-pressed", String(on));
      apply(on);
      button.blur();
    });
  };
  toggle("#music", (on) => sound.setMusic(on));
  toggle("#steps", (on) => sound.setEffects(on));
}

main().catch((e: Error) => {
  console.error(e);
  startLabel.textContent = "이 브라우저에서는 3D 화면을 열 수 없어요";
  startButton.classList.add("ready");
});
