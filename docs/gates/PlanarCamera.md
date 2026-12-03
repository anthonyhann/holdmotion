# PlanarCamera

- 日期：2026-12-03（Asia/Shanghai）
- 结果：通过

## 1. 选类型

平面推摇。一块二维画幅摇过去、俯仰下来、再轻微推进，然后停住。给以后的宣传、片头和讲解复用，不单独做成一条成片。这一轮不改那三张已经停稳的画面，也不改一镜。

类型表只留一条实现。摇、俯仰和推进是同一次运动的三条通道，不拆成三条模版。

## 2. 去识别

文案是持镜自己的句子。标题「收到这一栏」，题解「推摇只停在安全栏里」。空框只有刻线，里面没有字。没有品牌名，没有来源图，没有栏头，没有产品名，没有标志，没有设备框。

带序号的夹具 `fixtures/planar-with-index.json` 不能通过 schema。多一个 `scene` 的 `fixtures/planar-scene.json` 不能通过。题解里再写一个数字的 `fixtures/planar-digit.json` 也不能通过。

词汇总表未见与推摇对等的专用词。新名字 `planar-settle` 写在 `docs/taste-PlanarCamera.md` 和 `skills/holdmotion/references/motion.md`。没有列图鉴对照项，没有把来源画面放进仓库，也没有建 `60-持镜蒸馏/`。

## 3. 自撰实现

组件 `src/components/PlanarCamera.tsx`。时钟在 `src/motion/planar.ts`。标题复用 `TypeLockup`，`motion` 为 false，所以这一幕没有 `lock-settle`。字和空框是这一组件的子节点。

演示合成 `PlanarCamera` 在 `src/previews/PlanarCameraPreview.tsx`。180 帧，30 帧每秒，1920×1080。这个合成只为渲染和截帧，不进 `cardTemplateIdSchema`，也不是一条场景模版。

没有接到 `promo-sequence`、`intro-open`、`ui-feature-walk`、`diagram-explain`、`CountUp`、`TypewriterLine`、`MaskReveal`、`StaggerList`、`MotionPresets` 或 `AmbientLoop` 上。没有改一镜的关键帧，也没有改 v1 的十二个 id。没有三维场景，也没有 `useFrame()`。

示例：`skills/holdmotion/assets/examples/planar-camera.json`。

## 4. 审美

设计计划在 `docs/taste-PlanarCamera.md`。极简，夜门。没有新色值。锁黄只在「这一栏」，不在空框上，也不在下缘那根线上。

看过 `docs/gates/frames/PlanarCamera-f0.png`：眉题 `PLANAR`，标题「收到这一栏」，「这一栏」是锁黄。题解「推摇只停在安全栏里」。下面一只空的刻线框。字幕带是空的，下缘有一根不跟着平面走的静线。第 12 帧平面已经离开右下，见 `PlanarCamera-f12.png`。第 48 帧收到栏的起点，框比开头略大，见 `PlanarCamera-f48.png`。没有序号，没有第二处锁黄，没有图标。

## 5. 运动

名字是 `planar-settle`。

48 帧里摇、俯仰和推进一起走，用 `interpolate()`，两端 `clamp`，缓动是 `Easing.out(Easing.cubic)`。第 0 帧，平面在右 64、下 40，缩放是 1。第 12 帧，右 27、下 16.875，缩放是 1.023125。第 48 帧，平移是 0，缩放是 1.04。第 48 帧起到第 180 帧都停在这里。停稳长于 45 帧。

推进的原点是安全区左上角。缩放不把栏的起点再挪开。标题不上移，不淡入。没有第二条主运动。没有随机噪声。

## 6. 截帧

Linux，Remotion 4.0.548 自带 Chrome Headless Shell 158.0.8127.2，`gl=angle`，并打开 `--enable-unsafe-swiftshader`。后端仍是 angle。

| 帧 | 文件 | sha256 | 关系 |
| --- | --- | --- | --- |
| 0 | `docs/gates/frames/PlanarCamera-f0.png` | `a494e15a2029791e19a4400b7788bc7afaa93d20b431c17a13ad81716c4820df` | 平面停在右下，缩放是 1 |
| 12 | `docs/gates/frames/PlanarCamera-f12.png` | `017e260a0fd03dc09e62ef5aa278f0f46fdb6ae01f7d2aa13cbed4ce21e14e65` | 已经离开起点，与第 0 帧不同 |
| 48 | `docs/gates/frames/PlanarCamera-f48.png` | `5d32b10cffa4ac8710916e924db813c61fc423016d5d40de918d061f52fe2f45` | 收到栏的起点，缩放是 1.04 |
| 150 | `docs/gates/frames/PlanarCamera-f150.png` | `5d32b10cffa4ac8710916e924db813c61fc423016d5d40de918d061f52fe2f45` | 与第 48 帧相同 |

第 1、2 周已有哈希没有改。`promo-sequence`、`intro-open`、`ui-feature-walk`、`TypewriterLine`、`MaskReveal`、`MotionPresets`、`AmbientLoop`、`diagram-explain` 和 `CountUp` 已追加的哈希没有改。一镜的参考图和像素差阈值没有改。

## 7. 入库

通过，进入 `src/components/PlanarCamera.tsx`。它不是一条成片模版。`npm run demo:planar` 渲染这块平面从右下收到安全栏，然后停住。
