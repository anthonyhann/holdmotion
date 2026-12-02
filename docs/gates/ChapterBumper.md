# ChapterBumper

- 日期：2026-12-02（Asia/Shanghai）
- 结果：通过

## 1. 选类型

章节过门。一幕只报一个章节，序号锁住，章节名不动。

## 2. 去识别

没有系列栏头、角标皮肤或贴纸。文案是「章节 / 01 / 安全区」。

## 3. 自撰实现

`src/components/ChapterBumper.tsx`。序号用 `lock-settle`，章节名和刻线静止。刻线用刻线色，压在序号和章节名下方，把两者收成一个锁。

## 4. 审美

锁黄只用在「01」。章节名是银字，「章节」是雾字。看过 `docs/gates/frames/ChapterBumper-f45.png`：左缘对齐，下方大片夜场，没有卡片。

## 5. 运动

一幕一次主运动。合成 90 帧，约第 18 帧到位，停稳后长于 45 帧。对应 `hold-read`。不与长镜头混用。

## 6. 截帧

| 帧 | 文件 | sha256 | 关系 |
| --- | --- | --- | --- |
| 0 | `docs/gates/frames/ChapterBumper-f0.png` | `3a1c87f8953f368daf4d128b7f079061041fc29c9c82d25857d7f25e61bbf0d7` | 与第 45 帧不同 |
| 45 | `docs/gates/frames/ChapterBumper-f45.png` | `205247b650f9f33664a6892bf73e550bc2d9f1fc35417896cd7298bbcabaa39d` | 停稳 |
| 80 | `docs/gates/frames/ChapterBumper-f80.png` | `205247b650f9f33664a6892bf73e550bc2d9f1fc35417896cd7298bbcabaa39d` | 与第 45 帧相同 |

## 7. 入库

通过，进入 `src/components/ChapterBumper.tsx`。
