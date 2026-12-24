import { expect, test } from "bun:test";
import * as THREE from "three";
import { LightField } from "../src/bake";
import { Builder } from "../src/builder";
import { Scenery } from "../src/scatter";
import { people } from "../src/world";

const place = (mesh: THREE.InstancedMesh, i: number) => new THREE.Vector3().setFromMatrixPosition(new THREE.Matrix4().fromArray(mesh.instanceMatrix.array, i * 16));

test("nobody walks, stands or skates outside the sphere that decides whether their crowd is drawn", () => {
  const { crowds, walk } = people({});
  for (let second = 0; second < 400; second++) {
    walk(second, 1);
    for (const { mesh, bounds } of crowds) {
      for (let i = 0; i < mesh.count; i++) expect(place(mesh, i).distanceTo(bounds.center)).toBeLessThanOrEqual(bounds.radius);
    }
  }
});

test("every tree is drawn once, either whole or simplified", () => {
  const blocks = new Scenery(new Builder(4242), []).blocks(new THREE.ShaderMaterial(), new LightField([]));
  const eye = new THREE.Vector3(0, 1.6, -250);
  let whole = 0;
  for (const { mesh, simple, arrange } of blocks) {
    if (!simple) continue;
    const all = mesh.count;
    arrange(eye, 1, 60);
    const spots = [mesh, simple].flatMap((m) => Array.from({ length: m.count }, (_, i) => place(m, i)));
    expect(spots.length).toBe(all);
    expect(new Set(spots.map((p) => p.toArray().join())).size).toBe(all);
    for (let i = 0; i < mesh.count; i++) expect(place(mesh, i).distanceTo(eye)).toBeLessThan(60.01);
    whole += mesh.count;
  }
  expect(whole).toBeGreaterThan(0);
});
