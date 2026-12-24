import * as THREE from "three";
import { backdrop, castle } from "./backdrop";
import { church, cottage, floatingRock, lampPost, pine, snowman, townhouse, type TownhouseOptions } from "./buildings";
import { gift, grandTree, grandWreath, lightWriting, star } from "./festive";
import { Builder, BULB, ICY, MAT, PARTY, type RGB, v3, WARM } from "./builder";
import { ASCENT, ascentPoint, BALL, BRIDGE, bridgeHeight, fieldAt, HANGING, iceAt, PLAZA, roadX, SUMMIT, surfaceAt, terrainHeight, TOWER, TREE, VIEWPOINTS } from "./layout";
import { noise2 } from "./noise";

export interface Circle { x: number; z: number; r: number }
/** Upright box that shades the ground from the moon. */
export interface Shade { x: number; z: number; r: number; h: number }

export interface Zone {
  name: string;
  build: (b: Builder, solids: Circle[], shades: Shade[]) => void;
}

const place = (x: number, y: number, z: number, yaw: number, s = 1) =>
  new THREE.Matrix4().makeRotationY(yaw).scale(v3(s, s, s)).setPosition(x, y, z);

const BAUBLES: RGB[] = [[0.75, 0.05, 0.05], [0.9, 0.5, 0.12], [0.1, 0.25, 0.75], [0.5, 0.1, 0.5], [0.08, 0.45, 0.35]];

function hangingBauble(b: Builder, x: number, y: number, z: number, r: number): void {
  b.floating(0.5, b.rnd() * 6, () => {
    b.ball(r, x, y, z, b.pick(BAUBLES), MAT.chrome, 26);
    b.mesh(new THREE.CylinderGeometry(r * 0.2, r * 0.24, r * 0.25, 12).translate(x, y + r * 1.06, z), [0.8, 0.5, 0.15], MAT.chrome);
    b.rod(v3(x, y + r, z), v3(x, y + r + 60, z), 0.02, [0.03, 0.04, 0.09], MAT.glow, 3);
    const belt: THREE.Vector3[] = [];
    for (let i = 0; i <= 20; i++) { const a = (i / 20) * Math.PI * 2; belt.push(v3(x + Math.cos(a) * r * 1.02, y + Math.sin(a * 2) * r * 0.12, z + Math.sin(a) * r * 1.02)); }
    b.garland(belt, { density: 5, spread: 0.03, leafy: false });
  });
}

function street(b: Builder, solids: Circle[], shades: Shade[]): void {
  const roofs = ["pointed", "hat", "round", "pointed", "round", "hat"] as const;
  for (const side of [-1, 1]) {
    let z = side < 0 ? 7 : 4;
    let i = side < 0 ? 0 : 3;
    while (z > -108) {
      const grand = side < 0 && i === 0;
      const width = grand ? 11.5 : 7.4 + b.rnd() * 3;
      z -= width / 2;
      const o: TownhouseOptions = grand
        ? { width, depth: 11, floors: 4, roof: "round", lean: 0.24, bulge: 0.14, twist: -0.2, drift: -0.05, density: 13 }
        : {
            width, depth: 9, floors: 2 + Math.floor(b.rnd() * 2.6), roof: roofs[i % roofs.length],
            lean: 0.05 + b.rnd() * 0.17, bulge: 0.04 + b.rnd() * 0.13, twist: (b.rnd() - 0.5) * 0.5, drift: (b.rnd() - 0.5) * 0.24,
            density: z > -50 ? 10 : 6.5,
          };
      const x = roadX(z) + side * (grand ? 10.2 : 9.5 + b.rnd() * 0.7);
      b.within(place(x, 0.1, z, (-side * Math.PI) / 2 + (b.rnd() - 0.5) * 0.12), () => townhouse(b, o));
      shades.push({ x: x + side * o.depth * 0.5, z, r: width * 0.55, h: o.floors * 3.2 + width * 0.6 });
      z -= width / 2 + 0.9 + b.rnd() * 1.6;
      i++;
    }
  }
  // The clock hall closes the street behind the visitor.
  b.within(place(0, 0, 25, Math.PI), () => {
    townhouse(b, { width: 17, depth: 9, floors: 4, roof: "round", lean: 0.12, bulge: 0.1, twist: 0.12, drift: 0.05, density: 8 });
  });
  shades.push({ x: 0, z: 30, r: 9, h: 20 });

  lightWriting(b, "Merry", roadX(-38) - 0.6, 18.3, -38, 1.4);
  lightWriting(b, "Christmas", roadX(-38) + 0.7, 14.8, -38, 1.4);

  const posts: number[] = [];
  for (let z = -2; z > -116; z -= 9.5) posts.push(z);
  posts.forEach((z, k) => {
    const cx = roadX(z);
    for (const s of [-1, 1]) {
      lampPost(b, cx + s * 5.5, 0.15, z, -s * 0.9);
      solids.push({ x: cx + s * 5.5, z, r: 0.3 });
      grandWreath(b, cx + s * 5.5, 5.5, z + 0.12, 0.5);
    }
    b.wire(v3(cx - 5.5, 6.7, z), v3(cx + 5.5, 6.7, z), 1.15, { drops: true });
    if (k + 1 < posts.length) {
      const n = posts[k + 1];
      b.wire(v3(cx - 5.5, 6.9, z), v3(roadX(n) + 5.5, 6.9, n), 1.5);
      if (k % 2 === 0) b.wire(v3(cx + 5.5, 6.9, z), v3(roadX(n) - 5.5, 6.9, n), 1.3, { colors: PARTY, size: 0.17 });
    }
  });

  const men: [number, number, number, number][] = [[-5.9, 0.2, 1.05, 0.9], [-6.9, -0.7, 0.82, 0.6], [6.6, -13, 1, -1.2], [-6.8, -32, 1.1, 1.3], [6.9, -55, 0.95, -1.4], [-6.7, -80, 1, 1.2]];
  for (const [x, z, s, yaw] of men) {
    const wx = roadX(z) + x;
    snowman(b, wx, terrainHeight(wx, z) - 0.05, z, s, yaw);
    solids.push({ x: wx, z, r: 0.65 * s });
    shades.push({ x: wx, z, r: 0.55 * s, h: 2.2 * s });
  }
  for (let z = -6; z > -112; z -= 8.5 + b.rnd() * 3) {
    const s = b.rnd() < 0.5 ? -1 : 1;
    const x = roadX(z) + s * (7.3 + b.rnd() * 0.5);
    const h = 2.6 + b.rnd() * 1.6;
    pine(b, x, terrainHeight(x, z), z, h, 70);
    for (let k = 0; k < 4; k++) gift(b, x - s * (0.5 + 0.35 * (k % 2)), terrainHeight(x, z) - 0.02, z - 0.75 + k * 0.5, 0.34 + b.rnd() * 0.24, b.rnd() * 3);
    solids.push({ x, z, r: 0.8 });
    shades.push({ x, z, r: 0.7, h });
  }
}

/** Strings of lamps along the winding lanes between the hamlets. */
function hillside(b: Builder): void {
  for (let i = 0; i < 5200; i++) {
    const x = (i % 2 === 0 ? -1 : 1) * (28 + b.rnd() * 74);
    const z = 20 - b.rnd() * 490;
    if (iceAt(x, z) > 0 || fieldAt(x, z) > 0.02 || Math.hypot(x, z - BALL.z) < BALL.r + 2 || Math.abs(noise2(x * 0.05, z * 0.05) - 0.5) > 0.045) continue;
    b.bulb(v3(x, terrainHeight(x, z) + 1.3, z), b.pick(b.rnd() < 0.2 ? PARTY : WARM), 0.32 + b.rnd() * 0.28, BULB.far, b.rnd(), 0.5);
  }
}

function plaza(b: Builder, solids: Circle[], shades: Shade[]): void {
  const { x: px, z: pz } = PLAZA;
  grandTree(b, px, 0.45, pz, 22);
  b.mesh(new THREE.CylinderGeometry(8.6, 9, 0.5, 48).translate(px, 0.22, pz), [0.5, 0.6, 0.85], MAT.snow);
  solids.push({ x: px, z: pz, r: 9 });
  shades.push({ x: px, z: pz, r: 5, h: 20 });

  const { x: cx, z: cz } = TOWER;
  const H = 82;
  const radius = (t: number) => 5.6 * (1 - t) ** 1.25 + 0.5 + 3.4 * Math.sin(t * Math.PI * 2.2) ** 2 * t;
  const sway = (t: number) => v3(Math.sin(t * 5) * 3.6 * t, 0, Math.cos(t * 4) * 2.6 * t);
  const helix = (t: number, turns: number, off: number, out = 0) => {
    const a = t * turns * Math.PI * 2 + off;
    const r = radius(t) + out;
    return v3(cx + Math.cos(a) * r, 0.4 + t * H, cz + Math.sin(a) * r).add(sway(t));
  };
  for (let s = 0; s < 3; s++) {
    const off = (s * Math.PI * 2) / 3;
    // Snow-covered ribbon with a dense chasing garland on both edges.
    b.sheet(150, 2, (u, v) => { const p = helix(u, 6, off, (v - 0.5) * 1.7); return [p.x, p.y + 0.12 * Math.sin(v * Math.PI), p.z]; }, [0.55, 0.66, 0.95], MAT.snow);
    for (const edge of [-0.85, 0.85]) {
      const path = Array.from({ length: 170 }, (_, i) => helix(i / 169, 6, off, edge));
      b.garland(path, { density: 4.6, spread: 0.12, size: 0.19, kind: BULB.chase, leafy: false });
    }
  }
  for (let s = 0; s < 6; s++) {
    const off = (s * Math.PI) / 3;
    b.tube(Array.from({ length: 24 }, (_, i) => helix(i / 23, -1.5, off, -0.3)), 0.09, [0.03, 0.03, 0.05], MAT.wood, 4, 60);
  }
  for (let i = 0; i < 520; i++) {
    const t = b.rnd();
    const a = b.rnd() * Math.PI * 2;
    const r = radius(t) + 1 + b.rnd() ** 2 * 7;
    b.bulb(v3(cx + Math.cos(a) * r, 2 + t * H * 1.1, cz + Math.sin(a) * r).add(sway(t)), b.pick(WARM), 0.09 + b.rnd() * 0.1, BULB.twinkle, b.rnd(), 0);
  }
  b.bulb(helix(1, 0, 0).setY(H + 2), [1, 0.75, 0.4], 3.2, BULB.twinkle, 0.5);
  b.mesh(new THREE.CylinderGeometry(6.6, 7, 0.55, 40).translate(cx, 0.25, cz), [0.5, 0.6, 0.85], MAT.snow);
  solids.push({ x: cx, z: cz, r: 7.1 });
  shades.push({ x: cx, z: cz, r: 2.5, h: 60 });

  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2 + Math.PI / 12;
    if (Math.abs(Math.cos(a)) < 0.3) continue;
    const x = px + Math.cos(a) * 31;
    const z = pz + Math.sin(a) * 27;
    if (Math.hypot(x - cx, z - cz) < 15) continue;
    b.within(place(x, 0.1, z, Math.atan2(px - x, pz - z)), () =>
      townhouse(b, { width: 9, depth: 8, floors: 3, roof: i % 3 === 0 ? "round" : "hat", lean: 0.14, bulge: 0.12, twist: (b.rnd() - 0.5) * 0.7, drift: (b.rnd() - 0.5) * 0.2, density: 5.5 }));
    b.wire(v3(px + Math.cos(a) * 24, 9, pz + Math.sin(a) * 21), v3(px + Math.cos(a) * 2.6, 15.5, pz + Math.sin(a) * 2.6), 2.6, { density: 2.2 });
  }
  for (const a of [0.5, 2.64, 3.64, 5.78]) {
    const x = px + Math.cos(a) * 17.5;
    const z = pz + Math.sin(a) * 17.5;
    if (Math.hypot(x - cx, z - cz) < 9) continue;
    pine(b, x, 0.1, z, 6.5, 170);
    solids.push({ x, z, r: 1.6 });
    shades.push({ x, z, r: 1.6, h: 6 });
    for (let k = 0; k < 6; k++) gift(b, x + Math.cos(k * 1.05) * 1.7, 0.12, z + Math.sin(k * 1.05) * 1.7, 0.45 + b.rnd() * 0.35, b.rnd() * 3);
  }
}

function meadow(b: Builder, solids: Circle[], shades: Shade[]): void {
  // Candy-cane arches frame the way out of the plaza.
  for (let k = 0; k < 5; k++) {
    const z = -171 - k * 8.5;
    const h = 6 + k * 0.5;
    const arch = Array.from({ length: 15 }, (_, i) => { const a = (i / 14) * Math.PI; return v3(-Math.cos(a) * 4.4, Math.sin(a) ** 0.7 * h, z + Math.sin(a * 2) * 0.9); });
    b.tube(arch, 0.27, [0.75, 0.04, 0.04], MAT.candy, 9, 46);
    b.garland(arch, { density: 5, spread: 0.32, leafy: false });
    for (const x of [-4.4, 4.4]) solids.push({ x, z, r: 0.5 });
  }
  const isles: [number, number, number, number, number][] = [
    [-15, 7, -186, 1.05, 0.7], [14, 11, -192, 1.15, -0.6], [-26, 17, -204, 1.5, 0.5], [25, 21, -210, 1.35, -0.9],
    [-11, 25, -214, 1.1, 0.2], [9, 34, -222, 1.35, -0.2], [-38, 31, -222, 1.7, 0.7], [40, 36, -226, 1.8, -0.7],
    [-23, 42, -236, 1.25, 0.3], [27, 9, -178, 0.9, -1], [-33, 11, -176, 1, 1], [52, 18, -196, 1.4, -1],
  ];
  isles.forEach(([x, y, z, s, yaw], i) => {
    b.floating(0.5 + b.rnd() * 0.4, i * 1.7, () => {
      b.within(place(x, y, z, yaw, s), () => {
        floatingRock(b, 5.4, 6.5 + b.rnd() * 3);
        const tilt = new THREE.Matrix4().makeRotationZ((b.rnd() - 0.5) * 0.22).setPosition(0, 0.2, 0);
        b.within(tilt, () => cottage(b, { w: 4.6, d: 5.2, h: 3.3, density: 6.5, round: i % 3 === 1 }));
        pine(b, 3.9, 0.3, 1.2, 3.2, 45);
        pine(b, -3.8, 0.3, -1.6, 2.6, 0);
        // A ladder of lights trails below each island.
        for (let k = 0; k < 3; k++) {
          const a = k * 2.1 + i;
          for (let q = 0; q < 26; q++) b.bulb(v3(Math.cos(a) * 3.6, -1.6 - q * 0.33, Math.sin(a) * 3.6), b.pick(WARM), 0.13 * (1 - q / 34), BULB.chase, q / 26, 0.6);
        }
      });
    });
    shades.push({ x, z, r: 3.5 * s, h: y + 5 });
  });
  for (let i = 0; i < 34; i++) {
    const side = i % 2 === 0 ? -1 : 1;
    const x = side * (8 + b.rnd() * 26);
    const z = -168 - b.rnd() * 48;
    if (iceAt(x, z) > 0.01) continue;
    const h = 3 + b.rnd() * 4;
    pine(b, x, terrainHeight(x, z) - 0.1, z, h, i % 3 !== 2 ? 100 : 0, i % 3 === 0 ? PARTY : WARM);
    solids.push({ x, z, r: h * 0.2 });
    shades.push({ x, z, r: h * 0.2, h });
  }
  hangingBauble(b, -8, 9, -197, 1.6);
  hangingBauble(b, 7.5, 7, -181, 1.2);
  hangingBauble(b, 17, 14, -205, 2);
}

function lake(b: Builder): void {
  const { from, to, half } = BRIDGE;
  const ice: RGB = [0.16, 0.36, 0.62];
  const n = 90;
  const at = (u: number) => from + (to - from) * u;
  const deck = (u: number) => bridgeHeight(at(u));
  b.sheet(n, 4, (u, v) => [(0.5 - v) * half * 2.2, deck(u), at(u)], ice, MAT.ice);
  b.sheet(n, 5, (u, v) => { const a = v * Math.PI; return [Math.cos(a) * half * -1.1, deck(u) - 0.1 - Math.sin(a) * (0.7 + 1.5 * (1 - Math.sin(u * Math.PI))) * Math.min(1, deck(u)), at(u)]; }, ice, MAT.ice);
  for (const s of [-1, 1]) {
    const x = s * half * 1.06;
    const rail = Array.from({ length: 61 }, (_, i) => v3(x, deck(i / 60) + 1.05 + 0.18 * Math.abs(Math.sin(i * 0.63)), at(i / 60)));
    b.tube(rail, 0.075, [0.4, 0.65, 0.95], MAT.ice, 6, 150);
    b.garland(rail, { density: 4.2, spread: 0.1, size: 0.13, colors: [...ICY, ICY[1], WARM[3]], leafy: false, kind: BULB.chase });
    for (let i = 1; i < 60; i++) {
      const u = i / 60;
      b.rod(v3(x, deck(u), at(u)), v3(x, deck(u) + 1.1, at(u)), 0.05, [0.4, 0.65, 0.95], MAT.ice);
      const y = deck(u);
      const len = Math.min(y * 0.55, 0.5 + b.rnd() * 3.2);
      if (len > 0.25) b.mesh(new THREE.ConeGeometry(0.1 + len * 0.045, len, 6).rotateX(Math.PI).translate(x * (0.7 + b.rnd() * 0.3), y - 0.3 - len / 2, at(u)), [0.35, 0.6, 0.95], MAT.ice);
    }
  }
  // Leaping ice arcs carry the deck.
  for (const u of [0.2, 0.35, 0.5, 0.65, 0.8]) {
    const z = at(u);
    const top = deck(u);
    for (const s of [-1, 1]) {
      const rib = [v3(s * 9, -0.2, z), v3(s * 7.4, top * 0.55, z), v3(s * 2.9, top + 0.2, z), v3(s * 3.9, top + 4.4, z), v3(s * 1.2, top + 7.2, z)];
      b.tube(rib, 0.3, ice, MAT.ice, 8, 26);
      b.garland(rib, { density: 3.4, spread: 0.32, colors: ICY, leafy: false, size: 0.14 });
    }
    b.bulb(v3(0, top + 7.3, z), [0.7, 0.88, 1], 1, BULB.twinkle, u);
  }
  for (const [x, y, z, r] of [[-18, 9, -238, 2.6], [22, 13, -252, 3.4], [-30, 16, -270, 4.2], [33, 10, -292, 3], [-19, 8, -308, 2.4], [17, 12, -326, 2.8]]) hangingBauble(b, x, y, z, r);
  for (let i = 0; i < 60; i++) {
    const a = (i / 60) * Math.PI * 2;
    const x = Math.cos(a) * (68 + b.rnd() * 8);
    const z = -280 + Math.sin(a) * (73 + b.rnd() * 8);
    if (Math.abs(x) < 9) continue;
    pine(b, x, terrainHeight(x, z) - 0.2, z, 5 + b.rnd() * 6, 110, [PARTY, WARM, PARTY, ICY][i % 4]);
  }
}

/** A whole village hanging by its feet from a snowy ceiling. */
function hanging(b: Builder): void {
  const flip = new THREE.Matrix4().makeRotationZ(Math.PI).setPosition(0, HANGING.y, HANGING.z);
  b.within(flip, () => {
    const R = 47;
    b.sheet(44, 12, (u, v) => {
      const a = -u * Math.PI * 2;
      const r = R * (1 - v) * (0.92 + 0.16 * noise2(Math.cos(a) * 3 + 8, Math.sin(a) * 3 + 8));
      return [Math.cos(a) * r, -0.15 + 0.5 * noise2(Math.cos(a) * r * 0.3 + 40, Math.sin(a) * r * 0.3 + 40) - 2.5 * (1 - v) ** 14, Math.sin(a) * r];
    }, [0.5, 0.6, 0.9], MAT.snow);
    b.sheet(44, 8, (u, v) => {
      const a = u * Math.PI * 2;
      const r = R * (1 - v) * (0.92 + 0.16 * noise2(Math.cos(a) * 3 + 8, Math.sin(a) * 3 + 8));
      return [Math.cos(a) * r, -2.6 - 17 * v ** 0.7 * (0.7 + 0.6 * noise2(Math.cos(a) * r * 0.12 + 30, Math.sin(a) * r * 0.12 + 30)), Math.sin(a) * r];
    }, [0.5, 0.6, 0.9], MAT.snow);
    b.within(place(0, 0, 4, 0, 1.15), () => church(b, 6));
    const roofs = ["hat", "pointed", "round"] as const;
    for (let i = 0; i < 9; i++) {
      const a = (i / 9) * Math.PI * 2 + 0.35;
      b.within(place(Math.cos(a) * 20, 0, Math.sin(a) * 20, -a - Math.PI / 2, 1.05), () =>
        townhouse(b, { width: 8, depth: 7, floors: 2 + (i % 2), roof: roofs[i % 3], lean: 0.08, bulge: 0.08, twist: (b.rnd() - 0.5) * 0.5, drift: 0, density: 5.5 }));
    }
    for (let i = 0; i < 17; i++) {
      const a = (i / 17) * Math.PI * 2;
      const r = 34 + (i % 3) * 3;
      b.within(place(Math.cos(a) * r, 0, Math.sin(a) * r, -a - Math.PI / 2, 1.2), () => cottage(b, { w: 4.8, d: 5.4, h: 3.2, density: 4.5, round: i % 4 === 0 }));
    }
    for (let i = 0; i < 26; i++) {
      const a = b.rnd() * Math.PI * 2;
      const r = 11 + (i % 2) * 15.5 + b.rnd() * 3;
      pine(b, Math.cos(a) * r, 0, Math.sin(a) * r, 4 + b.rnd() * 3, 60);
    }
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * Math.PI * 2;
      const c = ((i + 1) / 10) * Math.PI * 2;
      lampPost(b, Math.cos(a) * 13, 0, Math.sin(a) * 13, 0.9);
      b.wire(v3(Math.cos(a) * 13, 6.7, Math.sin(a) * 13), v3(Math.cos(c) * 13, 6.7, Math.sin(c) * 13), 1.2);
    }
  });
  castle(b, 0, HANGING.y + 15, HANGING.z, 0.95, 0.1);
  for (let i = 0; i < 26; i++) {
    const a = (i / 26) * Math.PI * 2;
    const r = 20 + b.rnd() * 14;
    pine(b, Math.cos(a) * r, HANGING.y + 10.5 - r * 0.12, HANGING.z + Math.sin(a) * r, 5 + b.rnd() * 5, 60, i % 2 ? PARTY : WARM);
  }
  // Lantern threads fall from the village towards the ice.
  for (let i = 0; i < 26; i++) {
    const a = b.rnd() * Math.PI * 2;
    const r = 14 + b.rnd() * 30;
    const len = 12 + b.rnd() * 26;
    for (let k = 0; k < len; k++) b.bulb(v3(Math.cos(a) * r, HANGING.y - 3 - k * 1.1, HANGING.z + Math.sin(a) * r), b.pick(k % 5 === 0 ? ICY : WARM), 0.12 + (k % 5 === 0 ? 0.12 : 0), BULB.chase, k / len, 0);
  }
}

function ornament(b: Builder, solids: Circle[], shades: Shade[]): void {
  // Trees, presents and snowmen line the way up to the glass.
  for (const s of [-1, 1]) {
    for (const [x, z, h, colors] of [[5.4, -362.6, 2.6, PARTY], [8.6, -360.4, 3.4, WARM], [12.6, -362.8, 4.2, ICY], [16.8, -361, 3.6, PARTY], [21, -364.5, 4.4, WARM]] as [number, number, number, RGB[]][]) {
      const y = terrainHeight(s * x, z);
      pine(b, s * x, y - 0.1, z, h, 90, colors);
      solids.push({ x: s * x, z, r: h * 0.22 });
      shades.push({ x: s * x, z, r: h * 0.2, h });
      for (const [dx, dz, size] of [[-1.1, 0.9, 0.6], [0.2, 1.3, 0.8], [1.2, 0.7, 0.5]]) gift(b, s * x + dx, terrainHeight(s * x + dx, z + dz) - 0.05, z + dz, size, b.rnd() * 3);
    }
    for (const [x, z, h] of [[3.7, -361.2, 1.3], [4.4, -364.2, 1.6], [7.2, -363.6, 1.8], [10.4, -364, 2.1]]) {
      pine(b, s * x, terrainHeight(s * x, z) - 0.06, z, h, 44, h > 1.7 ? WARM : PARTY);
      solids.push({ x: s * x, z, r: h * 0.2 });
    }
    const man = { x: s * 6.6, z: -359.4 };
    snowman(b, man.x, terrainHeight(man.x, man.z) - 0.05, man.z, 0.85, -s * 0.5);
    solids.push({ ...man, r: 0.55 });
  }
  pine(b, 0, 0.1, BALL.z, 12.5, 620);
  solids.push({ x: 0, z: BALL.z, r: 3.3 });
  const rings: [number, number, number][] = [[8.2, 12, 0.34], [12.2, 17, 0.42], [16.4, 21, 0.52]];
  for (const [r, count, s] of rings) {
    for (let i = 0; i < count; i++) {
      const a = ((i + 0.5) / count) * Math.PI * 2;
      const x = Math.cos(a) * r;
      if (Math.abs(x) < 2.6) continue;
      const z = BALL.z + Math.sin(a) * r;
      b.within(place(x, 0.1, z, -a - Math.PI / 2 + (b.rnd() - 0.5) * 0.4, s), () => {
        if (i % 4 === 1) townhouse(b, { width: 7, depth: 6, floors: 3, roof: "hat", lean: 0.1, bulge: 0.12, twist: 0.3, drift: 0, density: 3 });
        else cottage(b, { w: 4.8, d: 5, h: 3.2, density: 3.4, round: i % 3 === 0 });
      });
      solids.push({ x, z, r: 2.6 * s + 0.2 });
    }
  }
  for (let i = 0; i < 40; i++) {
    const a = b.rnd() * Math.PI * 2;
    const r = 6.4 + b.rnd() * 12;
    if (Math.abs(Math.cos(a) * r) < 2.4) continue;
    pine(b, Math.cos(a) * r, 0.1, BALL.z + Math.sin(a) * r, 0.9 + b.rnd() * 1.2, 0);
  }
  // Golden dust slowly circles inside the glass.
  for (let i = 0; i < 700; i++) {
    const p = v3(b.rnd() - 0.5, b.rnd() - 0.5, b.rnd() - 0.5).normalize().multiplyScalar(BALL.r * 0.93 * Math.cbrt(b.rnd()));
    if (p.y + BALL.y < 0.6) continue;
    b.bulb(p.add(v3(0, BALL.y, BALL.z)), i % 3 === 0 ? ICY[1] : WARM[3], 0.07 + b.rnd() * 0.08, BULB.ball, b.rnd(), 0);
  }
  const gold: RGB = [0.95, 0.55, 0.16];
  const top = BALL.y + BALL.r;
  b.mesh(new THREE.CylinderGeometry(4.6, 5.4, 3.4, 32, 2).translate(0, top + 0.7, BALL.z), gold, MAT.chrome);
  b.mesh(new THREE.TorusGeometry(2.6, 0.42, 10, 32).translate(0, top + 4.6, BALL.z), gold, MAT.chrome);
  for (const y of [top - 0.8, top + 2.2]) {
    const ring = Array.from({ length: 25 }, (_, i) => { const a = (i / 24) * Math.PI * 2; return v3(Math.cos(a) * 5.4, y, BALL.z + Math.sin(a) * 5.4); });
    b.garland(ring, { density: 4, size: 0.24, leafy: false });
  }
  const foot = Math.sqrt(BALL.r ** 2 - BALL.y ** 2);
  for (const s of [-1, 1]) {
    const arc = Array.from({ length: 22 }, (_, i) => { const a = 0.13 + (i / 21) * (Math.PI - 0.26); return v3(s * Math.sin(a) * (foot + 0.6), 0.35, BALL.z + Math.cos(a) * (foot + 0.6)); });
    b.garland(arc, { density: 7, spread: 0.22 });
  }
  for (let i = 0; i < 30; i++) {
    const side = i % 2 === 0 ? -1 : 1;
    const x = side * (12 + b.rnd() * 26);
    const z = -352 - b.rnd() * 100;
    if (Math.hypot(x, z - BALL.z) < BALL.r + 3 || fieldAt(x, z) > 0) continue;
    const h = 4 + b.rnd() * 5;
    pine(b, x, terrainHeight(x, z) - 0.2, z, h, 90, i % 2 === 0 ? PARTY : WARM);
    solids.push({ x, z, r: h * 0.2 });
    shades.push({ x, z, r: h * 0.2, h });
  }
}

function finale(b: Builder, solids: Circle[]): void {
  const { y, z, h, r } = TREE;
  for (let s = 0; s < 7; s++) {
    for (let i = 0; i < 640; i++) {
      const t = (i + b.rnd()) / 640;
      const a = t * Math.PI * 2 * 2.4 + (s * Math.PI * 2) / 7;
      const rr = r * (1 - t) ** 0.92 * (0.96 + b.rnd() * 0.08);
      const c = s % 7 === 3 ? ICY[1] : s % 7 === 5 ? ([1, 0.12, 0.1] as RGB) : b.pick(WARM);
      b.bulb(v3(Math.cos(a) * rr, y + t * h, z + Math.sin(a) * rr), c, 0.36 + b.rnd() * 0.34, BULB.tree, t, 0);
    }
  }
  for (let i = 0; i < 1500; i++) {
    const t = b.rnd() ** 1.3;
    const a = b.rnd() * Math.PI * 2;
    const rr = r * (1 - t) ** 0.92 * b.rnd() ** 0.35;
    b.bulb(v3(Math.cos(a) * rr, y + t * h, z + Math.sin(a) * rr), b.pick(WARM), 0.2 + b.rnd() * 0.2, BULB.tree, b.rnd(), 0);
  }
  star(b, 0, y + h + 4, z, 6);
  const isles: [number, number, number, number][] = [[-44, 8, -532, 2.1], [46, 20, -540, 2.3], [-58, 40, -560, 2.4], [30, -2, -510, 1.5], [-26, -4, -508, 1.4], [62, 48, -575, 2.6]];
  isles.forEach(([x, iy, iz, s], i) => {
    b.floating(0.9, i * 1.3, () => b.within(place(x, iy, iz, -Math.atan2(x, iz + 467) + Math.PI, s), () => {
      floatingRock(b, 5.4, 8);
      b.within(new THREE.Matrix4().makeTranslation(0, 0.2, 0), () => cottage(b, { w: 4.6, d: 5.2, h: 3.3, density: 6, round: i % 2 === 0 }));
      pine(b, 3.8, 0.3, 1.4, 3.4, 50);
    }));
  });
  for (let k = 0; k < 9; k++) {
    const pz = -428 - k * 4.6;
    for (const s of [-1, 1]) {
      const x = s * 3.6;
      const gy = terrainHeight(x, pz);
      b.box(0.34, 0.5, 0.34, x, gy, pz, [1, 0.5, 0.16], MAT.glow, 2);
      b.box(0.44, 0.12, 0.44, x, gy + 0.5, pz, [0.62, 0.72, 0.95], MAT.snow, 2);
      b.bulb(v3(x, gy + 0.3, pz), [1, 0.48, 0.14], 0.8, BULB.twinkle, 0.5, 2);
    }
  }
  snowman(b, -4.6, terrainHeight(-4.6, -469) - 0.05, -469, 1, Math.PI * 0.95);
  snowman(b, -5.9, terrainHeight(-5.9, -468.6) - 0.05, -468.6, 0.75, Math.PI * 0.9);
  solids.push({ x: -5, z: -469, r: 1.2 });
}

/** The spiral of light and the isle it leads to. */
function ascent(b: Builder): void {
  const steps = 150;
  const edge = (u: number, side: number, lift = 0) => {
    // Stops just short of the isle so that the deck slips under its snow.
    const a = u * Math.PI * 2 * 0.975;
    const p = ascentPoint(a);
    return v3(p.x - Math.sin(a) * side, p.y + lift, p.z + Math.cos(a) * side);
  };
  const point = (v: THREE.Vector3): [number, number, number] => [v.x, v.y, v.z];
  b.sheet(steps, 4, (u, v) => point(edge(u, (v - 0.5) * ASCENT.half * 2)), [0.2, 0.42, 0.72], MAT.ice);
  b.sheet(steps, 4, (u, v) => point(edge(u, (v - 0.5) * ASCENT.half * 2, -0.12 - 0.7 * Math.sin(v * Math.PI))), [0.16, 0.36, 0.62], MAT.ice);
  for (const side of [-ASCENT.half, ASCENT.half]) {
    b.garland(Array.from({ length: steps }, (_, i) => edge(i / (steps - 1), side, 0.08)), { density: 4.5, spread: 0.05, size: 0.15, leafy: false, kind: BULB.chase, colors: [WARM[3], [1, 0.6, 0.26]] });
    for (let i = 2; i < 30; i++) {
      const at = edge(i / 31, side);
      b.rod(at, at.clone().setY(at.y + 1.15), 0.04, [0.3, 0.55, 0.9], MAT.ice);
      b.bulb(at.clone().setY(at.y + 1.25), i % 2 ? ICY[1] : WARM[3], 0.42, BULB.twinkle, b.rnd(), 0.7);
    }
  }
  b.within(place(SUMMIT.x, SUMMIT.y - 0.42, SUMMIT.z, 0, 1.62), () => floatingRock(b, 5.4, 9));
  const rim = Array.from({ length: 41 }, (_, i) => { const a = (i / 40) * Math.PI * 2; return v3(SUMMIT.x + Math.cos(a) * (SUMMIT.r - 0.4), SUMMIT.y + 0.12, SUMMIT.z + Math.sin(a) * (SUMMIT.r - 0.4)); });
  b.garland(rim, { density: 5, spread: 0.05, size: 0.13, leafy: false, kind: BULB.chase });

  // Dressed on the far side only: visitors arrive from the east and look out to the south.
  const top = (x: number, z: number) => {
    const q = Math.min(1, Math.hypot(x - SUMMIT.x, z - SUMMIT.z) / 9.6);
    return SUMMIT.y - 0.42 + 1.62 * (0.48 - 0.45 * q ** 6 - 0.75 * q ** 12);
  };
  pine(b, -10.6, top(-10.6, -473.6), -473.6, 3.6, 260, PARTY);
  pine(b, -13, top(-13, -470.6), -470.6, 2.3, 90);
  pine(b, -9.4, top(-9.4, -479.2), -479.2, 2.6, 110);
  for (const [x, z, s, yaw] of [[-9.2, -472.6, 0.55, 0.4], [-9.9, -471.9, 0.42, 1.1], [-8.9, -474.4, 0.48, 2], [-11.9, -472.2, 0.5, 0.2], [-9.6, -475.2, 0.36, 0.9]]) gift(b, x, top(x, z), z, s, yaw);
  snowman(b, -6.9, top(-6.9, -476.2), -476.2, 0.95, 0.35);
  snowman(b, -5.8, top(-5.8, -476.8), -476.8, 0.66, 0.2);
  for (const [x, z] of [[-7.6, -470.6], [-6.7, -473], [-5, -474.6], [-3.6, -478.4], [-11.6, -468.4], [-7.6, -479.6]]) {
    const y = top(x, z);
    b.box(0.3, 0.42, 0.3, x, y, z, [1, 0.5, 0.16], MAT.glow, 2);
    b.box(0.4, 0.1, 0.4, x, y + 0.42, z, [0.62, 0.72, 0.95], MAT.snow, 2);
    b.bulb(v3(x, y + 0.26, z), [1, 0.48, 0.14], 0.6, BULB.twinkle, 0.5, 2);
  }
}

/** Leaning iron fence, telegraph poles and a far town on the open snow. */
function snowfield(b: Builder, solids: Circle[]): void {
  const iron: RGB = [0.012, 0.011, 0.016];
  const lean = (z: number) => (v: THREE.Vector3) => { v.x += v.y * 0.05; v.z += v.y * 0.24 + z; };
  for (let k = 0; k < 34; k++) {
    const x = 19 + k * 2.6;
    const z = -451.5 - k * 0.32;
    const y = terrainHeight(x, z) - 0.2;
    b.within(lean(0), () => {
      b.box(0.2, 5.4, 0.2, x, y, z, iron, MAT.wood, 2);
      b.ball(0.2, x, y + 5.5, z, iron, MAT.wood, 7);
      for (const h of [0.7, 4.7]) b.rod(v3(x, y + h, z), v3(x + 2.6, y + h, z - 0.32), 0.05, iron, MAT.wood);
      if (k < 16) for (let q = 1; q < 9; q++) b.rod(v3(x + q * 0.29, y + 0.2, z - q * 0.036), v3(x + q * 0.29, y + 5, z - q * 0.036), 0.022, iron, MAT.wood, 3);
    });
    if (k < 24) solids.push({ x, z, r: 0.4 }, { x: x + 1.3, z: z - 0.16, r: 0.6 });
  }
  // A lantern-lit trail leads the eye from the last hill towards the far church.
  for (let k = 0; k < 17; k++) {
    const x = 21.5 + k * 3.4 + k * k * 0.12;
    const middle = -443.5 + Math.sin(k * 0.5) * 2.4 - k * 0.35;
    for (const s of [-1, 1]) {
      const z = middle + s * 1.7;
      const y = terrainHeight(x, z);
      b.rod(v3(x, y - 0.2, z), v3(x, y + 0.95, z), 0.035, iron, MAT.wood);
      b.box(0.24, 0.32, 0.24, x, y + 0.95, z, [1, 0.42, 0.1], MAT.glow, 2);
      b.box(0.34, 0.1, 0.34, x, y + 1.27, z, [0.62, 0.72, 0.95], MAT.snow, 2);
      b.bulb(v3(x, y + 1.1, z), WARM[1], 0.7, BULB.twinkle, b.rnd(), 2.4);
    }
  }
  const tree = { x: 33, z: -436.6 };
  pine(b, tree.x, terrainHeight(tree.x, tree.z) - 0.1, tree.z, 6.2, 190, PARTY);
  solids.push({ ...tree, r: 1.5 });
  for (const [x, z, s, yaw] of [[31.2, -438.1, 0.8, 0.4], [32.2, -438.9, 0.55, 1.1], [30.8, -437, 0.5, 2]]) gift(b, x, terrainHeight(x, z) - 0.05, z, s, yaw);
  for (const [x, z, s] of [[29.2, -439.3, 1], [28.6, -438, 0.7]]) {
    snowman(b, x, terrainHeight(x, z) - 0.06, z, s, -1.35);
    solids.push({ x, z, r: 0.65 * s });
  }
  let last: THREE.Vector3 | undefined;
  for (let k = 0; k < 9; k++) {
    const x = 48 + k * 24;
    const z = -434 - k * 3.5;
    const y = terrainHeight(x, z);
    b.rod(v3(x, y - 0.5, z), v3(x + 0.5, y + 9, z + 0.6), 0.13, iron, MAT.wood, 5);
    b.rod(v3(x + 0.4, y + 8, z - 0.9), v3(x + 0.5, y + 8, z + 2), 0.07, iron, MAT.wood);
    const top = v3(x + 0.5, y + 8.1, z + 0.6);
    if (last) b.wire(last, top, 1.6, { density: 0.8, size: 0.2 });
    last = top;
  }
  for (let i = 0; i < 26; i++) {
    const x = 195 + b.rnd() * 60;
    const z = -520 + b.rnd() * 150;
    b.within(place(x, terrainHeight(x, z) - 0.5, z, -Math.PI / 2 + (b.rnd() - 0.5), 1.5), () => cottage(b, { w: 5, d: 6, h: 3.2, density: 1 }));
  }
  b.within(place(226, terrainHeight(226, -462) - 0.5, -462, -Math.PI / 2, 1.1), () => church(b, 1.5));
}

/** A ring of light and a slow column of sparks mark every viewpoint. */
function markers(b: Builder): void {
  VIEWPOINTS.forEach((p, i) => {
    if (i === 0) return;
    const onBridge = p.z < BRIDGE.from && p.z > BRIDGE.to;
    const y = surfaceAt(p.x, p.z, 99);
    for (let k = 0; k < 44; k++) {
      const a = (k / 44) * Math.PI * 2;
      const x = p.x + Math.cos(a) * 1.25;
      const z = p.z + Math.sin(a) * 1.25;
      b.bulb(v3(x, (onBridge ? bridgeHeight(z) : y) + 0.08, z), [1, 0.66, 0.26], 0.1, BULB.chase, k / 44);
    }
    for (let k = 0; k < 26; k++) b.bulb(v3(p.x + (b.rnd() - 0.5) * 1.6, y + 2.6 + b.rnd() * 5, p.z + (b.rnd() - 0.5) * 1.6), [1, 0.7, 0.32], 0.06, BULB.twinkle, b.rnd(), 0);
  });
}

export const ZONES: Zone[] = [
  { name: "먼 산에 마을을 짓는 중", build: backdrop },
  { name: "전구를 하나씩 거는 중", build: street },
  { name: "언덕에 집을 올리는 중", build: hillside },
  { name: "탑을 하늘까지 감는 중", build: plaza },
  { name: "집들을 띄우는 중", build: meadow },
  { name: "호수를 얼리는 중", build: lake },
  { name: "마을을 거꾸로 매다는 중", build: hanging },
  { name: "유리볼에 눈을 채우는 중", build: ornament },
  { name: "마지막 나무에 불을 켜는 중", build: (b, solids) => { finale(b, solids); ascent(b); snowfield(b, solids); markers(b); } },
];
