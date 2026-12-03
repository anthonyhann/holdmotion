# 模版登记

只选下面状态为「通过」的 id。没有门禁记录的，不能用，也不能临时在对话里新造一个放进 `src/`。

| id | 状态 | 门禁 | 入口 |
| --- | --- | --- | --- |
| `SafeFrame` | 通过 | `docs/gates/SafeFrame.md` | 组件 `src/components/SafeFrame.tsx`，预览合成 `SafeFrame` |
| `TypeLockup` | 通过 | `docs/gates/TypeLockup.md` | 组件 `src/components/TypeLockup.tsx`，合成 `TypeLockup` |
| `ChapterBumper` | 通过 | `docs/gates/ChapterBumper.md` | 组件 `src/components/ChapterBumper.tsx`，合成 `ChapterBumper`。序号安静，标题英雄级 |
| `title-lock` | 通过 | `docs/gates/title-lock.md` | `src/templates/title-lock/TitleLock.tsx` |
| `landscape-lesson` | 通过 | `docs/gates/landscape-lesson.md` | `src/templates/landscape-lesson/LandscapeLesson.tsx` |
| `portrait-explain` | 通过 | `docs/gates/portrait-explain.md` | `src/templates/portrait-explain/PortraitExplain.tsx`。1080×1920 |
| `method-cards` | 通过 | `docs/gates/method-cards.md` | `src/templates/method-cards/MethodCards.tsx` |
| `data-compare` | 通过 | `docs/gates/data-compare.md` | `src/templates/data-compare/DataCompare.tsx` |
| `HookQuestionLockup` | 通过 | `docs/gates/HookQuestionLockup.md` | `src/components/HookQuestionLockup.tsx`，合成 `HookQuestionLockup` |
| `CaptionLayer` | 通过 | `docs/gates/CaptionLayer.md` | `src/components/CaptionLayer.tsx`。一行字，下缘 144 像素 |
| `oral-timeline` | 通过 | `docs/gates/oral-timeline.md` | `src/templates/oral-timeline/OralTimeline.tsx`。命令 `npm run cut` |
| `space-onelongtake` | 通过 | `docs/gates/space-onelongtake.md` | `src/templates/space-onelongtake/SpaceOnelongtake.tsx`。命令 `npm run demo:onelongtake`。一镜，不进硬切时间线 |
| `StaggerList` | 通过 | `docs/gates/StaggerList.md` | 组件 `src/components/StaggerList.tsx`。一组条目按节拍入场。不单独成片 |
| `promo-sequence` | 通过 | `docs/gates/promo-sequence.md` | `src/templates/promo-sequence/PromoSequence.tsx`。命令 `npm run demo:promo` 与 `npm run demo:promo:release`。二维，不进一镜，也不进硬切时间线 |
| `intro-open` | 通过 | `docs/gates/intro-open.md` | `src/templates/intro-open/IntroOpen.tsx`。命令 `npm run demo:intro` 与 `npm run demo:intro:ident`。二维片头，不是 `ChapterBumper`。不进一镜，也不进硬切时间线 |
| `ui-feature-walk` | 通过 | `docs/gates/ui-feature-walk.md` | `src/templates/ui-feature-walk/UiFeatureWalk.tsx`。命令 `npm run demo:ui`、`npm run demo:ui:segment` 与 `npm run demo:ui:steps`。二维界面层。不进一镜，也不进硬切时间线 |
| `TypewriterLine` | 通过 | `docs/gates/TypewriterLine.md` | 组件 `src/components/TypewriterLine.tsx`，接在 `TypeLockup` 上。命令 `npm run demo:typewriter` 与 `npm run demo:typewriter:scramble` 只证明两种进入能跑。不是成片模版，不进一镜，也不进硬切时间线 |
| `MaskReveal` | 通过 | `docs/gates/MaskReveal.md` | 组件 `src/components/MaskReveal.tsx`。命令 `npm run demo:mask` 与 `npm run demo:mask:shape` 只证明两种擦除能跑。不是成片模版，不进一镜，也不进硬切时间线 |
| `MotionPresets` | 通过 | `docs/gates/MotionPresets.md` | 组件 `src/components/MotionPresets.tsx`。命令 `npm run demo:presets`、`npm run demo:presets:follow` 与 `npm run demo:presets:overshoot` 只证明三种时序能跑。不是成片模版，不进一镜，也不进硬切时间线 |
| `AmbientLoop` | 通过 | `docs/gates/AmbientLoop.md` | 组件 `src/components/AmbientLoop.tsx`。命令 `npm run demo:ambient` 只证明一块淡背景能循环。不是成片模版，不进一镜，也不进硬切时间线 |
| `diagram-explain` | 通过 | `docs/gates/diagram-explain.md` | `src/templates/diagram-explain/DiagramExplain.tsx`。命令 `npm run demo:diagram`、`npm run demo:diagram:matrix` 与 `npm run demo:diagram:venn`。二维关系图。不进一镜，也不进硬切时间线。不重做 `data-compare` |
| `CountUp` | 通过 | `docs/gates/CountUp.md` | 组件 `src/components/CountUp.tsx`。命令 `npm run demo:countup` 只证明一个有出处的整数能从起点计到终点。不是成片模版，不进一镜，也不进硬切时间线 |
| `PlanarCamera` | 通过 | `docs/gates/PlanarCamera.md` | 组件 `src/components/PlanarCamera.tsx`。命令 `npm run demo:planar` 只证明一块二维画幅能摇、俯仰并轻微推进。不是成片模版，不进一镜，也不进硬切时间线 |
| `IconStagger` | 通过 | `docs/gates/IconStagger.md` | 组件 `src/components/IconStagger.tsx`。命令 `npm run demo:icons` 只证明三枚通用图标能按节拍弹出。不是成片模版，不进一镜，也不进硬切时间线 |
| `page-scroll` | 通过 | `docs/gates/page-scroll.md` | `src/templates/page-scroll/PageScroll.tsx`。命令 `npm run demo:scroll`。固定窗里一页单向滚动。不进一镜，也不进硬切时间线。不是口播课，也不是长卷相机 |
| `scroll-camera` | 通过 | `docs/gates/scroll-camera.md` | `src/templates/scroll-camera/ScrollCamera.tsx`。命令 `npm run demo:scrollcam`。相机沿长卷单向走到三站。不进一镜，也不进硬切时间线。不是口播课，也不是固定窗 |
| `DeviceFrame` | 通过 | `docs/gates/device-frame.md` | 组件 `src/components/DeviceFrame.tsx`。命令 `npm run demo:device` 只证明一个直角描边框能把已经站稳的浮层走查放进屏幕。不是成片模版，不进一镜，也不进硬切时间线 |
| `RingPercent` | 通过 | `docs/gates/ring-percent.md` | 组件 `src/components/RingPercent.tsx`。命令 `npm run demo:ring` 只证明一道环能沿弧线填到有出处的百分数。不是成片模版，不进一镜，也不进硬切时间线 |
| `CalendarGrid` | 通过 | `docs/gates/calendar-grid.md` | 组件 `src/components/CalendarGrid.tsx`。命令 `npm run demo:calendar` 只证明一组有出处的日期能落到二维格子里。不是成片模版，不进一镜，也不进硬切时间线 |
| `FormulaStack` | 通过 | `docs/gates/formula-stack.md` | 组件 `src/components/FormulaStack.tsx`。命令 `npm run demo:formula` 只证明有出处的各项能逐个显现并累加到合计。不是成片模版，不进一镜，也不进硬切时间线 |

没有登记在这张表里的 id，不能选。`TypewriterLine`、`MaskReveal`、`MotionPresets`、`AmbientLoop`、`CountUp`、`PlanarCamera`、`IconStagger`、`DeviceFrame`、`RingPercent`、`CalendarGrid` 和 `FormulaStack` 登记的是组件能力，不是新的场景模版。出片仍选上面已有的成片 id。要逐字或乱码进入时，给已有的 `TypeLockup` 传 `reveal`，不要另选一条成片。要遮罩或图形擦除时，用 `MaskReveal` 的 `wipe`，不要另选一条成片，也不要改打字机。要预备、跟随或过冲时，引用 `MotionPresets` 的 `preset`，不要另选一条成片，也不要改已有组件的默认路径。要一块淡的循环背景时，引用 `AmbientLoop`，不要另选一条成片，也不要改已有组件的默认路径。要计一个有出处的整数时，引用 `CountUp`，不要另选一条成片，也不要改已有画面的默认路径。没有出处的数字仍然不上屏。要在二维画幅上摇、俯仰并轻微推进时，引用 `PlanarCamera`，不要另选一条成片，也不要改已有画面的默认路径，也不要把它当成一镜。要让一组通用图标按节拍弹出时，引用 `IconStagger`，不要另选一条成片，也不要改已有画面的默认路径，也不要把它做成标志墙。要做页面滚动时，选 `page-scroll`。不要把它写成口播课、一镜或长卷相机，也不要在这一条里画设备框。要做长卷相机时，选 `scroll-camera`。不要把它写成固定窗、平面推摇、口播课或一镜，也不要在这一条里画设备框。要把已经站稳的浮层走查放进一个屏幕时，引用 `DeviceFrame`，不要另选一条成片，也不要改已有画面的默认路径，也不要把它做成三维样机。要让一道环沿弧线填到有出处的百分数时，引用 `RingPercent`，不要另选一条成片，也不要改已有画面的默认路径，也不要把它做成日历格或公式累加。没有出处的数字仍然不上屏。要让一组有出处的日期落到二维格子里时，引用 `CalendarGrid`，不要另选一条成片，也不要改已有画面的默认路径，也不要把它做成产品日历或公式累加。没有出处的日期仍然不上屏。要把有出处的几项加到合计上时，引用 `FormulaStack`，不要另选一条成片，也不要改已有画面的默认路径，也不要把它做成环形百分数或日历格。没有出处的数字仍然不上屏。

`oral-timeline` 的空示例仍然合法。可跑的硬切示例是 `assets/examples/oral-timeline.json`。人声要等用户自己的文件，并且把 clip 的 `props.attachMedia` 设为 true 才挂上。不要把空轨说成已经烧录完成。

`space-onelongtake` 的示例是 `assets/examples/space-onelongtake.json`。它不是 `oral-timeline` 的一张卡片。硬切合成里不要调用它。

`promo-sequence` 的示例是 `assets/examples/promo-sequence.json` 和 `assets/examples/promo-sequence-release.json`。它不是硬切上的卡片，也不要和一镜放进同一个合成。

`intro-open` 的示例是 `assets/examples/intro-open.json` 和 `assets/examples/intro-open-ident.json`。`open` 为 `cold` 或 `ident`。它不是 `ChapterBumper`，没有章节序号，也不要和一镜或硬切放进同一个合成。片头是另选路径，不是过关必须交出的成片。

`ui-feature-walk` 的示例是 `assets/examples/ui-feature-walk.json`、`ui-feature-walk-segment.json` 和 `ui-feature-walk-steps.json`。`walk` 为 `overlay`、`segment` 或 `steps`。它复用 `StaggerList`，不另写一份。它不是设备框，也不要和一镜或硬切放进同一个合成。界面走查是另选路径，不是过关必须交出的成片。

`TypewriterLine` 的示例是 `assets/examples/typewriter.json` 和 `typewriter-scramble.json`。`reveal` 为 `type` 或 `scramble`。它复用 `TypeLockup`，不另写一套标题锁。不传 `reveal` 时，`lock-settle` 仍是默认。它不是成片模版，也不要和一镜或硬切放进同一个合成。演示命令只为证明组件能跑，不是过关必须交出的成片。

`MaskReveal` 的示例是 `assets/examples/mask-reveal.json` 和 `mask-shape.json`。`wipe` 为 `mask` 或 `shape`。`mask` 用 `mask-reveal` 与 `mask-transition`，`shape` 用 `shape-transition`。它不改 `TypewriterLine`，也不改 `TypeLockup`。它不是成片模版，也不要和一镜或硬切放进同一个合成。演示命令只为证明组件能跑，不是过关必须交出的成片。

`MotionPresets` 的示例是 `assets/examples/presets.json`、`presets-follow.json` 和 `presets-overshoot.json`。`preset` 为 `anticipate`、`follow` 或 `overshoot`。`anticipate` 用 `wind-back`，`follow` 用 `trail-settle`，`overshoot` 用 `past-return`。它不改 `TypeLockup`、`TypewriterLine`、`MaskReveal` 或 `StaggerList`。不调用时，那些默认路径不变。它不是成片模版，也不要和一镜或硬切放进同一个合成。演示命令只为证明三种时序能跑，不是过关必须交出的成片。

`AmbientLoop` 的示例是 `assets/examples/ambient-loop.json`。只有一种几何循环，运动是 `phase-drift`。它不改 `TypeLockup`、`TypewriterLine`、`MaskReveal`、`StaggerList` 或 `MotionPresets`。不调用时，那些默认路径不变。它不是成片模版，也不要和一镜或硬切放进同一个合成。演示命令只为证明这块背景能循环，不是过关必须交出的成片。截帧按周期相位：同一相位必须相同，不同相位必须不同。

`diagram-explain` 的示例是 `assets/examples/diagram-explain.json`、`diagram-explain-matrix.json` 和 `diagram-explain-venn.json`。`diagram` 为 `flow`、`matrix` 或 `venn`。三个示例都带齐三组句子，画面只画选中的那一组。流程和矩阵用 `stagger-beat`。维恩用 `venn-overlap-reveal`。它不重做 `data-compare` 的两列数字对照。没有出处的数字不上这张图。它不是一镜，也不要和一镜或硬切放进同一个合成。示意图解是另选路径，不是过关必须交出的成片。

`CountUp` 的示例是 `assets/examples/count-up.json`。只有一种整数计数，运动是 `count-settle`。端点是本库眉题字号和标题字号，出处写在画面上。它不改 `TypeLockup`、`data-compare` 或 `diagram-explain`。不调用时，那些默认路径不变。它不是成片模版，也不要和一镜或硬切放进同一个合成。演示命令只为证明这个数能计完并停住，不是过关必须交出的成片。不要做成环形百分数。

`PlanarCamera` 的示例是 `assets/examples/planar-camera.json`。只有一种平面推摇，运动是 `planar-settle`。摇、俯仰和轻微推进是同一次运动。它不改 `TypeLockup`、`promo-sequence`、`intro-open` 或 `space-onelongtake`。不调用时，那些默认路径不变。它不是成片模版，也不要和一镜或硬切放进同一个合成。演示命令只为证明这块平面能停住，不是过关必须交出的成片。不要做成三维场景。

`IconStagger` 的示例是 `assets/examples/icon-stagger.json`。只有一种图标弹出，运动是 `pop-settle`。节拍沿用 `stagger-beat`。三枚通用刻线和词一起从尺度 0 收到 1，然后停住。它不改 `StaggerList`、`promo-sequence`、`CountUp` 或 `PlanarCamera`。不调用时，那些默认路径不变。它不是成片模版，也不要和一镜或硬切放进同一个合成。演示命令只为证明这三枚能弹出并停住，不是过关必须交出的成片。不要做成标志墙，也不要再开一种点亮。

`page-scroll` 的示例是 `assets/examples/page-scroll.json`。只有一种页面滚动，运动是 `scroll-settle`。节拍沿用 `stagger-beat` 的入场帧。固定窗里一页往上滚，三句依次进窗，然后停住。它不调用 `StaggerList`，也不改 `promo-sequence`、`ui-feature-walk`、`diagram-explain`、`IconStagger` 或 `space-onelongtake`。它不是一镜，也不是口播课，也不要和一镜或硬切放进同一个合成。页面滚动是另选路径，不是过关必须交出的成片。不要做成长卷相机，也不要画设备框。

`scroll-camera` 的示例是 `assets/examples/scroll-camera.json`。只有一种长卷，运动是 `travel-settle`。节拍沿用 `stagger-beat` 的入场帧。相机沿长卷往前走，三站依次占满画幅，然后停住。它不调用 `PlanarCamera`，也不调用 `StaggerList`，也不改 `page-scroll` 或 `space-onelongtake`。它不是一镜，也不是口播课，也不是固定窗，也不要和一镜或硬切放进同一个合成。长卷相机是另选路径，不是过关必须交出的成片。不要在这一条里画设备框。

`DeviceFrame` 的示例是 `assets/examples/device-frame.json`。只有一种直角描边。框本身不动，不新起运动词。屏里是已经站稳的浮层走查，运动仍是 `stagger-beat`。它不改 `ui-feature-walk`、`page-scroll` 或 `scroll-camera`。不调用时，那些默认路径不变。它不是成片模版，也不要和一镜或硬切放进同一个合成。演示命令只为证明这个框能把走查放进屏幕，不是过关必须交出的成片。不要做成圆角手持设备或三维样机。

`RingPercent` 的示例是 `assets/examples/ring-percent.json`。只有一种弧，运动是 `ring-settle`。终点是本库底边留白占上下留白的份额，出处写在画面上。环心整数是这次填色的读数。它不改 `CountUp`、`data-compare` 或 `diagram-explain`。不调用时，那些默认路径不变。它不是成片模版，也不要和一镜或硬切放进同一个合成。演示命令只为证明这道环能填完并停住，不是过关必须交出的成片。不要做成日历格或公式累加。

`CalendarGrid` 的示例是 `assets/examples/calendar-grid.json`。只有一种格子，运动是 `date-settle`。节拍沿用 `stagger-beat`。日子是本库门禁文首已经写下的 2 日和 3 日，出处写在画面上。它不改 `RingPercent`、`CountUp` 或 `IconStagger`。不调用时，那些默认路径不变。它不是成片模版，也不要和一镜或硬切放进同一个合成。演示命令只为证明这些日子能落下并停住，不是过关必须交出的成片。不要做成产品日历或公式累加。

`FormulaStack` 的示例是 `assets/examples/formula-stack.json`。只有一种加法，运动是 `sum-settle`。节拍沿用 `stagger-beat`。上缘和下缘是本库安全区的两截留白，出处写在画面上。合计是已经写上的各项之和。它不改 `CountUp`、`RingPercent` 或 `CalendarGrid`。不调用时，那些默认路径不变。它不是成片模版，也不要和一镜或硬切放进同一个合成。演示命令只为证明这些项能加完并停住，不是过关必须交出的成片。不要做成环形百分数或日历格。
