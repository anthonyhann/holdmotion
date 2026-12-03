# 验收

在仓库根目录：

```bash
npm run validate
npm run still
npm run accept
```

`validate` 检查示例 JSON、失败夹具、以及画面文案里没有纸色色值和生成声明。

`still` 用 Remotion 4.0.548 把约定帧渲成 PNG，写到 `docs/gates/frames/`，并把 sha256 写到 `docs/gates/hashes.json`。浏览器 OpenGL 用 `angle`。

`accept` 再渲一遍到 `out/accept/`。二维帧和已提交的哈希对比，并检查运动关系：该停的帧必须相同，该动或该切的帧必须不同。`space-onelongtake` 不进哈希文件。它用 RGB 平均绝对差，阈值在 `docs/gates/space-onelongtake.md`。同帧再渲对上已提交的 PNG 时，差必须不超过 `referenceMax` 1.5。停稳帧彼此不超过 `sameMax` 0.2。相邻帧不超过 `continuousMax` 1。拉开的帧不低于 `movedMin` 1.5。单位是每个 RGB 通道 0 到 255。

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
| `promo-sequence` | 0 与 30 | 不同。第一条已经锁进槽 |
| `promo-sequence` | 30 与 60 | 不同。第二条入场 |
| `promo-sequence` | 60 与 90 | 不同。第三条入场 |
| `promo-sequence` | 90 与 150 | 相同。已经停住 |
| `promo-sequence` 发布节拍 | 0 与 30、30 与 60、60 与 90 | 不同。节拍依次推进 |
| `promo-sequence` 发布节拍 | 90 与 150 | 相同。已经停住 |
| 功能点与发布节拍 | 0 与 0，90 与 90 | 不同。两条节奏不是同一张画 |
| `intro-open` | 0 与 36 | 不同。冷开场结束，标题才出现 |
| `intro-open` | 36 与 81 | 不同。标题还在锁 |
| `intro-open` | 81 与 150 | 相同。已经停住 |
| `intro-open` 短 ident | 0 与 36、36 与 81 | 不同。门先在，标题后锁 |
| `intro-open` 短 ident | 81 与 150 | 相同。已经停住 |
| 冷开场与短 ident | 0 与 0，81 与 81 | 不同。短 ident 多一个门，句子也不同 |
| `ui-feature-walk` | 0 与 30 | 不同。浮层已经打开，第一条锁进层里 |
| `ui-feature-walk` | 30 与 60、60 与 90 | 不同。后面的句子入场 |
| `ui-feature-walk` | 90 与 150 | 相同。已经停住 |
| `ui-feature-walk` 分段 | 0 与 30、30 与 60、60 与 90 | 不同。选中段在换 |
| `ui-feature-walk` 分段 | 90 与 150 | 相同。已经停住 |
| `ui-feature-walk` 步骤 | 0 与 30、30 与 60、60 与 90 | 不同。指示线在加长 |
| `ui-feature-walk` 步骤 | 90 与 150 | 相同。已经停住 |
| 浮层、分段、步骤 | 0 与 0，90 与 90 | 不同。三条走查不是同一张画 |
| `TypewriterLine` | 0 与 18 | 不同。标题写完，题解还没开始 |
| `TypewriterLine` | 18 与 48 | 不同。题解开始 |
| `TypewriterLine` | 48 与 84 | 不同。题解写完 |
| `TypewriterLine` | 84 与 150 | 相同。已经停住 |
| `TypewriterLine` 乱码 | 0 与 24、24 与 54、54 与 96 | 不同。占位字形落到正字，然后题解往下 |
| `TypewriterLine` 乱码 | 96 与 150 | 相同。已经停住 |
| 打字机与乱码 | 0 与 0，84 与 96，150 与 150 | 不同。两种进入不是同一张画 |
| `MaskReveal` | 0 与 8 | 不同。矩形窗揭开左边，一行字还被切开 |
| `MaskReveal` | 8 与 48 | 不同。窗已经打开 |
| `MaskReveal` | 48 与 150 | 相同。已经停住 |
| `MaskReveal` 图形 | 0 与 8、8 与 48 | 不同。圆从中心张开，然后打开 |
| `MaskReveal` 图形 | 48 与 150 | 相同。已经停住 |
| 遮罩与图形 | 0 与 0，48 与 48，150 与 150 | 不同。两种擦除不是同一张画 |
| `MotionPresets` | 0 与 12 | 不同。竖条让到起点左边 |
| `MotionPresets` | 12 与 54 | 不同。竖条已经停在终点 |
| `MotionPresets` | 54 与 150 | 相同。已经停住 |
| `MotionPresets` 跟随 | 0 与 36、36 与 54 | 不同。高竖条先停，矮竖条随后停 |
| `MotionPresets` 跟随 | 54 与 150 | 相同。已经停住 |
| `MotionPresets` 过冲 | 0 与 36、36 与 54 | 不同。竖条先越过终点，再回到终点 |
| `MotionPresets` 过冲 | 54 与 150 | 相同。已经停住 |
| 预备、跟随、过冲 | 0 与 0，54 与 54，150 与 150 | 不同。三种时序不是同一张画 |
| `AmbientLoop` | 0 与 30 | 不同。相位 0 和相位 1/3 |
| `AmbientLoop` | 30 与 60 | 不同。相位 1/3 和相位 2/3 |
| `AmbientLoop` | 60 与 90 | 不同。相位 2/3 回到相位 0，中间不是同一张画 |
| `AmbientLoop` | 0 与 60，0 与 150，30 与 150 | 不同。不同相位不是停稳 |
| `AmbientLoop` | 0 与 90 | 相同。周期接头，相位 0 |
| `AmbientLoop` | 30 与 120 | 相同。下一周期的相位 1/3 |
| `AmbientLoop` | 60 与 150 | 相同。下一周期的相位 2/3 |
| `diagram-explain` | 0 与 30 | 不同。第一步已经锁进框 |
| `diagram-explain` | 30 与 60、60 与 90 | 不同。后面的步骤和连线入场 |
| `diagram-explain` | 90 与 150 | 相同。已经停住 |
| `diagram-explain` 矩阵 | 0 与 30、30 与 60、60 与 90、90 与 120 | 不同。四格按阅读顺序锁进 |
| `diagram-explain` 矩阵 | 120 与 150 | 相同。已经停住 |
| `diagram-explain` 维恩 | 0 与 8 | 不同。重叠处开始揭开 |
| `diagram-explain` 维恩 | 8 与 48 | 不同。重叠处已经揭开 |
| `diagram-explain` 维恩 | 48 与 150 | 相同。已经停住 |
| 流程、矩阵、维恩 | 0 与 0，150 与 150 | 不同。三张图不是同一张画 |
| `CountUp` | 0 与 12 | 不同。整数已经离开起点 |
| `CountUp` | 12 与 48 | 不同。整数已经计到终点 |
| `CountUp` | 48 与 150 | 相同。已经停住 |
| `PlanarCamera` | 0 与 12 | 不同。平面已经离开右下 |
| `PlanarCamera` | 12 与 48 | 不同。平面已经收到栏的起点，并略微推进 |
| `PlanarCamera` | 48 与 150 | 相同。已经停住 |
| `IconStagger` | 0 与 24 | 不同。第一枚已经离开空槽 |
| `IconStagger` | 24 与 30 | 不同。第一枚已经收到原大，另外两枚仍是空槽 |
| `IconStagger` | 30 与 60 | 不同。第二枚已经弹出 |
| `IconStagger` | 60 与 90 | 不同。第三枚已经弹出 |
| `IconStagger` | 90 与 150 | 相同。已经停住 |
| `page-scroll` | 0 与 24 | 不同。第一句已经从窗底露出 |
| `page-scroll` | 24 与 30 | 不同。第一句已经整句进窗，另外两句仍在窗外 |
| `page-scroll` | 30 与 60 | 不同。第二句已经进窗 |
| `page-scroll` | 60 与 90 | 不同。第三句已经进窗 |
| `page-scroll` | 90 与 150 | 相同。已经停住 |
| `scroll-camera` | 0 与 24 | 不同。第一站已经从右侧进入，还没有占满画幅 |
| `scroll-camera` | 24 与 30 | 不同。第一站已经占满画幅，另外两站仍在画外 |
| `scroll-camera` | 30 与 60 | 不同。第二站已经占满画幅，第一站已经离开 |
| `scroll-camera` | 60 与 90 | 不同。第三站已经占满画幅 |
| `scroll-camera` | 90 与 150 | 相同。已经停住 |
| `DeviceFrame` | 0 与 24 | 不同。屏里的浮层正在打开，框没有动 |
| `DeviceFrame` | 24 与 30 | 不同。浮层已经打开，第一条已经锁进 |
| `DeviceFrame` | 30 与 60 | 不同。第二条已经锁进 |
| `DeviceFrame` | 60 与 90 | 不同。第三条已经锁进 |
| `DeviceFrame` | 90 与 150 | 相同。已经停住 |
| `RingPercent` | 0 与 12 | 不同。弧已经离开空轨，读数是 35 |
| `RingPercent` | 12 与 48 | 不同。弧已经填到终点 60 |
| `RingPercent` | 48 与 150 | 相同。已经停住 |
| `CalendarGrid` | 0 与 24 | 不同。2 日正在落到格子里，3 日仍是空格 |
| `CalendarGrid` | 24 与 30 | 不同。2 日已经停住，3 日仍是空格 |
| `CalendarGrid` | 30 与 60 | 不同。3 日已经落到格子里 |
| `CalendarGrid` | 60 与 150 | 相同。已经停住 |
| `FormulaStack` | 0 与 24 | 不同。上缘写成 84，合计是 84，下缘仍空着 |
| `FormulaStack` | 24 与 30 | 不同。上缘已经停在 96，下缘仍空着 |
| `FormulaStack` | 30 与 60 | 不同。下缘已经写成 144，合计是 240 |
| `FormulaStack` | 60 与 150 | 相同。已经停住 |

`portrait-explain` 的画面是 1080×1920。其余仍是 1920×1080。`promo-sequence`、`intro-open`、`ui-feature-walk`、`TypewriterLine`、`MaskReveal`、`MotionPresets`、`AmbientLoop`、`diagram-explain`、`CountUp`、`PlanarCamera`、`IconStagger`、`page-scroll`、`scroll-camera`、`DeviceFrame`、`RingPercent`、`CalendarGrid` 和 `FormulaStack` 的帧都是 1920×1080，哈希只追加，不改第 1、2 周已有的值，也不改前面已经追加的哈希。一镜的像素差阈值也不改。`AmbientLoop` 按周期相位取帧。同一相位跨周期必须相同。不同相位必须不同，不能写成停稳。`CountUp` 在第 48 帧停住，第 48 帧和第 150 帧必须相同。`PlanarCamera` 在第 48 帧停住，第 48 帧和第 150 帧必须相同。`IconStagger` 在第 90 帧停住，第 90 帧和第 150 帧必须相同。`page-scroll` 在第 90 帧停住，第 90 帧和第 150 帧必须相同。`scroll-camera` 在第 90 帧停住，第 90 帧和第 150 帧必须相同。`DeviceFrame` 在第 90 帧停住，第 90 帧和第 150 帧必须相同。框本身从第 0 帧起就不再动。`RingPercent` 在第 48 帧停住，第 48 帧和第 150 帧必须相同。底轨从第 0 帧起就在，银弧填到终点后不再变。`CalendarGrid` 在第 60 帧停住，第 60 帧和第 150 帧必须相同。格子从第 0 帧起就在，日子落到格子里后不再变。`FormulaStack` 在第 60 帧停住，第 60 帧和第 150 帧必须相同。行名和横线从第 0 帧起就在，合计写成全和后不再变。

`space-onelongtake` 另截这些帧，都是 1920×1080：

| 帧 | 期望 |
| --- | --- |
| 0 与 10 | 不同。预示已经让开 |
| 10 与 11 | 连续。差必须低于 `continuousMax`，不能像硬切 |
| 0 与 100 | 不同。已经走近 |
| 100 与 200 | 不同。已经穿过 |
| 200 与 230 | 相同，落在 `sameMax` 里。已经停稳 |

单帧也可以：

```bash
npx remotion still src/index.ts title-lock out/title-lock.png --frame=60 --gl=angle
```

预览：

```bash
npx remotion studio
```

失败时留下命令输出和 PNG。不要改用另一个合成蒙混。哈希变了，就说明像素变了，先看是改了设计还是字体没加载。
