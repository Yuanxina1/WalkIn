import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as T from 'three';
import { attach } from './walkin.module.js';
import './walkin.js';
const ev = (target, name, data) => target.dispatchEvent(Object.assign(new Event(name), data));
function host() {
  const view = new EventTarget();
  view.cancelAnimationFrame = () => {};
  const doc = Object.assign(new EventTarget(), { defaultView: view });
  const canvas = Object.assign(new EventTarget(), {
    style: { touchAction: 'auto' },
    ownerDocument: doc,
    getBoundingClientRect: () => ({ width: 400, left: 0 }),
    setPointerCapture() {},
    hasPointerCapture() {
      return false;
    },
  });
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera();
  const floor = new T.Mesh(new T.BoxGeometry(50, 1, 50));
  floor.position.y = -0.5;
  scene.add(floor);
  camera.position.set(0, 5, 0);
  const controls = { enabled: true };
  return { scene, camera, renderer: { domElement: canvas }, canvas, controls, view, auto: false };
}
for (const [type, connect] of [
  ['esm', attach],
  ['classic', (opts) => globalThis.WalkIn.attach({ THREE: T, ...opts })],
]) {
  test(type + ' binds, moves, pauses, restores and reattaches to an existing scene', () => {
    const h = host(),
      p = h.camera.position.clone(),
      q = h.camera.quaternion.clone();
    const w = connect(h);
    assert.throws(() => connect(h), /已/);
    assert.equal(h.controls.enabled, false);
    assert.equal(h.scene.children.length, 1);
    ev(h.view, 'keydown', { code: 'KeyW' });
    for (let i = 0; i < 60; i++) w.update(1 / 60);
    assert.ok(Math.abs(w.position.z + 3.6) < 0.0001 && w.grounded);
    w.pause();
    const pos = w.position;
    w.update(0.07);
    assert(w.position.equals(pos));
    w.resume();
    w.update(0.05);
    assert(w.position.distanceTo(pos) < 1e-6);
    w.dispose();
    w.dispose();
    assert(h.camera.position.equals(p) && h.camera.quaternion.equals(q));
    assert.equal(h.controls.enabled, true);
    assert.equal(h.canvas.style.touchAction, 'auto');
    const fresh = connect(h);
    fresh.update(0.05);
    assert.equal(fresh.position.z, 0);
    fresh.dispose();
  });
}
test('touch movement and turn, then release', () => {
  const h = host(),
    w = attach(h);
  for (const [id, x, y] of [
    [1, 65, 300],
    [2, 350, 300],
  ]) {
    ev(h.canvas, 'pointerdown', {
      pointerId: id,
      clientX: x,
      clientY: y,
      pointerType: 'touch',
      button: 0,
    });
    ev(h.canvas, 'pointermove', {
      pointerId: id,
      clientX: x - (id === 2 ? 50 : 0),
      clientY: y - 55,
      pointerType: 'touch',
    });
  }
  w.update(0.06);
  assert.ok(w.position.z < -0.1 && w.position.x < -0.01);
  for (const id of [1, 2]) ev(h.canvas, 'pointerup', { pointerId: id, pointerType: 'touch' });
  const p = w.position;
  w.update(0.05);
  assert(Math.abs(w.position.z - p.z) < 1e-7);
  w.dispose();
});
test('centimetre world, parented camera, geometry rebuild and instance wall', () => {
  const h = host();
  h.scene.scale.setScalar(100);
  const rig = new T.Group();
  rig.position.x = 400;
  rig.rotation.y = 1.5;
  rig.add(h.camera);
  const w = attach({ ...h, unitsPerMeter: 100, spawn: [0, 0, 0], yaw: 0 });
  assert(h.camera.getWorldPosition(new T.Vector3()).distanceTo(new T.Vector3(0, 160, 0)) < 0.001);
  const wall = new T.InstancedMesh(new T.BoxGeometry(12, 4, 0.1), new T.MeshBasicMaterial(), 1);
  wall.setMatrixAt(0, new T.Matrix4().makeTranslation(0, 2, -2));
  h.scene.add(wall);
  w.rebuild();
  ev(h.view, 'keydown', { code: 'KeyW' });
  for (let i = 0; i < 35; i++) w.update(0.04);
  assert(Math.abs(w.position.z + 167) < 0.1);
  wall.userData.walkin = false;
  w.rebuild();
  w.update(0.05);
  assert(w.position.z < -175);
  w.dispose();
});
test('clear error and unchanged host when there is no walkable surface below the camera', () => {
  const h = host();
  h.camera.position.set(200, 20, 300);
  assert.throws(() => attach(h), /spawn/);
  assert.equal(h.controls.enabled, true);
  assert.equal(h.canvas.style.touchAction, 'auto');
});
