# 模版登记

只选下面状态为「通过」的 id。没有门禁记录的，不能用，也不能临时在对话里新造一个放进 `src/`。

| id | 状态 | 门禁 | 入口 |
| --- | --- | --- | --- |
| `SafeFrame` | 通过 | `docs/gates/SafeFrame.md` | 组件 `src/components/SafeFrame.tsx`，预览合成 `SafeFrame` |
| `TypeLockup` | 通过 | `docs/gates/TypeLockup.md` | 组件 `src/components/TypeLockup.tsx`，合成 `TypeLockup` |
| `ChapterBumper` | 通过 | `docs/gates/ChapterBumper.md` | 组件 `src/components/ChapterBumper.tsx`，合成 `ChapterBumper`。序号安静，标题英雄级 |
| `title-lock` | 通过 | `docs/gates/title-lock.md` | `src/templates/title-lock/TitleLock.tsx` |
| `landscape-lesson` | 通过 | `docs/gates/landscape-lesson.md` | `src/templates/landscape-lesson/LandscapeLesson.tsx` |

第 1 周没有这些 id，不要选，也不要开始做：`portrait-explain`、`method-cards`、`data-compare`、`HookQuestionLockup`、`CaptionLayer`、`oral-timeline`、`space-onelongtake`。

`oral-timeline` 的字段说明和空示例已经在，合成和 `cut` 命令还没有。
