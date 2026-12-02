# 模版登记

只选下面状态为「通过」的 id。没有门禁记录的，不能用，也不能临时在对话里新造一个放进 `src/`。

| id | 状态 | 门禁 | 入口 |
| --- | --- | --- | --- |
| `SafeFrame` | 通过 | `docs/gates/SafeFrame.md` | 组件 `src/components/SafeFrame.tsx`，预览合成 `SafeFrame` |
| `TypeLockup` | 通过 | `docs/gates/TypeLockup.md` | 组件 `src/components/TypeLockup.tsx`，合成 `TypeLockup` |
| `ChapterBumper` | 通过 | `docs/gates/ChapterBumper.md` | 组件 `src/components/ChapterBumper.tsx`，合成 `ChapterBumper`。序号安静，标题英雄级 |
| `title-lock` | 通过 | `docs/gates/title-lock.md` | `src/templates/title-lock/TitleLock.tsx` |
| `landscape-lesson` | 通过 | `docs/gates/landscape-lesson.md` | `src/templates/landscape-lesson/LandscapeLesson.tsx` |
| `portrait-explain` | 通过 | `docs/gates/portrait-explain.md` | `src/templates/portrait-explain/PortraitExplain.tsx`。1080×1920 |
| `method-cards` | 通过 | `docs/gates/method-cards.md` | `src/templates/method-cards/MethodCards.tsx` |
| `data-compare` | 通过 | `docs/gates/data-compare.md` | `src/templates/data-compare/DataCompare.tsx` |
| `HookQuestionLockup` | 通过 | `docs/gates/HookQuestionLockup.md` | `src/components/HookQuestionLockup.tsx`，合成 `HookQuestionLockup` |
| `CaptionLayer` | 通过 | `docs/gates/CaptionLayer.md` | `src/components/CaptionLayer.tsx`。一行字，下缘 144 像素 |
| `oral-timeline` | 通过 | `docs/gates/oral-timeline.md` | `src/templates/oral-timeline/OralTimeline.tsx`。命令 `npm run cut` |
| `space-onelongtake` | 通过 | `docs/gates/space-onelongtake.md` | `src/templates/space-onelongtake/SpaceOnelongtake.tsx`。命令 `npm run demo:onelongtake`。一镜，不进硬切时间线 |

还没做，不要选：`promo-sequence`（v1.1）。

`oral-timeline` 的空示例仍然合法。可跑的硬切示例是 `assets/examples/oral-timeline.json`。人声要等用户自己的文件，并且把 clip 的 `props.attachMedia` 设为 true 才挂上。不要把空轨说成已经烧录完成。

`space-onelongtake` 的示例是 `assets/examples/space-onelongtake.json`。它不是 `oral-timeline` 的一张卡片。硬切合成里不要调用它。
