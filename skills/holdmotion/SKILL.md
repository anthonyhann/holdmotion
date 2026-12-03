---
name: holdmotion
description: 持镜（holdmotion）是同仓交付的 Remotion 出片技能。用户要剪辑可再改的动效视频，或口播动效视频时使用。先判断题材、观众和主任务，写下含 4 到 6 个命名色的设计计划。一条影片最多一种命名风格，默认极简。再只选已过门禁的模版，排时间线并截帧验收。动效可从 title-lock、method-cards、data-compare、HookQuestionLockup 进入。宣传节奏用 promo-sequence：功能点依次出场，或发布节拍依次推进，不讲某一个品牌的故事。片头开场可另选 intro-open：冷开场到标题锁定，或短 ident，不是章节过门，也不讲某一个品牌的故事。界面功能走查可另选 ui-feature-walk：浮层打开、分段切换或步骤指示，不复刻某个产品的界面，也不讲某一个品牌的故事。示意图解可另选 diagram-explain：流程、矩阵或维恩，讲清一个关系，不重做两列数字对照，也不讲某一个品牌的故事。口播可从 landscape-lesson、portrait-explain 或 oral-timeline 进入。要一镜、相机连续且默认不切时，用 space-onelongtake，不要和硬切、宣传节奏、片头、界面走查或示意图解放进同一个合成。两种产出满足一种即可。片头、界面走查和示意图解都不是必须同时交出的另一种。禁止复刻他人栏头、皮肤和品牌；没有出处的数字不上屏。口播可以硬切，字幕可以放进底带；人声文件不是本库附带的，不要把未挂人声说成已经烧录完成。不能执行命令的宿主只交付时间线和工程。命令是 npm run still、npm run demo、npm run cut、npm run demo:onelongtake、npm run demo:promo、npm run demo:promo:release、npm run demo:intro、npm run demo:intro:ident、npm run demo:ui、npm run demo:ui:segment、npm run demo:ui:steps、npm run demo:typewriter、npm run demo:typewriter:scramble、npm run demo:mask、npm run demo:mask:shape、npm run demo:presets、npm run demo:presets:follow、npm run demo:presets:overshoot、npm run demo:ambient、npm run demo:diagram、npm run demo:diagram:matrix、npm run demo:diagram:venn、npm run demo:countup、npm run demo:planar、npm run demo:icons、npm run demo:scroll、npm run demo:scrollcam、npm run demo:device、npm run demo:ring、npm run demo:calendar、npm run demo:formula 和 npx remotion studio。打字机行 TypewriterLine 是 TypeLockup 的进入能力，不是新的成片模版。遮罩显现 MaskReveal 是基础组件，wipe 为 mask 或 shape，不是新的成片模版。运动预设 MotionPresets 是共享时序，preset 为 anticipate、follow 或 overshoot，本身不成片。背景循环 AmbientLoop 是一块淡的几何循环，运动是 phase-drift，本身不成片。数字递增 CountUp 是基础组件，有出处的整数按 count-settle 从起点计到终点，本身不成片。平面推摇 PlanarCamera 是基础组件，在二维画幅上按 planar-settle 做摇、俯仰和轻微推进，然后停住，本身不成片，不是三维场景，也不代替 space-onelongtake。图标交错 IconStagger 是基础组件，三枚通用图标按 pop-settle 依次弹出，然后停住，本身不成片，不是标志墙。页面滚动可另选 page-scroll：固定窗里一页单向滚过，三句要点依次进窗，然后停住。不是口播课，不是一镜，也不是长卷相机。长卷相机可另选 scroll-camera：相机沿一条长卷只往一个方向走到三站，然后停住。不是固定窗里的页面滚动，不是平面推摇，也不是一镜。设备框 DeviceFrame 是基础组件：一个直角等宽描边框，屏里放已经站稳的浮层走查，框本身不动，不是新的走查场景，也不是三维样机。环形百分数 RingPercent 是基础组件：一道环沿弧线按 ring-settle 填到有出处的百分数，然后停住。环心整数是这次填色的读数，本身不成片，不代替 CountUp，也不是日历格或公式累加。日历格 CalendarGrid 是基础组件：有出处的日期按 date-settle 落到二维格子里，然后停住。节拍沿用 stagger-beat。本身不成片，不是产品日历，也不是公式累加。公式累加 FormulaStack 是基础组件：有出处的各项按 sum-settle 逐个显现并累加到合计，然后停住。节拍沿用 stagger-beat。本身不成片，不代替 CountUp，也不是环形百分数或日历格。验收失败就停。
license: MIT
---

# 持镜

库的目标是动画、口播和剪辑，不是做完两张卡片就结束。只装这一个技能，在 holdmotion 工程里剪辑出 Remotion 动效视频或者口播动效视频。两种都是合格产出。检查通过只需要其中一种成片。动效可以从 `title-lock` 进入，也可以选 `method-cards`、`data-compare` 或 `HookQuestionLockup`。口播画面可以从 `landscape-lesson` 或 `portrait-explain` 进入。要把多幕硬切成一条，用 `oral-timeline`。字幕可以放进底带。人声文件不是本库附带的，不要把未挂人声说成已经烧录完成。要一镜、相机连续且默认不切，用 `space-onelongtake`。它不是硬切的替代，也不要和硬切放进同一个合成。要宣传节奏，用 `promo-sequence`。功能点依次出场，或发布节拍依次推进。它不讲某一个品牌的故事，也不要和一镜放进同一个合成。要片头，用 `intro-open`。冷开场到标题锁定，或短 ident。它不是 `ChapterBumper` 那种课中过门，也不讲某一个品牌的故事，也不要和一镜或硬切放进同一个合成。片头是另选路径。要界面走查，用 `ui-feature-walk`。浮层打开、分段切换，或步骤指示。它不复刻某一个产品的界面，也不讲某一个品牌的故事，也不要和一镜或硬切放进同一个合成。界面走查是另选路径。要示意图解，用 `diagram-explain`。流程、矩阵，或维恩。它讲清一个关系，不重做 `data-compare` 的两列数字对照，也不讲某一个品牌的故事，也不要和一镜或硬切放进同一个合成。示意图解是另选路径。`TypewriterLine` 是组件能力，接在已有的 `TypeLockup` 上：逐字显现，或乱码显现。它不是一条新的成片模版，也不要和一镜放进同一个合成。不传 `reveal` 时，标题锁仍是 `lock-settle`。`MaskReveal` 是另一条组件能力：用遮罩或一个圆把一块画面和一行字揭开。它不是一条新的成片模版，也不要和一镜放进同一个合成，也不改打字机。`MotionPresets` 是另一组组件能力：预备、跟随或过冲。它供别的模版引用，本身不成片，也不要和一镜放进同一个合成。不引用时，已有组件的默认路径不变。`AmbientLoop` 是另一块组件能力：淡的几何背景按 `phase-drift` 循环。它供别的模版引用，本身不成片，也不要和一镜放进同一个合成。不引用时，已有组件的默认路径不变。`CountUp` 是另一条组件能力：一个有出处的整数按 `count-settle` 从起点计到终点。它供别的模版引用，本身不成片，也不要和一镜放进同一个合成。不引用时，已有画面的默认路径不变。没有出处的数字仍然不上屏。`PlanarCamera` 是另一条组件能力：一块二维画幅按 `planar-settle` 摇、俯仰并轻微推进，然后停住。它供别的模版引用，本身不成片，也不要和一镜放进同一个合成。不引用时，已有画面的默认路径不变。它不是三维场景，也不代替 `space-onelongtake`。`IconStagger` 是另一条组件能力：三枚通用图标按 `pop-settle` 依次弹出，然后停住。它供别的模版引用，本身不成片，也不要和一镜放进同一个合成。不引用时，已有画面的默认路径不变。它不是标志墙。要页面滚动，用 `page-scroll`。固定窗里一页单向滚过，三句要点依次进窗，然后停住。它不是口播课，不是一镜，也不是长卷相机，也不讲某一个品牌的故事，也不要和一镜或硬切放进同一个合成。页面滚动是另选路径。要长卷相机，用 `scroll-camera`。相机沿一条长卷只往一个方向走到三站，然后停住。它不是固定窗里的页面滚动，不是平面推摇，不是一镜，也不是口播课，也不讲某一个品牌的故事，也不要和一镜或硬切放进同一个合成。长卷相机是另选路径。`DeviceFrame` 是另一条组件能力：一个直角等宽的平面描边，屏里放已经站稳的浮层走查，框本身不动。它供别的模版引用，本身不成片，也不要和一镜放进同一个合成。不引用时，已有画面的默认路径不变。它不是新的走查场景，也不是三维样机。`RingPercent` 是另一条组件能力：一道环按 `ring-settle` 沿弧线填到有出处的百分数，然后停住。环心的整数是这次填色的读数。它供别的模版引用，本身不成片，也不要和一镜放进同一个合成。不引用时，已有画面的默认路径不变。它不代替 `CountUp`，也不代替 `data-compare`。没有出处的数字仍然不上屏。`CalendarGrid` 是另一条组件能力：有出处的日期按 `date-settle` 落到二维格子里，然后停住。节拍沿用 `stagger-beat`。它供别的模版引用，本身不成片，也不要和一镜放进同一个合成。不引用时，已有画面的默认路径不变。它不代替 `RingPercent`，也不是公式累加。没有出处的日期仍然不上屏。`FormulaStack` 是另一条组件能力：有出处的各项按 `sum-settle` 逐个显现，合计是已经显现的各项之和，然后停住。节拍沿用 `stagger-beat`。它供别的模版引用，本身不成片，也不要和一镜放进同一个合成。不引用时，已有画面的默认路径不变。它不代替 `CountUp`，也不代替 `CalendarGrid`。没有出处的数字仍然不上屏。只做出动效或口播其中一种，仍然算通过。

这个技能不替代官方 Remotion 技能包，也不是 Vibe Motion 组织的产品。官方技能可以另外安装，不是前提。

## 何时使用

- 要做一段可编辑的 Remotion 动效，标题先锁住再停稳。
- 要做横屏课、竖屏讲解，或一条硬切的口播画面。
- 要做一镜：相机连续，默认不切，一件事走完。用 `space-onelongtake`。
- 要做宣传节奏：功能点依次出场，或发布节拍依次推进。用 `promo-sequence`。不讲某一个品牌的故事。
- 要做片头：冷开场到标题锁定，或短 ident。用 `intro-open`。不是课中章节过门。不讲某一个品牌的故事。
- 要做界面走查：打开、切换，或逐步说明。用 `ui-feature-walk`。不复刻某一个产品的界面。不讲某一个品牌的故事。
- 要用流程、矩阵或维恩讲清一个关系。用 `diagram-explain`。不重做两列数字对照。不讲某一个品牌的故事。没有出处的数字不上这张图。
- 要做页面滚动：一个固定的窗里，一页单向滚过，三句要点依次进窗。用 `page-scroll`。不是口播课，不是一镜，也不是长卷相机。不讲某一个品牌的故事。
- 要做长卷相机：相机沿一条长卷只往一个方向走到三站，然后停住。用 `scroll-camera`。不是固定窗里的页面滚动，不是平面推摇，也不是一镜。不讲某一个品牌的故事。
- 要让已有标题锁逐字写上，或先乱再落到正字。用 `TypeLockup` 的 `reveal`，不要另开一条成片。
- 要用遮罩或一个图形揭开一块画面或一行字。用 `MaskReveal` 的 `wipe`，不要另开一条成片，也不要改打字机。
- 要给别的位移加预备、跟随或过冲。引用 `MotionPresets`，不要另开一条成片，也不要改已有组件的默认路径。
- 要在标题或讲解下面垫一块淡的循环背景。引用 `AmbientLoop`，不要另开一条成片，也不要改已有组件的默认路径。
- 要计一个有出处的整数，从起点计到终点。引用 `CountUp`，不要另开一条成片，也不要改已有画面的默认路径。没有出处的数字不上屏。不要做成环形百分数。
- 要在二维画幅上摇、俯仰，并轻微推进。引用 `PlanarCamera`，不要另开一条成片，也不要改已有画面的默认路径。不要把它做成三维场景，也不要拿它代替 `space-onelongtake`。
- 要让一组通用图标按节拍弹出。引用 `IconStagger`，不要另开一条成片，也不要改已有画面的默认路径。不要把它做成标志墙。
- 要把已经站稳的界面走查放进一个屏幕里。引用 `DeviceFrame`，不要另开一条成片，也不要改已有画面的默认路径。不要做成圆角手持设备或三维样机。
- 要放一个有出处的百分数，让一道环沿弧线填到那个数然后停住。引用 `RingPercent`，不要另开一条成片，也不要改已有画面的默认路径。没有出处的数字不上屏。不要把它做成 `CountUp`，也不要做成日历格或公式累加。
- 要在二维格子里标出有出处的日期，让日子落到格子上然后停住。引用 `CalendarGrid`，不要另开一条成片，也不要改已有画面的默认路径。没有出处的日期不上屏。不要把它做成产品日历，也不要做成公式累加。
- 要把有出处的几项加到一个合计上，让各项逐个显现然后停住。引用 `FormulaStack`，不要另开一条成片，也不要改已有画面的默认路径。没有出处的数字不上屏。不要把它做成 `CountUp`，也不要做成环形百分数或日历格。
- 已有 holdmotion 仓库，需要改文案、改时间线、截帧验收。

## 何时不要使用

- 宿主不能跑 Node，却被要求直接交 MP4。此时只写时间线 JSON 和工程改动，并说明渲染要到能跑 CLI 的机器上。
- 用户要复刻某位作者的栏头、皮肤、吉祥物或品牌包装。
- 用户要地图、公式动画引擎、剪映或专业剪辑工程导出、角色骨骼。这些不在库里，也不要临时新造。
- 把 `space-onelongtake` 塞进 `oral-timeline`，或在硬切合成里加连续运镜。
- 把 `promo-sequence` 和 `space-onelongtake` 放进同一个合成，或把宣传节奏塞进硬切时间线。
- 把 `intro-open` 和 `space-onelongtake` 放进同一个合成，把片头塞进硬切时间线，或把它当成 `ChapterBumper` 再切进一课。
- 把 `ui-feature-walk` 和 `space-onelongtake` 放进同一个合成，把走查塞进硬切时间线，或把它做成某个产品的界面、标志或三维样机。
- 把 `diagram-explain` 和 `space-onelongtake` 放进同一个合成，把示意图塞进硬切时间线，或把它做成两列数字对照、统计图、球体标志。
- 把 `page-scroll` 和 `space-onelongtake` 放进同一个合成，把页面滚动塞进硬切时间线，或把它做成口播课、长卷相机、设备框、滚动条或悬停按钮。
- 把 `scroll-camera` 和 `space-onelongtake` 放进同一个合成，把长卷相机塞进硬切时间线，或把它做成口播课、固定窗、平面推摇或设备框。
- 用户要复刻某一条宣传成片、发布会包装、片头 ident、界面走查、示意图或品牌皮肤。`promo-sequence` 只给节奏骨架。`intro-open` 只给冷开场或短 ident 的骨架。`ui-feature-walk` 只给通用界面层的骨架。`diagram-explain` 只给一张关系图的骨架。
- 把 `TypewriterLine` 当成一条新的成片模版，或把它和 `space-onelongtake` 放进同一个合成。
- 在默认的 `lock-settle` 上再叠一次逐字或乱码。
- 把 `MaskReveal` 当成一条新的成片模版，或把它和 `space-onelongtake` 放进同一个合成。
- 把遮罩做成液态、故障或碎裂，或把它叠进打字机和标题锁。
- 把 `MotionPresets` 当成一条新的成片模版，或把它和 `space-onelongtake` 放进同一个合成。
- 把预备、跟随或过冲叠进默认的 `lock-settle`、打字机或遮罩。
- 把 `AmbientLoop` 当成一条新的成片模版，或把它和 `space-onelongtake` 放进同一个合成。
- 把 `phase-drift` 叠进默认的 `lock-settle`、打字机、遮罩或运动预设。
- 把循环背景的两个不同相位当成停稳帧。
- 把 `CountUp` 当成一条新的成片模版，或把它和 `space-onelongtake` 放进同一个合成。
- 没有出处仍把整数画上屏，或把 `CountUp` 做成环形百分数。
- 把 `PlanarCamera` 当成一条新的成片模版，或把它和 `space-onelongtake` 放进同一个合成。
- 把平面推摇做成三维场景，或用它代替一镜。
- 把 `IconStagger` 当成一条新的成片模版，或把它和 `space-onelongtake` 放进同一个合成。
- 把图标做成可辨识标志墙，或再开一种点亮。
- 在 `scroll-settle` 之外再加一次主运动，或把页面滚动做成长卷相机、设备框或悬停按钮。
- 在 `travel-settle` 之外再加一次主运动，或把长卷相机做成固定窗、平面推摇或设备框。
- 把 `DeviceFrame` 当成一条新的成片模版，或把它和 `space-onelongtake` 放进同一个合成。
- 把设备框做成圆角手持设备、透视机身，或再开一种走查。
- 把 `RingPercent` 当成一条新的成片模版，或把它和 `space-onelongtake` 放进同一个合成。
- 没有出处仍把百分数画上屏，或把 `RingPercent` 做成日历格、公式累加或一根条。
- 把 `CalendarGrid` 当成一条新的成片模版，或把它和 `space-onelongtake` 放进同一个合成。
- 没有出处仍把日期画上屏，或把 `CalendarGrid` 做成产品日历、公式累加或环形百分数。
- 把 `FormulaStack` 当成一条新的成片模版，或把它和 `space-onelongtake` 放进同一个合成。
- 没有出处仍把合计画上屏，或把 `FormulaStack` 做成环形百分数、日历格或一次单独的计数。
- `references/templates.md` 里没有的 id。没有门禁记录的模版不能选。`TypewriterLine`、`MaskReveal`、`MotionPresets`、`AmbientLoop`、`CountUp`、`PlanarCamera`、`IconStagger`、`DeviceFrame`、`RingPercent`、`CalendarGrid` 和 `FormulaStack` 虽然登记了，它们登记的是组件能力，不能当成成片路径来选。

## 步骤

1. 判断这条片子是动效、口播、一镜，还是宣传节奏。动效选 `title-lock`、`method-cards`、`data-compare` 或 `HookQuestionLockup`。口播或横屏课选 `landscape-lesson`，竖屏讲解选 `portrait-explain`。多幕硬切按 `references/timeline.md` 写成 `oral-timeline`。空时间线仍然合法。不要往 `voice` 里塞一个不存在的音频，然后声称已经出口播成片。一镜只选 `space-onelongtake`，不要再选一个硬切模版放进同一个合成。宣传节奏只选 `promo-sequence`，`rhythm` 用 `features` 或 `release`。不要再选一镜或硬切放进同一个合成。片头只选 `intro-open`，`open` 用 `cold` 或 `ident`。不要把它写成带序号的章节过门，也不要再选一镜或硬切放进同一个合成。没有片头需求时，不要为了过关再加一条片头。界面走查只选 `ui-feature-walk`，`walk` 用 `overlay`、`segment` 或 `steps`。句子复用 `StaggerList`。不要再选一镜或硬切放进同一个合成。没有走查需求时，不要为了过关再加一条界面走查。示意图解只选 `diagram-explain`，`diagram` 用 `flow`、`matrix` 或 `venn`。不要再选一镜或硬切放进同一个合成。没有示意图需求时，不要为了过关再加一张图。有出处的数字对照仍选 `data-compare`，不要把统计数字写进这张图。打字机行不是第 1 步里的成片选项。要逐字或乱码时，仍选原来的成片，只把 `TypeLockup` 的 `reveal` 设为 `type` 或 `scramble`。不要为了过关再加一条打字机成片。遮罩显现不是第 1 步里的成片选项。要揭开一块画面或一行字时，用 `MaskReveal`，`wipe` 设为 `mask` 或 `shape`。不要为了过关再加一条遮罩成片，也不要改 `TypewriterLine`。运动预设不是第 1 步里的成片选项。要预备、跟随或过冲时，引用 `MotionPresets`，`preset` 设为 `anticipate`、`follow` 或 `overshoot`。不要为了过关再加一条预设成片，也不要改已有组件的默认路径。背景循环不是第 1 步里的成片选项。要一块淡的循环背景时，引用 `AmbientLoop`。不要为了过关再加一条背景成片，也不要改已有组件的默认路径。截帧按周期相位，不要把不同相位写成相同。数字递增不是第 1 步里的成片选项。要计一个有出处的整数时，引用 `CountUp`。不要为了过关再加一条计数成片，也不要改 `data-compare` 或 `diagram-explain` 的默认画面。没有出处的数字仍然不上屏。平面推摇不是第 1 步里的成片选项。要在二维画幅上摇、俯仰并轻微推进时，引用 `PlanarCamera`。不要为了过关再加一条推摇成片，也不要改宣传、片头、讲解或一镜的默认画面。不要把它做成三维场景。图标交错不是第 1 步里的成片选项。要让一组通用图标按节拍弹出时，引用 `IconStagger`。不要为了过关再加一条图标成片，也不要改已有画面的默认路径。不要把它做成标志墙。页面滚动只选 `page-scroll`。固定窗里一页单向滚过，三句要点依次进窗，然后停住。不要再选一镜或硬切放进同一个合成。没有滚动需求时，不要为了过关再加一条页面滚动。不要把它写成口播课或长卷相机。长卷相机只选 `scroll-camera`。相机沿一条长卷只往一个方向走到三站，然后停住。不要再选一镜、硬切或页面滚动放进同一个合成。没有长卷需求时，不要为了过关再加一条长卷相机。不要把它写成平面推摇或固定窗。设备框不是第 1 步里的成片选项。要把已经站稳的浮层走查放进一个屏幕时，引用 `DeviceFrame`。不要为了过关再加一条设备成片，也不要改走查、页面滚动或长卷相机的默认画面。不要把它做成三维样机。环形百分数不是第 1 步里的成片选项。要让一道环沿弧线填到有出处的百分数时，引用 `RingPercent`。不要为了过关再加一条环形成片，也不要改 `CountUp` 或 `data-compare` 的默认画面。没有出处的数字仍然不上屏。不要把它做成日历格或公式累加。日历格不是第 1 步里的成片选项。要让一组有出处的日期落到二维格子里时，引用 `CalendarGrid`。不要为了过关再加一条日历成片，也不要改 `RingPercent` 或 `CountUp` 的默认画面。没有出处的日期仍然不上屏。不要把它做成产品日历或公式累加。公式累加不是第 1 步里的成片选项。要把有出处的几项加到合计上时，引用 `FormulaStack`。不要为了过关再加一条公式成片，也不要改 `CountUp`、`RingPercent` 或 `CalendarGrid` 的默认画面。没有出处的数字仍然不上屏。不要把它做成环形百分数或日历格。
2. 写设计计划，再动颜色和运动。计划里要有题材、观众、主任务，以及 4 到 6 个命名色。一条影片最多选用一种命名风格，词表在 `references/styles.md`。没有点名就走极简取向，色板仍是夜门，不要改成白纸。钩子问句也先走极简，不要因为是钩子就换成极繁。没有计划，不准改 `src/tokens.ts`，也不准加第二种主运动。
3. 只从 `references/templates.md` 里选状态为「通过」的 id。层级是眉题、序号、中文主标题、一行题解，列表最多三句。字幕如果要出现，用 `CaptionLayer`，放在安全区下缘 144 像素里。
4. 改文案。用这支片子自己的句子。对照 `references/constitution.md`。标题里的 `emphasis` 必须是标题中的一个词，而且只出现一次，整句不能都变成锁色。
5. 硬切和动效标题只用一次主运动：`lock-settle`，然后停住阅读。规则见 `references/motion.md`。不要给每一行都做上移淡入。`space-onelongtake` 不用这次锁定位移，改用预示、过冲、跟随和共享速度，先挂在标题和相机上。`promo-sequence` 也不用这次锁定位移。它的主运动是 `stagger-beat`：条目按节拍横向锁进已经留好的位置，然后停住。标题这一幕保持不动。`intro-open` 的主运动是词汇里已有的 `black-open-then-title`：夜场先空着，再把已经有的 `TypeLockup` 锁上。不要另写一套标题锁，也不要再加一次淡入。`ui-feature-walk` 的主运动仍是 `stagger-beat`。标题不动。浮层、分段和步骤跟同一套节拍，不另做一次位移。`TypewriterLine` 只有在 `TypeLockup` 传入 `reveal` 时才替换这一次进入：`type` 用 `type-on`，`scramble` 用 `scramble-resolve`。不传时不要改 `lock-settle`。不要两种叠在同一标题上。`MaskReveal` 的主运动由 `wipe` 决定：`mask` 是 `mask-reveal` 与 `mask-transition`，二者是同一次擦除；`shape` 是 `shape-transition`。内容不位移，不淡入。不要做成液态、故障或碎裂。`MotionPresets` 的主运动由 `preset` 决定：`anticipate` 是 `wind-back`，`follow` 是 `trail-settle`，`overshoot` 是 `past-return`。句子不位移。不要把它叠进默认的 `lock-settle`。`AmbientLoop` 的主运动是 `phase-drift`。短横线一个周期横移一格，画面回到开头。前景的字不位移。不要把它叠进默认的 `lock-settle`，也不要把两个不同相位当成停稳。`diagram-explain` 的主运动由 `diagram` 决定。`flow` 和 `matrix` 是 `stagger-beat`：标题不动，框、连线和格子跟同一套节拍。`venn` 是词汇里已有的 `venn-overlap-reveal`：两个圆先在，重叠处再揭开。不要再加一次 `lock-settle`，也不要让图淡入。`CountUp` 的主运动是 `count-settle`。一个有出处的整数从起点计到终点，然后停住。标题不动。不要把它叠进默认的 `lock-settle`，也不要做成环形百分数。`PlanarCamera` 的主运动是 `planar-settle`。一块二维平面摇、俯仰并轻微推进，然后停住。标题不另做 `lock-settle`。不要把它叠进默认的 `lock-settle`，也不要做成三维场景。`IconStagger` 的主运动是 `pop-settle`。三枚通用图标按 `stagger-beat` 的节拍从尺度 0 收到 1，然后停住。标题不动。不要把它叠进默认的 `lock-settle`，也不要做成标志墙。`page-scroll` 的主运动是 `scroll-settle`。一页沿一个方向滚过固定的窗，一句完全进窗才算这一拍到位，然后停住。节拍沿用 `stagger-beat` 的入场帧，句子不横移。标题不动。不要再加一次 `lock-settle`，也不要让句子淡入。`scroll-camera` 的主运动是 `travel-settle`。相机沿长卷只往一个方向走，一站占满画幅才算这一拍到位，然后停住。节拍沿用 `stagger-beat` 的入场帧。标题跟着第一站走，不另做 `lock-settle`。不要再加一次位移，也不要让句子淡入。不要用 `PlanarCamera` 代替这次行走。`DeviceFrame` 的框位移始终是 0，不新起运动词。屏里仍是 `stagger-beat`，走查仍是 `overlay`。不要再加一次位移，也不要让框透视。`RingPercent` 的主运动是 `ring-settle`。一道环沿弧线填到写明的百分数，然后停住。环心整数是这次填色的读数，不是另一次 `count-settle`。标题不动。不要把它叠进默认的 `lock-settle`，也不要做成日历格或公式。`CalendarGrid` 的主运动是 `date-settle`。有出处的日子按 `stagger-beat` 落到自己的格子里，然后停住。标题不动。不要把它叠进默认的 `lock-settle`，也不要做成产品日历或公式。`FormulaStack` 的主运动是 `sum-settle`。有出处的各项按 `stagger-beat` 逐个显现，合计是已经显现的各项之和，然后停住。标题不动。不要把它叠进默认的 `lock-settle`，也不要做成环形百分数或日历格。
6. 硬切模版在信息停稳之后再切。`landscape-lesson`、`portrait-explain` 和 `oral-timeline` 是硬切。`space-onelongtake` 是一镜，中途不切。`promo-sequence` 是一条合成里的节拍，不切，也不运镜。`intro-open` 是一条合成里的片头，不切，也不运镜，也不接一课。`ui-feature-walk` 是一条合成里的界面层，不切，也不运镜，也不接一镜。`TypewriterLine` 不是一条成片，也不要放进一镜。`MaskReveal` 不是一条成片，也不要放进一镜。`MotionPresets` 不是一条成片，也不要放进一镜。`AmbientLoop` 不是一条成片，也不要放进一镜。`diagram-explain` 是一条合成里的一张关系图，不切，也不运镜，也不接一镜。`CountUp` 不是一条成片，也不要放进一镜。`PlanarCamera` 不是一条成片，也不要放进一镜。`IconStagger` 不是一条成片，也不要放进一镜。`page-scroll` 是一条合成里的页面滚动，不切，也不运镜，也不接一镜，也不是口播课。`scroll-camera` 是一条合成里的长卷相机，不切，也不接一镜，也不是口播课，也不是那一页固定窗。`DeviceFrame` 不是一条成片，也不要放进一镜。`RingPercent` 不是一条成片，也不要放进一镜。`CalendarGrid` 不是一条成片，也不要放进一镜。`FormulaStack` 不是一条成片，也不要放进一镜。不要在同一个合成里混用。
7. 渲染和验收。在仓库根目录运行 `npm run still`，或按 `references/acceptance.md` 截单帧。失败就停，留下 props 和帧。不要换一个模版假装成功。

## 失败条件

下面任一成立，就停止出片，不要交：

- 设计计划缺题材、观众或主任务。
- 标题或主字幕换一个主语仍然成立。
- 画面上出现没有出处的数字。章节序号 `01` 不是数据。
- 清单没有挑选标准，或超过三项。
- `emphasis` 不在标题里、出现不止一次，或长到整句都是锁色。
- 一幕里有两次主运动，或每张卡都上移淡入。
- 硬切发生在文字还在滑动的时候。
- 硬切合成里出现连续运镜，或 `space-onelongtake` 里出现硬切。
- `promo-sequence` 和一镜或硬切放在同一个合成里。
- 宣传节奏里条目上移淡入，或在 `stagger-beat` 之外再加一次 `lock-settle`。
- `intro-open` 和一镜或硬切放在同一个合成里，或被写成带章节序号的过门。
- 片头在 `black-open-then-title` 之外再加一次主运动，或让标题淡入。短 ident 的门如果自己再位移，也算第二次主运动。
- `ui-feature-walk` 和一镜或硬切放在同一个合成里。
- 走查在 `stagger-beat` 之外再加一次 `lock-settle`，或让界面层淡入、上移。
- 把 `TypewriterLine` 当成成片模版，或把它和一镜放在同一个合成里。
- 默认标题锁在 `lock-settle` 之外再加 `type-on` 或 `scramble-resolve`。
- 打字机行在落定前淡入、位移，或用随机噪声做乱码。
- 锁黄用在乱码占位字上。
- 把 `MaskReveal` 当成成片模版，或把它和一镜放在同一个合成里。
- 遮罩默认使用液态、故障或碎裂。
- 在 `mask-reveal` 或 `shape-transition` 上再让内容位移或淡入。
- 把 `MotionPresets` 当成成片模版，或把它和一镜放在同一个合成里。
- 把 `wind-back`、`trail-settle` 或 `past-return` 叠进默认的 `lock-settle`、打字机或遮罩。
- 把 `AmbientLoop` 当成成片模版，或把它和一镜放在同一个合成里。
- 把 `phase-drift` 叠进默认的 `lock-settle`、打字机、遮罩或运动预设。
- 把循环背景的两个不同相位当成停稳帧。
- 锁黄用在序号、分段、步骤、浮层、预设的竖条、循环背景的短横线、示意图的框、格、圆或连线上。
- `diagram-explain` 和一镜或硬切放在同一个合成里。
- 示意图在 `stagger-beat` 或 `venn-overlap-reveal` 之外再加一次 `lock-settle`，或让图淡入、上移。
- 示意图上出现没有出处的统计数字，或把 `diagram-explain` 画成两列对照条。
- 把 `CountUp` 当成成片模版，或把它和一镜放在同一个合成里。
- 没有出处仍把整数画上屏，或把 `CountUp` 做成环形百分数。
- 把 `count-settle` 叠进默认的 `lock-settle`、打字机、遮罩、运动预设或循环背景。
- 把 `PlanarCamera` 当成成片模版，或把它和一镜放在同一个合成里。
- 把 `planar-settle` 叠进默认的 `lock-settle`、打字机、遮罩、运动预设、循环背景或计数。
- 把平面推摇做成三维场景，或用 `useFrame()` 去推一台三维相机。
- 把 `IconStagger` 当成成片模版，或把它和一镜放在同一个合成里。
- 把 `pop-settle` 叠进默认的 `lock-settle`、打字机、遮罩、运动预设、循环背景、计数或平面推摇。
- 把图标做成可辨识标志墙，或再开一种点亮。
- `page-scroll` 和一镜或硬切放在同一个合成里。
- 页面滚动在 `scroll-settle` 之外再加一次 `lock-settle`，或让句子淡入、横移。
- 把页面滚动做成长卷相机、设备框、滚动条或悬停按钮。
- `scroll-camera` 和一镜或硬切放在同一个合成里。
- 长卷相机在 `travel-settle` 之外再加一次 `lock-settle`，或让句子淡入。
- 把长卷相机做成固定窗、平面推摇、设备框或悬停按钮。
- 把设备框做成圆角手持设备、透视机身，或一条新的走查成片。
- 把 `RingPercent` 当成成片模版，或把它和一镜放在同一个合成里。
- 没有出处仍把百分数画上屏，或把环形百分数做成日历格、公式累加或一根条。
- 把 `ring-settle` 叠进默认的 `lock-settle`、打字机、遮罩、运动预设、循环背景或计数。
- 把 `CalendarGrid` 当成成片模版，或把它和一镜放在同一个合成里。
- 没有出处仍把日期画上屏，或把日历格做成产品日程、公式累加或一道环。
- 把 `date-settle` 叠进默认的 `lock-settle`、打字机、遮罩、运动预设、循环背景、计数或环形百分数。
- 把 `FormulaStack` 当成成片模版，或把它和一镜放在同一个合成里。
- 没有出处仍把合计画上屏，或把公式累加做成环形百分数、日历格或一次单独的计数。
- 把 `sum-settle` 叠进默认的 `lock-settle`、打字机、遮罩、运动预设、循环背景、计数、环形百分数或日历格。
- 画面上出现设备样机、产品名或标志。
- 画面上出现二维码、联系方式、外站引导、他人标志，或「由模型生成」这类声明。
- 一条影片用了两种以上的命名风格，或没写设计计划就离开极简。
- 使用了纸色暖底配陶土强调。默认色以 `references/tokens.md` 为准。
- 锁黄用在序号、对照数字或第二条强调上。
- 字幕画出安全区下缘 144 像素，或盖住主标题。
- 人声没有挂上，却把成片说成字幕已经锁进人声。
- 验收命令非 0。此时保留命令输出和截帧，不要重选模版蒙混。

故意写错的例子在 `assets/examples/fixtures/`。它们必须不能通过 schema。

## 第 1 周模版

| id | 做什么 | 示例 |
| --- | --- | --- |
| `SafeFrame` | 安全区。底带留给字幕 | 合成 `SafeFrame` |
| `TypeLockup` | 标题锁。一词一色，一次到位 | `assets/examples/type-lockup.json` |
| `ChapterBumper` | 章节过门。序号是安静的索引，标题是英雄级 | `assets/examples/chapter-bumper.json` |
| `title-lock` | 动效成片 | `assets/examples/title-lock.json` |
| `landscape-lesson` | 横屏课 / 口播画面。先过门，硬切到一课 | `assets/examples/landscape-lesson.json` |

## 第 2 周模版

| id | 做什么 | 示例 |
| --- | --- | --- |
| `portrait-explain` | 竖屏讲解。先过门，再硬切到一课 | `assets/examples/portrait-explain.json` |
| `method-cards` | 方法卡。最多三项，标准写在题解上 | `assets/examples/method-cards.json` |
| `data-compare` | 有出处的字号对照 | `assets/examples/data-compare.json` |
| `HookQuestionLockup` | 钩子问句。仍是极简 | `assets/examples/hook-question.json` |
| `CaptionLayer` | 一行字幕，落在下缘 144 像素 | `assets/examples/caption-layer.json` |
| `oral-timeline` | 口播硬切。人声轨可以留空 | `assets/examples/oral-timeline.json` |

口播时间线的空示例仍是 `assets/examples/oral-timeline.empty.json`。它表示还没有素材。字段说明在 `references/timeline.md`。

## 一镜

| id | 做什么 | 示例 |
| --- | --- | --- |
| `space-onelongtake` | 相机连续，一镜穿过一扇固定的门。标题晚于相机停下 | `assets/examples/space-onelongtake.json` |

## 宣传节奏

| id | 做什么 | 示例 |
| --- | --- | --- |
| `promo-sequence` | 功能点依次出场，或发布节拍依次推进。不讲某一个品牌的故事 | `assets/examples/promo-sequence.json`，发布节拍是 `assets/examples/promo-sequence-release.json` |
| `StaggerList` | 一组条目按节拍锁进预留位置。序号保持静字 | 被 `promo-sequence` 和 `ui-feature-walk` 使用，不单独成片 |

`rhythm` 为 `features` 时是功能点依次出场，为 `release` 时是发布节拍。两条都停在三条以内。没有登记门禁的 id 仍然不能选。

## 片头

| id | 做什么 | 示例 |
| --- | --- | --- |
| `intro-open` | 冷开场到标题锁定，或短 ident。不是课中章节过门。标题锁复用 `TypeLockup` | `assets/examples/intro-open.json`，短 ident 是 `assets/examples/intro-open-ident.json` |

`open` 为 `cold` 时是冷开场，为 `ident` 时是短 ident。两条都不带章节序号。没有登记门禁的 id 仍然不能选。片头不是过关必须交出的成片。

## 界面走查

| id | 做什么 | 示例 |
| --- | --- | --- |
| `ui-feature-walk` | 浮层打开、分段切换，或步骤指示。不复刻某一个产品的界面。句子复用 `StaggerList` | `assets/examples/ui-feature-walk.json`，分段是 `assets/examples/ui-feature-walk-segment.json`，步骤是 `assets/examples/ui-feature-walk-steps.json` |

`walk` 为 `overlay` 时是浮层打开，为 `segment` 时是分段切换，为 `steps` 时是步骤指示。三条都停在三条以内。序号保持静字。没有登记门禁的 id 仍然不能选。界面走查不是过关必须交出的成片。

## 示意图解

| id | 做什么 | 示例 |
| --- | --- | --- |
| `diagram-explain` | 流程、矩阵，或维恩。讲清一个关系。不重做两列数字对照 | `assets/examples/diagram-explain.json`，矩阵是 `assets/examples/diagram-explain-matrix.json`，维恩是 `assets/examples/diagram-explain-venn.json` |

`diagram` 为 `flow` 时是流程，为 `matrix` 时是矩阵，为 `venn` 时是维恩。流程和矩阵的主运动是 `stagger-beat`。维恩的主运动是 `venn-overlap-reveal`。序号保持静字。没有出处的数字不上这张图。有出处的数字对照仍用 `data-compare`。没有登记门禁的 id 仍然不能选。示意图解不是过关必须交出的成片。

## 页面滚动

| id | 做什么 | 示例 |
| --- | --- | --- |
| `page-scroll` | 固定窗里一页单向滚过，三句要点依次进窗，然后停住。不是口播课，也不是长卷相机 | `assets/examples/page-scroll.json` |

只有一种滚动。主运动是 `scroll-settle`。节拍沿用 `stagger-beat` 的入场帧，句子不调用 `StaggerList`。序号保持静字。没有登记门禁的 id 仍然不能选。页面滚动不是过关必须交出的成片。不要做成长卷相机，也不要画设备框。

## 长卷相机

| id | 做什么 | 示例 |
| --- | --- | --- |
| `scroll-camera` | 相机沿一条长卷只往一个方向走到三站，然后停住。不是固定窗，也不是一镜 | `assets/examples/scroll-camera.json` |

只有一种长卷。主运动是 `travel-settle`。节拍沿用 `stagger-beat` 的入场帧，句子不调用 `StaggerList`，也不调用 `PlanarCamera`。序号保持静字。锁黄只在第一站的标题里。没有登记门禁的 id 仍然不能选。长卷相机不是过关必须交出的成片。不要做成固定窗，也不要画设备框。

## 组件能力

| id | 做什么 | 示例 |
| --- | --- | --- |
| `TypewriterLine` | 接在 `TypeLockup` 上的进入。逐字显现，或乱码显现。不是成片模版 | `assets/examples/typewriter.json`，乱码是 `assets/examples/typewriter-scramble.json` |
| `MaskReveal` | 用遮罩或一个圆揭开一块画面和一行字。不是成片模版 | `assets/examples/mask-reveal.json`，图形擦除是 `assets/examples/mask-shape.json` |
| `MotionPresets` | 预备、跟随或过冲。供别的模版引用。不是成片模版 | `assets/examples/presets.json`，跟随是 `assets/examples/presets-follow.json`，过冲是 `assets/examples/presets-overshoot.json` |
| `AmbientLoop` | 淡的几何背景循环。供别的模版引用。不是成片模版 | `assets/examples/ambient-loop.json` |
| `CountUp` | 有出处的整数从起点计到终点。供别的模版引用。不是成片模版 | `assets/examples/count-up.json` |
| `PlanarCamera` | 二维画幅上摇、俯仰并轻微推进。供别的模版引用。不是成片模版 | `assets/examples/planar-camera.json` |
| `IconStagger` | 三枚通用图标按节拍弹出。供别的模版引用。不是成片模版 | `assets/examples/icon-stagger.json` |
| `DeviceFrame` | 直角等宽的平面描边，屏里放已经站稳的浮层走查。供别的模版引用。不是成片模版 | `assets/examples/device-frame.json` |
| `RingPercent` | 一道环沿弧线填到有出处的百分数，然后停住。供别的模版引用。不是成片模版 | `assets/examples/ring-percent.json` |
| `CalendarGrid` | 有出处的日期落到二维格子里，然后停住。供别的模版引用。不是成片模版 | `assets/examples/calendar-grid.json` |
| `FormulaStack` | 有出处的各项逐个显现并累加到合计，然后停住。供别的模版引用。不是成片模版 | `assets/examples/formula-stack.json` |

`reveal` 为 `type` 时是 `type-on`，为 `scramble` 时是 `scramble-resolve`。两条演示共用 `TypewriterLine` 这一个组件 id。不传 `reveal` 时，已有标题锁仍走 `lock-settle`。演示合成只证明能跑，不能拿它代替 `title-lock` 或其他成片。不要和一镜放进同一个合成。

`wipe` 为 `mask` 时是 `mask-reveal` 与 `mask-transition`，为 `shape` 时是 `shape-transition`。两条演示共用这一个组件 id。不改 `TypewriterLine`，也不改 `TypeLockup`。演示合成只证明能跑，不能拿它代替其他成片。不要和一镜放进同一个合成。默认不做液态、故障或碎裂。

`preset` 为 `anticipate` 时是 `wind-back`，为 `follow` 时是 `trail-settle`，为 `overshoot` 时是 `past-return`。三条演示共用 `MotionPresets` 这一个组件 id。不改已有组件的默认路径。演示合成只证明三种时序能跑，不能拿它代替其他成片。不要和一镜放进同一个合成。

`AmbientLoop` 只有一种几何循环，运动是 `phase-drift`。不改已有组件的默认路径。演示合成只证明这块背景能循环，不能拿它代替其他成片。不要和一镜放进同一个合成。截帧按周期相位：同一相位必须相同，不同相位必须不同。

`CountUp` 只有一种整数计数，运动是 `count-settle`。端点要有出处，出处写在画面上。不改已有画面的默认路径。演示合成只证明这个数能计完并停住，不能拿它代替其他成片。不要和一镜放进同一个合成。不要做成环形百分数。

`PlanarCamera` 只有一种平面推摇，运动是 `planar-settle`。摇、俯仰和轻微推进是同一次运动。不改已有画面的默认路径。演示合成只证明这块平面能停住，不能拿它代替其他成片。不要和一镜放进同一个合成。不要做成三维场景。

`IconStagger` 只有一种图标弹出，运动是 `pop-settle`。节拍沿用 `stagger-beat`。不改已有画面的默认路径。演示合成只证明这三枚能弹出并停住，不能拿它代替其他成片。不要和一镜放进同一个合成。不要做成标志墙。

`DeviceFrame` 只有一种直角描边。框本身不动，不新起运动词。屏里仍是已经站稳的浮层走查，运动仍是 `stagger-beat`。不改已有画面的默认路径。演示合成只证明这个框能把走查放进屏幕，不能拿它代替其他成片。不要和一镜放进同一个合成。不要做成圆角手持设备或三维样机。

`RingPercent` 只有一种弧。运动是 `ring-settle`。终点要有出处，出处写在画面上。环心整数是这次填色的读数，复用已有的计数取整，不把 `CountUp` 的横排放进环心。不改已有画面的默认路径。演示合成只证明这道环能填完并停住，不能拿它代替其他成片。不要和一镜放进同一个合成。不要做成日历格或公式累加。

`CalendarGrid` 只有一种格子。运动是 `date-settle`。节拍沿用 `stagger-beat`。日子要有出处，出处写在画面上。不改已有画面的默认路径。演示合成只证明这些日子能落下并停住，不能拿它代替其他成片。不要和一镜放进同一个合成。不要做成产品日历或公式累加。

`FormulaStack` 只有一种加法。运动是 `sum-settle`。节拍沿用 `stagger-beat`。各项要有出处，出处写在画面上。合计是已经显现的各项之和，不把 `CountUp` 的横排放进这一列。不改已有画面的默认路径。演示合成只证明这些项能加完并停住，不能拿它代替其他成片。不要和一镜放进同一个合成。不要做成环形百分数或日历格。

## 命令

在 holdmotion 仓库根目录：

```bash
npm install
npm run validate
npm run still
npm run demo
npm run demo:lesson
npm run demo:portrait
npm run demo:cards
npm run demo:compare
npm run demo:hook
npm run demo:caption
npm run cut
npm run demo:onelongtake
npm run demo:promo
npm run demo:promo:release
npm run demo:intro
npm run demo:intro:ident
npm run demo:ui
npm run demo:ui:segment
npm run demo:ui:steps
npm run demo:typewriter
npm run demo:typewriter:scramble
npm run demo:mask
npm run demo:mask:shape
npm run demo:presets
npm run demo:presets:follow
npm run demo:presets:overshoot
npm run demo:ambient
npm run demo:diagram
npm run demo:diagram:matrix
npm run demo:diagram:venn
npm run demo:countup
npm run demo:planar
npm run demo:icons
npm run demo:scroll
npm run demo:scrollcam
npm run demo:device
npm run demo:ring
npm run demo:calendar
npm run demo:formula
npm test
npm run accept
npx remotion studio
```

`npm run demo` 渲染 `title-lock`。`npm run demo:lesson` 渲染没有人声的横屏课。两条都还要能跑。第 2 周另有竖屏、方法卡、对照、问句、字幕预览，以及 `npm run cut`。`cut` 读取 `assets/examples/oral-timeline.json`，不附带人声。`npm run demo:onelongtake` 渲染一镜。`npm run demo:promo` 渲染功能点依次出场，`npm run demo:promo:release` 渲染发布节拍。`npm run demo:intro` 渲染冷开场，`npm run demo:intro:ident` 渲染短 ident。`npm run demo:ui` 渲染浮层打开，`npm run demo:ui:segment` 渲染分段切换，`npm run demo:ui:steps` 渲染步骤指示。`npm run demo:typewriter` 渲染打字机进入，`npm run demo:typewriter:scramble` 渲染乱码显现。这两条只证明 `TypewriterLine` 能跑，不是一条新的成片路径。`npm run demo:mask` 渲染遮罩显现，`npm run demo:mask:shape` 渲染图形擦除。这两条只证明 `MaskReveal` 能跑，不是一条新的成片路径。`npm run demo:presets` 渲染预备，`npm run demo:presets:follow` 渲染跟随，`npm run demo:presets:overshoot` 渲染过冲。这三条只证明 `MotionPresets` 能跑，不是一条新的成片路径。`npm run demo:ambient` 渲染背景循环。这一条只证明 `AmbientLoop` 能跑，不是一条新的成片路径。`npm run demo:diagram` 渲染流程，`npm run demo:diagram:matrix` 渲染矩阵，`npm run demo:diagram:venn` 渲染维恩。`npm run demo:countup` 渲染数字递增。这一条只证明 `CountUp` 能跑，不是一条新的成片路径。`npm run demo:planar` 渲染平面推摇。这一条只证明 `PlanarCamera` 能跑，不是一条新的成片路径。`npm run demo:icons` 渲染图标交错。这一条只证明 `IconStagger` 能跑，不是一条新的成片路径。`npm run demo:scroll` 渲染页面滚动。`npm run demo:scrollcam` 渲染长卷相机。`npm run demo:device` 渲染设备框。这一条只证明 `DeviceFrame` 能跑，不是一条新的成片路径。`npm run demo:ring` 渲染环形百分数。这一条只证明 `RingPercent` 能跑，不是一条新的成片路径。`npm run demo:calendar` 渲染日历格。这一条只证明 `CalendarGrid` 能跑，不是一条新的成片路径。`npm run demo:formula` 渲染公式累加。这一条只证明 `FormulaStack` 能跑，不是一条新的成片路径。`npm run still` 把约定帧写到 `docs/gates/frames/`。二维帧仍对哈希，新帧只追加。一镜的帧对像素差，见 `references/acceptance.md`。背景循环按周期相位取帧，不把不同相位写成相同。

检查通过只需要其中一种成片：动效用 `npm run demo`，口播硬切用 `npm run cut`。一镜是另选的 `npm run demo:onelongtake`。宣传节奏是另选的 `npm run demo:promo`。片头是另选的 `npm run demo:intro`。界面走查是另选的 `npm run demo:ui`。打字机行是组件演示 `npm run demo:typewriter`，不是必须交出的另一种成片。遮罩显现是组件演示 `npm run demo:mask`，也不是必须交出的另一种成片。运动预设是组件演示 `npm run demo:presets`，也不是必须交出的另一种成片。背景循环是组件演示 `npm run demo:ambient`，也不是必须交出的另一种成片。示意图解是另选的 `npm run demo:diagram`。数字递增是组件演示 `npm run demo:countup`，也不是必须交出的另一种成片。平面推摇是组件演示 `npm run demo:planar`，也不是必须交出的另一种成片。图标交错是组件演示 `npm run demo:icons`，也不是必须交出的另一种成片。页面滚动是另选的 `npm run demo:scroll`。长卷相机是另选的 `npm run demo:scrollcam`。设备框是组件演示 `npm run demo:device`，也不是必须交出的另一种成片。环形百分数是组件演示 `npm run demo:ring`，也不是必须交出的另一种成片。日历格是组件演示 `npm run demo:calendar`，也不是必须交出的另一种成片。公式累加是组件演示 `npm run demo:formula`，也不是必须交出的另一种成片。都不是代替另外那一种，也不要求同一条交付里把片头、走查、打字机、遮罩、预设、背景循环、示意图、数字递增、平面推摇、图标交错、页面滚动、长卷相机、设备框、环形百分数、日历格或公式累加和另外一种一起交出。

若只复制了本技能目录、旁边没有仓库：

```bash
node skills/holdmotion/scripts/still.mjs
node skills/holdmotion/scripts/demo.mjs
node skills/holdmotion/scripts/cut.mjs
```

会直接失败并说明原因。只有一篇说明，渲不出画面。

## 要读的模块

按需打开，不要一次读完：

- `references/constitution.md` — 出片宪法
- `references/tokens.md` — 默认色和字号阶
- `references/styles.md` — 命名风格，一条影片最多一种
- `references/templates.md` — 能选的模版
- `references/motion.md` — 运动
- `references/timeline.md` — 口播时间线字段
- `references/acceptance.md` — 截帧与失败
- `references/hosts.md` — 三种宿主怎么装，以及哪些还没实测

不要在这个技能里面再放一层 `SKILL.md`。
