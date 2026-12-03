# scroll-camera

- 日期：2026-12-03（Asia/Shanghai）
- 结果：通过

## 1. 选类型

长卷相机。相机沿一条长卷只往一个方向走，讲完三站，然后停住。不是口播课，也不是一镜成片。一镜是三维空间里的连续相机路径。这一条是二维长卷。

它也不是 `page-scroll`。那一条是固定的窗，页从窗里滚过。这里没有窗。卷是固定的，相机沿卷走。

类型表只留一条实现。这里是往前走。不另做往回走，也不另做第二种卷。

## 2. 去识别

文案是持镜自己的句子。标题「沿卷走读」，题解「只留顺着长卷读完的三站」。三站是「卷首先把这一站读完」「只往前走到下一站」「卷尾停稳再读完」。没有品牌名，没有来源图，没有栏头，没有产品名，没有标志，没有滚动条，没有按钮，也没有设备框。

四站的夹具 `fixtures/scrollcam-four.json` 不能通过 schema。多一个 `device` 的 `fixtures/scrollcam-device.json` 不能通过。多一个 `window` 的 `fixtures/scrollcam-window.json` 不能通过。题解里再写一个数字的 `fixtures/scrollcam-digit.json` 不能通过。多一个 `planar` 的 `fixtures/scrollcam-planar.json` 不能通过。多一个 `hover` 的 `fixtures/scrollcam-hover.json` 不能通过。多一个 `page` 的 `fixtures/scrollcam-page.json` 也不能通过。

节拍沿用已有的 `stagger-beat` 入场帧。词汇总表未见与长卷相机对等的专用词。新名字 `travel-settle` 写在 `docs/taste-scroll-camera.md` 和 `skills/holdmotion/references/motion.md`。没有列图鉴对照项，没有把来源画面放进仓库，也没有建 `60-持镜蒸馏/`。

## 3. 自撰实现

`src/templates/scroll-camera/ScrollCamera.tsx`。时钟在 `src/templates/scroll-camera/camera.ts`，入场帧仍读 `src/motion/stagger.ts`。第一站的标题复用 `TypeLockup`，`motion` 为 false，所以这一幕没有 `lock-settle`。卷首从第 0 帧就在，第一站还在画外。三站待在同一条卷上，相机只往前走。

180 帧，30 帧每秒，1920×1080。字从安全边距起排。不套 `SafeFrame` 的内框，因为内框会把长卷裁成一扇固定的窗。合成 id 是 `scroll-camera`。它不进 `cardTemplateIdSchema`。

没有接到 `promo-sequence`、`intro-open`、`ui-feature-walk`、`diagram-explain`、`CountUp`、`PlanarCamera`、`IconStagger`、`TypewriterLine`、`MaskReveal`、`StaggerList`、`MotionPresets`、`AmbientLoop` 或 `page-scroll` 上。没有改一镜的关键帧，也没有改 v1 的十二个 id。没有三维场景，也没有 `useFrame()`。

没有调用 `PlanarCamera`。那一次是摇、俯仰和轻微推进，行程只有几十像素。套上它会变成第二次主运动。这一卷每一拍走过 1920，没有俯仰，也没有推进。没有调用 `StaggerList`。那一份是横向锁进句子。这一卷不锁进句子。没有调用 `MaskReveal`。站不是遮罩再擦开。没有调用 `TypewriterLine`。句子整句待在站上。没有调用 `MotionPresets`。这一幕没有预备、跟随或过冲。没有调用 `AmbientLoop`。循环背景会让停稳帧对不上。没有抽出 `DeviceFrame`。

示例：`skills/holdmotion/assets/examples/scroll-camera.json`。

## 4. 审美

设计计划在 `docs/taste-scroll-camera.md`。极简，夜门。没有新色值。锁黄只在第一站的「沿卷」。走到后面两站，这个词已经离开画幅。序号 `08` 和站上的 `01` 都是静字。

看过 `docs/gates/frames/scroll-camera-f0.png`：夜场。安全区左缘有一根竖刻线，下缘有一根横刻线。没有字。第一站还在画外。字幕带是空的。第 24 帧第一站从右侧进入，接缝还没收到画幅左缘，左边仍是卷首的空。眉题 `REEL` 和序号 `08` 在上，英雄标题其次，「沿卷」是锁黄，题解再次。句子是 `01` 和「卷首先把这一站读完」，见 `scroll-camera-f24.png`。第 30 帧接缝收到画幅左缘，标题停在安全区左缘，第一站占满画幅，另外两站仍在画外，见 `scroll-camera-f30.png`。第 60 帧英雄标题和锁黄已经离开。只剩眉题 `REEL`、题解，以及 `02` 和「只往前走到下一站」，见 `scroll-camera-f60.png`。第 90 帧是 `03` 和「卷尾停稳再读完」，题解还在，没有锁黄，见 `scroll-camera-f90.png`。没有滚动条，没有按钮，没有圆角，没有第二处锁黄，没有窗，也没有设备框。

## 5. 运动

名字是 `travel-settle`。节拍是 `stagger-beat` 的入场帧。

入场帧 18、48、78。每拍 12 帧，用 `interpolate()`，两端 `clamp`，缓动是 `Easing.out(Easing.cubic)`。一站宽 1920。第 0 帧位移是 0。第 18 帧位移仍是 0。第 24 帧位移是 1680，第一站还没有占满画幅。第 30 帧位移是 1920，第一站占满画幅，另外两站仍在画外。第 48 帧位移仍是 1920。第 60 帧位移是 3840，第二站占满画幅，第一站已经离开。第 90 帧位移是 5760，第三站占满画幅。第 90 帧起到第 180 帧都停在这里。停稳长于 45 帧。下一站开始动之前，上一站已经占满画幅。

标题不上移，不淡入。句子不缩放，不逐字显现。没有第二条主运动。没有随机噪声。不调用 `MotionPresets`。收到终值就停，不过冲。没有俯仰，没有推进，也没有三维相机。

## 6. 截帧

Linux，Remotion 4.0.548 自带 Chrome Headless Shell 158.0.8127.2，`gl=angle`，并打开 `--enable-unsafe-swiftshader`。后端仍是 angle。

| 帧 | 文件 | sha256 | 关系 |
| --- | --- | --- | --- |
| 0 | `docs/gates/frames/scroll-camera-f0.png` | `69595de8609aeab2c318cf89ec0fe2ac00d549486e264d4f43da05834f2d64ef` | 卷首是空的，第一站还在画外 |
| 24 | `docs/gates/frames/scroll-camera-f24.png` | `3b339f0f7a153f59e4567c26c19019725a3581692aae6024780a06585eb9cb5f` | 第一站正在从右侧进入，与第 0 帧不同 |
| 30 | `docs/gates/frames/scroll-camera-f30.png` | `01ae153bd49a012f3cbb7d4deb7cd6fb13e73acb867eabe0812a6d77826668a7` | 第一站已经占满画幅 |
| 60 | `docs/gates/frames/scroll-camera-f60.png` | `1ecd027bf5d5efd10b1f810841d11d5d04e5ce5da17922b18ea9ae6be4a1a206` | 第二站已经占满画幅，第一站已经离开 |
| 90 | `docs/gates/frames/scroll-camera-f90.png` | `4b01eb239113115978b79400b98513089232b6c369a84532acde41bbc308fddb` | 第三站已经占满画幅，然后停住 |
| 150 | `docs/gates/frames/scroll-camera-f150.png` | `4b01eb239113115978b79400b98513089232b6c369a84532acde41bbc308fddb` | 与第 90 帧相同 |

第 1、2 周已有哈希没有改。`promo-sequence`、`intro-open`、`ui-feature-walk`、`TypewriterLine`、`MaskReveal`、`MotionPresets`、`AmbientLoop`、`diagram-explain`、`CountUp`、`PlanarCamera`、`IconStagger` 和 `page-scroll` 已追加的哈希没有改。一镜的参考图和像素差阈值没有改。

## 7. 入库

通过，进入 `src/templates/scroll-camera/`。`npm run demo:scrollcam` 渲染这条长卷，相机单向走到三站，然后停住。
