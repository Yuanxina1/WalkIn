# WalkIn for Three.js

Add first-person walking to a **Three.js scene you already have**. Reuse your scene, perspective camera, renderer and render loop. No model conversion, new canvas or server required. Tested with Three.js r180.

让已有的 Three.js 世界可以自由行走。原作者继续控制模型、灯光、界面和渲染。WalkIn 负责键鼠与触屏输入、重力、跳跃、基本静态碰撞和相机移动。

## 先试一下

直接打开本仓库的 `index.html`，点击「进入漫游」。退出后恢复原来的俯瞰镜头。美术馆由示例项目创建，插件不包含场景。若只想分享这个示例，可以单独发送 `WalkIn-demo.html`。

| 设备 | 移动 | 看向四周 | 跳跃 | 其他 |
| --- | --- | --- | --- | --- |
| 电脑 | WASD 或方向键 | 按住鼠标拖动 | 空格 | Shift 加速，R 回出生点 |
| 手机 | 屏幕左侧按住滑动 | 右侧滑动 | 双击右侧 | 支持双指同时走和转头 |

## 方式一 · 给已有网页加一段脚本

只复制仓库根目录的 **walkin.js** 到自己的网页目录。在原项目的启动脚本之前加入这一行。

```html
<script src="./walkin.js"></script>
```

等模型和地面加载完成，在能访问原有变量的那段代码里调用一次。若原项目使用 ES 模块，保留原来的 `import * as THREE from 'three'` 或等价的导入。经典脚本也能使用全局的 THREE。

```js
const walk = window.WalkIn.attach({ THREE, scene, camera, renderer });
```

插件先尝试相机正下方，再尝试相机朝向的地面。如果相机位于建筑上方，可能落在屋顶。可显式设置出生点。以下写法用来替换上一段，坐标请改成自己场景里的一处空地。

```js
const walk = window.WalkIn.attach({
  THREE, scene, camera, renderer,
  spawn: [0, 0.02, 5],  // 脚底的世界坐标
  yaw: 0,               // 朝向 -Z 轴，弧度
  pitch: 0,             // 平视
  // controls,          // 如使用 OrbitControls，可传入原实例
});

// 用户退出漫游或组件卸载时调用 walk.dispose()
```

若场景由 AI 创建，可以把原项目和 `walkin.js` 一起交给代码助手。

> 请把这个插件接进现有 Three.js 项目，保留我的模型、场景、灯光、画布和渲染循环。先查看相机与地面的实际位置，选一个门口的空地作为出生点。加载完模型后添加进入和退出漫游的按钮。进入时调用 window.WalkIn.attach({ THREE, scene, camera, renderer, spawn })，暂停旧的相机控制和相机动画。退出时调用 walk.dispose()，恢复原来的控制。不要在渲染循环中重复调用 attach。测试前进、转头、碰墙和退出。

## 方式二 · 已有模块打包项目

复制 `walkin.module.js` 到源码目录。使用项目中已有的 three 依赖。此方式不需要额外的 script 标签。TypeScript 用户可把 `walkin.d.ts` 复制为同目录下的 `walkin.module.d.ts`。

```js
import { attach } from './walkin.module.js';

const walk = attach({ scene, camera, renderer, auto: false });
```

选择 `auto: false` 后，在原项目每帧渲染之前调用 `walk.update(dtSeconds)`，时间差以秒为单位。默认 `auto: true` 会自动更新相机，原有渲染循环仍负责绘制。两种更新方式只选一个。

## 接入说明

- 场景使用 Y 轴朝上、透视相机。默认一单位一米。若一单位一厘米，传入 `unitsPerMeter: 100`。视高 1.6 米、碰撞半径 0.28 米、身高 1.78 米。出生点需要足够净空。
- 可通过 `world: buildingGroup` 只对部分模型建立碰撞，或用 `filter: mesh => mesh.name !== 'Water'` 排除特定网格。也可在建立碰撞前设置 `mesh.userData.walkin = false`。仅过滤标记过的网格本身。相机和玩家模型应排除在外。
- 静态三角网格及 InstancedMesh 在接入时生成碰撞快照，展开后最多 30 万个三角形。较大的世界建议单独提供低面数碰撞模型。忽略蒙皮与 BatchedMesh。透明网格默认也会阻挡。没有自动爬楼梯、动态刚体、自动开门或持续追踪形变。
- `walk.rebuild()` 在几何变化后重建碰撞。`walk.rebuild(otherGroup)` 切换碰撞对象，保留原出生点。切换整个世界时请释放原控制器后重新接入。
- `walk.position` 是脚底世界坐标的副本，`walk.grounded` 表示是否着地。`walk.reset()` 返回起点。`walk.pause()` 和 `walk.resume()` 暂停或继续输入与模拟。
- `walk.dispose()` 卸载事件、停止更新并恢复相机和传入的 controls.enabled。设置 `restoreCamera: false` 保留最后视角。暂停期间原控制器仍禁用，退出时才恢复。
- 传入 `controls` 时会切换其 enabled 属性。若原循环仍调用 `controls.update()`、`camera.lookAt()` 或补间动画，请在漫游期间跳过它们，否则相机可能被覆盖。按需渲染的项目可传 `onChange: () => renderer.render(scene, camera)`。
- `touch: false` 关闭触屏手势。键盘作用于窗口，输入框除外，同时建议只启用一个漫游实例。每个画布只允许一个活动实例。
- 插件须在能够访问场景和相机的原项目内运行。它不向其他网站注入代码，也不直接打开 Unity、Unreal 或 Blender 工程。

## 开发与发布

```sh
npm ci
npm run build
npm test
```

修改 `index.js` 或 `walker.js` 后重新构建。示例位于 `host.js` 末尾。构建脚本输出经典脚本、ES 模块、独立演示和 GitHub Pages 入口。仓库已有构建产物，使用者无需安装 Node.js。打包项目时使用原有 Three.js，插件内部打包了 three-mesh-bvh。

示例无后台、无模型上传请求。

MIT · 参见 LICENSE。第三方声明见 THIRD_PARTY.txt。
