# HookQuestionLockup

- 日期：2026-12-02（Asia/Shanghai）
- 结果：通过

## 1. 选类型

钩子问句。一句问，一个缺口。不是促销片，也不换风格。

## 2. 去识别

问句是自撰的「先问哪句？」。不使用风格词表里的条目当标题，也不把钩子做成极繁、孟菲斯或酸性。设计计划写明仍走极简。

## 3. 自撰实现

`src/components/HookQuestionLockup.tsx` 复用 `TypeLockup`，包在 `src/templates/hook-question/HookQuestion.tsx` 的 `SafeFrame` 里。120 帧，1920×1080。schema 要求标题里恰好一个全角问号，`emphasis` 仍只能出现一次，而且短于整句。夹具 `fixtures/hook-not-question.json` 不能通过。

示例：`skills/holdmotion/assets/examples/hook-question.json`。

## 4. 审美

设计计划在 `docs/taste-week2.md`。夜门。锁黄只在「哪句」，问号保持银字。序号 `02` 是静字。看过 `docs/gates/frames/HookQuestionLockup-f45.png`：眉题、序号、问句、一行题解，共用左缘，下方留白，字幕带空着。

## 5. 运动

这一幕只有问句的 `lock-settle`。眉题、序号和题解不动。约第 18 帧到位，停稳后长于 45 帧。

## 6. 截帧

Linux，Remotion 4.0.548 自带 Chrome Headless Shell 158.0.8127.2，`gl=angle`。

| 帧 | 文件 | sha256 | 关系 |
| --- | --- | --- | --- |
| 0 | `docs/gates/frames/HookQuestionLockup-f0.png` | `7557abc3462d208ff2a4e23522aa0fd5d3a1840772787249f3a00d85f6b20938` | 与第 45 帧不同 |
| 45 | `docs/gates/frames/HookQuestionLockup-f45.png` | `86363e87c3f5cb9b9b40b88d3d0a4f4a130bbb6bf2511bf7dd7a13f1d9a5bdd0` | 停稳 |
| 100 | `docs/gates/frames/HookQuestionLockup-f100.png` | `86363e87c3f5cb9b9b40b88d3d0a4f4a130bbb6bf2511bf7dd7a13f1d9a5bdd0` | 与第 45 帧相同 |

## 7. 入库

通过，进入 `src/components/HookQuestionLockup.tsx`。`npm run demo:hook` 渲染的就是这条。
