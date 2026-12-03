# RingPercent

- 日期：2026-12-03（Asia/Shanghai）
- 结果：通过

## 1. 选类型

环形百分数。一道环沿弧线填到写明的百分数，然后停住。给以后的 `data-compare` 和 `diagram-explain` 复用，不单独做成一条成片。这一轮不改那两张已经停稳的画面，也不改 `CountUp`。

类型表把环形百分数、日历格、公式累加分开记账。这里只做环形百分数，而且只留一种实现。日历格和公式累加不在这一条里。

## 2. 去识别

文案是持镜自己的句子。标题「底边成环」，题解「只计底边在上下留白里的份额」。终点是本库上下留白里底边那一份：`src/tokens.ts` 的 `safe.bottom` 占 `safe.top + safe.bottom`。出处写在画面上。第 0 帧的 0 是还没填上的弧，不是另一条统计。中途出现的整数是 0 和终点之间的读数，也不是另一条统计。没有品牌名，没有来源图，没有栏头，没有产品名，没有标志，没有日历，也没有公式。

没有「出处」的夹具 `fixtures/ring-no-source.json` 不能通过 schema。题解里再写一个数字的夹具 `fixtures/ring-digit.json` 也不能通过。带序号的 `fixtures/ring-with-index.json` 不能通过。多一个 `calendar` 的 `fixtures/ring-calendar.json` 不能通过。多一个 `formula` 的 `fixtures/ring-formula.json` 不能通过。多一个 `bar` 的 `fixtures/ring-bar.json` 也不能通过。组件自己也会停住：没有「出处」，就不画。

词汇总表未见与环形百分数对等的专用词。新名字 `ring-settle` 写在 `docs/taste-ring-percent.md` 和 `skills/holdmotion/references/motion.md`。没有列图鉴对照项，没有把来源画面放进仓库，也没有建 `60-持镜蒸馏/`。

## 3. 自撰实现

组件 `src/components/RingPercent.tsx`。时钟在 `src/motion/ring.ts`。环心整数复用 `src/motion/count.ts` 的 `countAt`，所以取整和计数是同一套。`CountUp` 的横排是标签加出处，放不进环心，所以不嵌那个组件。标题复用 `TypeLockup`，`motion` 为 false，所以这一幕没有 `lock-settle`。弧、读数和出处是这一组件。位数预留成 0 和终点里更长的那一格，0 和 60 占同一块位置。

演示合成 `RingPercent` 在 `src/previews/RingPercentPreview.tsx`。180 帧，30 帧每秒，1920×1080。安全区用 `SafeFrame`。这个合成只为渲染和截帧，不进 `cardTemplateIdSchema`，也不是一条场景模版。

没有接到 `CountUp`、`data-compare`、`diagram-explain`、`DeviceFrame`、`TypewriterLine`、`MaskReveal`、`StaggerList`、`MotionPresets` 或 `AmbientLoop` 上。没有改一镜的关键帧，也没有改 v1 的十二个 id。没有三维场景，也没有 `useFrame()`。

示例：`skills/holdmotion/assets/examples/ring-percent.json`。

## 4. 审美

设计计划在 `docs/taste-ring-percent.md`。极简，夜门。没有新色值。锁黄只在「成环」，不在弧上，也不在数字上，也不在出处上。

看过 `docs/gates/frames/RingPercent-f0.png`：眉题 `RING`，标题「底边成环」，「成环」是锁黄。题解「只计底边在上下留白里的份额」。环是一圈等宽的刻线，环心是空的，读数是 0，百分号是雾字。下面一行「出处：src/tokens.ts 的 safe」。字幕带是空的，下缘只有一根静线。第 12 帧银弧从 12 点顺时针走过右侧，还没到正下方，读数是 35，标题和出处都没动，见 `RingPercent-f12.png`。第 48 帧银弧走过正下方，还没回到起点，读数是 60，没填上的那段仍是刻线，见 `RingPercent-f48.png`。没有序号，没有第二处锁黄，没有圆头，没有发光。

## 5. 运动

名字是 `ring-settle`。

48 帧从 0 填到 60，用 `interpolate()`，两端 `clamp`，缓动是 `Easing.out(Easing.cubic)`。读数走 `countAt`。第 0 帧是 0。第 12 帧是 35，弧是整圆的 35%。第 48 帧是 60，弧是整圆的 60%。第 48 帧起到第 180 帧都是 60。停稳长于 45 帧。

标题不上移，不淡入。环不位移，不缩放。整数不位移。没有第二条主运动。没有随机噪声。不调用 `MotionPresets`。

## 6. 截帧

Linux，Remotion 4.0.548 自带 Chrome Headless Shell 158.0.8127.2，`gl=angle`，并打开 `--enable-unsafe-swiftshader`。后端仍是 angle。

| 帧 | 文件 | sha256 | 关系 |
| --- | --- | --- | --- |
| 0 | `docs/gates/frames/RingPercent-f0.png` | `074fc5880ed45806fee1e7beec10e5e8aef2bd87aabdc8ea35e33c800ee48ceb` | 底轨在，读数 0，出处已经在 |
| 12 | `docs/gates/frames/RingPercent-f12.png` | `42b4cca6bba05f92213ff7f38418679a19e86a38c86afa3281c5038a4da8342b` | 读数 35，银弧已经离开空轨 |
| 48 | `docs/gates/frames/RingPercent-f48.png` | `cfa45f6aa8994f9cc64f579ea4dd6c33aa5713813617bc699b789485bfbf2f74` | 读数 60，已经停住 |
| 150 | `docs/gates/frames/RingPercent-f150.png` | `cfa45f6aa8994f9cc64f579ea4dd6c33aa5713813617bc699b789485bfbf2f74` | 与第 48 帧相同 |

第 1、2 周已有哈希没有改。`promo-sequence`、`intro-open`、`ui-feature-walk`、`TypewriterLine`、`MaskReveal`、`MotionPresets`、`AmbientLoop`、`diagram-explain`、`CountUp`、`PlanarCamera`、`IconStagger`、`page-scroll`、`scroll-camera` 和 `DeviceFrame` 已追加的哈希没有改。一镜的参考图和像素差阈值没有改。

## 7. 入库

通过，进入 `src/components/RingPercent.tsx`。它不是一条成片模版。`npm run demo:ring` 渲染这道环从空弧填到 60，出处一直在画面上。
