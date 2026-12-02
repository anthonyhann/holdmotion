# SafeFrame

- 日期：2026-12-02（Asia/Shanghai）
- 结果：通过

## 1. 选类型

安全区组件。管标题、正文和字幕带的边界，不是一条成片模版。

## 2. 去识别

没有源站提示词、预览图、品牌或栏头。预览文案是自撰的「先留白」。引导线只在 `showGuides` 时出现，成片模版默认关闭。

## 3. 自撰实现

`src/components/SafeFrame.tsx`。1920×1080 上左右各 128、上 96、下 144。下缘是字幕带。字体在进帧前确认已加载 Noto Sans SC，加载失败则取消渲染。

## 4. 审美

设计计划见 `docs/taste.md`。夜场底，锁黄只落在「留白」两个字上。引导框用刻线，旁注用静字。没有卡片、渐变或第二处强调。看过 `docs/gates/frames/SafeFrame-f30.png`：字在框内，字幕带在框下，两者不叠。

## 5. 运动

组件本身不运动，对应 `static-camera`。第 0 帧与第 30 帧哈希相同。

## 6. 截帧

Linux，Remotion 4.0.548 自带 Chrome Headless Shell 158.0.8127.2，`gl=angle`。

| 帧 | 文件 | sha256 |
| --- | --- | --- |
| 0 | `docs/gates/frames/SafeFrame-f0.png` | `31f18a81d9d17e9fb796e82bb75475d9449a337f418b58ac181b434a999c510f` |
| 30 | `docs/gates/frames/SafeFrame-f30.png` | `31f18a81d9d17e9fb796e82bb75475d9449a337f418b58ac181b434a999c510f` |

两帧相同。画面 1920×1080。

## 7. 入库

通过，进入 `src/components/SafeFrame.tsx`。
