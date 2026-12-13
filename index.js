import { Vector3, Euler, Quaternion, Box3, Ray, DoubleSide } from 'three';
import { Walker, makeCollider } from './walker.js';

const attached = new WeakSet();
const down = new Vector3(0, -1, 0);
const asVector = (p) => (Array.isArray(p) ? new Vector3(...p) : new Vector3().copy(p));

// Bind the host's existing camera. No rendering, loading or scene injection.
export function attach({
  scene,
  camera,
  renderer,
  canvas = renderer?.domElement,
  controls,
  world = scene,
  spawn,
  yaw: spawnYaw,
  pitch: spawnPitch,
  unitsPerMeter = 1,
  filter,
  auto = true,
  restoreCamera = true,
  sensitivity = 0.0045,
  touch = true,
  onChange,
} = {}) {
  if (!camera?.isPerspectiveCamera || !world?.isObject3D || !canvas?.addEventListener)
    throw Error('需要场景、透视相机和渲染画布');
  if (attached.has(canvas)) throw Error('此画布已经启用 WalkIn');
  if (!(unitsPerMeter > 0 && Number.isFinite(unitsPerMeter))) throw Error('unitsPerMeter 必须为正数');
  const view = canvas.ownerDocument.defaultView;
  const original = {
    position: camera.position.clone(),
    quaternion: camera.quaternion.clone(),
    enabled: controls?.enabled,
    touchAction: canvas.style.touchAction,
  };
  const walker = new Walker(makeCollider(world, { filter, unitsPerMeter }));
  const minHeight = () => walker.tree.getBoundingBox(new Box3()).min.y - 5;
  let fallLimit = minHeight();
  const temp = new Vector3(),
    orientation = new Quaternion(),
    parentQ = new Quaternion();
  const heading = new Euler().setFromQuaternion(camera.getWorldQuaternion(orientation), 'YXZ');
  const initialYaw = spawnYaw ?? heading.y,
    initialPitch = spawnPitch ?? 0;
  let yaw = initialYaw,
    pitch = initialPitch;
  function findSpawn() {
    if (spawn != null) {
      const p = asVector(spawn).divideScalar(unitsPerMeter);
      if (!Number.isFinite(p.x + p.y + p.z)) throw Error('出生点坐标无效');
      return p;
    }
    const from = camera.getWorldPosition(new Vector3()).divideScalar(unitsPerMeter);
    const target = new Ray(from, camera.getWorldDirection(new Vector3()));
    for (const ray of [new Ray(from, down), target]) {
      const hit = walker.tree.raycastFirst(ray, DoubleSide);
      if (hit && Math.abs(hit.face.normal.y) > 0.65)
        return hit.point.clone().addScaledVector(down, -0.01);
    }
    throw Error('相机下方和视线中没有地面。请通过 spawn 指定脚底坐标');
  }
  const start = findSpawn();
  const keys = new Set();
  const pointers = new Map();
  let active = true,
    disposed = false,
    raf = 0,
    previous = 0,
    jump = false,
    stickX = 0,
    stickY = 0,
    lastTap = -Infinity;
  const removers = [];
  function listen(el, name, fn) {
    el.addEventListener(name, fn);
    removers.push(() => el.removeEventListener(name, fn));
  }
  function clear() {
    keys.clear();
    jump = false;
    stickX = stickY = 0;
    lastTap = -Infinity;
    for (const id of pointers.keys())
      if (canvas.hasPointerCapture(id)) canvas.releasePointerCapture(id);
    pointers.clear();
  }
  function sync() {
    temp.copy(walker.feet).y += walker.eyeHeight;
    temp.multiplyScalar(unitsPerMeter);
    orientation.setFromEuler(heading.set(pitch, yaw, 0, 'YXZ'));
    const parent = camera.parent;
    if (parent) {
      parent.worldToLocal(temp);
      orientation.premultiply(parent.getWorldQuaternion(parentQ).invert());
    }
    camera.position.copy(temp);
    camera.quaternion.copy(orientation);
    camera.updateMatrixWorld();
  }
  function reset() {
    if (disposed) return;
    clear();
    yaw = initialYaw;
    pitch = initialPitch;
    walker.reset(start);
    sync();
  }
  const inputTarget = (e) =>
    e.target?.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target?.tagName);
  const supported = new Set([
    'KeyW',
    'KeyS',
    'KeyA',
    'KeyD',
    'KeyR',
    'Space',
    'ShiftLeft',
    'ShiftRight',
    'ArrowUp',
    'ArrowDown',
    'ArrowLeft',
    'ArrowRight',
  ]);
  listen(view, 'keydown', (e) => {
    if (
      !active ||
      e.defaultPrevented ||
      e.metaKey ||
      e.ctrlKey ||
      e.altKey ||
      inputTarget(e) ||
      !supported.has(e.code)
    )
      return;
    if (e.code === 'Space' && e.target?.tagName === 'BUTTON') return;
    if (e.code === 'KeyR') {
      if (!e.repeat) reset();
      return;
    }
    if (e.code === 'Space' || e.code.startsWith('Arrow')) e.preventDefault();
    keys.add(e.code);
    if (e.code === 'Space' && !e.repeat) jump = true;
  });
  listen(view, 'keyup', (e) => keys.delete(e.code));
  listen(view, 'blur', clear);
  listen(canvas.ownerDocument, 'visibilitychange', clear);
  listen(canvas, 'pointerdown', (e) => {
    if (!active || e.button !== 0 || (!touch && e.pointerType === 'touch')) return;
    const rect = canvas.getBoundingClientRect();
    const isStick = e.pointerType === 'touch' && e.clientX - rect.left < rect.width * 0.45;
    if ([...pointers.values()].some((p) => p.stick === isStick)) return;
    const focused = canvas.ownerDocument.activeElement;
    if (focused !== canvas && focused?.blur) focused.blur();
    canvas.setPointerCapture(e.pointerId);
    pointers.set(e.pointerId, {
      x: e.clientX,
      y: e.clientY,
      stick: isStick,
      distance: 0,
      time: e.timeStamp,
    });
  });
  listen(canvas, 'pointermove', (e) => {
    const p = pointers.get(e.pointerId);
    if (!p || !active) return;
    const dx = e.clientX - p.x,
      dy = e.clientY - p.y;
    if (p.stick) {
      const len = Math.max(42, Math.hypot(dx, dy));
      stickX = dx / len;
      stickY = -dy / len;
    } else {
      p.x = e.clientX;
      p.y = e.clientY;
      p.distance += Math.hypot(dx, dy);
      const rate = sensitivity * (e.pointerType === 'touch' ? 1.35 : 1);
      yaw -= dx * rate;
      pitch = Math.max(-1.54, Math.min(1.54, pitch - dy * rate));
    }
  });
  function end(e) {
    const p = pointers.get(e.pointerId);
    if (!p) return;
    if (p.stick) stickX = stickY = 0;
    else if (
      e.type === 'pointerup' &&
      e.pointerType === 'touch' &&
      p.distance < 10 &&
      e.timeStamp - p.time < 250
    ) {
      if (e.timeStamp - lastTap < 320) {
        jump = true;
        lastTap = -Infinity;
      } else lastTap = e.timeStamp;
    }
    pointers.delete(e.pointerId);
  }
  for (const name of ['pointerup', 'pointercancel', 'lostpointercapture']) listen(canvas, name, end);
  const held = (...codes) => Number(codes.some((c) => keys.has(c)));
  function update(seconds) {
    if (!active || !Number.isFinite(seconds) || seconds <= 0) return;
    walker.step(seconds, {
      yaw,
      jump,
      forward: held('KeyW', 'ArrowUp') - held('KeyS', 'ArrowDown') + stickY,
      right: held('KeyD', 'ArrowRight') - held('KeyA', 'ArrowLeft') + stickX,
      run: held('ShiftLeft', 'ShiftRight'),
    });
    jump = false;
    if (walker.feet.y < fallLimit) reset();
    sync();
    onChange?.();
  }
  function frame(t) {
    if (!active) return;
    const dt = previous ? (t - previous) / 1000 : 1 / 60;
    previous = t;
    raf = view.requestAnimationFrame(frame);
    update(dt);
  }
  function claim() {
    if (controls) controls.enabled = false;
    if (touch) canvas.style.touchAction = 'none';
    previous = 0;
    if (auto) raf = view.requestAnimationFrame(frame);
  }
  function pause() {
    if (!active) return;
    active = false;
    clear();
    view.cancelAnimationFrame(raf);
    canvas.style.touchAction = original.touchAction;
  }
  function resume() {
    if (disposed || active) return;
    active = true;
    claim();
  }
  function dispose() {
    if (disposed) return;
    pause();
    disposed = true;
    removers.forEach((fn) => fn());
    attached.delete(canvas);
    if (controls) controls.enabled = original.enabled;
    if (restoreCamera) {
      camera.position.copy(original.position);
      camera.quaternion.copy(original.quaternion);
      camera.updateMatrixWorld();
    }
  }
  function rebuild(next = world) {
    if (disposed) return;
    walker.tree = makeCollider(next, { filter, unitsPerMeter });
    world = next;
    fallLimit = minHeight();
  }
  attached.add(canvas);
  reset();
  claim();
  return {
    update,
    reset,
    rebuild,
    pause,
    resume,
    dispose,
    get grounded() {
      return walker.grounded;
    },
    get position() {
      return walker.feet.clone().multiplyScalar(unitsPerMeter);
    },
  };
}
