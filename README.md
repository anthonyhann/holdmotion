# 持镜 holdmotion

这是一套开源的 Remotion 出片库，不是官方 Remotion 技能包的替代品，也不是 Vibe Motion 组织的产品。

只安装这一个 `holdmotion` 技能，就可以在本仓库里剪辑出 **Remotion 动效视频**，或者 **口播动效视频**。两种都算合格产出，不要求一次交出两段成片。

- 动效：`title-lock`，以及第 2 周的 `method-cards`、`data-compare`、`HookQuestionLockup`
- 口播画面：`landscape-lesson`，或竖屏的 `portrait-explain`
- 口播硬切：`oral-timeline`（`npm run cut`）。字幕用 `CaptionLayer` 放在下缘 144 像素

人声文件不是本库附带的。字幕可以出现在底带里，但还没有锁进人声。见 `docs/timeline.md`。

一镜用 `space-onelongtake`：相机连续，不切。它不是硬切课的默认，也不要和硬切放进同一个合成。

宣传节奏用 `promo-sequence`：功能点依次出场，或发布节拍依次推进。它是二维，不讲某一个品牌的故事，也不要和一镜放进同一个合成。

片头用 `intro-open`：冷开场到标题锁定，或短 ident。它是二维，不是 `ChapterBumper` 那种课中过门，也不讲某一个品牌的故事，也不要和一镜放进同一个合成。它是另选路径。

界面走查用 `ui-feature-walk`：浮层打开、分段切换，或步骤指示。它是二维通用界面层，不复刻某一个产品的界面，也不讲某一个品牌的故事，也不要和一镜放进同一个合成。它是另选路径。

示意图解用 `diagram-explain`：流程、矩阵，或维恩。它讲清一个关系，不重做 `data-compare` 的两列数字对照，也不讲某一个品牌的故事，也不要和一镜放进同一个合成。它是另选路径。没有出处的数字不上这张图。

页面滚动用 `page-scroll`：固定窗里一页单向滚过，三句要点依次进窗，然后停住。它是二维，不是口播课，不是一镜，也不是长卷相机，也不讲某一个品牌的故事，也不要和一镜或硬切放进同一个合成。它是另选路径。

长卷相机用 `scroll-camera`：相机沿一条长卷只往一个方向走到三站，然后停住。它是二维，不是固定窗里的页面滚动，不是平面推摇，不是一镜，也不是口播课，也不讲某一个品牌的故事，也不要和一镜或硬切放进同一个合成。它是另选路径。

设备框 `DeviceFrame` 是另一条组件能力：一个直角等宽的平面描边，屏里放已经站稳的浮层走查，框本身不动。它供别的模版引用，本身不成片。不引用时，已有画面的默认路径不变。不要把它和一镜放进同一个合成。它不是新的走查场景，也不是三维样机。只做出动效或口播其中一种，仍然算通过。

打字机行 `TypewriterLine` 是组件能力，接在已有的 `TypeLockup` 上：逐字显现，或乱码显现。它不是一条新的成片模版。不传 `reveal` 时，标题锁仍走 `lock-settle`。不要把它和一镜放进同一个合成。

遮罩显现 `MaskReveal` 是另一条组件能力：`wipe` 为 `mask` 时用遮罩揭开，为 `shape` 时用一个圆擦过。它不是一条新的成片模版，也不改打字机。不要把它和一镜放进同一个合成。

运动预设 `MotionPresets` 是另一组组件能力：`preset` 为 `anticipate` 时先回再走，为 `follow` 时随后停住，为 `overshoot` 时越过再回。它供别的模版引用，本身不成片。不引用时，已有组件的默认路径不变。不要把它和一镜放进同一个合成。

背景循环 `AmbientLoop` 是另一块组件能力：短横线按 `phase-drift` 慢慢横移，一个周期之后回到同一张画。它供别的模版引用，本身不成片。不引用时，已有组件的默认路径不变。不要把它和一镜放进同一个合成。

数字递增 `CountUp` 是另一条组件能力：一个有出处的整数按 `count-settle` 从起点计到终点，然后停住。它供别的模版引用，本身不成片。不引用时，已有画面的默认路径不变。不要把它和一镜放进同一个合成。没有出处的数字仍然不上屏。环形百分数不在这一条里。

环形百分数 `RingPercent` 是另一条组件能力：一道环按 `ring-settle` 沿弧线填到有出处的百分数，然后停住。环心的整数是这次填色的读数。它供别的模版引用，本身不成片。不引用时，已有画面的默认路径不变。不要把它和一镜放进同一个合成。没有出处的数字仍然不上屏。它不代替 `CountUp`，也不代替 `data-compare`。

日历格 `CalendarGrid` 是另一条组件能力：有出处的日期按 `date-settle` 落到二维格子里，然后停住。节拍沿用 `stagger-beat`。它供别的模版引用，本身不成片。不引用时，已有画面的默认路径不变。不要把它和一镜放进同一个合成。没有出处的日期仍然不上屏。它不代替 `RingPercent`，也不是公式累加。

公式累加 `FormulaStack` 是另一条组件能力：有出处的各项按 `sum-settle` 逐个显现，合计停在各项之和上。节拍沿用 `stagger-beat`。它供别的模版引用，本身不成片。不引用时，已有画面的默认路径不变。不要把它和一镜放进同一个合成。没有出处的数字仍然不上屏。它不代替 `CountUp`，也不代替 `CalendarGrid`。

平面推摇 `PlanarCamera` 是另一条组件能力：一块二维画幅按 `planar-settle` 摇、俯仰并轻微推进，然后停住。它供别的模版引用，本身不成片。不引用时，已有画面的默认路径不变。不要把它和一镜放进同一个合成。它不是三维场景，也不代替 `space-onelongtake`。

图标交错 `IconStagger` 是另一条组件能力：三枚通用图标按 `pop-settle` 依次弹出，然后停住。节拍沿用 `stagger-beat`。它供别的模版引用，本身不成片。不引用时，已有画面的默认路径不变。不要把它和一镜放进同一个合成。它不是标志墙。只做出动效或口播其中一种，仍然算通过。

本库代码是 **MIT**。**Remotion 本身不是 MIT**，须遵守 [Remotion License](https://www.remotion.dev/docs/license)。个人或合计不超过 3 人的营利组织可以使用 Remotion 的免费许可（含商用出片）；更大的公司需要 Company License。这不是法律意见。

工作流可以叫 vibe motion。仓库、npm 包名和技能 id 用 `holdmotion`，中文名「持镜」。不要用光杆的 `vibe-motion` 当作安装名。

## 第 1 周有什么

| id | 是什么 |
| --- | --- |
| `SafeFrame` | 安全区。1920×1080，下缘留给字幕 |
| `TypeLockup` | 标题锁。一个词用锁色，整行只动一次 |
| `ChapterBumper` | 章节过门。序号锁住，标题不动 |
| `title-lock` | 动效场景 |
| `landscape-lesson` | 横屏课场景。硬切，一幕一事 |

每个进 `src/` 的 id 都有门禁记录：`docs/gates/<id>.md`。

## 第 2 周有什么

| id | 是什么 |
| --- | --- |
| `portrait-explain` | 竖屏讲解。1080×1920，先过门再硬切 |
| `method-cards` | 方法卡。最多三项 |
| `data-compare` | 有出处的字号对照 |
| `HookQuestionLockup` | 钩子问句。仍是极简 |
| `CaptionLayer` | 一行字幕，落在下缘 144 像素 |
| `oral-timeline` | 口播硬切。人声轨可以留空 |

## 第 3 周有什么

| id | 是什么 |
| --- | --- |
| `space-onelongtake` | 一镜。相机连续，固定的门，标题和相机共用衔接函数 |

## v1.1 有什么

| id | 是什么 |
| --- | --- |
| `StaggerList` | 一组条目按节拍锁进预留位置。不单独成片 |
| `promo-sequence` | 宣传节奏。`features` 是功能点依次出场，`release` 是发布节拍 |
| `intro-open` | 片头。`cold` 是冷开场到标题锁定，`ident` 是短 ident。不是章节过门 |
| `ui-feature-walk` | 界面走查。`overlay` 是浮层打开，`segment` 是分段切换，`steps` 是步骤指示 |
| `TypewriterLine` | 打字机行。接在 `TypeLockup` 上。`type` 是逐字显现，`scramble` 是乱码显现。不是成片模版 |
| `MaskReveal` | 遮罩显现。`mask` 是矩形窗揭开，`shape` 是圆从中心擦过。不是成片模版 |
| `MotionPresets` | 运动预设。`anticipate` 是先回再走，`follow` 是随后停住，`overshoot` 是越过再回。不是成片模版 |
| `AmbientLoop` | 背景循环。一块淡的几何场，按 `phase-drift` 横移一格后回到开头。不是成片模版 |

## v1.2 有什么

| id | 是什么 |
| --- | --- |
| `diagram-explain` | 示意图解。`flow` 是流程，`matrix` 是矩阵，`venn` 是维恩。讲清一个关系，不重做两列数字对照 |
| `CountUp` | 数字递增。有出处的整数从起点计到终点，然后停住。不是成片模版 |
| `PlanarCamera` | 平面推摇。二维画幅上摇、俯仰并轻微推进，然后停住。不是成片模版 |
| `IconStagger` | 图标交错。三枚通用图标按节拍弹出，然后停住。不是成片模版 |

## 后置有什么

| id | 是什么 |
| --- | --- |
| `page-scroll` | 页面滚动。固定窗里一页单向滚过，三句要点依次进窗，然后停住。不是口播课，也不是长卷相机 |
| `scroll-camera` | 长卷相机。相机沿一条长卷只往一个方向走到三站，然后停住。不是固定窗，也不是一镜 |
| `DeviceFrame` | 设备框。直角等宽的平面描边，屏里放已经站稳的浮层走查。不是成片模版 |

## 数据零件

| id | 是什么 |
| --- | --- |
| `RingPercent` | 环形百分数。一道环沿弧线填到有出处的百分数，然后停住。不是成片模版，也不代替 `CountUp` |
| `CalendarGrid` | 日历格。有出处的日期落到二维格子里，然后停住。不是成片模版，也不代替 `RingPercent` |
| `FormulaStack` | 公式累加。有出处的各项逐个显现，合计停在各项之和上。不是成片模版，也不代替 `CountUp` |

能力面对照在 `docs/capability-map.md`。宣传节奏的设计计划在 `docs/taste-v1.1.md`。片头的设计计划在 `docs/taste-intro-open.md`。界面走查的设计计划在 `docs/taste-ui-feature-walk.md`。打字机行的设计计划在 `docs/taste-TypewriterLine.md`。遮罩显现的设计计划在 `docs/taste-MaskReveal.md`。运动预设的设计计划在 `docs/taste-MotionPresets.md`。背景循环的设计计划在 `docs/taste-AmbientLoop.md`。示意图解的设计计划在 `docs/taste-diagram-explain.md`。数字递增的设计计划在 `docs/taste-CountUp.md`。平面推摇的设计计划在 `docs/taste-PlanarCamera.md`。图标交错的设计计划在 `docs/taste-IconStagger.md`。页面滚动的设计计划在 `docs/taste-page-scroll.md`。长卷相机的设计计划在 `docs/taste-scroll-camera.md`。设备框的设计计划在 `docs/taste-device-frame.md`。环形百分数的设计计划在 `docs/taste-ring-percent.md`。日历格的设计计划在 `docs/taste-calendar-grid.md`。公式累加的设计计划在 `docs/taste-formula-stack.md`。第 3 周的一镜计划仍在 `docs/taste-week3.md`。

## 环境

Node `^20.19.0`、`^22.13.0` 或 `>=24`。Remotion 钉在 **4.0.548**。

不能执行本机命令的聊天宿主，最多得到时间线 JSON 和工程改动。MP4 要在能跑 CLI 的机器上渲染。

## 安装与预览

```bash
npm install
npm run still
npm run demo
npm run demo:lesson
npx remotion studio
```

`npm run still` 把约定帧渲到 `docs/gates/frames/`。`npm run demo` 写出 `out/title-lock.mp4`。横屏课仍是 `npm run demo:lesson`。第 2 周：

```bash
npm run demo:portrait
npm run demo:cards
npm run demo:compare
npm run demo:hook
npm run demo:caption
npm run cut
```

第 3 周的一镜：

```bash
npm run demo:onelongtake
```

v1.1 的宣传节奏：

```bash
npm run demo:promo
npm run demo:promo:release
```

v1.1 的片头：

```bash
npm run demo:intro
npm run demo:intro:ident
```

v1.1 的界面走查：

```bash
npm run demo:ui
npm run demo:ui:segment
npm run demo:ui:steps
```

v1.1 的打字机行。这是组件演示，不是一条新的成片：

```bash
npm run demo:typewriter
npm run demo:typewriter:scramble
```

v1.1 的遮罩显现。这是组件演示，不是一条新的成片：

```bash
npm run demo:mask
npm run demo:mask:shape
```

v1.1 的运动预设。这是组件演示，不是一条新的成片：

```bash
npm run demo:presets
npm run demo:presets:follow
npm run demo:presets:overshoot
```

v1.1 的背景循环。这是组件演示，不是一条新的成片：

```bash
npm run demo:ambient
```

v1.2 的示意图解：

```bash
npm run demo:diagram
npm run demo:diagram:matrix
npm run demo:diagram:venn
```

v1.2 的数字递增。这是组件演示，不是一条新的成片：

```bash
npm run demo:countup
```

v1.2 的平面推摇。这是组件演示，不是一条新的成片：

```bash
npm run demo:planar
```

v1.2 的图标交错。这是组件演示，不是一条新的成片：

```bash
npm run demo:icons
```

后置的页面滚动：

```bash
npm run demo:scroll
```

后置的长卷相机：

```bash
npm run demo:scrollcam
```

后置的设备框。这是组件演示，不是一条新的成片：

```bash
npm run demo:device
```

数据零件里的环形百分数。这是组件演示，不是一条新的成片：

```bash
npm run demo:ring
```

数据零件里的日历格。这是组件演示，不是一条新的成片：

```bash
npm run demo:calendar
```

数据零件里的公式累加。这是组件演示，不是一条新的成片：

```bash
npm run demo:formula
```

`npm run cut` 按 `skills/holdmotion/assets/examples/oral-timeline.json` 渲染硬切，不附带人声。`npm run demo:onelongtake` 渲染一镜，写出 `out/space-onelongtake.mp4`。`npm run demo:promo` 写出 `out/promo-sequence.mp4`。`npm run demo:promo:release` 写出 `out/promo-sequence-release.mp4`。`npm run demo:intro` 写出 `out/intro-open.mp4`。`npm run demo:intro:ident` 写出 `out/intro-open-ident.mp4`。`npm run demo:ui` 写出 `out/ui-feature-walk.mp4`。`npm run demo:ui:segment` 写出 `out/ui-feature-walk-segment.mp4`。`npm run demo:ui:steps` 写出 `out/ui-feature-walk-steps.mp4`。`npm run demo:typewriter` 写出 `out/typewriter.mp4`。`npm run demo:typewriter:scramble` 写出 `out/typewriter-scramble.mp4`。`npm run demo:mask` 写出 `out/mask-reveal.mp4`。`npm run demo:mask:shape` 写出 `out/mask-shape.mp4`。`npm run demo:presets` 写出 `out/presets.mp4`。`npm run demo:presets:follow` 写出 `out/presets-follow.mp4`。`npm run demo:presets:overshoot` 写出 `out/presets-overshoot.mp4`。`npm run demo:ambient` 写出 `out/ambient-loop.mp4`。`npm run demo:diagram` 写出 `out/diagram-explain.mp4`。`npm run demo:diagram:matrix` 写出 `out/diagram-explain-matrix.mp4`。`npm run demo:diagram:venn` 写出 `out/diagram-explain-venn.mp4`。`npm run demo:countup` 写出 `out/count-up.mp4`。`npm run demo:planar` 写出 `out/planar-camera.mp4`。`npm run demo:icons` 写出 `out/icon-stagger.mp4`。`npm run demo:scroll` 写出 `out/page-scroll.mp4`。`npm run demo:scrollcam` 写出 `out/scroll-camera.mp4`。`npm run demo:device` 写出 `out/device-frame.mp4`。`npm run demo:ring` 写出 `out/ring-percent.mp4`。`npm run demo:calendar` 写出 `out/calendar-grid.mp4`。`npm run demo:formula` 写出 `out/formula-stack.mp4`。第 1 到第 3 周的命令仍可跑。

单帧：

```bash
npx remotion still src/index.ts title-lock out/title-lock.png --frame=60 --gl=angle
```

验收（会再渲一遍并对比哈希）：

```bash
npm run validate
npm run accept
```

用 pnpm 时，同样的脚本名可用：`pnpm install`、`pnpm still`、`pnpm demo`。本仓库提交的锁文件是 `package-lock.json`。

## 安装技能

只复制这一个目录，不要再套一层技能文件：

```bash
# DeepSeek Harness：项目内
# .agents/skills/holdmotion  或  .dsh/skills/holdmotion
cp -R skills/holdmotion .agents/skills/holdmotion
```

WorkBuddy 按客户端的上传技能或当时的技能目录放入整个文件夹。不要假设 `npx remotion skills add` 会写进 WorkBuddy。

豆包工作可按官方帮助中心上传本地技能文件夹。文件夹里要有带名称和描述的 `SKILL.md`。

这三种宿主上「只装 holdmotion 就出片」：**未实测**。细节见 `skills/holdmotion/references/hosts.md`。

技能正文是中文。组件名、props、命令和时间线字段是英文。

## 本机已经验过的

在 Linux 上用 Remotion 4.0.548 自带的 Chrome Headless Shell 158.0.8127.2、`gl=angle` 跑过加入 `FormulaStack` 之后的 `npm test`、`npm run still`，以及 `npm run demo:formula`。第 1、2 周截帧的哈希没有变化。v1.1 已追加的哈希也没有改。`diagram-explain`、`CountUp`、`PlanarCamera`、`IconStagger`、`page-scroll`、`scroll-camera`、`DeviceFrame`、`RingPercent` 和 `CalendarGrid` 已追加的哈希也没有改。`space-onelongtake` 的帧仍用像素差，不用死字节哈希，阈值在 `docs/gates/space-onelongtake.md`，这次没有改。这台机器没有 GPU，只传 `gl=angle` 时 WebGL 建不出来，所以同时打开了 Chrome 的 `--enable-unsafe-swiftshader`，后端仍是 angle。默认色仍是夜门。DeepSeek、WorkBuddy、豆包的出片仍是未实测。

## 色和字

默认色叫「夜门」，是一套起步色，没有用某个模型做过校准。底是 `#141716`，强调只用一处锁黄 `#F2E14C`。不用暖纸色底配陶土强调。说明在 `docs/taste.md`。

中文用 Noto Sans SC（OFL），随依赖安装，渲染时不请求字体 CDN。

## 许可

- 本仓库：MIT，见 `LICENSE`
- Remotion：不是 MIT
- 字体：SIL OFL 1.1，见 `NOTICE` 与 `THIRD_PARTY.md`

## English

Holdmotion (持镜) is an open-source Remotion project plus one skill. It is not a replacement for the official Remotion skills, and it is not a product of the Vibe Motion organization.

Installing the `holdmotion` skill is enough to edit either a Remotion motion video or an oral motion video. Week 3 adds `space-onelongtake`, one continuous camera shot. v1.1 adds `promo-sequence`, a flat promo rhythm with two demos: feature lines, or release beats. It also adds `intro-open`, an optional flat opening: a cold open into the existing title lock, or a short ident. The opening is not a chapter bumper. It also adds `ui-feature-walk`, an optional flat interface walk: an overlay opening, a segment switch, or a step indicator. The walk is not a product screen. It also adds `TypewriterLine`, a component on the existing title lock: characters type on, or scramble and then resolve. That component is not a new film template. It also adds `MaskReveal`, a component that uncovers a block and one line through a rectangular mask or one circle. That component is not a new film template, and it does not change the typewriter. It also adds `MotionPresets`, shared timing for a wind-back, a trailing settle, or a pass and return. That component is not a new film template, and existing components keep their default paths. It also adds `AmbientLoop`, a faint geometric field that drifts one cell and meets its start. That component is not a new film template, and existing components keep their default paths. Frames are sampled by cycle phase. v1.2 adds `diagram-explain`, an optional flat diagram: a flow, a matrix, or a Venn. It makes one relationship clear and does not rebuild the two-column number compare. It also adds `CountUp`, one sourced integer that counts from a start value to an end value and then holds. That component is not a new film template, and existing pictures keep their default paths. A number without a source stays off screen. It also adds `PlanarCamera`, a flat pan, tilt, and slight push that then holds. That component is not a new film template, and it is not the long take. Existing pictures keep their default paths. It also adds `IconStagger`, three generic marks that pop in on the existing stagger beat and then hold. That component is not a new film template, and it is not a logo wall. Existing pictures keep their default paths. A later scene adds `page-scroll`, one page that scrolls one way through a fixed window until three points are in, then holds. It is not an oral lesson, not the long take, and not a long-scroll camera. A later scene adds `scroll-camera`, a flat camera that travels one way along a long scroll until three stations have filled the frame, then holds. It is not that fixed window, not the planar pan, and not the long take. A later component adds `DeviceFrame`, one square bezel of even width. The screen holds the existing overlay walk, and the bezel itself does not move. That component is not a new film template, and it is not a three-dimensional mockup. Existing pictures keep their default paths. A data part adds `RingPercent`, one flat ring that fills along the arc to a sourced percent and then holds. The integer in the ring is that fill's readout. That component is not a new film template, and it does not replace `CountUp` or the two-column compare. Existing pictures keep their default paths. A data part adds `CalendarGrid`, sourced dates that settle into a flat month grid and then hold. The beat is the existing stagger. That component is not a new film template, and it does not replace the ring. Existing pictures keep their default paths. A data part adds `FormulaStack`, sourced terms that reveal one by one and settle on their sum. The beat is the existing stagger. That component is not a new film template, and it does not replace `CountUp` or the calendar. Existing pictures keep their default paths. Hard-cut templates stay hard-cut. A voice file is not included, and captions are not locked to speech. The empty timeline is still valid. One of the two original outputs is still enough.

The code in this repo is MIT. Remotion itself is not MIT. See `LICENSE`.

```bash
npm install
npm run still
npm run demo
npx remotion studio
```

Copy `skills/holdmotion/` into the host skill directory. Do not nest another `SKILL.md` inside it. Loading instructions for DeepSeek Harness, WorkBuddy, and Doubao are in the skill, and those three hosts are **not yet verified** end to end.

Node `^20.19.0 || ^22.13.0 || >=24`. Remotion is pinned to 4.0.548.
