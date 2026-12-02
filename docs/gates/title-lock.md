# title-lock

- 日期：2026-12-02（Asia/Shanghai）
- 结果：通过

## 1. 选类型

动效场景。把 `SafeFrame` 和 `TypeLockup` 收成一条可渲染的标题锁。

## 2. 去识别

示例来自 `skills/holdmotion/assets/examples/title-lock.json`。右上角的 `01` 是静字序号，不是另一套标志。

## 3. 自撰实现

`src/templates/title-lock/TitleLock.tsx`。150 帧，30 帧每秒，1920×1080。props 用 Zod 校验：`emphasis` 必须在标题里出现一次，且短于整句。

## 4. 审美

锁黄仍只有「锁死」。`01` 不使用锁黄，避免第二处强调。看过 `docs/gates/frames/title-lock-f60.png`：眉题在左，序号在右，标题与副文在安全区内，字幕带空着。

## 5. 运动

这一幕只有标题的 `lock-settle`，然后 `hold-read`。约第 18 帧到位，合成到第 150 帧，停稳后长于 45 帧。

## 6. 截帧

| 帧 | 文件 | sha256 | 关系 |
| --- | --- | --- | --- |
| 0 | `docs/gates/frames/title-lock-f0.png` | `dfcff64f811228f7e3f1f6e1295f45007ee52ab55887f1a9adcd7bad741f231d` | 与第 60 帧不同 |
| 60 | `docs/gates/frames/title-lock-f60.png` | `82d5667957b826a4442cb030df61774c6d6ce89e63e11fb3cc3fc8891f649a37` | 停稳 |
| 130 | `docs/gates/frames/title-lock-f130.png` | `82d5667957b826a4442cb030df61774c6d6ce89e63e11fb3cc3fc8891f649a37` | 与第 60 帧相同 |

## 7. 入库

通过，进入 `src/templates/title-lock/`。`npm run demo` 渲染的就是这条。
