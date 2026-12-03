# DeviceFrame

- 日期：2026-12-03（Asia/Shanghai）
- 结果：通过

## 1. 选类型

设备框。一个通用的平面描边，把已经站稳的界面走查放进屏幕里。给以后的画面复用，不单独做成一条成片。这一轮不改已经停稳的走查、页面滚动和长卷相机。

类型表只留一条实现。这里是直角等宽描边。不另做圆角，也不分成手机、平板或笔记本。

## 2. 去识别

屏里的文案就是走查已经在用的那一套。标题「浮层打开」，题解「先留出这一层的空位」。三句是「这一层先留出空位」「句子按拍锁进层里」「三句之后停下来读」。没有品牌名，没有来源图，没有栏头，没有产品名，没有标志，没有开孔，没有支架，也没有键盘。

写成手机的夹具 `fixtures/device-phone.json` 不能通过 schema。写成笔记本的 `fixtures/device-laptop.json` 不能通过。带透视的 `fixtures/device-perspective.json` 不能通过。带圆角的 `fixtures/device-radius.json` 不能通过。再写一个 `walk` 的 `fixtures/device-walk.json` 不能通过。四句的 `fixtures/device-four.json` 不能通过。题解里再写一个数字的 `fixtures/device-digit.json` 也不能通过。

屏里的节拍沿用已有的 `stagger-beat`。框本身不动，不新起运动词。没有列图鉴对照项，没有把来源画面放进仓库，也没有建 `60-持镜蒸馏/`。

## 3. 自撰实现

组件 `src/components/DeviceFrame.tsx`。几何在 `src/motion/device.ts`。屏里复用 `UiFeatureWalk`，`walk` 固定为 `overlay`，`bare` 为 true，所以不再套第二层安全区。走查的时钟仍在 `src/templates/ui-feature-walk/walk.ts`，节拍仍读 `src/motion/stagger.ts`。标题仍是走查里的 `TypeLockup`，`motion` 为 false，所以这一幕没有 `lock-settle`。

演示合成 `DeviceFrame` 在 `src/previews/DeviceFramePreview.tsx`。180 帧，30 帧每秒，1920×1080。安全区用 `SafeFrame`。框铺满安全区。这个合成只为渲染和截帧，不进 `cardTemplateIdSchema`，也不是一条场景模版。

`bare` 只在调用方传入时跳过安全区。`ui-feature-walk` 的合成不传它，默认路径仍套 `SafeFrame`。没有接到 `promo-sequence`、`intro-open`、`diagram-explain`、`CountUp`、`PlanarCamera`、`IconStagger`、`TypewriterLine`、`MaskReveal`、`StaggerList`、`MotionPresets`、`AmbientLoop`、`page-scroll` 或 `scroll-camera` 上。没有改一镜的关键帧，也没有改 v1 的十二个 id。没有三维场景，也没有 `useFrame()`。

示例：`skills/holdmotion/assets/examples/device-frame.json`。

## 4. 审美

设计计划在 `docs/taste-device-frame.md`。极简，夜门。没有新色值。锁黄只在「打开」，不在框上。

看过 `docs/gates/frames/DeviceFrame-f0.png`：安全区里是一圈等宽的刻线色带，四角是直角。屏是夜场。眉题 `OVERLAY` 和序号 `05` 在上，英雄标题其次，「打开」是锁黄，题解再次。下面是一个空的矩形。屏里下缘有一根走查自己的刻线，它比浮层更宽。框外的字幕带是空的。第 24 帧矩形里已经有 `01` 和「这一层先留出空位」，刻线还在走，下面两格还空着，见 `DeviceFrame-f24.png`。第 30 帧第一条已经锁进，另外两格仍空，见 `DeviceFrame-f30.png`。第 60 帧第二条是「句子按拍锁进层里」，第三格仍空，见 `DeviceFrame-f60.png`。第 90 帧第三条是「三句之后停下来读」，见 `DeviceFrame-f90.png`。没有第二处锁黄，没有圆角，没有开孔，没有透视。

## 5. 运动

框不新起运动词。位移从第 0 帧到第 180 帧都是 0。

屏里的名字仍是 `stagger-beat`。入场帧 18、48、78。每拍 12 帧，用 `interpolate()`，两端 `clamp`，缓动是 `Easing.out(Easing.cubic)`。第 0 帧浮层里没有句子。第 24 帧第一条正在锁进。第 30 帧第一条到位，另外两条还没有开始。第 60 帧前两条到位，第三条还没有开始。第 90 帧三条都到位。第 90 帧起到第 180 帧都停在这里。停稳长于 45 帧。下一句开始之前，上一句已经到位。

标题不上移，不淡入。框不缩放，不运镜。没有第二条主运动。没有随机噪声。不调用 `MotionPresets`。

## 6. 截帧

Linux，Remotion 4.0.548 自带 Chrome Headless Shell 158.0.8127.2，`gl=angle`，并打开 `--enable-unsafe-swiftshader`。后端仍是 angle。

| 帧 | 文件 | sha256 | 关系 |
| --- | --- | --- | --- |
| 0 | `docs/gates/frames/DeviceFrame-f0.png` | `8e7eb3f473fdd475784650b1395c1ee8eb23b1be02e317748dc040727df08bbc` | 框在，浮层是空的 |
| 24 | `docs/gates/frames/DeviceFrame-f24.png` | `964f6fc688e2be571b44b6c3881bc200d1ac63d095b7d222166d4f9868c6115e` | 第一条正在锁进，与第 0 帧不同 |
| 30 | `docs/gates/frames/DeviceFrame-f30.png` | `fb1e00fe0deffd8970e0bec929b9c5df930486d71bfa55217d7ec6168eb74ffa` | 第一条已经锁进 |
| 60 | `docs/gates/frames/DeviceFrame-f60.png` | `6b3eefebb435d329064df82e28a12bfa8e46cfdae3f5dd7c75cae0be0353a4fb` | 第二条已经锁进 |
| 90 | `docs/gates/frames/DeviceFrame-f90.png` | `efd99fa771c47537a9b5f5dda87bf3683d5e6d244792f18e7f3e51a081955eaf` | 三条都停，框仍在原处 |
| 150 | `docs/gates/frames/DeviceFrame-f150.png` | `efd99fa771c47537a9b5f5dda87bf3683d5e6d244792f18e7f3e51a081955eaf` | 与第 90 帧相同 |

第 1、2 周已有哈希没有改。`promo-sequence`、`intro-open`、`ui-feature-walk`、`TypewriterLine`、`MaskReveal`、`MotionPresets`、`AmbientLoop`、`diagram-explain`、`CountUp`、`PlanarCamera`、`IconStagger`、`page-scroll` 和 `scroll-camera` 已追加的哈希没有改。一镜的参考图和像素差阈值没有改。

## 7. 入库

通过，进入 `src/components/DeviceFrame.tsx`。它不是一条成片模版。`npm run demo:device` 渲染这个直角框，屏里的浮层走查按原有节拍打开，然后停住。
