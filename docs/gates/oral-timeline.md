# oral-timeline

- 日期：2026-12-02（Asia/Shanghai）
- 结果：通过

## 1. 选类型

口播时间线的硬切成片。画面挂在 `cards`，字幕挂在 `captions`。人声轨留着，这一条不挂文件。

## 2. 去识别

两条画面是自撰的：「先切后读」，然后「三步成片」。字幕写「人声未挂，这行只占底带」，避免把空轨说成已经出口播成片。没有人声音频，没有音乐，没有外部画面素材。

## 3. 自撰实现

`src/templates/oral-timeline/OralTimeline.tsx`。默认时间线 240 帧，1920×1080，30 帧每秒，`mode` 必须是 `hard-cut`。前 90 帧是 `title-lock`，第 90 帧硬切到 `method-cards`。`CaptionLayer` 从第 90 帧起画在下缘 144 像素里。

`voice` 和 `music` 只有在 clip 的 `props.attachMedia` 为 true、并且 `src` 指向用户自己的文件时才挂上 Remotion `Audio`。本库不附带这种文件。`picture` 轨在这一周的成片里必须为空，避免看起来像已经导入了素材。

空时间线 `oral-timeline.empty.json` 仍然合法，它表示还没有素材。可跑示例是 `oral-timeline.json`。`npm run cut` 用这份 JSON 做 props。

夹具：`oral-long-take.json`、`oral-picture.json`、`oral-gap.json` 不能通过口播成片 schema。前两份以及有空隙的卡片仍能通过更宽的时间线契约。`long-take` 留给 `space-onelongtake`，不进这条硬切。

## 4. 审美

设计计划在 `docs/taste-week2.md`。两幕各自只把锁黄用在标题里的一个词上：先是「先切」，后是「成片」。序号是静字。看过 `docs/gates/frames/oral-timeline-f45.png` 的底带是空的；`oral-timeline-f200.png` 的字幕在刻线下面。

测过第 200 帧：字幕墨迹在 x 128–413、y 997–1021，落在下缘 144 像素（y 936 起）之内。第 45 帧的同一条带没有墨迹。

## 5. 运动

硬切，不混长镜头。

- 第一幕只有标题 `lock-settle`。第 45 帧和第 89 帧相同，说明停稳之后才切。
- 第 89 帧仍是第一幕，第 90 帧已是第二幕，字幕同时出现。相邻两帧不同，中间没有叠化。
- 第二幕只有自己的标题 `lock-settle`。三张卡从这一幕开始就在。第 135 帧和第 200 帧相同。
- 字幕层自己不动。

人声没有挂上。不要把这条说成字幕已经锁进人声。

## 6. 截帧

Linux，Remotion 4.0.548 自带 Chrome Headless Shell 158.0.8127.2，`gl=angle`。

| 帧 | 文件 | sha256 | 关系 |
| --- | --- | --- | --- |
| 0 | `docs/gates/frames/oral-timeline-f0.png` | `3873325b0d8f0da3678f8b49db1220acf51c1c6439f75952384f50e9132c0ea3` | 与第 45 帧不同 |
| 45 | `docs/gates/frames/oral-timeline-f45.png` | `1c9c4ddd47b4b12a1e0070b8dfcca6c57fda0f9952d6f979042226f9ab537afa` | 第一幕已停，底带空 |
| 89 | `docs/gates/frames/oral-timeline-f89.png` | `1c9c4ddd47b4b12a1e0070b8dfcca6c57fda0f9952d6f979042226f9ab537afa` | 切点前，与第 45 帧相同 |
| 90 | `docs/gates/frames/oral-timeline-f90.png` | `0eee5f5c9370b1c11278fcb9da6f0ea779a1a66409e10768f19f5dd4ece8feba` | 硬切，标题仍在滑动 |
| 135 | `docs/gates/frames/oral-timeline-f135.png` | `22f6fb75f10d00585c383dbe349b5605e5069e9b99e6a8b8f5e63d5eb68e79bb` | 第二幕已停 |
| 200 | `docs/gates/frames/oral-timeline-f200.png` | `22f6fb75f10d00585c383dbe349b5605e5069e9b99e6a8b8f5e63d5eb68e79bb` | 与第 135 帧相同 |

## 7. 入库

通过，进入 `src/templates/oral-timeline/`。`npm run cut` 渲染的就是这条。DeepSeek Harness、WorkBuddy、豆包上的出片仍是未实测。
