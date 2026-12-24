export interface Tier {
  /** Megapixels rendered per frame. */
  budget: number;
  samples: number;
  /** Reflection size relative to the frame. */
  mirror: number;
  /** Whether houses, not only lights and sky, appear in the reflection. */
  mirrorWorld: boolean;
}

export const TIERS: Tier[] = [
  { budget: 0.32, samples: 0, mirror: 0.4, mirrorWorld: false },
  { budget: 0.55, samples: 0, mirror: 0.45, mirrorWorld: false },
  { budget: 0.95, samples: 2, mirror: 0.45, mirrorWorld: true },
  { budget: 1.7, samples: 4, mirror: 0.5, mirrorWorld: true },
  { budget: 3.2, samples: 4, mirror: 0.5, mirrorWorld: true },
];

const WINDOW = 1.2;
const SLOW = 42;
const FAST = 57;

/** Steps between tiers from measured frame rate. */
export class Quality {
  fps = 60;
  private time = 0;
  private frames = 0;
  private settle = 1.5;
  private calm = 0;
  private ceiling = TIERS.length - 1;
  private before = 0;
  private pinned = false;

  constructor(public tier: number, private readonly fixed: boolean, private readonly apply: (t: Tier) => void) {
    apply(TIERS[tier]);
  }

  tick(dt: number): void {
    if (dt > 0.5) return;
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

    // A step down that gained nothing means the display is capped (30 Hz, battery saver): go back and stay.
    if (this.before > 0 && this.fps < this.before * 1.08 && this.before > 24) {
      this.pinned = true;
      this.change(this.tier + 1);
      return;
    }
    this.before = 0;
    if (this.fps < SLOW && this.tier > 0) {
      this.before = this.fps;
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
