import { clamp, lerp, mounds, noise2, smoothstep } from "./noise";

/** The walk runs from z = 12 (street) to z = -474 (final hill). Metres; -z is forward. */
export const PLAZA = { x: 0, z: -140, r: 19 };
export const TOWER = { x: 16, z: -161 };
export const LAKE = { z: -280, rx: 62, rz: 67 };
export const BRIDGE = { from: -210, to: -350, height: 14, half: 2.5 };
export const HANGING = { y: 68, z: -284 };
export const BALL = { y: 16, z: -392, r: 26 };
export const TREE = { y: -16, z: -548, h: 98, r: 34 };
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
  { name: "전구 거리", line: "집들이 길 위로 몸을 기울여 인사해요", x: SPAWN.x, z: SPAWN.z, yaw: 0.16, pitch: 0.2 },
  { name: "광장의 큰 트리", line: "선물과 불빛을 가득 안고 기다리고 있었어요", x: 0, z: -112, yaw: -0.08, pitch: 0.34 },
  { name: "떠오른 집들", line: "눈을 얹은 채 집들이 천천히 떠올라요", x: 0, z: -166, yaw: 0.1, pitch: 0.24 },
  { name: "거꾸로 매달린 마을", line: "얼음 다리 한가운데에서 위를 올려다보세요", x: 0, z: -262, yaw: 0, pitch: 0.62 },
  { name: "장식볼 속 마을", line: "유리 안으로 그대로 걸어 들어갈 수 있어요", x: 0, z: -357, yaw: 0, pitch: 0.16 },
  { name: "끝없는 설원", line: "마을 밖으로 금빛 구름이 밀려와요", x: 17, z: -446, yaw: -Math.PI / 2 + 0.12, pitch: 0.16 },
  { name: "빛의 나무", line: "길의 끝, 구름바다 너머를 바라보세요", x: 0, z: -467, yaw: 0, pitch: 0.12 },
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
    smoothstep(hillStart, hillStart + 52, Math.abs(x)) * (13 + noise2(x * 0.035, z * 0.035) * 24);
  const behind = smoothstep(34, 70, z) * (10 + noise2(x * 0.05, z * 0.05) * 16);
  const plain = smoothstep(14, 70, x);
  const finale = 14 * smoothstep(lerp(-424, -345, plain), lerp(-450, -400, plain), z);
  const swell =
    open2 > 0
      ? open2 * ((noise2(x * 0.045 + 9, z * 0.045) - 0.5) * 2.2 + mounds(x * 0.36, z * 0.36) * 0.8 + mounds(x * 0.95, z * 0.95) * 0.34)
      : 0;
  const cliff = -48 * smoothstep(lerp(-478, -900, smoothstep(38, 90, x)), lerp(-500, -950, smoothstep(38, 90, x)), z + (noise2(x * 0.1, 3) - 0.5) * 12);
  return (1 - wet) * (relief * (1 - inBall) + 0.12 * inBall) + Math.max(hills, behind) + finale + swell + cliff;
}

export function bridgeHeight(z: number): number {
  const u = (z - BRIDGE.from) / (BRIDGE.to - BRIDGE.from);
  return u <= 0 || u >= 1 ? 0 : BRIDGE.height * Math.sin(u * Math.PI) ** 1.15 + 0.06;
}

/** Half width of the walkable corridor at each z. */
const WALK: [number, number][] = [
  [14, 7.6], [-112, 7.6], [-122, 14], [-140, 21], [-160, 17], [-176, 24], [-214, 26],
  [-236, 40], [-280, 54], [-324, 40], [-346, 24], [-372, 26], [-412, 24], [-428, 13], [-474, 11],
];

export function walkHalf(z: number): number {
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
export function walkRight(z: number): number {
  return walkHalf(z) + 60 * smoothstep(-426, -440, z);
}

export const WALK_Z = { max: 12, min: -472 };
