# landscape-lesson

- 日期：2026-12-02（Asia/Shanghai）
- 结果：通过

## 1. 选类型

横屏课，也是口播画面这条路径的起点。先一节过门，停稳后硬切到一课。一幕一事。

## 2. 去识别

课纲是自撰的：过门「安全区」，正文「字不贴边」。三条都是为了不挡住以后的字幕，挑选标准写在画面上。没有作者栏头，没有出镜，没有品牌。

## 3. 自撰实现

`src/templates/landscape-lesson/LandscapeLesson.tsx`。前 75 帧是 `ChapterBumper`，第 75 帧硬切到正文，正文再走 165 帧。两条 `Sequence` 首尾相接，中间没有叠化，也没有空黑场。正文清单从这一幕开始就在，不再逐条入场。底边一条刻线标出字幕带，带内不放主信息。

示例：`skills/holdmotion/assets/examples/landscape-lesson.json`。超过三项的夹具 `fixtures/too-many-points.json` 不能通过 schema。

## 4. 审美

过门的锁黄只在「01」。正文的锁黄只在「贴边」。清单是三条带刻线的句子，不是三张卡片。看过过门停稳帧 `landscape-lesson-f45.png` 和正文停稳帧 `landscape-lesson-f120.png`：字在安全区内，字幕带空着，标准句能读到。

## 5. 运动

硬切，不混长镜头。

- 过门：序号 `lock-settle`，约第 18 帧到位。75 帧的过门在停稳后仍长于 45 帧。
- 正文：只有标题 `lock-settle`。三条不动。165 帧里，停稳后长于 45 帧。
- 第 74 帧仍是过门，第 75 帧已是正文。相邻两帧不同，说明切点没有叠化。

画面上没有未给出处的数字。`01` 是章节序号。

## 6. 截帧

| 帧 | 文件 | sha256 | 关系 |
| --- | --- | --- | --- |
| 0 | `docs/gates/frames/landscape-lesson-f0.png` | `3a1c87f8953f368daf4d128b7f079061041fc29c9c82d25857d7f25e61bbf0d7` | 与第 45 帧不同 |
| 45 | `docs/gates/frames/landscape-lesson-f45.png` | `205247b650f9f33664a6892bf73e550bc2d9f1fc35417896cd7298bbcabaa39d` | 过门已停 |
| 74 | `docs/gates/frames/landscape-lesson-f74.png` | `205247b650f9f33664a6892bf73e550bc2d9f1fc35417896cd7298bbcabaa39d` | 切点前，与第 45 帧相同 |
| 75 | `docs/gates/frames/landscape-lesson-f75.png` | `a42a92665b8e855746e3a56f2239d458f78440fc8da90f32135cd0258f78f761` | 正文开始，标题仍在滑动 |
| 120 | `docs/gates/frames/landscape-lesson-f120.png` | `c49ae2bfd9184136e39bd17a8e5290c35b50ae1d51cff01e5f4c8dabc589b7bd` | 正文已停 |
| 210 | `docs/gates/frames/landscape-lesson-f210.png` | `c49ae2bfd9184136e39bd17a8e5290c35b50ae1d51cff01e5f4c8dabc589b7bd` | 与第 120 帧相同 |

这一周没有人声，也没有烧录字幕。口播路径开了画面和底带，时间线字段在 `docs/timeline.md`，还不是一条有声成片。

## 7. 入库

通过，进入 `src/templates/landscape-lesson/`。
