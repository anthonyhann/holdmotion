# space-onelongtake

- 日期：2026-12-02（Asia/Shanghai）
- 结果：通过
- 这是 v1 里剩下的一镜 / 空间模版。id 不改名。

## 1. 选类型

一镜。相机连续，默认不切，一镜一事。不是全库默认，也不放进 `oral-timeline`。

`landscape-lesson`、`portrait-explain`、`oral-timeline` 仍是硬切。这个合成里没有 `Sequence`，没有叠化，也没有把 `lock-settle` 叠到标题上。

## 2. 去识别

文案是本库自己的：「一镜穿过」。三条的挑选标准写在题解上。没有栏头、水印、页脚「01 / 15」、二维码、联系方式或「AI 生成」。

onetake 只参考了「相机连续、连贯可量」这个想法。没有拷贝它的代码或 templates。没有使用 `@react-three/drei`。

## 3. 自撰实现

`src/templates/space-onelongtake/SpaceOnelongtake.tsx`。240 帧，30 帧每秒，1920×1080。

画面是 `@remotion/three` 的 `<ThreeCanvas>`。已读文档：

- https://www.remotion.dev/docs/three
- https://www.remotion.dev/docs/three-canvas
- 已安装包里的 `packages/three/src/ThreeCanvas.tsx`（v4.0.548）

文档要求动画用 `useCurrentFrame()` 写进标记，不用 fiber 的逐帧钩子。渲染时 `frameloop` 被改成 `never`，再由 `advance()` 画当前帧。官方示例把 `camera` 写成常量 `{fov, position}`，每帧变化的是 mesh 的 `position` 和 `rotation`。

本库照这个写法。`camera` 保持常量。关键帧轨迹落到场景组的 `position` 和 `rotation`：组的位移是轨迹相对这个常量相机的反向，所以画面是在走位。几何是固定的两根柱和一根梁，没有角色、骨骼、蒙皮或物理。

相机轨迹是 `src/templates/space-onelongtake/keys.ts` 里的关键帧表。采样用 Remotion 的 `interpolate` 做每一段的 0 到 1 权重，再用共享速度的 Hermite。官方高级 CameraPath API：未读到。不把它写进公开接口。

`@react-three/drei` 和 `useCurrentFrame()` 能不能一起用：未读到。Remotion 示例的 package.json 里出现过这个包，本库不依赖它。

`camera.position` 若每帧改掉会不会自己动：未读到。所以轨迹不走这条。

版本跟 Remotion 4.0.548 仓库 catalog：`three` 0.178.0、`@react-three/fiber` 9.2.0、`@types/three` 0.170.0。`@remotion/three` 与 Remotion 同号。

## 4. 审美

夜门色板没有改。底 `#141716`。锁黄 `#F2E14C` 只落在「穿过」。序号 `03` 是静字。柱和梁是雾字 `#A3ADA6`，地面是刻线 `#4A5C54`。没有新色值，也没有纸色底。

层级仍是眉题、序号、中文主标题、一行题解、三条短列表。安全区仍是左右 128、上 96、下 144。字幕「这一镜没有硬切」用 `CaptionLayer`，落在下缘 144 像素。一条片子只走极简。

第 0 帧门的梁完整留在画面里，上沿大约在第 44 行。第 100 帧已经走近，梁出了上沿，这是穿过，不是另一次切。第 200 帧门已经在身后，字停在空地上。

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

标定环境：这台 Linux，Remotion 4.0.548 自带 Chrome Headless Shell 158.0.8127.2，`gl=angle`。同帧再渲一次，六张的平均绝对差都是 0。

只传 `gl: "angle"` 时，这台没有 GPU 的机器报 `GL_VENDOR = Disabled`，WebGL 建不出来。已读 `@remotion/renderer` 4.0.548 的 `getOpenGlRenderer`：当前主版本里 `angle` 只加 `--use-gl=angle`；`--enable-unsafe-swiftshader` 写在 v5 开关打开的分支里。本库仍传 `gl: "angle"`，并补上这个旗标。没有改成 `swangle`。排障页写过没有 GPU 可以用 `swangle`：https://www.remotion.dev/docs/troubleshooting/webgl2-context 。这里不把它当成这一镜的后端。

实测：

| 比较 | RGB 平均绝对差 | 含义 |
| --- | --- | --- |
| 同帧再渲 | 0 | 这台机器上的噪声 |
| 第 10 帧与第 11 帧 | 0.0383 | 相邻，还在同一镜里 |
| 第 0 帧与第 10 帧 | 3.2416 | 预示已经让开 |
| 第 0 帧与第 100 帧 | 10.5105 | 已经走近 |
| 第 100 帧与第 200 帧 | 8.4307 | 已经穿过 |
| 第 200 帧与第 230 帧 | 0 | 停稳 |
| `landscape-lesson` 第 74 与 75 帧 | 3.4586 | 既有硬切的参照，不写进这一镜的阈值 |

阈值取在噪声和最小的有意变位之间：

| 名字 | 值 | 规则 |
| --- | --- | --- |
| `referenceMax` | 1.5 | 再渲的帧对上已提交的 PNG。1.5 低于第 0 帧对第 10 帧的 3.2416，换一张姿势会对不上 |
| `sameMax` | 0.2 | 停稳的两帧。0.2 高于噪声 0，低于相邻帧如果继续走 30 帧会积出的差 |
| `continuousMax` | 1 | 相邻帧必须低于此值。1 高于 0.0383，低于硬切参照 3.4586 |
| `movedMin` | 2 | 拉开的两帧必须高于此值。2 低于最小的有意变位 3.2416，也高于 `continuousMax` |

## 7. 入库

通过，进入 `src/templates/space-onelongtake/`。命令是 `npm run demo:onelongtake`。

`npm run still` 再 `npm run accept`：第 1、2 周哈希不改写。这一镜按上表的像素差验收。
