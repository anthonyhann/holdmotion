# promo-sequence

- 日期：2026-12-02（Asia/Shanghai）
- 结果：通过

## 1. 选类型

宣传节奏。功能点依次出场，或发布节拍依次推进。不讲某一个品牌的故事。只做节奏骨架。

两条节奏共用一个 id：`promo-sequence`。`rhythm` 为 `features` 或 `release`。

## 2. 去识别

文案是持镜自己的句子。功能点是「先占住这一拍」「下一拍才让功能入场」「三拍之后停下来读」。发布节拍是「这一拍先定下来」「下一拍接上前一拍」「停在还能读完的一拍」。没有品牌名，没有来源图，没有栏头，没有「01 / 15」页脚，也没有可辨识的图鉴版式。

超过三条的夹具 `fixtures/promo-too-many.json` 不能通过 schema。

## 3. 自撰实现

`src/templates/promo-sequence/PromoSequence.tsx`。180 帧，30 帧每秒，1920×1080。安全区用 `SafeFrame`。标题用 `TypeLockup`，这一幕 `motion` 为 false。列表用 `StaggerList`。

没有三维场景，也没有引用 `space-onelongtake`。动画由 `useCurrentFrame()` 和 `interpolate()` 驱动。`interpolate` 的两端都是 `clamp`，依据是 https://www.remotion.dev/docs/interpolate ：不夹紧时，过了区间数值还会继续变。

示例：`skills/holdmotion/assets/examples/promo-sequence.json` 与 `promo-sequence-release.json`。

## 4. 审美

设计计划在 `docs/taste-v1.1.md`。极简，夜门。没有新色值。锁黄只在「出场」或「推进」。序号 `04` 和行首 `01` 都是静字。

看过 `docs/gates/frames/promo-sequence-f0.png`：眉题和序号在上，英雄标题其次，题解再次，三条槽是刻线，下缘字幕带空着。第 30 帧第一条锁进槽，第 60 帧第二条，第 90 帧三条都在。发布节拍的线更长，句子不同，见 `promo-sequence-release-f90.png`。

## 5. 运动

这一幕只有 `stagger-beat`，然后 `hold-read`。标题不位移。入场帧 18、48、78，到位帧 30、60、90。第 90 帧起到第 180 帧停住，长于 45 帧。条目横向锁进预留槽，不上移，不淡入。

## 6. 截帧

Linux，Remotion 4.0.548 自带 Chrome Headless Shell 158.0.8127.2，`gl=angle`，并打开 `--enable-unsafe-swiftshader`。后端仍是 angle。

功能点：

| 帧 | 文件 | sha256 | 关系 |
| --- | --- | --- | --- |
| 0 | `docs/gates/frames/promo-sequence-f0.png` | `54af37b414831dd1dee9cf2dcb2ee9992bfd5ce7d63355b38c687b5a20bc83ec` | 槽是空的 |
| 30 | `docs/gates/frames/promo-sequence-f30.png` | `e8dbb313c4f1b08968f7e0704ffa3969e4c29025f98b0d341b434aca1655b28d` | 第一条已停，与第 0 帧不同 |
| 60 | `docs/gates/frames/promo-sequence-f60.png` | `332aa4eeeee9f8559c81e4648122578588e2b26ed42666025c26a019ea437c3f` | 第二条已停，与第 30 帧不同 |
| 90 | `docs/gates/frames/promo-sequence-f90.png` | `7902f679680bd3da779908caea873aaa0d8fd6e8484808631b3190f69c7a1e66` | 三条都停 |
| 150 | `docs/gates/frames/promo-sequence-f150.png` | `7902f679680bd3da779908caea873aaa0d8fd6e8484808631b3190f69c7a1e66` | 与第 90 帧相同 |

发布节拍：

| 帧 | 文件 | sha256 | 关系 |
| --- | --- | --- | --- |
| 0 | `docs/gates/frames/promo-sequence-release-f0.png` | `4edb795208b3c49cefa93f735c4c0452177308629bbff1f2f23b9adeb4c794aa` | 与功能点第 0 帧不同 |
| 30 | `docs/gates/frames/promo-sequence-release-f30.png` | `93b04c804462893e6e9c5cf8bbd369f2d7be9a5ab8e4b71a0df48d714fe708ef` | 第一拍已停 |
| 60 | `docs/gates/frames/promo-sequence-release-f60.png` | `4b00985ee11dc5b0f90452711d7ec460a49864cb0db59bde7d36f0695ffd22cc` | 第二拍已停 |
| 90 | `docs/gates/frames/promo-sequence-release-f90.png` | `08364fed1a878d690876b76b4f6037568e3689c0e786fdafc884bb0df7303b9e` | 三拍都停，与功能点第 90 帧不同 |
| 150 | `docs/gates/frames/promo-sequence-release-f150.png` | `08364fed1a878d690876b76b4f6037568e3689c0e786fdafc884bb0df7303b9e` | 与第 90 帧相同 |

第 1、2 周已有哈希没有改。一镜的像素差阈值没有改。

## 7. 入库

通过，进入 `src/templates/promo-sequence/`。`npm run demo:promo` 渲染功能点，`npm run demo:promo:release` 渲染发布节拍。
