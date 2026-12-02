# 验收

在仓库根目录：

```bash
npm run validate
npm run still
npm run accept
```

`validate` 检查示例 JSON、失败夹具、以及画面文案里没有纸色色值和生成声明。

`still` 用 Remotion 4.0.548 把约定帧渲成 PNG，写到 `docs/gates/frames/`，并把 sha256 写到 `docs/gates/hashes.json`。浏览器 OpenGL 用 `angle`。

`accept` 再渲一遍到 `out/accept/`，和已提交的哈希对比，并检查运动关系：该停的帧必须相同，该动或该切的帧必须不同。

约定帧：

| 合成 | 帧 | 期望 |
| --- | --- | --- |
| `SafeFrame` | 0 与 30 | 相同。安全框本身不动 |
| `TypeLockup` | 0 与 45 | 不同。标题在锁 |
| `TypeLockup` | 45 与 100 | 相同。已经停住 |
| `ChapterBumper` | 0 与 45 | 不同 |
| `ChapterBumper` | 45 与 80 | 相同 |
| `title-lock` | 0 与 60 | 不同 |
| `title-lock` | 60 与 130 | 相同 |
| `landscape-lesson` | 0 与 45 | 不同。过门在锁 |
| `landscape-lesson` | 45 与 75 | 不同。硬切到正文 |
| `landscape-lesson` | 74 与 75 | 不同。切点相邻两帧 |
| `landscape-lesson` | 75 与 120 | 不同。正文标题在锁 |
| `landscape-lesson` | 120 与 210 | 相同。正文已停住 |
| `portrait-explain` | 0 与 45 | 不同。过门在锁 |
| `portrait-explain` | 45 与 74 | 相同。过门已停 |
| `portrait-explain` | 74 与 75 | 不同。切点相邻两帧 |
| `portrait-explain` | 75 与 120 | 不同。正文标题在锁 |
| `portrait-explain` | 120 与 210 | 相同。正文已停住 |
| `method-cards` | 0 与 45 | 不同 |
| `method-cards` | 45 与 120 | 相同 |
| `data-compare` | 0 与 45 | 不同 |
| `data-compare` | 45 与 120 | 相同 |
| `HookQuestionLockup` | 0 与 45 | 不同 |
| `HookQuestionLockup` | 45 与 100 | 相同 |
| `CaptionLayer` | 0 与 30 | 相同。字幕层不动 |
| `oral-timeline` | 0 与 45 | 不同。第一幕在锁 |
| `oral-timeline` | 45 与 89 | 相同。第一幕已停 |
| `oral-timeline` | 89 与 90 | 不同。硬切 |
| `oral-timeline` | 90 与 135 | 不同。第二幕标题在锁 |
| `oral-timeline` | 135 与 200 | 相同。第二幕已停 |

`portrait-explain` 的画面是 1080×1920。其余仍是 1920×1080。

单帧也可以：

```bash
npx remotion still src/index.ts title-lock out/title-lock.png --frame=60 --gl=angle
```

预览：

```bash
npx remotion studio
```

失败时留下命令输出和 PNG。不要改用另一个合成蒙混。哈希变了，就说明像素变了，先看是改了设计还是字体没加载。
