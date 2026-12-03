# MotionPresets

- 日期：2026-12-03（Asia/Shanghai）
- 结果：通过

## 1. 选类型

预备与跟随。共享时序预设：预备、跟随、过冲。供别的模版引用，本身不成片。基础组件，不是一条新的成片模版，也不进硬切卡片。

三种变体共用一个组件 id：`MotionPresets`。字段是 `preset`。一组预设，不当三条模版。

- `anticipate`：`wind-back`
- `follow`：`trail-settle`
- `overshoot`：`past-return`

## 2. 去识别

文案是持镜自己的句子。预备是「先回再走」，跟随是「随后停住」，过冲是「越过回位」。画面是一根横线、两道刻度，和走动的银字竖条。没有品牌名，没有来源图，没有栏头，没有产品名，没有标志，没有数字。

带序号的夹具 `fixtures/presets-with-index.json` 不能通过 schema。`preset` 写成 `bounce` 的夹具 `fixtures/presets-bounce.json` 也不能通过。

词汇总表未见与预备、跟随对等的专用词。三个新名字写在 `docs/taste-MotionPresets.md` 和 `skills/holdmotion/references/motion.md`。没有列图鉴对照项，没有把来源画面放进仓库，也没有建 `60-持镜蒸馏/`。

## 3. 自撰实现

组件 `src/components/MotionPresets.tsx`。时钟在 `src/motion/presets.ts`。句子停在最终位置。只移动竖条。

`wind-back` 先向终点的反方向让一截，再走到终点。`trail-settle` 的高竖条先到终点，矮竖条读它晚到的位置，随后才停。两根竖条是同一次跟随。`past-return` 先越过终点刻度，再回到刻度上。

演示合成 `MotionPresets` 在 `src/previews/MotionPresetsPreview.tsx`。180 帧，30 帧每秒，1920×1080。安全区用 `SafeFrame`。这个合成只为看见三种预设的差别，不进 `cardTemplateIdSchema`，也不是一条场景模版。

没有接到 `TypeLockup`、`TypewriterLine`、`MaskReveal` 或 `StaggerList` 上。不传新的字段，那些默认路径不变。没有改 `promo-sequence`、`intro-open`、`ui-feature-walk`。没有改一镜的关键帧，也没有改 v1 的十二个 id。一镜里的 `anticipate`、`overshoot`、`follow` 仍是原来的函数。

没有抽出 `AmbientLoop`。循环背景会让停稳帧对不上。

示例：`skills/holdmotion/assets/examples/presets.json`、`presets-follow.json` 与 `presets-overshoot.json`。

## 4. 审美

设计计划在 `docs/taste-MotionPresets.md`。极简，夜门。没有新色值。锁黄只在「回」、「随后」或「越过」。刻线和竖条不用锁黄。没有序号。

看过 `docs/gates/frames/MotionPresets-f0.png`：眉题 `WIND`，一行「先回再走」，「回」是锁黄。银字竖条盖在左边的短刻度上。第 12 帧竖条已经让到短刻度的左边，短刻度露出来，见 `MotionPresets-f12.png`。第 54 帧竖条停在右边的长刻度上。

跟随的第 0 帧眉题是 `TRAIL`，一行「随后停住」，「随后」是锁黄。高竖条在短刻度上，矮竖条在它下面，也在起点，见 `MotionPresets-follow-f0.png`。和第 0 帧的预备不是同一张画。第 36 帧高竖条已经停在长刻度上，矮竖条还在长刻度左边。第 54 帧两根竖条都停在长刻度上，矮的仍在下面。

过冲的第 0 帧眉题是 `PAST`，一行「越过回位」，「越过」是锁黄。只有一根竖条，在短刻度上，见 `MotionPresets-overshoot-f0.png`。和第 0 帧的预备、跟随都不同。第 36 帧竖条在长刻度的右边。第 54 帧竖条回到长刻度上。和预备停住的那一帧不是同一张画：句子不同。

## 5. 运动

名字是 `wind-back`、`trail-settle` 和 `past-return`。

三种都在第 54 帧停住。缓动 `Easing.out(Easing.cubic)`，两端 `clamp`。之后直到第 180 帧停住，长于 45 帧。句子不上移，不淡入，不运镜。刻度不动。

## 6. 截帧

Linux，Remotion 4.0.548 自带 Chrome Headless Shell 158.0.8127.2，`gl=angle`，并打开 `--enable-unsafe-swiftshader`。后端仍是 angle。

预备：

| 帧 | 文件 | sha256 | 关系 |
| --- | --- | --- | --- |
| 0 | `docs/gates/frames/MotionPresets-f0.png` | `cf14d8bdbdad2145cbee5b2921f53854a7ee5fc71003b8b0ba9f23b277c0c6f2` | 竖条在起点 |
| 12 | `docs/gates/frames/MotionPresets-f12.png` | `a7d5be6d8ebc7897922b2c48cf8e950cd1b372a5f045262700ec1d54df3cb558` | 竖条让到起点左边 |
| 54 | `docs/gates/frames/MotionPresets-f54.png` | `2887c7acfe5f587ad31a58f11cedec344890bf26b28f3e26ce37bfed368d43dc` | 已经停在终点 |
| 150 | `docs/gates/frames/MotionPresets-f150.png` | `2887c7acfe5f587ad31a58f11cedec344890bf26b28f3e26ce37bfed368d43dc` | 与第 54 帧相同 |

跟随：

| 帧 | 文件 | sha256 | 关系 |
| --- | --- | --- | --- |
| 0 | `docs/gates/frames/MotionPresets-follow-f0.png` | `0a390a7df271ccb7eff2c8eda70f7c6429986d63c16f285ff4797c48836e6266` | 两根竖条都在起点，与预备第 0 帧不同 |
| 36 | `docs/gates/frames/MotionPresets-follow-f36.png` | `5b21a5400defdbe8feecd44a8ee88b313cc640d15f0a00d63b13f1379bbdac43` | 高竖条已停，矮竖条还在左边 |
| 54 | `docs/gates/frames/MotionPresets-follow-f54.png` | `1cfd702ae1ef44b0ed94138e08cd8b8675974f5b931697080381f97ab6d73c60` | 两根都停住，与预备第 54 帧不同 |
| 150 | `docs/gates/frames/MotionPresets-follow-f150.png` | `1cfd702ae1ef44b0ed94138e08cd8b8675974f5b931697080381f97ab6d73c60` | 与第 54 帧相同 |

过冲：

| 帧 | 文件 | sha256 | 关系 |
| --- | --- | --- | --- |
| 0 | `docs/gates/frames/MotionPresets-overshoot-f0.png` | `93f1e59a7e0b6ea79b82c6cc143b7708324e350a592cea14035b083d3d6a0091` | 竖条在起点，与预备、跟随的第 0 帧不同 |
| 36 | `docs/gates/frames/MotionPresets-overshoot-f36.png` | `58eb3c2fb86ce66d89b5ec9432e88fdd62571e6d81d68e2ba0b7427699d2fab2` | 竖条在终点右边 |
| 54 | `docs/gates/frames/MotionPresets-overshoot-f54.png` | `48c0a29b9693c81ccd1c0af83b1254510064c37089cf866a88d84be14f7dafb7` | 已经回到终点，与另外两种停住帧不同 |
| 150 | `docs/gates/frames/MotionPresets-overshoot-f150.png` | `48c0a29b9693c81ccd1c0af83b1254510064c37089cf866a88d84be14f7dafb7` | 与第 54 帧相同 |

第 1、2 周已有哈希没有改。`promo-sequence`、`intro-open`、`ui-feature-walk`、`TypewriterLine` 和 `MaskReveal` 已追加的哈希没有改。一镜的参考图和像素差阈值没有改。

## 7. 入库

通过，进入 `src/components/MotionPresets.tsx`。它不是一条成片模版。`npm run demo:presets` 渲染预备，`npm run demo:presets:follow` 渲染跟随，`npm run demo:presets:overshoot` 渲染过冲。
