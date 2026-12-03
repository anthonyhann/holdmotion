# CalendarGrid

- 日期：2026-12-03（Asia/Shanghai）
- 结果：通过

## 1. 选类型

日历格。一组有出处的日期落到二维格子里，然后停住。给以后的对照和示意图复用，不单独做成一条成片。这一轮不改已经停稳的画面，也不改 `RingPercent` 和 `CountUp`。

类型表把环形百分数、日历格、公式累加分开记账。这里只做日历格，而且只留一种实现。公式累加不在这一条里。

## 2. 去识别

文案是持镜自己的句子。标题「日期落格」，题解「只标文首已经写下的日子」。月份和日子来自 `docs/gates` 文首日期去重：2026-12-02 与 2026-12-03。出处写在画面上。没被标中的格子不写数字，所以那些日子不是另一条统计。没有品牌名，没有来源图，没有栏头，没有产品名，没有标志，没有事件条，也没有公式。

没有「出处」的夹具 `fixtures/calendar-no-source.json` 不能通过 schema。题解里再写一个数字的夹具 `fixtures/calendar-digit.json` 也不能通过。带序号的 `fixtures/calendar-with-index.json` 不能通过。多一个 `formula` 的 `fixtures/calendar-formula.json` 不能通过。多一个 `ring` 的 `fixtures/calendar-ring.json` 不能通过。多一个 `events` 的 `fixtures/calendar-events.json` 不能通过。四天的 `fixtures/calendar-four.json` 也不能通过。组件自己也会停住：没有「出处」，就不画。

词汇总表未见与日历格对等的专用词。新名字 `date-settle` 写在 `docs/taste-calendar-grid.md` 和 `skills/holdmotion/references/motion.md`。没有列图鉴对照项，没有把来源画面放进仓库，也没有建 `60-持镜蒸馏/`。

## 3. 自撰实现

组件 `src/components/CalendarGrid.tsx`。时钟在 `src/motion/calendar.ts`。节拍复用 `src/motion/stagger.ts` 的 `enterAt` 和 `settledAt`，所以入场帧和已有节拍是同一套。`IconStagger` 画的是三枚刻线，不嵌那个组件。`CountUp` 是一次计数，不嵌。`RingPercent` 是一道弧，不嵌。`MotionPresets` 不调用。标题复用 `TypeLockup`，`motion` 为 false，所以这一幕没有 `lock-settle`。格子的边从第 0 帧就在。日子只在自己的尺度大于 0 之后才写出来。

演示合成 `CalendarGrid` 在 `src/previews/CalendarGridPreview.tsx`。180 帧，30 帧每秒，1920×1080。安全区用 `SafeFrame`。这个合成只为渲染和截帧，不进 `cardTemplateIdSchema`，也不是一条场景模版。

没有接到 `RingPercent`、`CountUp`、`data-compare`、`diagram-explain`、`DeviceFrame`、`TypewriterLine`、`MaskReveal`、`StaggerList`、`MotionPresets` 或 `AmbientLoop` 上。没有改一镜的关键帧，也没有改 v1 的十二个 id。没有三维场景，也没有 `useFrame()`。

示例：`skills/holdmotion/assets/examples/calendar-grid.json`。

## 4. 审美

设计计划在 `docs/taste-calendar-grid.md`。极简，夜门。没有新色值。锁黄只在「落格」，不在格子上，也不在日子上，也不在出处上。

看过 `docs/gates/frames/CalendarGrid-f0.png`：眉题 `GRID`，标题「日期落格」，「落格」是锁黄。题解「只标文首已经写下的日子」。月份「2026年12月」是雾字。下面七个列名是一二三四五六日。第一行第一格空着，其余格子也是空的刻线，没有日子。下面一行「出处：docs/gates 文首日期」。字幕带是空的，下缘只有一根静线。第 24 帧第三列的 2 已经落到格子里，还没收到原大，第四列仍是空的，标题和出处都没动，见 `CalendarGrid-f24.png`。第 30 帧 2 已经收到原大，3 还没开始，见 `CalendarGrid-f30.png`。第 60 帧 2 和 3 都停在相邻的两格里，其余格子仍是空的，见 `CalendarGrid-f60.png`。没有序号，没有第二处锁黄，没有圆角，没有发光，没有事件条。

## 5. 运动

名字是 `date-settle`。节拍是 `stagger-beat`。

2 日从第 18 帧到第 30 帧落到格子里。3 日从第 48 帧到第 60 帧落到格子里。用 `interpolate()`，两端 `clamp`，缓动是 `Easing.out(Easing.cubic)`。第 0 帧两日都是 0。第 24 帧 2 日是 0.875，3 日是 0。第 30 帧 2 日是 1，3 日是 0。第 60 帧两日都是 1。第 60 帧起到第 180 帧都是 1。停稳长于 45 帧。

标题不上移，不淡入。格子不位移。日子不横移，不淡入。没有第二条主运动。没有随机噪声。不调用 `MotionPresets`。

## 6. 截帧

Linux，Remotion 4.0.548 自带 Chrome Headless Shell 158.0.8127.2，`gl=angle`，并打开 `--enable-unsafe-swiftshader`。后端仍是 angle。

| 帧 | 文件 | sha256 | 关系 |
| --- | --- | --- | --- |
| 0 | `docs/gates/frames/CalendarGrid-f0.png` | `5a1a95f2457c901c518fa5c78eae2d3218841349e59c54fe5ce16a3199f0506f` | 格子在，日子还没落下，月份和出处已经在 |
| 24 | `docs/gates/frames/CalendarGrid-f24.png` | `50a6fc9e6eb8ced92390142b112b8fb77549d6241b64ef044d4ae539ff9e067e` | 2 日正在落下，3 日仍是空格 |
| 30 | `docs/gates/frames/CalendarGrid-f30.png` | `95d358ebd3ebce0bdc00c3ad7c3039611b4a77b432205051354709d107705fdf` | 2 日已经停住，3 日仍是空格 |
| 60 | `docs/gates/frames/CalendarGrid-f60.png` | `c0272dd3ec7c96b75ea7f65f514a96c303d61fcc6e346b202ddfafcba58bc3fa` | 两日都已经停住 |
| 150 | `docs/gates/frames/CalendarGrid-f150.png` | `c0272dd3ec7c96b75ea7f65f514a96c303d61fcc6e346b202ddfafcba58bc3fa` | 与第 60 帧相同 |

第 1、2 周已有哈希没有改。`promo-sequence`、`intro-open`、`ui-feature-walk`、`TypewriterLine`、`MaskReveal`、`MotionPresets`、`AmbientLoop`、`diagram-explain`、`CountUp`、`PlanarCamera`、`IconStagger`、`page-scroll`、`scroll-camera`、`DeviceFrame` 和 `RingPercent` 已追加的哈希没有改。一镜的参考图和像素差阈值没有改。

## 7. 入库

通过，进入 `src/components/CalendarGrid.tsx`。它不是一条成片模版。`npm run demo:calendar` 渲染这两日落到格子里，出处一直在画面上。
