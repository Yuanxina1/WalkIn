import { Matrix4, Vector3, Box3, Line3, BufferGeometry, Float32BufferAttribute } from 'three';
import { MeshBVH } from 'three-mesh-bvh';

// Bake only positions. The world must stay static after this call.
export function makeCollider(root, { filter = () => true, unitsPerMeter = 1 } = {}) {
  root.updateWorldMatrix(true, true);
  const xyz = [],
    p = new Vector3();
  root.traverseVisible((mesh) => {
    if (
      !mesh.isMesh ||
      mesh.isSkinnedMesh ||
      mesh.isBatchedMesh ||
      mesh.userData.decor ||
      mesh.userData.walkin === false ||
      !filter(mesh)
    )
      return;
    const instances = mesh.isInstancedMesh ? mesh.count : 1;
    const g = mesh.geometry,
      pos = g.attributes.position;
    const count = g.index ? g.index.count : pos.count;
    if (count * instances + xyz.length / 3 > 900000)
      throw Error('请先将模型简化到 30 万个三角形以内');
    const transform = new Matrix4();
    for (let j = 0; j < instances; j++) {
      if (mesh.isInstancedMesh) {
        mesh.getMatrixAt(j, transform);
        transform.premultiply(mesh.matrixWorld);
      } else transform.copy(mesh.matrixWorld);
      for (let i = 0; i < count; i++) {
        p.fromBufferAttribute(pos, g.index ? g.index.getX(i) : i)
          .applyMatrix4(transform)
          .divideScalar(unitsPerMeter);
        if (!Number.isFinite(p.x + p.y + p.z)) throw Error('模型坐标无效');
        xyz.push(p.x, p.y, p.z);
      }
    }
  });
  if (!xyz.length) throw Error('找不到可行走的网格');
  const g = new BufferGeometry();
  g.setAttribute('position', new Float32BufferAttribute(xyz, 3));
  return new MeshBVH(g);
}

// Y-up, one unit = one metre. feet represents the bottom of the capsule.
export class Walker {
  constructor(tree) {
    this.tree = tree;
    this.feet = new Vector3();
    this.segment = new Line3();
    this.box = new Box3();
    this.surface = new Vector3();
    this.axis = new Vector3();
    this.move = new Vector3();
    this.radius = 0.28;
    this.eyeHeight = 1.6;
    this.reset(new Vector3());
  }
  reset(feet) {
    this.feet.copy(feet);
    this.vy = 0;
    this.grounded = false;
  }
  resolve() {
    const { feet, box, segment, surface, axis, radius } = this;
    segment.start.copy(feet).y += radius;
    segment.end.copy(feet).y += 1.78 - radius;
    box.min.copy(segment.start).addScalar(-radius);
    box.max.copy(segment.end).addScalar(radius);
    this.tree.shapecast({
      intersectsBounds: (b) => box.intersectsBox(b),
      intersectsTriangle: (t) => {
        const d = t.closestPointToSegment(segment, surface, axis);
        if (d >= radius || d < 1e-9) return false;
        axis.sub(surface).divideScalar(d);
        if (axis.y > 0.62 && this.vy <= 0) {
          this.grounded = true;
          this.vy = 0;
        }
        if (axis.y < -0.62 && this.vy > 0) this.vy = 0;
        axis.multiplyScalar(radius - d);
        segment.start.add(axis);
        segment.end.add(axis);
        return false;
      },
    });
    feet.copy(segment.start).y -= radius;
  }
  // Forward and right are signed inputs in [-1,1]. yaw is in radians.
  step(dt, { forward = 0, right = 0, yaw = 0, run = false, jump = false } = {}) {
    dt = Math.min(0.08, Math.max(0, dt));
    if (!dt) return;
    const n = Math.ceil(dt * 120),
      h = dt / n;
    const sin = Math.sin(yaw),
      cos = Math.cos(yaw);
    this.move
      .set(right * cos - forward * sin, 0, -forward * cos - right * sin)
      .clampLength(0, 1)
      .multiplyScalar((run ? 6.6 : 3.6) * h);
    if (jump && this.grounded) this.vy = 6.4;
    for (let i = 0; i < n; i++) {
      this.grounded = false;
      this.vy = Math.max(-20, this.vy - 18 * h);
      this.feet.add(this.move).y += this.vy * h;
      this.resolve();
      this.resolve();
    }
    return this.feet;
  }
}
