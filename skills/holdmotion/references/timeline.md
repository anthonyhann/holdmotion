# 口播时间线

字段从第 1 周就定了。空示例仍是 `assets/examples/oral-timeline.empty.json`，它表示还没有素材。可跑的硬切示例是 `assets/examples/oral-timeline.json`，命令是仓库根目录的 `npm run cut`。

不要把空时间线，或没有挂人声的硬切，说成已经出口播成片。字幕可以画在底带里，但没有和人声对齐。本库不附带人声文件。

## 顶层

| 字段 | 类型 | 含义 |
| --- | --- | --- |
| `version` | `1` | 字段版本。现在只有 1 |
| `fps` | number | 与合成一致，默认 30 |
| `width` | int | 默认 1920 |
| `height` | int | 默认 1080 |
| `mode` | `hard-cut` 或 `long-take` | 一条成片只用一种。`oral-timeline` 只接受 `hard-cut`。`long-take` 用单独的 `space-onelongtake`，不要写进这条硬切 |
| `tracks` | object | 五条轨，见下 |

## 轨

`voice`、`picture`、`cards`、`captions`、`music`。每条都是 clip 数组。人声仍是以后口播的主时钟。这一周的成片没有人声，画面不反过来逼字幕去对齐一个不存在的文件。

## clip

| 字段 | 类型 | 含义 |
| --- | --- | --- |
| `src` | string | 用户自己的文件，或本库的逻辑 id。`template:` 和 `inline:` 开头的不是媒体文件 |
| `from` | int | 在成片时间线上的起始帧，从 0 起 |
| `durationInFrames` | int | 在成片上占多少帧 |
| `trimBefore` | int | 从源文件开头跳过多少帧 |
| `playbackRate` | number | 默认 1 |
| `track` | 轨名 | 必须等于它所在的那条轨 |
| `templateId` | string，可选 | `cards` 上要挂的模版 id。成片接受 `title-lock`、`landscape-lesson`、`method-cards`、`data-compare`、`HookQuestionLockup`。字幕轨如果写了，只能是 `CaptionLayer`。`promo-sequence`、`intro-open`、`ui-feature-walk`、`page-scroll`、`scroll-camera`、`TypewriterLine`、`MaskReveal`、`MotionPresets`、`AmbientLoop`、`CountUp`、`PlanarCamera`、`IconStagger`、`DeviceFrame` 和 `RingPercent` 不是这张硬切上的卡片。`TypewriterLine`、`MaskReveal`、`MotionPresets`、`AmbientLoop`、`CountUp`、`PlanarCamera`、`IconStagger`、`DeviceFrame` 和 `RingPercent` 也不是成片模版 |
| `props` | object，可选 | 交给该模版的 props。人声或音乐要真正挂上时，另加 `attachMedia: true` |

`clip.track` 和数组对不上时，schema 失败。示例：`assets/examples/fixtures/clip-wrong-track.json`。

`oral-timeline` 这一周还多几条限制：必须是 1920×1080、30 帧每秒、`hard-cut`；卡片从第 0 帧起首尾相接，中间不留空黑场；`picture` 必须是空的；模板卡片的 `playbackRate` 必须是 1。不满足的例子在 `fixtures/oral-long-take.json`、`fixtures/oral-picture.json`、`fixtures/oral-gap.json`。

空时间线仍然合法。人声和音乐默认不播放。只有 `props.attachMedia` 为 true，且 `src` 指向用户自己的文件时，才会交给 Remotion 的音频组件。仓库里没有这样的文件，也不要编一个出来。字幕文本放在 `captions` clip 的 `props.text`，由 `CaptionLayer` 画在下缘 144 像素里。这还不是把字幕锁进人声。
