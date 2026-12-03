# IconStagger

- 日期：2026-12-03（Asia/Shanghai）
- 结果：通过

## 1. 选类型

图标交错。三枚通用图标按节拍弹出，然后停住。用来列举能力，不排成标志墙。给以后的画面复用，不单独做成一条成片。这一轮不改已经停稳的宣传、片头、走查、示意图、计数和平面推摇。

类型表只留一条实现。这里是弹出。点亮不另做一种。

## 2. 去识别

文案是持镜自己的句子。标题「能力弹出」，题解「只留会停住的三枚」。三个词是「留白」「节拍」「停住」。三枚刻线是这一仓自己画的：四只角、三根长短不一的横线、一根落到横线上的竖线。没有品牌名，没有来源图，没有栏头，没有产品名，没有标志，没有设备框。调用方只传词，不传图片路径。

带序号的夹具 `fixtures/icons-with-index.json` 不能通过 schema。多一个 `logo` 的 `fixtures/icons-logo.json` 不能通过。题解里再写一个数字的 `fixtures/icons-digit.json` 不能通过。多一个 `light` 的 `fixtures/icons-light.json` 不能通过。四枚的 `fixtures/icons-four.json` 也不能通过。

节拍沿用已有的 `stagger-beat`。词汇总表未见与弹出对等的专用词。新名字 `pop-settle` 写在 `docs/taste-IconStagger.md` 和 `skills/holdmotion/references/motion.md`。没有列图鉴对照项，没有把来源画面放进仓库，也没有建 `60-持镜蒸馏/`。

## 3. 自撰实现

组件 `src/components/IconStagger.tsx`。时钟在 `src/motion/icons.ts`，入场帧仍读 `src/motion/stagger.ts`。标题复用 `TypeLockup`，`motion` 为 false，所以这一幕没有 `lock-settle`。三只槽从第 0 帧就在。刻线和词共用一次缩放。

演示合成 `IconStagger` 在 `src/previews/IconStaggerPreview.tsx`。180 帧，30 帧每秒，1920×1080。安全区用 `SafeFrame`。这个合成只为渲染和截帧，不进 `cardTemplateIdSchema`，也不是一条场景模版。

没有接到 `promo-sequence`、`intro-open`、`ui-feature-walk`、`diagram-explain`、`CountUp`、`PlanarCamera`、`TypewriterLine`、`MaskReveal`、`StaggerList`、`MotionPresets` 或 `AmbientLoop` 上。没有改一镜的关键帧，也没有改 v1 的十二个 id。没有三维场景，也没有 `useFrame()`。

示例：`skills/holdmotion/assets/examples/icon-stagger.json`。

## 4. 审美

设计计划在 `docs/taste-IconStagger.md`。极简，夜门。没有新色值。锁黄只在「弹出」，不在图标上，也不在槽上。

看过 `docs/gates/frames/IconStagger-f0.png`：眉题 `ICONS`，标题「能力弹出」，「弹出」是锁黄。题解「只留会停住的三枚」。下面三只空的刻线槽。字幕带是空的，下缘有一根静线。第 24 帧第一只槽里已经有四只角，下面是「留白」，另外两只槽还是空的，见 `IconStagger-f24.png`。第 30 帧第一枚收到原大，另外两只仍空，见 `IconStagger-f30.png`。第 60 帧第二枚是三根横线，中间一根更长，词是「节拍」，第三只仍空，见 `IconStagger-f60.png`。第 90 帧第三枚是一根竖线落到横线上，词是「停住」，见 `IconStagger-f90.png`。没有序号，没有第二处锁黄，没有圆角底，也没有标志。

## 5. 运动

名字是 `pop-settle`。节拍是 `stagger-beat`。

入场帧 18、48、78。每枚 12 帧，用 `interpolate()`，两端 `clamp`，缓动是 `Easing.out(Easing.cubic)`。第 0 帧三枚尺度都是 0。第 24 帧第一枚是 0.875。第 30 帧第一枚是 1，另外两枚仍是 0。第 60 帧前两枚是 1，第三枚仍是 0。第 90 帧三枚都是 1。第 90 帧起到第 180 帧都停在这里。停稳长于 45 帧。下一枚开始之前，上一枚已经是 1。

标题不上移，不淡入。图标不横移。没有第二条主运动。没有随机噪声。不调用 `MotionPresets`。收到 1 就停，不过冲。

## 6. 截帧

Linux，Remotion 4.0.548 自带 Chrome Headless Shell 158.0.8127.2，`gl=angle`，并打开 `--enable-unsafe-swiftshader`。后端仍是 angle。

| 帧 | 文件 | sha256 | 关系 |
| --- | --- | --- | --- |
| 0 | `docs/gates/frames/IconStagger-f0.png` | `747957b469070c1cae07fc3aea05f6cc75d80297c956d7aaea6ec4c8babf1419` | 三只槽是空的 |
| 24 | `docs/gates/frames/IconStagger-f24.png` | `daf931e3940a94814ebb8e4bbbf294d62db3d6e2cf2e67d8207005f60f78d4d9` | 第一枚正在弹出，与第 0 帧不同 |
| 30 | `docs/gates/frames/IconStagger-f30.png` | `9a6fe5d3b413f875bdfa616beee53e7ea35296c6d97cda481efc630941182692` | 第一枚已经收到原大 |
| 60 | `docs/gates/frames/IconStagger-f60.png` | `ca7fd106ec5806c170a5c60ee6ca5a76565323e212093dcd8f27abb814ed226f` | 第二枚已经弹出 |
| 90 | `docs/gates/frames/IconStagger-f90.png` | `87b25b568bf526904f3b29102a47b126b6d0f854c9c1abcc7867b50539100b8e` | 第三枚已经弹出，三枚都停住 |
| 150 | `docs/gates/frames/IconStagger-f150.png` | `87b25b568bf526904f3b29102a47b126b6d0f854c9c1abcc7867b50539100b8e` | 与第 90 帧相同 |

第 1、2 周已有哈希没有改。`promo-sequence`、`intro-open`、`ui-feature-walk`、`TypewriterLine`、`MaskReveal`、`MotionPresets`、`AmbientLoop`、`diagram-explain`、`CountUp` 和 `PlanarCamera` 已追加的哈希没有改。一镜的参考图和像素差阈值没有改。

## 7. 入库

通过，进入 `src/components/IconStagger.tsx`。它不是一条成片模版。`npm run demo:icons` 渲染这三枚按节拍弹出，然后停住。
