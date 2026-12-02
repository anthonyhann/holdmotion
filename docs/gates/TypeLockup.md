# TypeLockup

- 日期：2026-12-02（Asia/Shanghai）
- 结果：通过

## 1. 选类型

标题锁。一词一色，一行到位，然后停住阅读。

## 2. 去识别

不使用斜向锁、霓虹或可辨识栏头。示例句是「一句锁死」，`emphasis` 是「锁死」。

## 3. 自撰实现

`src/components/TypeLockup.tsx`，运动在 `src/motion/lockShift.ts`。眉题、短刻线和副文不动，只移动标题。

## 4. 审美

锁黄只在「锁死」。眉题「持镜」是雾字，副文是雾字，刻线不是锁黄。字号不因句子缩短。看过停稳帧 `docs/gates/frames/TypeLockup-f45.png`：标题、刻线和副文共用左缘，下方留白，没有居中海报框。

## 5. 运动

主运动 `lock-settle`：标题从左侧 72 像素滑入，约第 6 到 8 帧过冲数像素，约第 18 帧位移夹成 0。之后是 `hold-read`。合成 120 帧，停稳后长于 45 帧。没有淡入，也没有第二处运动。

## 6. 截帧

| 帧 | 文件 | sha256 | 关系 |
| --- | --- | --- | --- |
| 0 | `docs/gates/frames/TypeLockup-f0.png` | `66041641c2d5d3a595fadec1887a9cf3b271e552fa82d6ae5969e4fd8bf7e7ee` | 与第 45 帧不同 |
| 45 | `docs/gates/frames/TypeLockup-f45.png` | `cc293bae08f6affea1f9e989a5a0677dc126c4c685f1581b4bae12900e34ff65` | 停稳 |
| 100 | `docs/gates/frames/TypeLockup-f100.png` | `cc293bae08f6affea1f9e989a5a0677dc126c4c685f1581b4bae12900e34ff65` | 与第 45 帧相同 |

第 0 帧标题偏左，刻线和副文仍在轴上。第 45 帧标题回到轴上。

## 7. 入库

通过，进入 `src/components/TypeLockup.tsx`。
