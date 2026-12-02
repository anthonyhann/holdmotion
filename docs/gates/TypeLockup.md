# TypeLockup

- 日期：2026-12-02（Asia/Shanghai）
- 结果：通过
- 同日编辑层级复验：眉题、主标题、一行题解。序号不是这张组件预览的必填项。色板仍是夜门。

## 1. 选类型

标题锁。一词一色，一行到位，然后停住阅读。

## 2. 去识别

不使用斜向锁、霓虹或可辨识栏头。示例句是「一句锁死」，`emphasis` 是「锁死」。

## 3. 自撰实现

`src/components/TypeLockup.tsx`，运动在 `src/motion/lockShift.ts`。眉题、短刻线和副文不动，只移动标题。

## 4. 审美

锁黄只在「锁死」。眉题 `TITLE LOCK` 是拉开字距的拉丁小标签，题解「主标题只承担一件事」比标题小。没有装饰短线。看过停稳帧 `docs/gates/frames/TypeLockup-f45.png`：三级共用左缘，下方留白。

## 5. 运动

主运动 `lock-settle` 只落在中文标题上。眉题和题解不动。约第 18 帧位移夹成 0，之后 `hold-read`。合成 120 帧，停稳后长于 45 帧。

## 6. 截帧

| 帧 | 文件 | sha256 | 关系 |
| --- | --- | --- | --- |
| 0 | `docs/gates/frames/TypeLockup-f0.png` | `0492e22f5517643205a420c6a0c39f78fdcd60e83059cc41b25d7c49eb2d8b1e` | 与第 45 帧不同 |
| 45 | `docs/gates/frames/TypeLockup-f45.png` | `983844c17238198e465d615f0b7c2981ea08545e85cc3083948e2af5020bc7cc` | 停稳 |
| 100 | `docs/gates/frames/TypeLockup-f100.png` | `983844c17238198e465d615f0b7c2981ea08545e85cc3083948e2af5020bc7cc` | 与第 45 帧相同 |

第 0 帧标题偏左，眉题和题解仍在轴上。第 45 帧标题回到轴上。

## 7. 入库

通过，进入 `src/components/TypeLockup.tsx`。
