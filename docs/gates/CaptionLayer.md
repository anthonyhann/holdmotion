# CaptionLayer

- 日期：2026-12-02（Asia/Shanghai）
- 结果：通过

## 1. 选类型

字幕层。一行字，放在 `SafeFrame` 下缘 144 像素里。它不是第二条主标题，也还没有锁进人声。

## 2. 去识别

预览句是自撰的「这行落在下缘字幕带」。没有字幕条皮肤，没有卡拉 OK，没有「由模型生成」的声明。

## 3. 自撰实现

`src/components/CaptionLayer.tsx`。合成 `CaptionLayer` 在主信息下面叠这一行，用来证明位置。文字左缘对齐正文栏，垂直居中在下缘 144 像素内。空字符串的夹具 `fixtures/caption-empty.json` 不能通过 schema。

示例：`skills/holdmotion/assets/examples/caption-layer.json`。

## 4. 审美

夜门。这一层自己不用锁黄。预览标题的锁黄只在「在下」，用来说明主信息仍在框内。看过 `docs/gates/frames/CaptionLayer-f30.png`：标题在上，字幕在下，中间是留白。

测过这一帧的非底色像素：字幕墨迹在 x 128–361、y 997–1021。画幅高 1080，下缘 144 像素从 y 936 开始。字幕整行都在这条带里。

## 5. 运动

字幕层静止，对应不再加一次主运动。第 0 帧与第 30 帧哈希相同。

## 6. 截帧

Linux，Remotion 4.0.548 自带 Chrome Headless Shell 158.0.8127.2，`gl=angle`。

| 帧 | 文件 | sha256 | 关系 |
| --- | --- | --- | --- |
| 0 | `docs/gates/frames/CaptionLayer-f0.png` | `1ad9418a5cd1ec6b74f83be18a099403820e8e001bf99e2a57579e1f1b053330` | 静止 |
| 30 | `docs/gates/frames/CaptionLayer-f30.png` | `1ad9418a5cd1ec6b74f83be18a099403820e8e001bf99e2a57579e1f1b053330` | 与第 0 帧相同 |

## 7. 入库

通过，进入 `src/components/CaptionLayer.tsx`。`npm run demo:caption` 渲染的就是这条预览。口播成片里的用法见 `oral-timeline`。
