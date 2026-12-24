import { clamp, lerp, mounds, noise2, smoothstep } from "./noise";

/** The walk runs from z = 12 (street) to z = -474 (final hill). Metres; -z is forward. */
export const PLAZA = { x: 0, z: -140, r: 19 };
export const TOWER = { x: 16, z: -161 };
export const LAKE = { z: -280, rx: 62, rz: 67 };
export const BRIDGE = { from: -210, to: -350, height: 14, half: 2.5 };
export const HANGING = { y: 78, z: -284 };
export const BALL = { y: 16, z: -392, r: 26 };
export const TREE = { y: -16, z: -548, h: 98, r: 34 };
/** Spiral of light that climbs one full turn beside the great tree and ends on the summit isle. */
export const ASCENT = { x: 0, z: -500, r: 26, half: 2, base: 14.4 };
export const SUMMIT = { x: -6.4, y: 88, z: -473, r: 8.6 };
export const SPAWN = { x: 0.8, z: 7 };

export interface Viewpoint {
  name: string;
  line: string;
  x: number;
  z: number;
  /** Radians; 0 looks along -z, positive turns left. */
  yaw: number;
  pitch: number;
}

export const VIEWPOINTS: Viewpoint[] = [
  { name: "전구 거리", line: "집들이 길 위로 몸을 기울여 인사해요", x: SPAWN.x, z: SPAWN.z, yaw: 0.16, pitch: 0.23 },
  { name: "광장의 큰 트리", line: "선물과 불빛을 가득 안고 기다리고 있었어요", x: 0, z: -112, yaw: -0.08, pitch: 0.34 },
  { name: "떠오른 집들", line: "눈을 얹은 채 집들이 천천히 떠올라요", x: 0, z: -166, yaw: 0.1, pitch: 0.28 },
  { name: "거꾸로 매달린 마을", line: "얼음 다리 한가운데에서 위를 올려다보세요", x: 0, z: -262, yaw: 0, pitch: 0.62 },
  { name: "장식볼 속 마을", line: "유리 안으로 그대로 걸어 들어갈 수 있어요", x: 0, z: -357, yaw: 0, pitch: 0.28 },
  { name: "끝없는 설원", line: "마을 밖으로 금빛 구름이 밀려와요", x: 17, z: -446, yaw: -Math.PI / 2 + 0.12, pitch: 0.24 },
  { name: "빛의 나무", line: "빛의 길을 따라 하늘 위로 올라가 보세요", x: 0, z: -467, yaw: 0, pitch: 0.34 },
  { name: "꿈의 꼭대기", line: "걸어온 모든 불빛이 발아래 펼쳐져요", x: SUMMIT.x + 1.6, z: SUMMIT.z + 7.3, yaw: 0.3, pitch: 0.12 },
];

/** Centre line of the road; it bends gently inside the street. */
export function roadX(z: number): number {
  return z < 0 && z > -120 ? -3.6 * Math.sin((-z / 120) * Math.PI) * smoothstep(0, 40, -z) : 0;
}

/** 1 on the frozen lake. */
export function iceAt(x: number, z: number): number {
  const e = Math.hypot(x / LAKE.rx, (z - LAKE.z) / LAKE.rz);
  return 1 - smoothstep(0.94, 1, e + (noise2(x * 0.12, z * 0.12) - 0.5) * 0.06);
}

/** 1 where the surface is flat and mirrors the scene (road, plaza, lake). */
export function wetAt(x: number, z: number): number {
  const d = Math.abs(x - roadX(z)) + (noise2(x * 0.5, z * 0.3) - 0.5) * 0.9;
  const half = z > -124 ? 4.1 : 2.4;
  const road = z > -432 ? 1 - smoothstep(half - 0.7, half + 0.7, d) : 0;
  const plaza = 1 - smoothstep(PLAZA.r - 3, PLAZA.r, Math.hypot(x - PLAZA.x, z - PLAZA.z));
  return Math.max(road, plaza, iceAt(x, z));
}

/** 1 on the open snowfield east of the last hill. */
export function fieldAt(x: number, z: number): number {
  return smoothstep(-372, -418, z) * smoothstep(12, 34, x);
}

export function terrainHeight(x: number, z: number): number {
  const wet = wetAt(x, z);
  const d = Math.abs(x - roadX(z));
  const open = smoothstep(-150, -175, z);
  const relief =
    0.12 +
    0.2 * smoothstep(4, 6, d) +
    (noise2(x * 0.55, z * 0.55) - 0.4) * 0.3 +
    noise2(x * 0.09 + 5, z * 0.09) * 2.4 * open * smoothstep(3, 16, d);
  const inBall = 1 - smoothstep(BALL.r - 8, BALL.r + 4, Math.hypot(x, z - BALL.z));
  const lakeSide = smoothstep(-200, -225, z) * (1 - smoothstep(-335, -355, z));
  const hillStart = lerp(27, 64, lakeSide);
  const open2 = fieldAt(x, z);
  const hills =
    (1 - open2) *
    smoothstep(hillStart, hillStart + 52, Math.abs(x)) *
    (10 + noise2(x * 0.035, z * 0.035) * 23 + noise2(x * 0.09 + 7, z * 0.09) * 7 + noise2(x * 0.24, z * 0.24 + 4) * 2.2 + noise2(x * 0.6, z * 0.6) * 0.5);
  const behind = smoothstep(34, 70, z) * (10 + noise2(x * 0.05, z * 0.05) * 16);
  const plain = smoothstep(14, 70, x);
  const finale = 14 * smoothstep(lerp(-424, -345, plain), lerp(-450, -400, plain), z);
  const swell =
    open2 > 0
      ? open2 * ((noise2(x * 0.045 + 9, z * 0.045) - 0.5) * 2.2 + mounds(x * 0.36, z * 0.36) * 0.8 + mounds(x * 0.95, z * 0.95) * 0.34)
      : 0;
  const cliff = -48 * smoothstep(lerp(-486, -900, smoothstep(38, 90, x)), lerp(-506, -950, smoothstep(38, 90, x)), z + (noise2(x * 0.1, 3) - 0.5) * 12);
  return (1 - wet) * (relief * (1 - inBall) + 0.12 * inBall) + Math.max(hills, behind) + finale + swell + cliff;
}

export function bridgeHeight(z: number): number {
  const u = (z - BRIDGE.from) / (BRIDGE.to - BRIDGE.from);
  return u <= 0 || u >= 1 ? 0 : BRIDGE.height * Math.sin(u * Math.PI) ** 1.15 + 0.06;
}

/** Half width of the walkable corridor at each z. */
const WALK: [number, number][] = [
  [14, 7.6], [-112, 7.6], [-122, 14], [-140, 21], [-160, 17], [-176, 24], [-214, 26],
  [-236, 40], [-280, 54], [-324, 40], [-346, 24], [-372, 26], [-412, 24], [-428, 13], [-478, 11],
];

function walkHalf(z: number): number {
  for (let i = 1; i < WALK.length; i++) {
    const [z1, w1] = WALK[i];
    if (z >= z1) {
      const [z0, w0] = WALK[i - 1];
      return lerp(w0, w1, clamp((z0 - z) / (z0 - z1)));
    }
  }
  return WALK[WALK.length - 1][1];
}

/** Eastern limit: the snowfield opens to the right of the last hill. */
function walkRight(z: number): number {
  return walkHalf(z) + 60 * smoothstep(-426, -440, z);
}

const WALK_Z = { max: 12, min: -476 };

const TURN = Math.PI * 2;

export function ascentPoint(angle: number): { x: number; y: number; z: number } {
  return { x: ASCENT.x - Math.sin(angle) * ASCENT.r, y: lerp(ASCENT.base, SUMMIT.y, angle / TURN), z: ASCENT.z + Math.cos(angle) * ASCENT.r };
}

/** Height of the spiral above (x, z) and the distance from its centre line. */
function ascentAt(x: number, z: number): { y: number; off: number } {
  const dx = x - ASCENT.x;
  const dz = z - ASCENT.z;
  const angle = (Math.atan2(-dx, dz) + TURN) % TURN;
  return { y: lerp(ASCENT.base, SUMMIT.y, angle / TURN), off: Math.hypot(dx, dz) - ASCENT.r };
}

const toSummit = (x: number, z: number) => Math.hypot(x - SUMMIT.x, z - SUMMIT.z);

/** Highest surface that can be stepped onto from height y. */
export function surfaceAt(x: number, z: number, y: number): number {
  let best = terrainHeight(x, z);
  const consider = (h: number) => {
    if (h > best && h <= y + 0.8) best = h;
  };
  if (Math.abs(x) < BRIDGE.half + 0.1) consider(bridgeHeight(z));
  const ramp = ascentAt(x, z);
  if (Math.abs(ramp.off) < ASCENT.half) consider(ramp.y);
  if (toSummit(x, z) < SUMMIT.r) consider(SUMMIT.y);
  return best;
}

/** Keeps a walker on the path, the bridge, the spiral or the summit. */
export function confine(p: { x: number; y: number; z: number }, fromX: number): void {
  const ramp = ascentAt(p.x, p.z);
  const onRamp = Math.abs(p.y - ramp.y) < 1.4 && Math.abs(ramp.off) < ASCENT.half + 1;
  const high = p.y > SUMMIT.y - 1.2;
  if (high || (onRamp && p.y > terrainHeight(p.x, p.z) + 0.7)) {
    if (high && toSummit(p.x, p.z) < SUMMIT.r - 0.7) return;
    if (onRamp) {
      const scale = (ASCENT.r + clamp(ramp.off, 0.5 - ASCENT.half, ASCENT.half - 0.5)) / (ASCENT.r + ramp.off);
      p.x = ASCENT.x + (p.x - ASCENT.x) * scale;
      p.z = ASCENT.z + (p.z - ASCENT.z) * scale;
      return;
    }
    const scale = (SUMMIT.r - 0.7) / toSummit(p.x, p.z);
    p.x = SUMMIT.x + (p.x - SUMMIT.x) * scale;
    p.z = SUMMIT.z + (p.z - SUMMIT.z) * scale;
    return;
  }
  p.z = clamp(p.z, WALK_Z.min, WALK_Z.max);
  p.x = clamp(p.x, roadX(p.z) - walkHalf(p.z), roadX(p.z) + walkRight(p.z));
  const deck = bridgeHeight(p.z);
  const rail = BRIDGE.half - 0.4;
  if (deck > 0.5 && p.y > deck - 0.9 && Math.abs(fromX) <= BRIDGE.half) p.x = clamp(p.x, -rail, rail);
  else if (deck > 0.7 && deck < 2.3 && Math.abs(p.x) < BRIDGE.half + 0.5) p.x = Math.sign(fromX || 1) * (BRIDGE.half + 0.5);
}
