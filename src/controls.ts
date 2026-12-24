import { clamp } from "./noise";

const STICK = 52;

/** Keyboard + pointer lock on desktop; left stick + right drag on touch screens. */
export class Controls {
  yaw = 0;
  pitch = 0;
  enabled = false;
  /** Adds up fresh input (new presses, radians turned); lets a camera move hand back control. */
  stir = 0;
  /** While carried along, dragging only turns the head: an offset that eases back once let go. */
  readonly glance = { on: false, yaw: 0, pitch: 0, idle: 0 };
  private readonly keys = new Set<string>();
  private readonly stick = { id: -1, x0: 0, y0: 0, x: 0, y: 0 };
  private readonly look = { id: -1, x: 0, y: 0 };
  private readonly base = document.querySelector<HTMLElement>("#stick")!;
  private readonly knob = document.querySelector<HTMLElement>("#stick i")!;

  constructor(private readonly surface: HTMLElement) {
    addEventListener("keydown", (e) => {
      if (!this.enabled || e.ctrlKey || e.metaKey || e.altKey) return;
      this.keys.add(e.code);
      if (!e.repeat) this.stir++;
      if (e.code.startsWith("Arrow") || (e.code === "Space" && !(e.target instanceof HTMLButtonElement))) e.preventDefault();
    });
    addEventListener("keyup", (e) => this.keys.delete(e.code));
    addEventListener("blur", () => this.release());
    surface.addEventListener("pointerdown", (e) => this.down(e));
    addEventListener("pointermove", (e) => this.move(e));
    for (const type of ["pointerup", "pointercancel"] as const) addEventListener(type, (e) => this.up(e));
    surface.addEventListener("contextmenu", (e) => e.preventDefault());
    document.addEventListener("mousemove", (e) => {
      if (document.pointerLockElement === surface) this.turn(e.movementX, e.movementY, 0.0021);
    });
  }

  async lock(): Promise<void> {
    // Some browsers have no lock, others refuse one right after Escape; dragging still turns the view then.
    try {
      await this.surface.requestPointerLock();
    } catch (e) {
      console.info("pointer lock:", String(e));
    }
  }

  /** Phones have no pointer lock at all, not even the call that ends one. */
  unlock(): void {
    if (document.pointerLockElement) document.exitPointerLock();
  }

  /** The head turns back to the front a moment after it is let go, by the shorter way. */
  easeGlance(dt: number, on: boolean): void {
    const g = this.glance;
    if (on !== g.on) {
      g.on = on;
      this.look.id = -1;
      this.surface.classList.toggle("gaze", on);
    }
    g.idle = this.look.id === -1 ? g.idle + dt : 0;
    if (g.idle === 0) return;
    const back = Math.exp(-dt * 1.5 * Math.min(1, g.idle));
    g.yaw = Math.atan2(Math.sin(g.yaw), Math.cos(g.yaw)) * back;
    g.pitch *= back;
  }

  /** Walking input in the player's frame: x right, y forward, length up to 1. */
  walk(): { x: number; y: number; run: boolean } {
    const on = (...codes: string[]) => (codes.some((c) => this.keys.has(c)) ? 1 : 0);
    let x = on("KeyD", "ArrowRight") - on("KeyA", "ArrowLeft");
    let y = on("KeyW", "ArrowUp") - on("KeyS", "ArrowDown");
    let run = on("ShiftLeft", "ShiftRight") === 1;
    if (this.stick.id !== -1) {
      x = this.stick.x;
      y = -this.stick.y;
      run = Math.hypot(x, y) > 0.96;
    }
    const n = Math.max(1, Math.hypot(x, y));
    return { x: x / n, y: y / n, run };
  }

  private turn(dx: number, dy: number, rate: number): void {
    if (this.glance.on) {
      this.glance.yaw -= clamp(dx, -160, 160) * rate;
      this.glance.pitch = clamp(this.glance.pitch - clamp(dy, -160, 160) * rate, -1, 1.2);
      return;
    }
    this.stir += (Math.abs(dx) + Math.abs(dy)) * rate;
    this.yaw -= clamp(dx, -160, 160) * rate;
    this.pitch = clamp(this.pitch - clamp(dy, -160, 160) * rate, -1.35, 1.45);
  }

  private down(e: PointerEvent): void {
    if (!this.enabled && !this.glance.on) return;
    if (this.glance.on) {
      // The whole screen turns the head; there is nowhere to walk.
    } else if (e.pointerType === "mouse") {
      if (document.pointerLockElement === this.surface) return;
      void this.lock();
    } else if (e.clientX < innerWidth * 0.45 && this.stick.id === -1) {
      this.stir++;
      Object.assign(this.stick, { id: e.pointerId, x0: e.clientX, y0: e.clientY, x: 0, y: 0 });
      this.drawStick(true);
      return;
    }
    if (this.look.id !== -1) return;
    Object.assign(this.look, { id: e.pointerId, x: e.clientX, y: e.clientY });
  }

  private move(e: PointerEvent): void {
    if (e.pointerId === this.stick.id) {
      const dx = (e.clientX - this.stick.x0) / STICK;
      const dy = (e.clientY - this.stick.y0) / STICK;
      const n = Math.max(1, Math.hypot(dx, dy));
      this.stick.x = dx / n;
      this.stick.y = dy / n;
      this.drawStick(true);
    } else if (e.pointerId === this.look.id && document.pointerLockElement !== this.surface) {
      this.turn(e.clientX - this.look.x, e.clientY - this.look.y, e.pointerType === "mouse" ? 0.0035 : 0.0056);
      this.look.x = e.clientX;
      this.look.y = e.clientY;
    }
  }

  private up(e: PointerEvent): void {
    if (e.pointerId === this.stick.id) {
      this.stick.id = -1;
      this.drawStick(false);
    }
    if (e.pointerId === this.look.id) this.look.id = -1;
  }

  private release(): void {
    this.keys.clear();
    this.stick.id = -1;
    this.look.id = -1;
    this.drawStick(false);
  }

  private drawStick(active: boolean): void {
    this.base.classList.toggle("active", active);
    this.base.style.left = active ? `${this.stick.x0}px` : "";
    this.base.style.top = active ? `${this.stick.y0}px` : "";
    this.knob.style.transform = active ? `translate(${this.stick.x * STICK}px, ${this.stick.y * STICK}px)` : "";
  }
}
