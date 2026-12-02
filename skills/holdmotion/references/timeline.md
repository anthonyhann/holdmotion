# 口播时间线

第 1 周定义字段，并给出空示例 `assets/examples/oral-timeline.empty.json`。不渲染人声，不烧录字幕。不要把空时间线说成已经出口播成片。

动画模版以后可以挂到 `cards` 轨上。第 1 周还没有把时间线编成合成的命令。

## 顶层

| 字段 | 类型 | 含义 |
| --- | --- | --- |
| `version` | `1` | 字段版本。现在只有 1 |
| `fps` | number | 与合成一致，默认 30 |
| `width` | int | 默认 1920 |
| `height` | int | 默认 1080 |
| `mode` | `hard-cut` 或 `long-take` | 一条成片只用一种。`long-take` 先占位，第 1 周没有对应模版 |
| `tracks` | object | 五条轨，见下 |

## 轨

`voice`、`picture`、`cards`、`captions`、`music`。每条都是 clip 数组。人声是口播的主时钟：画面和字幕以后对齐 `voice`，而不是反过来。

## clip

| 字段 | 类型 | 含义 |
| --- | --- | --- |
| `src` | string | 用户自己的文件路径或地址。本库不附带素材 |
| `from` | int | 在成片时间线上的起始帧，从 0 起 |
| `durationInFrames` | int | 在成片上占多少帧 |
| `trimBefore` | int | 从源文件开头跳过多少帧 |
| `playbackRate` | number | 默认 1 |
| `track` | 轨名 | 必须等于它所在的那条轨 |
| `templateId` | string，可选 | `cards` 上要挂的模版 id，例如 `landscape-lesson` |
| `props` | object，可选 | 交给该模版的 props |

`clip.track` 和数组对不上时，schema 失败。示例：`assets/examples/fixtures/clip-wrong-track.json`。

空时间线是合法的。它表示还没有人声、画面和字幕。下一步才是把用户自己的音频和字幕填进来，那一步不在第 1 周。
