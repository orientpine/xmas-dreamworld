export interface Tier {
  /** Megapixels rendered per frame. */
  budget: number;
  samples: number;
  /** Reflection size relative to the frame. */
  mirror: number;
  /** Whether houses, not only lights and sky, appear in the reflection. */
  mirrorWorld: boolean;
  /** Share of the forests that is drawn. */
  scenery: number;
  /** Ambient occlusion pass. */
  shading: boolean;
  /** Metres beyond which buildings, by then lost in the haze, are skipped; their lights stay. */
  reach: number;
  /** Metres within which every ornament and bulb is drawn. */
  detail: number;
}

/** Tiers up to PHONE_BEST are meant for phones, the rest for computers. */
export const PHONE_START = 2;
export const PHONE_BEST = 3;
export const TIERS: Tier[] = [
  { budget: 0.23, samples: 0, mirror: 0.3, mirrorWorld: false, scenery: 0.22, shading: false, reach: 150, detail: 7 },
  { budget: 0.36, samples: 2, mirror: 0.32, mirrorWorld: false, scenery: 0.36, shading: false, reach: 175, detail: 9.5 },
  { budget: 0.62, samples: 4, mirror: 0.34, mirrorWorld: false, scenery: 0.65, shading: false, reach: 230, detail: 16 },
  { budget: 0.95, samples: 4, mirror: 0.38, mirrorWorld: false, scenery: 0.85, shading: false, reach: 280, detail: 22 },
  { budget: 1.7, samples: 4, mirror: 0.5, mirrorWorld: true, scenery: 1, shading: true, reach: 420, detail: 70 },
  { budget: 3.2, samples: 4, mirror: 0.5, mirrorWorld: true, scenery: 1, shading: true, reach: 420, detail: 90 },
];

const WINDOW = 1.2;
const SLOW = 50;
const FAST = 57;

/** Steps between tiers from measured frame rate. */
export class Quality {
  fps = 60;
  private time = 0;
  private frames = 0;
  private settle = 1.5;
  private calm = 0;
  private before = 0;
  private origin = 0;
  private gap = false;
  private pinned = false;

  constructor(public tier: number, private ceiling: number, private readonly fixed: boolean, private readonly apply: (t: Tier) => void) {
    apply(TIERS[tier]);
  }

  /** Call before drawing. While `hold` is set the picture keeps its size. */
  tick(dt: number, hold = false): void {
    if (hold) {
      this.time = this.frames = this.calm = this.before = 0;
      this.settle = 0.6;
      return;
    }
    // A single long gap is a tab switch; several in a row are a struggling device.
    const gap = dt > 0.5;
    const lone = gap && !this.gap;
    this.gap = gap;
    if (lone) return;
    if (this.settle > 0) {
      this.settle -= dt;
      return;
    }
    this.time += dt;
    this.frames++;
    if (this.time < WINDOW) return;
    this.fps = this.frames / this.time;
    this.time = 0;
    this.frames = 0;
    if (this.fixed || this.pinned) return;

    if (this.before > 24 && this.fps < this.before * 1.08) {
      // One step may be too small to show, so try a second before blaming a capped display (30 Hz, battery saver).
      if (this.origin - this.tier < 2 && this.tier > 0) return this.change(this.tier - 1);
      this.pinned = true;
      return this.change(this.origin);
    }
    this.before = 0;
    if (this.fps < SLOW && this.tier > 0) {
      this.before = this.fps;
      this.origin = this.tier;
      this.ceiling = this.tier - 1;
      this.change(this.tier - 1);
    } else if (this.fps > FAST && this.tier < this.ceiling) {
      this.calm++;
      if (this.calm >= 3) this.change(this.tier + 1);
    } else this.calm = 0;
  }

  private change(tier: number): void {
    this.tier = tier;
    this.calm = 0;
    this.settle = 0.6;
    this.apply(TIERS[tier]);
  }
}
