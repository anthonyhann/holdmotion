# portrait-explain

- 日期：2026-12-02（Asia/Shanghai）
- 结果：通过

## 1. 选类型

竖屏讲解。先一节过门，停稳后硬切到一课。一幕一事。画幅是 1080×1920，不是把横屏课裁窄。

## 2. 去识别

文案是自撰的。过门「竖屏开场」，正文「一幕一事」。三条都是竖屏要守的边界，挑选标准写在题解上。没有作者栏头，没有出镜，没有品牌。

## 3. 自撰实现

`src/templates/portrait-explain/PortraitExplain.tsx`。前 75 帧是 `ChapterBumper`，第 75 帧硬切到正文，正文再走 165 帧。复用 `SafeFrame` 和 `TypeLockup`，安全区仍是左右 128、上 96、下 144。字号阶没有改。

示例：`skills/holdmotion/assets/examples/portrait-explain.json`。

## 4. 审美

设计计划在 `docs/taste-week2.md`。风格是极简，色板仍是夜门。过门的锁黄只在「竖屏」。正文的锁黄只在「一事」。序号 `02` 是静字。看过 `docs/gates/frames/portrait-explain-f45.png` 和 `portrait-explain-f120.png`：标题在上，清单在中，下缘 144 像素没有字。正文底边一条刻线标出字幕带。

## 5. 运动

硬切，不混长镜头。

- 过门：只有英雄标题 `lock-settle`。75 帧里停稳后长于 45 帧。
- 正文：只有标题 `lock-settle`。三条从这一幕开始就在，不再逐条入场。
- 第 74 帧仍是过门，第 75 帧已是正文。

## 6. 截帧

Linux，Remotion 4.0.548 自带 Chrome Headless Shell 158.0.8127.2，`gl=angle`。画面 1080×1920。

| 帧 | 文件 | sha256 | 关系 |
| --- | --- | --- | --- |
| 0 | `docs/gates/frames/portrait-explain-f0.png` | `5a24a3d0316045dd092548f155bbf1dd4fef4df7a6a98f7a6d106d03219d6a9b` | 与第 45 帧不同 |
| 45 | `docs/gates/frames/portrait-explain-f45.png` | `a27090da3441a7f3122f80b4248be0041b73c6b58f9183b0a108a4527ef168a2` | 过门已停 |
| 74 | `docs/gates/frames/portrait-explain-f74.png` | `a27090da3441a7f3122f80b4248be0041b73c6b58f9183b0a108a4527ef168a2` | 切点前，与第 45 帧相同 |
| 75 | `docs/gates/frames/portrait-explain-f75.png` | `760038e784f6bb2e8a0abd5d6421df2cfd08e0d779461bfa769e4452ba6fdd6d` | 正文开始，标题仍在滑动 |
| 120 | `docs/gates/frames/portrait-explain-f120.png` | `c6bca0d67e78b29aa754e2ad9da213fa04a53881cd8f4b0d13c133c8c6ec1ca2` | 正文已停 |
| 210 | `docs/gates/frames/portrait-explain-f210.png` | `c6bca0d67e78b29aa754e2ad9da213fa04a53881cd8f4b0d13c133c8c6ec1ca2` | 与第 120 帧相同 |

## 7. 入库

通过，进入 `src/templates/portrait-explain/`。`npm run demo:portrait` 渲染的就是这条。
