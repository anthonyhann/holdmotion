# space-onelongtake

- 日期：2026-12-02（Asia/Shanghai）
- 结果：通过
- 这是 v1 里剩下的一镜 / 空间模版。id 不改名。

## 1. 选类型

一镜。相机连续，默认不切，一镜一事。不是全库默认，也不放进 `oral-timeline`。

`landscape-lesson`、`portrait-explain`、`oral-timeline` 仍是硬切。这个合成里没有 `Sequence`，没有叠化，也没有把 `lock-settle` 叠到标题上。

## 2. 去识别

文案是本库自己的：「一镜穿过」。三条的挑选标准写在题解上。没有栏头、水印、页脚「01 / 15」、二维码、联系方式或「AI 生成」。

onetake 只参考了「相机连续、连贯可量」这个想法。没有拷贝它的代码或 templates。

## 3. 自撰实现

`src/templates/space-onelongtake/SpaceOnelongtake.tsx`。240 帧，30 帧每秒，1920×1080。

画面是 `@remotion/three` 的 `<ThreeCanvas>`。已读：

- https://www.remotion.dev/docs/three
- https://www.remotion.dev/docs/three-canvas
- https://www.remotion.dev/docs/interpolate
- https://www.remotion.dev/blog/2-5 （2021-10-26）
- https://github.com/remotion-dev/skills/blob/main/skills/remotion-best-practices/remotion-markup/3d.md
- 已安装包里的 `ThreeCanvas.tsx`（v4.0.548）

`@remotion/three` 没有单独的 CameraPath，也没有高级相机轨迹 API。官方做法就是 `ThreeCanvas` 的 `camera` prop（文档示例是 `camera={{fov: 75, position: [0, 0, z]}}`），再用 `useCurrentFrame()` 和 `interpolate()` 声明式写出位置和朝向。渲染时 `frameloop` 被改成 `'never'`，只靠 `advance()` 出帧。禁止 `@react-three/fiber` 的 `useFrame()`。Map 文档里的 `calculateCameraOptionsFromTo()` 是 MapLibre 的，这一镜不用。

本库的关键帧表加 `interpolate`，再接已有的预示、过冲、跟随、共享速度，就是这条官方路径。`camera` prop 传入当前帧的 fov 和位置。活动相机是 `@react-three/drei` 10.0.7 的 `PerspectiveCamera`，`makeDefault`，位置、fov 和朝向都由 `useCurrentFrame()` 算好再当 props。已读 `@react-three/fiber` 9.2 的 `applyProps`：它会把数组写到同名属性上，`lookAt` 数组会盖掉方法。所以朝向先用 `Matrix4.lookAt` 算成四元数，再传 `quaternion`。这和 `THREE.Camera.lookAt` 在没有父级旋转时是同一套矩阵。

`Environment` 可以和 `useCurrentFrame()` 一起用。2.5 的说明写过 `ThreeCanvas` 包了 Suspense，drei 的 `<Environment>` 能开箱用。官方安装列表是 `three`、`@react-three/fiber`、`@remotion/three`、`@types/three`，drei 不是必装，但是可用的。本库钉 `10.0.7`：peer 是 fiber `^9`、three `>=0.159`、react `^19`，与仓库里的 fiber 9.2.0、three 0.178.0、react 19.3.1 相符，也是 Remotion 4.0.548 示例仓库里的版本。

已读 drei 10.0.7 的源码。`PerspectiveCamera` 的 `useFrame` 只在 children 是函数、用来画离屏贴图时才做事；这里不传函数 children，位移只来自 props。`Environment` 在 `frames={1}` 时于 layout 里烘焙一次，随后的 `useFrame` 计数不再更新。这里传 `frames={1}`、`background={false}`，虚拟场景只用静字和银字，不拉预设 HDR。不用 `OrbitControls`、`CameraControls`、`MotionPathControls`，它们靠逐帧钩子、阻尼或 delta，和 `frameloop: 'never'` 冲突。

几何仍是固定的两根柱和一根梁。柱和地面改用 `meshStandardMaterial`，颜色仍是雾字和刻线，这样 `Environment` 才真正参与明暗。没有角色、骨骼、蒙皮或物理。

版本跟 Remotion 4.0.548 仓库 catalog：`three` 0.178.0、`@react-three/fiber` 9.2.0、`@types/three` 0.170.0。`@remotion/three` 与 Remotion 同号。

## 4. 审美

夜门色板没有改。底 `#141716`。锁黄 `#F2E14C` 只落在「穿过」。序号 `03` 是静字。柱和梁的反照率是雾字 `#A3ADA6`，地面是刻线 `#4A5C54`。`Environment` 的填充是静字，高光板是银字。没有新色值，也没有纸色底。明暗来自这一次烘焙，不是另一套色。

层级仍是眉题、序号、中文主标题、一行题解、三条短列表。安全区仍是左右 128、上 96、下 144。字幕「这一镜没有硬切」用 `CaptionLayer`，落在下缘 144 像素。一条片子只走极简。

第 0 帧门完整留在画面右上方，大约从第 341 行到第 696 行、第 1133 列到第 1540 列。第 100 帧门变大，仍不挡住标题。第 200 帧门已经在身后，字停在空地上。对照图相对上一版有变，是因为相机改成 `PerspectiveCamera`，并且 `Environment` 开始给标准材质上光。不是改了文案或色板。

## 5. 运动

衔接是四个纯函数，在 `src/motion/continuity.ts`，单测覆盖：

| 函数 | 做的事 | 挂在哪 |
| --- | --- | --- |
| `anticipate` | 开拍前先往行程的反方向让一截 | 相机的 x、z，以及标题 |
| `overshoot` | 到达前先越过目标，再回到目标 | 相机的 x、z，以及标题 |
| `follow` | 跟随者读领导量若干帧之前的值 | 标题晚 8 帧；视线 yaw 晚 6 帧 |
| `sharedVelocity` | 衔接点两侧共用一个速度，取两段割线的平均 | 每条关键帧通道的 Hermite 切线 |

标题位移从 -72 收到 0，过冲之后夹成整数像素。第 180 帧起相机和标题都停在终值。第 200 帧与第 230 帧的姿势相同，停稳长于 45 帧。

硬切模版仍只用 `lock-settle`。`TypeLockup` 新增的 `shift` 只有这一镜传入；不传时仍走原来的锁定位移。

## 6. 截帧

二维合成仍用 `docs/gates/hashes.json` 的 sha256。这一镜不用死字节哈希。

比较的是 RGB 平均绝对差，每个通道 0 到 255，不计 alpha。阈值在 `scripts/manifest.ts` 的 `pixelLimits`。

标定环境：这台 Linux，Remotion 4.0.548 自带 Chrome Headless Shell 158.0.8127.2，`gl=angle`。换上 `PerspectiveCamera` 和 `Environment` 之后，同帧再渲一次，六张的平均绝对差仍是 0。下面的差是这一版重新量的。

只传 `gl: "angle"` 时，这台没有 GPU 的机器报 `GL_VENDOR = Disabled`，WebGL 建不出来。已读 `@remotion/renderer` 4.0.548 的 `getOpenGlRenderer`：当前主版本里 `angle` 只加 `--use-gl=angle`；`--enable-unsafe-swiftshader` 写在 v5 开关打开的分支里。本库仍传 `gl: "angle"`，并补上这个旗标。没有改成 `swangle`。排障页写过没有 GPU 可以用 `swangle`：https://www.remotion.dev/docs/troubleshooting/webgl2-context 。这里不把它当成这一镜的后端。

实测：

| 比较 | RGB 平均绝对差 | 含义 |
| --- | --- | --- |
| 同帧再渲 | 0 | 这台机器上的噪声 |
| 第 10 帧与第 11 帧 | 0.0681 | 相邻，还在同一镜里 |
| 第 0 帧与第 10 帧 | 2.0950 | 预示已经让开 |
| 第 0 帧与第 100 帧 | 7.6562 | 已经走近 |
| 第 100 帧与第 200 帧 | 7.3881 | 已经穿过 |
| 第 200 帧与第 230 帧 | 0 | 停稳 |
| `landscape-lesson` 第 74 与 75 帧 | 3.4586 | 既有硬切的参照，不写进这一镜的阈值 |

阈值取在噪声和最小的有意变位之间：

| 名字 | 值 | 规则 |
| --- | --- | --- |
| `referenceMax` | 1.5 | 再渲的帧对上已提交的 PNG。1.5 低于第 0 帧对第 10 帧的 2.0950，换一张姿势会对不上 |
| `sameMax` | 0.2 | 停稳的两帧。0.2 高于噪声 0，也高于相邻一步的 0.0681，低于继续走几十帧会积出的差 |
| `continuousMax` | 1 | 相邻帧必须低于此值。1 高于 0.0681，低于硬切参照 3.4586 |
| `movedMin` | 1.5 | 拉开的两帧必须高于此值。1.5 低于最小的有意变位 2.0950，也高于 `continuousMax`。上一版是 2，那时最小变位是 3.2416；这一版最小变位变近了，2 会贴着 2.0950，所以降到 1.5 |

## 7. 入库

通过，进入 `src/templates/space-onelongtake/`。命令是 `npm run demo:onelongtake`。

`npm run still` 再 `npm run accept`：第 1、2 周哈希不改写。这一镜按上表的像素差验收。
