# AmbientLoop

- 日期：2026-12-03（Asia/Shanghai）
- 结果：通过

## 1. 选类型

背景循环。一块淡的几何场，衬着一行标题。供别的模版引用，本身不成片。基础组件，不是一条新的成片模版，也不进硬切卡片。

类型表只留一条实现。这里选几何循环，不另开色场。不分成两条模版。

运动是 `phase-drift`。

## 2. 去识别

文案是持镜自己的句子。一行「淡处让开」。画面是夜场上很淡的短横线，按格子重复。没有品牌名，没有来源图，没有栏头，没有产品名，没有标志，没有数字。

带序号的夹具 `fixtures/ambient-with-index.json` 不能通过 schema。多写一个 `field: "color"` 的夹具 `fixtures/ambient-color.json` 也不能通过。没有第二条变体。

词汇总表未见与循环背景对等的专用词。新名字 `phase-drift` 写在 `docs/taste-AmbientLoop.md` 和 `skills/holdmotion/references/motion.md`。没有列图鉴对照项，没有把来源画面放进仓库，也没有建 `60-持镜蒸馏/`。

## 3. 自撰实现

组件 `src/components/AmbientLoop.tsx`。时钟在 `src/motion/ambient.ts`。句子停在最终位置。只移动短横线。

短横线每隔 320 像素一格，隔行错开半格。90 帧里整场正好横移一格。移完一格，每根线站到相邻那一根刚才的位置上。第 0 帧和第 90 帧是同一相位。横移匀速，接头只差一帧的步长。

演示合成 `AmbientLoop` 在 `src/previews/AmbientLoopPreview.tsx`。180 帧，两个周期，30 帧每秒，1920×1080。字幕带以上才铺短横线，下缘 144 像素留空。这个合成只为渲染和截帧，不进 `cardTemplateIdSchema`，也不是一条场景模版。

没有接到 `TypeLockup`、`TypewriterLine`、`MaskReveal`、`StaggerList` 或 `MotionPresets` 上。不传新的字段，那些默认路径不变。没有改 `promo-sequence`、`intro-open`、`ui-feature-walk`。没有改一镜的关键帧，也没有改 v1 的十二个 id。

运动预设那一轮不抽它，是因为循环会让停稳帧对不上。这一条按周期相位取帧。不同相位不写成相同。

示例：`skills/holdmotion/assets/examples/ambient-loop.json`。

## 4. 审美

设计计划在 `docs/taste-AmbientLoop.md`。极简，夜门。没有新色值。锁黄只在「让」。短横线用刻线色，透明度 0.42，不用锁黄。没有序号。

看过 `docs/gates/frames/AmbientLoop-f0.png`：眉题 `DRIFT`，一行「淡处让开」，「让」是锁黄。短横线很淡，铺在夜场上，不盖过这一行。字幕带是空的。第 30 帧短横线已经右移，见 `AmbientLoop-f30.png`。和第 0 帧不是同一张画。第 90 帧回到和第 0 帧相同的位置。

## 5. 运动

名字是 `phase-drift`。

周期 90 帧。第 0 帧、第 90 帧是相位 0。第 30 帧、第 120 帧是相位 1/3。第 60 帧、第 150 帧是相位 2/3。相位不同，画面就不同。没有把第 150 帧当成第 0 帧的停稳。

句子不上移，不淡入，不运镜。短横线不缩放。没有第二条主运动。没有随机噪声。

## 6. 截帧

Linux，Remotion 4.0.548 自带 Chrome Headless Shell 158.0.8127.2，`gl=angle`，并打开 `--enable-unsafe-swiftshader`。后端仍是 angle。

| 帧 | 文件 | sha256 | 关系 |
| --- | --- | --- | --- |
| 0 | `docs/gates/frames/AmbientLoop-f0.png` | `af44358ec6ee25878222b036448a05eb3a2ab18a28c1e14d25230e4c00c4bdd6` | 相位 0 |
| 30 | `docs/gates/frames/AmbientLoop-f30.png` | `21596658de056cd30f1fb0e819ce639f8621f66a56844e1b7ae385b93bddfecf` | 相位 1/3，与第 0 帧不同 |
| 60 | `docs/gates/frames/AmbientLoop-f60.png` | `c6bd89832caaa0878c56f1029a4bbe6cebe0e8ab0c3a637a848685cd4b29dfc0` | 相位 2/3，与第 0 帧、第 30 帧不同 |
| 90 | `docs/gates/frames/AmbientLoop-f90.png` | `af44358ec6ee25878222b036448a05eb3a2ab18a28c1e14d25230e4c00c4bdd6` | 相位 0，与第 0 帧相同 |
| 120 | `docs/gates/frames/AmbientLoop-f120.png` | `21596658de056cd30f1fb0e819ce639f8621f66a56844e1b7ae385b93bddfecf` | 下一周期的相位 1/3，与第 30 帧相同 |
| 150 | `docs/gates/frames/AmbientLoop-f150.png` | `c6bd89832caaa0878c56f1029a4bbe6cebe0e8ab0c3a637a848685cd4b29dfc0` | 下一周期的相位 2/3，与第 60 帧相同，与第 0 帧不同 |

第 1、2 周已有哈希没有改。`promo-sequence`、`intro-open`、`ui-feature-walk`、`TypewriterLine`、`MaskReveal` 和 `MotionPresets` 已追加的哈希没有改。一镜的参考图和像素差阈值没有改。

## 7. 入库

通过，进入 `src/components/AmbientLoop.tsx`。它不是一条成片模版。`npm run demo:ambient` 渲染这块背景和一行不动的标题。
