# SafeFrame

- 日期：2026-12-02（Asia/Shanghai）
- 结果：通过
- 同日编辑层级复验：网格改到安全区的真实边缘，字幕带单独成条。色板仍是夜门。

## 1. 选类型

安全区组件。管标题、正文和字幕带的边界，不是一条成片模版。

## 2. 去识别

没有源站提示词、预览图、品牌或栏头。预览文案是自撰的「先锁边界」。引导线只在 `showGuides` 时出现，成片模版默认关闭。

## 3. 自撰实现

`src/components/SafeFrame.tsx`。1920×1080 上左右各 128、上 96、下 144。下缘是字幕带。字体在进帧前确认已加载 Noto Sans SC，加载失败则取消渲染。

## 4. 审美

设计计划见 `docs/taste.md`。夜场底，锁黄只落在「边界」。眉题是拉开字距的 `SAFE AREA`，序号 `01` 是静字。引导框贴着安全区边缘，正文栏在上缘有一记刻度，字幕带在框下。看过 `docs/gates/frames/SafeFrame-f30.png`：字在框内，字幕带不和主信息叠。

## 5. 运动

组件本身不运动，对应 `static-camera`。第 0 帧与第 30 帧哈希相同。

## 6. 截帧

Linux，Remotion 4.0.548 自带 Chrome Headless Shell 158.0.8127.2，`gl=angle`。

| 帧 | 文件 | sha256 |
| --- | --- | --- |
| 0 | `docs/gates/frames/SafeFrame-f0.png` | `e11be730f11ccfe666c66e8db7300f99cb503e3c4f6efba6971e6bdcd898a29a` |
| 30 | `docs/gates/frames/SafeFrame-f30.png` | `e11be730f11ccfe666c66e8db7300f99cb503e3c4f6efba6971e6bdcd898a29a` |

两帧相同。画面 1920×1080。

## 7. 入库

通过，进入 `src/components/SafeFrame.tsx`。
