# TypewriterLine

- 日期：2026-12-03（Asia/Shanghai）
- 结果：通过

## 1. 选类型

打字机行。逐字或逐词显现，停够再往下。可作 `TypeLockup` 的一种进入，不另开成片模版。

两种变体共用一个组件 id：`TypewriterLine`。`reveal` 为 `type` 或 `scramble`。

## 2. 去识别

文案是持镜自己的句子。打字机是「逐字停住」，题解「写完一行再往下」。乱码是「乱码落定」，题解「先乱再落到正字」。没有品牌名，没有来源图，没有栏头，没有产品名，没有标志。

带序号的夹具 `fixtures/typewriter-with-index.json` 不能通过 schema。这一幕不放序号，锁黄也不会落到序号上。

词汇总表未见与 typewriter 对等的专用词。未读到那 140 词的逐条释义。未读到打字机或乱码的源站画面，也未读到 motion-prompt 的原文。没有把那些原文或画面放进仓库，也没有建 `60-持镜蒸馏/`。

## 3. 自撰实现

组件 `src/components/TypewriterLine.tsx`。时钟在 `src/motion/typewriter.ts`。进入接在已有的 `src/components/TypeLockup.tsx` 上：只有传入 `reveal` 时，标题和题解才走这一组件。不传时仍是原来的 `lock-settle`，`title-lock` 和 `intro-open` 都不传。

演示合成 `TypewriterLine` 在 `src/previews/TypewriterLinePreview.tsx`。180 帧，30 帧每秒，1920×1080。安全区用 `SafeFrame`。它复用 `TypeLockup`，`motion` 为 false。这个合成只为证明两种变体能跑，不进 `cardTemplateIdSchema`，也不是一条场景模版。

没有三维场景，也没有引用 `space-onelongtake`。没有淡入，没有位移，没有随机噪声。

没有抽出 `MaskReveal`。字直接出现或落到正字，不是遮罩擦除，也没有图形擦除。没有抽出 `MotionPresets`。这一进入没有预备、跟随或过冲。没有抽出 `AmbientLoop`。循环背景会让停稳帧对不上。

示例：`skills/holdmotion/assets/examples/typewriter.json` 与 `typewriter-scramble.json`。

## 4. 审美

设计计划在 `docs/taste-TypewriterLine.md`。极简，夜门。没有新色值。锁黄只在「停住」或「落定」，而且只在这两个字已经落到正字之后。标题上的占位字形是银字。题解整行是雾字，包括还没落定的字。没有序号。

看过 `docs/gates/frames/TypewriterLine-f0.png`：眉题 `TYPE ON` 在上，标题只有「逐」，还没有锁黄，题解还没开始。第 18 帧标题「逐字停住」写完，「停住」是锁黄，题解仍空，见 `TypewriterLine-f18.png`。第 48 帧题解从「写」开始。第 84 帧题解「写完一行再往下」写完。

乱码的第 0 帧眉题是 `SCRAMBLE`，标题第一个位置是占位字形，不是「乱」，见 `TypewriterLine-scramble-f0.png`。第 24 帧标题「乱码落定」已经落定，「落定」是锁黄，题解仍空。第 54 帧题解开始乱。第 96 帧题解「先乱再落到正字」落定。

## 5. 运动

名字是 `type-on` 和 `scramble-resolve`。词汇总表没有对等专用词，所以写在这里。`type-on` 是逐字或逐词出现在最终位置。`scramble-resolve` 是同一时钟上先显示固定字表里的占位字形，再落到正字。

一步 6 帧。行与行之间停 30 帧，长于一步。打字机标题第 18 帧写完，题解第 48 帧开始，第 84 帧写完。乱码标题第 24 帧落定，题解第 54 帧开始，第 96 帧落定。之后直到第 180 帧停住，长于 45 帧。

默认的 `TypeLockup` 仍是 `lock-settle`。这一进入不和它叠在同一标题上。不上移，不淡入，不运镜。

## 6. 截帧

Linux，Remotion 4.0.548 自带 Chrome Headless Shell 158.0.8127.2，`gl=angle`，并打开 `--enable-unsafe-swiftshader`。后端仍是 angle。

打字机：

| 帧 | 文件 | sha256 | 关系 |
| --- | --- | --- | --- |
| 0 | `docs/gates/frames/TypewriterLine-f0.png` | `60bb872693ef20ca3531ddd4fc39ca5f65d368b76196d975114d4733157f8634` | 只写出「逐」 |
| 18 | `docs/gates/frames/TypewriterLine-f18.png` | `ec276bb84e03b116ec79f527c1b6804c77c3ed5553dd1f81daeb492b6e7c8b7c` | 标题写完，题解还没开始 |
| 48 | `docs/gates/frames/TypewriterLine-f48.png` | `502af2b28023976e6aac2499223b5077c2da3070dcb83513f027f0589723ec61` | 题解开始 |
| 84 | `docs/gates/frames/TypewriterLine-f84.png` | `9ef32a0a87e04fc8ac9f5619ecbcf5411290cb3e2a7e03eea754a7dc32caebb7` | 两行都写完 |
| 150 | `docs/gates/frames/TypewriterLine-f150.png` | `9ef32a0a87e04fc8ac9f5619ecbcf5411290cb3e2a7e03eea754a7dc32caebb7` | 与第 84 帧相同 |

乱码显现：

| 帧 | 文件 | sha256 | 关系 |
| --- | --- | --- | --- |
| 0 | `docs/gates/frames/TypewriterLine-scramble-f0.png` | `5ce7bf54503088eee8d61809aa7be84c17aa7d0e35fd14c173adc93ebd05460f` | 占位字形，与打字机第 0 帧不同 |
| 24 | `docs/gates/frames/TypewriterLine-scramble-f24.png` | `14d27d1b5b823a84dc5a6eec4dd8e1694241c770a1610ed33aa2536aea65eac1` | 标题落定，题解还没开始 |
| 54 | `docs/gates/frames/TypewriterLine-scramble-f54.png` | `a10e019c43ac933f98ae89c9412c137ba5a7584705b9a077d369b62016b2b1f9` | 题解开始乱 |
| 96 | `docs/gates/frames/TypewriterLine-scramble-f96.png` | `5ffd82963c5eda50bd0ec5efc20ebb83692a36f4295e78d2c09e3942156aefae` | 两行都落定，与打字机第 84 帧不同 |
| 150 | `docs/gates/frames/TypewriterLine-scramble-f150.png` | `5ffd82963c5eda50bd0ec5efc20ebb83692a36f4295e78d2c09e3942156aefae` | 与第 96 帧相同 |

第 1、2 周已有哈希没有改。`promo-sequence`、`intro-open`、`ui-feature-walk` 已追加的哈希没有改。一镜的参考图和像素差阈值没有改。

## 7. 入库

通过，进入 `src/components/TypewriterLine.tsx`。它接在 `TypeLockup` 上，不是一条成片模版。`npm run demo:typewriter` 渲染打字机，`npm run demo:typewriter:scramble` 渲染乱码显现。
