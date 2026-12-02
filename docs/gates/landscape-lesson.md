# landscape-lesson

- 日期：2026-12-02（Asia/Shanghai）
- 结果：通过
- 同日编辑层级复验：过门和正文都改成眉题、安静序号、英雄标题、一行题解。列表仍是三条，没有逐条入场。色板仍是夜门。

## 1. 选类型

横屏课，也是口播画面这条路径的起点。先一节过门，停稳后硬切到一课。一幕一事。

## 2. 去识别

课纲是自撰的：过门「安全区」，正文「字不贴边」。三条都是为了不挡住以后的字幕，挑选标准写在画面上。没有作者栏头，没有出镜，没有品牌。

## 3. 自撰实现

`src/templates/landscape-lesson/LandscapeLesson.tsx`。前 75 帧是 `ChapterBumper`，第 75 帧硬切到正文，正文再走 165 帧。两条 `Sequence` 首尾相接，中间没有叠化，也没有空黑场。正文清单从这一幕开始就在，不再逐条入场。底边一条刻线标出字幕带，带内不放主信息。

示例：`skills/holdmotion/assets/examples/landscape-lesson.json`。超过三项的夹具 `fixtures/too-many-points.json` 不能通过 schema。

## 4. 审美

过门的锁黄只在「留白」。正文的锁黄只在「贴边」。题解「只留会挡住字幕的三条」就是这三条的挑选标准。清单是三条发丝线分隔的句子，不是三张卡片，也没有图标。看过 `landscape-lesson-f45.png` 和 `landscape-lesson-f120.png`：字在安全区内，字幕带空着。

## 5. 运动

硬切，不混长镜头。

- 过门：序号 `lock-settle`，约第 18 帧到位。75 帧的过门在停稳后仍长于 45 帧。
- 正文：只有标题 `lock-settle`。三条不动。165 帧里，停稳后长于 45 帧。
- 第 74 帧仍是过门，第 75 帧已是正文。相邻两帧不同，说明切点没有叠化。

画面上没有未给出处的数字。`01` 是章节序号。

## 6. 截帧

| 帧 | 文件 | sha256 | 关系 |
| --- | --- | --- | --- |
| 0 | `docs/gates/frames/landscape-lesson-f0.png` | `f6ceec3320459d7c8142675f7adf595058be331aa964c1e9ed970cf1b138e59e` | 与第 45 帧不同 |
| 45 | `docs/gates/frames/landscape-lesson-f45.png` | `e75009f75bfd77cf9c94435b33e96031dbf6635f48f0508f158df36466117157` | 过门已停 |
| 74 | `docs/gates/frames/landscape-lesson-f74.png` | `e75009f75bfd77cf9c94435b33e96031dbf6635f48f0508f158df36466117157` | 切点前，与第 45 帧相同 |
| 75 | `docs/gates/frames/landscape-lesson-f75.png` | `cacb79bffaab53c7e7d79a60eb54653219b77a3c8087206615973a1e1b727e6b` | 正文开始，标题仍在滑动 |
| 120 | `docs/gates/frames/landscape-lesson-f120.png` | `16dd4301489f799af865105bc3d648810402e02ae867394ed2b644df545c811c` | 正文已停 |
| 210 | `docs/gates/frames/landscape-lesson-f210.png` | `16dd4301489f799af865105bc3d648810402e02ae867394ed2b644df545c811c` | 与第 120 帧相同 |

这一周没有人声，也没有烧录字幕。口播路径开了画面和底带，时间线字段在 `docs/timeline.md`，还不是一条有声成片。

## 7. 入库

通过，进入 `src/templates/landscape-lesson/`。
