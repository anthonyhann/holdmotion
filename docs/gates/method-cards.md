# method-cards

- 日期：2026-12-02（Asia/Shanghai）
- 结果：通过

## 1. 选类型

方法卡。一幕里只留三项，挑选标准写在画面上。

## 2. 去识别

三句都是持镜自己的步骤：「先写设计计划」「再选已过门禁的模版」「停稳之后才硬切」。不是风格词表里的条目，也没有图标或他人卡片皮肤。

## 3. 自撰实现

`src/templates/method-cards/MethodCards.tsx`。150 帧，1920×1080。标题用 `TypeLockup`。三张卡用已经留好的圆角 20 和刻线描边，没有新颜色。序号在卡内仍是静字。超过三项的夹具 `fixtures/method-too-many.json` 不能通过 schema。

示例：`skills/holdmotion/assets/examples/method-cards.json`。

## 4. 审美

设计计划在 `docs/taste-week2.md`。极简，夜门。锁黄只在「三法」。题解「只留能改时间的三条」就是挑选标准。看过 `docs/gates/frames/method-cards-f45.png`：眉题和序号在上，英雄标题其次，三张卡在正文栏 760 里，下缘字幕带空着。底边一条刻线标出字幕带。

## 5. 运动

这一幕只有标题的 `lock-settle`，然后 `hold-read`。三张卡从第 0 帧就在，不逐张上移淡入。约第 18 帧到位。停稳后长于 45 帧。

## 6. 截帧

Linux，Remotion 4.0.548 自带 Chrome Headless Shell 158.0.8127.2，`gl=angle`。

| 帧 | 文件 | sha256 | 关系 |
| --- | --- | --- | --- |
| 0 | `docs/gates/frames/method-cards-f0.png` | `7f4e6705601a7113107bcc1b742f10a7e7c121c476549df56121ba146157d327` | 与第 45 帧不同 |
| 45 | `docs/gates/frames/method-cards-f45.png` | `39fc87827467b8c439cb63fe01055a5bfb4be6a13a14aa1922abbed783d658de` | 停稳 |
| 120 | `docs/gates/frames/method-cards-f120.png` | `39fc87827467b8c439cb63fe01055a5bfb4be6a13a14aa1922abbed783d658de` | 与第 45 帧相同 |

## 7. 入库

通过，进入 `src/templates/method-cards/`。`npm run demo:cards` 渲染的就是这条。
