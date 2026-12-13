import { test } from 'node:test';
import assert from 'node:assert/strict';
import { BoxGeometry, Mesh, Group, Vector3 } from 'three';
import { Walker, makeCollider } from './walker.js';
function setup() {
  const world = new Group();
  const floor = new Mesh(new BoxGeometry(50, 1, 50));
  floor.position.y = -0.5;
  const wall = new Mesh(new BoxGeometry(30, 4, 0.02));
  wall.position.set(0, 2, -3);
  world.add(floor, wall);
  const w = new Walker(makeCollider(world));
  w.reset(new Vector3(0, 1, 0));
  for (let i = 0; i < 60; i++) w.step(1 / 60);
  return w;
}
test('fall, land and jump', () => {
  const w = setup();
  assert.ok(w.grounded && Math.abs(w.feet.y) < 1e-6);
  w.step(0.06, { jump: true });
  assert.ok(!w.grounded && w.feet.y > 0.25);
  for (let i = 0; i < 20; i++) w.step(0.05);
  assert.ok(w.grounded);
});
test('thin wall blocks a sprint even at low frame rate, allows sliding', () => {
  const w = setup();
  for (let i = 0; i < 20; i++) w.step(0.08, { forward: 1, right: 1, run: true });
  assert.ok(w.feet.z > -2.73 && w.feet.z < -2.6 && w.feet.x > 6);
});
test('camera-relative input, diagonal speed and reset', () => {
  const w = setup();
  for (let i = 0; i < 60; i++) w.step(1 / 60, { forward: 1, right: 1, yaw: -Math.PI / 2 });
  assert.ok(Math.abs(w.feet.length() - 3.6) < 0.001 && w.feet.x > 2 && w.feet.z > 2);
  w.reset(new Vector3(1, 2, 3));
  assert.deepEqual(w.feet.toArray(), [1, 2, 3]);
});
