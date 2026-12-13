import type { Object3D, PerspectiveCamera, Mesh, Vector3 } from 'three';
export interface WalkInOptions {
  scene: Object3D;
  camera: PerspectiveCamera;
  renderer?: { domElement: HTMLCanvasElement };
  canvas?: HTMLCanvasElement;
  world?: Object3D;
  controls?: { enabled: boolean };
  spawn?: Vector3 | [number, number, number];
  yaw?: number;
  pitch?: number;
  unitsPerMeter?: number;
  auto?: boolean;
  touch?: boolean;
  sensitivity?: number;
  restoreCamera?: boolean;
  filter?: (mesh: Mesh) => boolean;
  onChange?: () => void;
}
export interface WalkInController {
  readonly position: Vector3;
  readonly grounded: boolean;
  update(dtSeconds: number): void;
  reset(): void;
  rebuild(nextWorld?: Object3D): void;
  pause(): void;
  resume(): void;
  dispose(): void;
}
export function attach(options: WalkInOptions): WalkInController;
