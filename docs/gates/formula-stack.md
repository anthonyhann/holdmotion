# FormulaStack

- 日期：2026-12-03（Asia/Shanghai）
- 结果：通过

## 1. 选类型

公式累加。有出处的各项逐个显现，合计停在各项之和上。给以后的对照和示意图复用，不单独做成一条成片。这一轮不改已经停稳的画面，也不改 `CountUp`、`RingPercent` 和 `CalendarGrid`。

类型表把环形百分数、日历格、公式累加分开记账。这里只做公式累加，而且只留一种实现。这是这三项里的最后一项。

## 2. 去识别

文案是持镜自己的句子。标题「留白累加」，题解「只加上缘与下缘」。上缘是 `src/tokens.ts` 的 `safe.top`，下缘是 `safe.bottom`。合计是这两项之和，由组件相加，不另存一份。出处写在画面上。第 0 帧的空位是还没写上的整数，不是另一条统计。中途出现的整数是某一项走到终值之前的读数，合计是这些读数之和，也不是另一条统计。没有品牌名，没有来源图，没有栏头，没有产品名，没有标志，没有环，也没有格子。

没有「出处」的夹具 `fixtures/formula-no-source.json` 不能通过 schema。题解里再写一个数字的夹具 `fixtures/formula-digit.json` 也不能通过。带序号的 `fixtures/formula-with-index.json` 不能通过。多一个 `calendar` 的 `fixtures/formula-calendar.json` 不能通过。多一个 `ring` 的 `fixtures/formula-ring.json` 不能通过。多一个 `count` 的 `fixtures/formula-count.json` 不能通过。一项的 `fixtures/formula-one.json` 不能通过。四项的 `fixtures/formula-four.json` 也不能通过。单独传入合计的字段也不能通过。组件自己也会停住：没有「出处」，就不画。

词汇总表未见与公式累加对等的专用词。新名字 `sum-settle` 写在 `docs/taste-formula-stack.md` 和 `skills/holdmotion/references/motion.md`。没有列图鉴对照项，没有把来源画面放进仓库，也没有建 `60-持镜蒸馏/`。

## 3. 自撰实现

组件 `src/components/FormulaStack.tsx`。时钟在 `src/motion/formula.ts`。节拍复用 `src/motion/stagger.ts` 的 `enterAt` 和 `settledAt`，所以入场帧和已有节拍是同一套。`CountUp` 是一次 48 帧的计数，还自带一行出处，放不进这一列，所以不嵌那个组件。整数的取整仍是 `Math.round`，窗口跟 12 帧的节拍走。`RingPercent` 是一道弧，不嵌。`CalendarGrid` 是日子的尺度，不嵌。`IconStagger` 画的是三枚刻线，不嵌。`MotionPresets` 不调用。标题复用 `TypeLockup`，`motion` 为 false，所以这一幕没有 `lock-settle`。行名、加号和横线从第 0 帧就在。整数只在读数大于 0 之后才写出来。

演示合成 `FormulaStack` 在 `src/previews/FormulaStackPreview.tsx`。180 帧，30 帧每秒，1920×1080。安全区用 `SafeFrame`。这个合成只为渲染和截帧，不进 `cardTemplateIdSchema`，也不是一条场景模版。

没有接到 `CountUp`、`RingPercent`、`CalendarGrid`、`data-compare`、`diagram-explain`、`DeviceFrame`、`TypewriterLine`、`MaskReveal`、`StaggerList`、`MotionPresets` 或 `AmbientLoop` 上。没有改一镜的关键帧，也没有改 v1 的十二个 id。没有三维场景，也没有 `useFrame()`。

示例：`skills/holdmotion/assets/examples/formula-stack.json`。

## 4. 审美

设计计划在 `docs/taste-formula-stack.md`。极简，夜门。没有新色值。锁黄只在「累加」，不在整数上，也不在合计上，也不在出处上。

看过 `docs/gates/frames/FormulaStack-f0.png`：眉题 `SUM`，标题「留白累加」，「累加」是锁黄。题解「只加上缘与下缘」。上缘和下缘两个行名已经在，第二行有「加」，下面一根刻线，再下面「合计」。三个数字位都空着。下面一行「出处：src/tokens.ts 的 safe」。字幕带是空的，下缘只有一根静线。第 24 帧上缘写成 84，合计也是 84，下缘仍空着，标题和出处都没动，见 `FormulaStack-f24.png`。第 30 帧上缘写成 96，合计是 96，下缘仍空着，见 `FormulaStack-f30.png`。第 60 帧上缘 96、下缘 144、合计 240，见 `FormulaStack-f60.png`。没有序号，没有第二处锁黄，没有圆角，没有发光，没有环，也没有格子。

## 5. 运动

名字是 `sum-settle`。节拍是 `stagger-beat`。

上缘从第 18 帧到第 30 帧写成 96。下缘从第 48 帧到第 60 帧写成 144。用 `interpolate()`，两端 `clamp`，缓动是 `Easing.out(Easing.cubic)`。第 0 帧两项都空着，合计也空着。第 24 帧上缘是 84，下缘空着，合计是 84。第 30 帧上缘是 96，下缘空着，合计是 96。第 54 帧下缘是 126，合计是 222。第 60 帧合计是 240。第 60 帧起到第 180 帧都是 240。停稳长于 45 帧。

标题不上移，不淡入。行不位移。整数不横移，不淡入。没有第二条主运动。没有随机噪声。不调用 `MotionPresets`。

## 6. 截帧

Linux，Remotion 4.0.548 自带 Chrome Headless Shell 158.0.8127.2，`gl=angle`，并打开 `--enable-unsafe-swiftshader`。后端仍是 angle。

| 帧 | 文件 | sha256 | 关系 |
| --- | --- | --- | --- |
| 0 | `docs/gates/frames/FormulaStack-f0.png` | `d35dc59343e3719bdbe6f0c16d6dfcce48b439ca67b1a011c75e40e47866cf8b` | 行在，整数还没写上，出处已经在 |
| 24 | `docs/gates/frames/FormulaStack-f24.png` | `a61acdd1d8a8f69a5566876594003e7eaeac0b9d311456f00a3375f6528c33fd` | 上缘是 84，合计是 84，下缘仍空着 |
| 30 | `docs/gates/frames/FormulaStack-f30.png` | `5728b0d2bb45eb3059ffed6b7b6813c9790b4b1c0a599dafcf4a6c90fb3c6dda` | 上缘已经停在 96，下缘仍空着，合计是 96 |
| 60 | `docs/gates/frames/FormulaStack-f60.png` | `26fcacefecfcbbd23982906bc60dee58e9d230f12cf6e06ff0456d531a75958e` | 两项都已经停住，合计是 240 |
| 150 | `docs/gates/frames/FormulaStack-f150.png` | `26fcacefecfcbbd23982906bc60dee58e9d230f12cf6e06ff0456d531a75958e` | 与第 60 帧相同 |

第 1、2 周已有哈希没有改。`promo-sequence`、`intro-open`、`ui-feature-walk`、`TypewriterLine`、`MaskReveal`、`MotionPresets`、`AmbientLoop`、`diagram-explain`、`CountUp`、`PlanarCamera`、`IconStagger`、`page-scroll`、`scroll-camera`、`DeviceFrame`、`RingPercent` 和 `CalendarGrid` 已追加的哈希没有改。一镜的参考图和像素差阈值没有改。

## 7. 入库

通过，进入 `src/components/FormulaStack.tsx`。它不是一条成片模版。`npm run demo:formula` 渲染这两项加到合计，出处一直在画面上。
