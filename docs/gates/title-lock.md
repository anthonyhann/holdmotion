# title-lock

- 日期：2026-12-02（Asia/Shanghai）
- 结果：通过
- 同日编辑层级复验：补上安静序号。色板仍是夜门。

## 1. 选类型

动效场景。把 `SafeFrame` 和 `TypeLockup` 收成一条可渲染的标题锁。

## 2. 去识别

示例来自 `skills/holdmotion/assets/examples/title-lock.json`。`01` 跟在眉题左侧，是静字索引，不是角标。

## 3. 自撰实现

`src/templates/title-lock/TitleLock.tsx`。150 帧，30 帧每秒，1920×1080。props 用 Zod 校验：`emphasis` 必须在标题里出现一次，且短于整句。

## 4. 审美

锁黄仍只有「锁死」。看过 `docs/gates/frames/title-lock-f60.png`：`01` 与 `TITLE LOCK` 在上，标题其次，题解再次，字幕带空着。

## 5. 运动

这一幕只有标题的 `lock-settle`，然后 `hold-read`。约第 18 帧到位，合成到第 150 帧，停稳后长于 45 帧。

## 6. 截帧

| 帧 | 文件 | sha256 | 关系 |
| --- | --- | --- | --- |
| 0 | `docs/gates/frames/title-lock-f0.png` | `67276e2c409b0ba6053968ea0e27ba7444b533b833bed6d5d7ee06c9a32b22f1` | 与第 60 帧不同 |
| 60 | `docs/gates/frames/title-lock-f60.png` | `63c419ff56a8b404553ac0c67918623ac5efab776f3cc87430af9cda7e4f78f2` | 停稳 |
| 130 | `docs/gates/frames/title-lock-f130.png` | `63c419ff56a8b404553ac0c67918623ac5efab776f3cc87430af9cda7e4f78f2` | 与第 60 帧相同 |

## 7. 入库

通过，进入 `src/templates/title-lock/`。`npm run demo` 渲染的就是这条。
