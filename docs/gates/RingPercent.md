# RingPercent

- 日期：2026-12-03（Asia/Shanghai）
- 结果：通过

## 1. 选类型

环形百分数。有出处的百分数从空环走到终点，然后停住。给以后的画面复用，不单独做成一条成片。这一轮不改已经停稳的计数、对照和示意图。

类型表只留一条实现。这里是从空环走到一个百分数。不另做一根条，也不分成日历格或公式累加。

## 2. 去识别

文案是持镜自己的句子。标题「环上走到」，题解「只计时钟占证明的份额」。百分数的终点是本库计数时钟占安全区证明的份额：`src/motion/count.ts` 的 48 帧，除以 `src/content/timing.ts` 的 60 帧，是 80。出处写在画面上。中途出现的百分数是 0 和 80 之间的同一次弧，不是另一条统计。没有品牌名，没有来源图，没有栏头，没有产品名，没有标志，没有条，没有日历，也没有公式。

没有「出处」的夹具 `fixtures/ring-no-source.json` 不能通过 schema。题解里再写一个数字的夹具 `fixtures/ring-digit.json` 也不能通过。带序号的 `fixtures/ring-with-index.json` 不能通过。再加一根条的 `fixtures/ring-bar.json` 不能通过。再写一个起点 `from` 的 `fixtures/ring-from.json` 不能通过。终点写成 0 的 `fixtures/ring-zero.json` 不能通过。终点写成计数终点 120 的 `fixtures/ring-over.json` 不能通过。带日历的 `fixtures/ring-calendar.json` 不能通过。带公式的 `fixtures/ring-formula.json` 也不能通过。组件自己也会停住：没有「出处」，或者标签里再夹一个数字，就不画。

词汇总表未见与环形百分数对等的专用词。新名字 `arc-settle` 写在 `docs/taste-RingPercent.md` 和 `skills/holdmotion/references/motion.md`。没有列图鉴对照项，没有把来源画面放进仓库，也没有建 `60-持镜蒸馏/`。

## 3. 自撰实现

组件 `src/components/RingPercent.tsx`。时钟在 `src/motion/ring.ts`。标题复用 `TypeLockup`，`motion` 为 false，所以这一幕没有 `lock-settle`。弧和环心里的百分数是这一组件。位数预留成终点的那一格，0% 和 80% 占同一块位置。

演示合成 `RingPercent` 在 `src/previews/RingPercentPreview.tsx`。180 帧，30 帧每秒，1920×1080。安全区用 `SafeFrame`。这个合成只为渲染和截帧，不进 `cardTemplateIdSchema`，也不是一条场景模版。

没有接到 `CountUp`、`data-compare`、`diagram-explain`、`TypewriterLine`、`MaskReveal`、`StaggerList`、`MotionPresets`、`AmbientLoop`、`PlanarCamera`、`IconStagger`、`DeviceFrame`、`promo-sequence`、`intro-open`、`ui-feature-walk`、`page-scroll` 或 `scroll-camera` 上。没有改一镜的关键帧，也没有改 v1 的十二个 id。没有三维场景，也没有 `useFrame()`。

示例：`skills/holdmotion/assets/examples/ring-percent.json`。

## 4. 审美

设计计划在 `docs/taste-RingPercent.md`。极简，夜门。没有新色值。锁黄只在「走到」，不在弧上，也不在百分数上，也不在出处上。

看过 `docs/gates/frames/RingPercent-f0.png`：眉题 `RING`，标题「环上走到」，「走到」是锁黄。题解「只计时钟占证明的份额」。环是一圈刻线，从第 0 帧就在。环心里是 0%。下面是标签「份额」，再下面一行「出处：count.ts 与 timing.ts」。字幕带是空的，下缘只有一根静线。第 12 帧环心里是 46%，银字弧从正上方按顺时针走到一截，轨道还留着，见 `RingPercent-f12.png`。第 48 帧环心里是 80%，弧停在份额上，见 `RingPercent-f48.png`。没有序号，没有条，没有第二处锁黄。

## 5. 运动

名字是 `arc-settle`。

48 帧从 0% 走到 80%，用 `interpolate()`，两端 `clamp`，缓动是 `Easing.out(Easing.cubic)`。第 0 帧是 0%。第 12 帧是 46%。第 48 帧是 80%。第 48 帧起到第 180 帧都是 80%。停稳长于 45 帧。

标题不上移，不淡入。环不位移，不缩放。弧和百分数是同一次运动。没有第二条主运动。没有随机噪声。

## 6. 截帧

Linux，Remotion 4.0.548 自带 Chrome Headless Shell 158.0.8127.2，`gl=angle`，并打开 `--enable-unsafe-swiftshader`。后端仍是 angle。

| 帧 | 文件 | sha256 | 关系 |
| --- | --- | --- | --- |
| 0 | `docs/gates/frames/RingPercent-f0.png` | `3785f59916fbe7712c41f82f3a0466a904285fa81eb1ccb52d891ca4315903ff` | 空环，百分数 0，出处已经在 |
| 12 | `docs/gates/frames/RingPercent-f12.png` | `a3f032a1de33c44949a3646621f7bacd26220ae6aae8c5f10170c5f596e53f15` | 百分数 46，与第 0 帧不同 |
| 48 | `docs/gates/frames/RingPercent-f48.png` | `198a204ff41c8f1ea23d966797069dc1842d2b31de16138515b26c58eb4b6631` | 百分数 80，已经停住 |
| 150 | `docs/gates/frames/RingPercent-f150.png` | `198a204ff41c8f1ea23d966797069dc1842d2b31de16138515b26c58eb4b6631` | 与第 48 帧相同 |

第 1、2 周已有哈希没有改。`promo-sequence`、`intro-open`、`ui-feature-walk`、`TypewriterLine`、`MaskReveal`、`MotionPresets`、`AmbientLoop`、`diagram-explain`、`CountUp`、`PlanarCamera`、`IconStagger`、`page-scroll`、`scroll-camera` 和 `DeviceFrame` 已追加的哈希没有改。一镜的参考图和像素差阈值没有改。

## 7. 入库

通过，进入 `src/components/RingPercent.tsx`。它不是一条成片模版。`npm run demo:ring` 渲染这个百分数从 0 走到 80，出处一直在画面上。
