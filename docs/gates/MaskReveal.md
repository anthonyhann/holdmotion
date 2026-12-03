# MaskReveal

- 日期：2026-12-03（Asia/Shanghai）
- 结果：通过

## 1. 选类型

遮罩显现。用遮罩或图形擦除，显现一块画面或一行字。基础组件，不是一条新的成片模版，也不进硬切卡片。

两种变体共用一个组件 id：`MaskReveal`。字段是 `wipe`。

- `mask`：`mask-reveal` 与 `mask-transition`
- `shape`：`shape-transition`

## 2. 去识别

文案是持镜自己的句子。遮罩是「遮罩揭开」，图形是「图形擦过」。画面是自撰的刻线，外框和三道横线，一道竖线。没有品牌名，没有来源图，没有栏头，没有产品名，没有标志，没有数字。

带序号的夹具 `fixtures/mask-with-index.json` 不能通过 schema。`wipe` 写成 `liquid` 的夹具 `fixtures/mask-liquid.json` 也不能通过。默认没有液态、故障或碎裂。

这三个词直接用。含义写在 `docs/taste-MaskReveal.md` 和 `skills/holdmotion/references/motion.md`。没有列图鉴对照项，没有把来源画面放进仓库，也没有建 `60-持镜蒸馏/`。

## 3. 自撰实现

组件 `src/components/MaskReveal.tsx`。时钟在 `src/motion/mask.ts`。内容停在最终位置，只被窗或圆揭开。不位移，不淡入，不缩放。

`mask-reveal` 是看见的宽度。`mask-transition` 是同一扇窗的前缘。两个词是同一次擦除，宽度和前缘是同一个数。`shape-transition` 是一个圆从画面中心张开，半径走到能盖住四角。

演示合成 `MaskReveal` 在 `src/previews/MaskRevealPreview.tsx`。180 帧，30 帧每秒，1920×1080。安全区用 `SafeFrame`。眉题在遮罩外面。遮罩里是那块刻线画面和一行字。这个合成只为证明两种变体能跑，不进 `cardTemplateIdSchema`，也不是一条场景模版。

没有接到 `TypeLockup` 或 `TypewriterLine` 上。不传新的字段，那两条的进入不变。没有三维场景，也没有引用 `space-onelongtake`。

没有抽出 `MotionPresets`。这一擦除没有预备、跟随或过冲。没有抽出 `AmbientLoop`。循环背景会让停稳帧对不上。没有抽出 `DeviceFrame`。外框是刻线，不是设备框。

示例：`skills/holdmotion/assets/examples/mask-reveal.json` 与 `mask-shape.json`。

## 4. 审美

设计计划在 `docs/taste-MaskReveal.md`。极简，夜门。没有新色值。锁黄只在「揭开」或「擦过」。刻线和竖线不用锁黄。没有序号。

看过 `docs/gates/frames/MaskReveal-f0.png`：只有眉题 `MASK`，画面和字还被挡住。第 8 帧矩形窗从左缘揭开，外框的右边还没出来，一行字只露出「遮罩」和「揭」的起笔，「揭」已经是锁黄，见 `MaskReveal-f8.png`。第 48 帧外框完整，一行「遮罩揭开」都在，「揭开」是锁黄。

图形的第 0 帧只有眉题 `SHAPE`，见 `MaskReveal-shape-f0.png`。第 8 帧圆从中心揭开，横线只露出中段，外框四角还在圆外，一行字的左缘还被挡住，进到圆里的是「擦过」，已经是锁黄。第 48 帧外框完整，一行「图形擦过」都在，「擦过」是锁黄。和第 48 帧的遮罩不是同一张画。

## 5. 运动

名字是 `mask-reveal`、`mask-transition` 和 `shape-transition`。`mask-reveal` 是矩形窗里看见的宽度。`mask-transition` 是这扇窗的前缘，和宽度是同一个数。`shape-transition` 是中心的圆。

打开 48 帧。缓动 `Easing.out(Easing.cubic)`，两端 `clamp`。第 48 帧打开。之后直到第 180 帧停住，长于 45 帧。内容不上移，不淡入，不运镜。

## 6. 截帧

Linux，Remotion 4.0.548 自带 Chrome Headless Shell 158.0.8127.2，`gl=angle`，并打开 `--enable-unsafe-swiftshader`。后端仍是 angle。

遮罩显现：

| 帧 | 文件 | sha256 | 关系 |
| --- | --- | --- | --- |
| 0 | `docs/gates/frames/MaskReveal-f0.png` | `6dcc2437f4848a1a58d5b2f503e10158b141a81582386889ee3154ec8fb3295a` | 只有眉题 |
| 8 | `docs/gates/frames/MaskReveal-f8.png` | `d401aec0f5f7cde738857e0e577033463f76a0eb2add10e1ea507f6952e3830d` | 左窗揭开一截，字被切开 |
| 48 | `docs/gates/frames/MaskReveal-f48.png` | `694cd1ba9b704cf0aaae8d8afa0f539904570542a2ff2ed416e041da61161be4` | 已经打开 |
| 150 | `docs/gates/frames/MaskReveal-f150.png` | `694cd1ba9b704cf0aaae8d8afa0f539904570542a2ff2ed416e041da61161be4` | 与第 48 帧相同 |

图形擦除：

| 帧 | 文件 | sha256 | 关系 |
| --- | --- | --- | --- |
| 0 | `docs/gates/frames/MaskReveal-shape-f0.png` | `7f8c614c9bf0739f4a45ed4a6a388c218289a83fccaf7a3b61acdb9efb387480` | 只有眉题，与遮罩第 0 帧不同 |
| 8 | `docs/gates/frames/MaskReveal-shape-f8.png` | `ab168ae2b1ab92bea30c5d17e81c44c57dcdccbd0ca6a52e4d007f0a632a755b` | 圆揭开中段，与矩形窗不同 |
| 48 | `docs/gates/frames/MaskReveal-shape-f48.png` | `682b14294f8234fd00033078823115c6e7fc31b2441bc6794b38b6d614ea2537` | 已经打开，与遮罩第 48 帧不同 |
| 150 | `docs/gates/frames/MaskReveal-shape-f150.png` | `682b14294f8234fd00033078823115c6e7fc31b2441bc6794b38b6d614ea2537` | 与第 48 帧相同 |

第 1、2 周已有哈希没有改。`promo-sequence`、`intro-open`、`ui-feature-walk` 和 `TypewriterLine` 已追加的哈希没有改。一镜的参考图和像素差阈值没有改。

## 7. 入库

通过，进入 `src/components/MaskReveal.tsx`。它不是一条成片模版。`npm run demo:mask` 渲染遮罩显现，`npm run demo:mask:shape` 渲染图形擦除。
