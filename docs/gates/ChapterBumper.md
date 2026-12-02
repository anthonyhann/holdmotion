# ChapterBumper

- 日期：2026-12-02（Asia/Shanghai）
- 结果：通过
- 同日编辑层级复验：序号改成安静的索引，标题改成英雄级。锁黄只在标题里的一个词上。色板仍是夜门。

## 1. 选类型

章节过门。一幕只报一个章节，序号锁住，章节名不动。

## 2. 去识别

没有系列栏头、角标皮肤或贴纸。文案是自撰的「先留白」，不是风格词表里的条目名。

## 3. 自撰实现

`src/components/ChapterBumper.tsx` 使用 `TypeLockup`。序号静止。英雄级标题用 `lock-settle`。题解静止。没有把序号做成大号锁黄。

## 4. 审美

锁黄只用在「留白」。序号 `01` 和眉题 `CHAPTER` 都小。看过 `docs/gates/frames/ChapterBumper-f45.png`：标题明显大于序号，下方是留白，没有卡片。

## 5. 运动

一幕一次主运动，落在标题上。合成 90 帧，约第 18 帧到位，停稳后长于 45 帧。对应 `hold-read`。停稳之后才允许硬切。

## 6. 截帧

| 帧 | 文件 | sha256 | 关系 |
| --- | --- | --- | --- |
| 0 | `docs/gates/frames/ChapterBumper-f0.png` | `f6ceec3320459d7c8142675f7adf595058be331aa964c1e9ed970cf1b138e59e` | 与第 45 帧不同 |
| 45 | `docs/gates/frames/ChapterBumper-f45.png` | `e75009f75bfd77cf9c94435b33e96031dbf6635f48f0508f158df36466117157` | 停稳 |
| 80 | `docs/gates/frames/ChapterBumper-f80.png` | `e75009f75bfd77cf9c94435b33e96031dbf6635f48f0508f158df36466117157` | 与第 45 帧相同 |

## 7. 入库

通过，进入 `src/components/ChapterBumper.tsx`。
