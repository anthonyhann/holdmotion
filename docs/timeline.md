# 口播时间线

字段的完整说明在技能模块 `skills/holdmotion/references/timeline.md`。空示例仍是 `skills/holdmotion/assets/examples/oral-timeline.empty.json`。可跑的硬切示例是 `skills/holdmotion/assets/examples/oral-timeline.json`。

五条轨还是 `voice`、`picture`、`cards`、`captions`、`music`。`oral-timeline` 只做 `hard-cut`。`long-take` 的模版是单独的 `space-onelongtake`，不要塞进这条硬切。`promo-sequence` 也不是这张时间线上的卡片。它自己按节拍推进，不进硬切，也不进一镜。`intro-open` 同样不是这张时间线上的卡片。它是片头，不进硬切，也不进一镜，也不代替 `ChapterBumper`。`ui-feature-walk` 也不是这张时间线上的卡片。它是界面走查，不进硬切，也不进一镜。`TypewriterLine` 也不是这张时间线上的卡片。它是 `TypeLockup` 的一种进入，不是成片模版，也不要放进一镜。`MaskReveal` 也不是这张时间线上的卡片。它是遮罩显现，不是成片模版，也不要放进一镜。`MotionPresets` 也不是这张时间线上的卡片。它是预备、跟随和过冲的时序预设，不是成片模版，也不要放进一镜。`AmbientLoop` 也不是这张时间线上的卡片。它是一块淡的循环背景，不是成片模版，也不要放进一镜。

`npm run cut` 渲染这份硬切：画面在 `cards`，字幕在 `captions`，用 `CaptionLayer` 画在下缘 144 像素里。`voice` 和 `music` 留空。只有 clip 把 `props.attachMedia` 设为 true，并且 `src` 指向用户自己的文件时，才会挂上音频。本库不附带人声。空时间线仍然合法，它表示还没有素材。

不要把这条硬切说成字幕已经锁进人声。
