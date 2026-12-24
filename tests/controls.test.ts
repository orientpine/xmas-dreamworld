import { expect, test } from "bun:test";
import { Controls } from "../src/controls";

type Listener = (e: object) => void;

test("on the ride a drag turns the head, and it eases back to the front once let go", () => {
  const listeners = new Map<string, Listener>();
  const listen = (type: string, f: Listener) => void listeners.set(type, f);
  const element = { classList: { toggle() {} }, style: {} };
  Object.assign(globalThis, { addEventListener: listen, document: { querySelector: () => element, addEventListener() {}, pointerLockElement: null } });
  const controls = new Controls({ ...element, addEventListener: listen } as unknown as HTMLElement);
  const touch = (type: string, clientX: number) => listeners.get(type)!({ pointerId: 1, pointerType: "touch", clientX, clientY: 100 });

  controls.easeGlance(0.1, true);
  touch("pointerdown", 100);
  touch("pointermove", 220);
  const turned = controls.glance.yaw;
  expect(turned).toBeLessThan(-0.5);
  controls.easeGlance(1, true);
  expect(controls.glance.yaw).toBe(turned);

  touch("pointerup", 220);
  let last = turned;
  for (let i = 0; i < 360; i++) {
    controls.easeGlance(1 / 60, true);
    expect(controls.glance.yaw).toBeGreaterThanOrEqual(last);
    last = controls.glance.yaw;
  }
  expect(Math.abs(last)).toBeLessThan(0.01);
  expect(controls.yaw).toBe(0);
});
