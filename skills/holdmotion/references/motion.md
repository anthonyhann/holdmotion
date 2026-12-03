# 运动

主运动只有一种，名叫 `lock-settle`：一行字从左侧 72 像素滑到它的位置，途中略微过冲，弹簧收到位之后位移夹成 0，后面的帧不再动。到位大约在第 18 帧。第 2 周没有另加一种。

对应的原则：

- `static-camera`：画面不推、不摇。`SafeFrame` 本身没有运动。
- `hold-read`：字到位之后要停够让人读完。30 帧每秒时，停稳之后至少再留 45 帧。
- `hard-cut`：`landscape-lesson`、`portrait-explain` 和 `oral-timeline` 在上一幕停稳后切到下一幕。两幕相接的那一帧内容不同，中间没有叠化，也没有空黑场。
- 预备和过冲只作为这次到位的一部分。`lock-settle` 不调用 `MotionPresets`。

用法：

- `TypeLockup` 和 `title-lock`：只移动中文主标题。眉题、序号和题解不动。
- `ChapterBumper`：序号静止，只移动英雄级标题。过门停稳之后才能硬切。
- `landscape-lesson`：过门和正文各自只移动那一幕的主标题。三条清单从正文这一幕开始就在，不再逐条入场。

第 2 周没有第二种主运动。

- `portrait-explain`：过门和正文各自只移动主标题，第 75 帧硬切。三条从正文这一幕开始就在。
- `method-cards`：只移动主标题。三张卡从第 0 帧就在，不逐张入场。
- `data-compare`：只移动主标题。对照条从第 0 帧就在。
- `HookQuestionLockup`：只移动问句。眉题、序号和题解不动。
- `CaptionLayer`：静止。
- `oral-timeline`：硬切。前一幕停稳后才切。字幕层本身不动。

这些硬切成片里不要加连续运镜。

## 一镜

`space-onelongtake` 不用 `lock-settle`，也不硬切。相机连续，一镜一事。衔接是四个函数，见 `src/motion/continuity.ts`：

- `anticipate`：开拍前先往行程的反方向让一截。挂在相机的 x、z 和标题上。
- `overshoot`：越过目标再回到目标。挂在同一组通道上。
- `follow`：跟随者读领导量若干帧之前的值。标题晚 8 帧，视线的 yaw 晚 6 帧。
- `sharedVelocity`：衔接点两侧共用两段割线速度的平均。每条关键帧通道的切线用它。

关键帧表在 `src/templates/space-onelongtake/keys.ts`。段内的 0 到 1 用 Remotion 的 `interpolate`。`@remotion/three` 没有单独的 CameraPath。官方路径就是 `ThreeCanvas` 的 `camera` prop，加上 `useCurrentFrame()` 和 `interpolate()`，见 https://www.remotion.dev/docs/three-canvas 与 https://www.remotion.dev/docs/interpolate 。活动相机是 `@react-three/drei` 的 `PerspectiveCamera`，朝向由同一帧算成四元数再传入。`Environment` 只烘焙一帧，不自己做动画。不要用 `OrbitControls`、`CameraControls`、`MotionPathControls`。

第 180 帧起到片尾，相机和标题停在终值。停稳长于 45 帧。

## 宣传节奏

`promo-sequence` 不用 `lock-settle`，也不硬切，也不运镜。标题从第 0 帧就停在最终位置。主运动只有 `stagger-beat`，实现在 `src/motion/stagger.ts`，画面在 `StaggerList`。

三条槽从第 0 帧就留好：每条下面一根刻线。字和序号在自己的入场帧才出现，然后沿水平方向锁进槽里。节拍线在同一段时间里从 0 长到该节奏的长度。`features` 的线短，是功能点入场；`release` 的线长，是发布节拍向前走。序号保持静字。

入场帧是 18、48、78。每条移动 12 帧，用 `interpolate()`，两端 `clamp`，缓动是 `Easing.out(Easing.cubic)`。官方说明在 https://www.remotion.dev/docs/interpolate ：不夹紧的话，过了区间还会继续变。到位帧是 30、60、90。第 90 帧起到第 180 帧，位移是 0，线长是终值，后面的帧彼此相同。停稳长于 45 帧。

位移由 `useCurrentFrame()` 读出的帧数送进 `interpolate()`。没有第二条主运动。

## 片头

`intro-open` 不硬切，也不运镜，也不接一课。主运动用词汇里已有的 `black-open-then-title`：夜场先空着，然后已经有的 `TypeLockup` 做它自己的 `lock-settle`。标题锁不另写。`lock-settle` 在这里是「然后标题」的那一半，不是第二次主运动。

空场到第 36 帧。标题从这一帧起才出现，位移仍从左侧 72 像素收到 0。`TypeLockup` 自己的门禁已经说明到第 45 帧位移是 0，所以这一条合成到第 81 帧停住。第 81 帧起到第 180 帧彼此相同。停稳长于 45 帧。

`cold` 在空场里没有字。`ident` 从第 0 帧就有一个门形刻线，两根竖线加一根顶线，刻线色，里面没有字。这个门不位移，不算第二次主运动。下缘字幕带的刻线也不动。

不要把这一幕写成 `ChapterBumper`。过门从第 0 帧就有序号和标题，并且停稳后可以切进一课。片头没有序号，也不切。

## 界面走查

`ui-feature-walk` 不硬切，也不运镜，也不和一镜放在同一个合成里。标题从第 0 帧就停在最终位置。主运动只有 `stagger-beat`，时钟仍是 `src/motion/stagger.ts`，句子仍是 `StaggerList`。不另写一份列表。

`walk` 为 `overlay` 时，一层矩形从第 0 帧留好。它的高度用第一拍的 `beatMark`，到第 30 帧打开，之后不再变。句子在这一层里面。`segment` 是三段里只亮一段，选中线用当前这一拍的 `beatMark`，下一拍换段。`steps` 的指示线逐拍加长，点到的方块留着。三段的序号从第 0 帧就在，是静字。

入场帧仍是 18、48、78。到位帧仍是 30、60、90。第 90 帧起到第 180 帧，位移是 0，线长是终值。停稳长于 45 帧。没有 `lock-settle`，没有淡入，没有上移。

这一幕不抽 `MaskReveal`、`TypewriterLine`、`MotionPresets` 或 `AmbientLoop`。浮层不是遮罩擦除。句子不是逐字显现。这里没有预备、跟随或循环背景。这一层不画外框。要外框时用单独的 `DeviceFrame`，不要改这一条走查。

## 打字机行

`TypewriterLine` 不是成片模版，也不和一镜放在同一个合成里。它接在已有的 `TypeLockup` 上。不传 `reveal` 时，标题锁仍只做 `lock-settle`。`title-lock` 和 `intro-open` 都不传。

传入 `reveal` 时，这一幕不再做锁定位移。主运动只有一种，由字段决定：

- `type`：`type-on`。逐字或逐词出现在最终位置。词汇总表未见与 typewriter 对等的专用词，这个名字记在这里：单位按固定帧距写上，不位移，不淡入。一行落定后停 30 帧，下一行才开始。
- `scramble`：`scramble-resolve`。同一套时钟。每个字先显示固定字表里的占位字形，每 2 帧换一格，6 帧后落到正字。落定后不再轮换。不是随机噪声。

`unit` 省略时是逐字。`word` 按空白分词，空白不占一拍。没有空白的一行就是一个词。演示两条都用逐字。

实现在 `src/motion/typewriter.ts`，画面在 `TypewriterLine`，版式仍是 `TypeLockup`。眉题从第 0 帧就在，不动。锁黄只在标题里已经落定的那个词上。占位字形不涂锁黄。

打字机：标题第 18 帧写完，题解第 48 帧开始，第 84 帧写完。乱码：标题第 24 帧落定，题解第 54 帧开始，第 96 帧落定。之后直到第 180 帧彼此相同。停稳长于 45 帧。

这一组件不抽 `MaskReveal`、`MotionPresets` 或 `AmbientLoop`。字不是遮罩擦除。这里没有预备、跟随或过冲。循环背景会让停稳帧对不上。

## 遮罩显现

`MaskReveal` 不是成片模版，也不和一镜放在同一个合成里。它不接 `TypewriterLine`，也不改 `TypeLockup`。不传新的字段给标题锁。演示合成只证明两种擦除能跑。

字段是 `wipe`。两种变体共用这一个组件 id。已有的三个词直接用：

- `mask`：`mask-reveal` 与 `mask-transition`。内容停在最终位置。矩形窗从左缘打开。`mask-reveal` 是看见的宽度，`mask-transition` 是这扇窗的前缘。两个词是同一次擦除，前缘和宽度是同一个数，不是两次运动，也不是换幕。
- `shape`：`shape-transition`。一个圆从这块画面的中心张开，半径走到能盖住四角，然后停。不是液态，不是故障，不是碎裂。

实现在 `src/motion/mask.ts`，画面在 `MaskReveal`。打开 48 帧，用 `interpolate()`，两端 `clamp`，缓动是 `Easing.out(Easing.cubic)`。第 48 帧打开。第 48 帧起到第 180 帧，遮罩不再动，后面的帧彼此相同。停稳长于 45 帧。内容不位移，不淡入，不缩放。

眉题从第 0 帧就在，不进遮罩。遮罩里是一块自撰的刻线画面，和一行字。锁黄只在这一行里的那个词上。画面本身没有锁黄，没有数字，也不是某个产品的界面。

这一组件不抽 `MotionPresets`、`AmbientLoop` 或 `DeviceFrame`。这里没有预备、跟随或过冲。循环背景会让停稳帧对不上。外框是刻线，不是设备框。

## 运动预设

`MotionPresets` 不是成片模版，也不和一镜放在同一个合成里。它不接 `TypeLockup`、`TypewriterLine`、`MaskReveal` 或 `StaggerList`。不给那些组件加字段。演示合成只证明三种时序能跑，并且彼此不同。

词汇总表未见与预备、跟随对等的专用词。未读到那张词表的逐条释义。这里新起三个名字，都写在本仓文档里：

- `anticipate`：`wind-back`。先向行程的反方向让一截，再走到终点，然后停。让开和走到是同一次预备。
- `follow`：`trail-settle`。主件先走到终点并停住。跟随件读主件 18 帧之前的位置，晚到终点再停。高竖条是主件，矮竖条是跟随件。它们是同一次跟随，不是两次主运动。
- `overshoot`：`past-return`。先越过终点，再回到终点，然后停。越过和回来是同一次过冲。

一镜里的 `anticipate`、`overshoot`、`follow` 仍是相机路径上的函数，不改。这组预设调用同样的位置关系来取样，不改那些函数，也不改一镜的关键帧。`lock-settle` 仍把预备和过冲收在同一次到位里。

实现在 `src/motion/presets.ts`，画面在 `MotionPresets`。三种都在第 54 帧停住。用 `interpolate()`，两端 `clamp`，缓动是 `Easing.out(Easing.cubic)`。第 54 帧起到第 180 帧，位移是终值，后面的帧彼此相同。停稳长于 45 帧。句子不位移，不淡入。刻度不动。

`anticipate` 和 `overshoot` 没有第二通道。`presetTrail` 在这两种上返回主通道，避免再长出一次位移。

这一组件不抽 `AmbientLoop`。循环背景会让停稳帧对不上。也不进硬切卡片。

## 背景循环

`AmbientLoop` 不是成片模版，也不和一镜放在同一个合成里。它不接 `TypeLockup`、`TypewriterLine`、`MaskReveal`、`StaggerList` 或 `MotionPresets`。不给那些组件加字段。演示合成只证明一块淡背景能循环，并且不盖过前景的一行字。

词汇总表未见与循环背景对等的专用词。未读到那张词表的逐条释义。这里新起一个名字，写在本仓文档里：

- `phase-drift`：短横线按固定格子重复。一个周期横移正好一格，画面回到周期开头。横移匀速。接头只差一帧的步长。

类型表只留一条实现。这里是几何循环，不是色场，也不分成两条模版。

实现在 `src/motion/ambient.ts`，画面在 `AmbientLoop`。周期 90 帧。第 0 帧和第 90 帧是同一相位。第 30 帧和第 120 帧是同一相位。第 60 帧和第 150 帧是同一相位。第 0 帧和第 30 帧、第 60 帧、第 150 帧都不同。不同相位不是停稳。字不位移，不淡入。短横线不涂锁黄。字幕带留空。

运动预设那一轮不抽它，是因为循环会让停稳帧对不上。这一条改按周期相位取帧，不把后一相位写成和开头相同。

不把 `phase-drift` 叠进默认的 `lock-settle`、打字机、遮罩或运动预设。不调用时，那些默认路径不变。

## 示意图解

`diagram-explain` 不硬切，也不运镜，也不和一镜放在同一个合成里。标题从第 0 帧就停在最终位置。不画两列对照条。没有出处的数字不上这张图。有出处的字号对照仍是 `data-compare`。

`diagram` 为 `flow` 或 `matrix` 时，主运动只有 `stagger-beat`，时钟仍是 `src/motion/stagger.ts`。`flow` 是三个框。序号从第 0 帧就在，是静字。句子在自己的入场帧才出现，然后沿水平方向锁进框里。连线用下一拍的 `beatMark`，长到框与框之间的距离，然后停。入场帧是 18、48、78。到位帧是 30、60、90。第 90 帧起到第 180 帧，位移是 0，线长是终值。

`matrix` 是一张 2×2。轴从第 0 帧就在，是静字。四格按阅读顺序锁进句子。第四格用同一套节拍的下一拍，因为四格不是第四条清单。`StaggerList` 仍最多三句，这张图不调用它。第四格入场帧 108，到位帧 120。第 120 帧起到第 180 帧，位移是 0。停稳长于 45 帧。

`venn` 的主运动用词汇里已有的 `venn-overlap-reveal`。仓库在这条之前没有这个词。类型表只写了这个名字。没有读到这个词的更长释义，这里不补。两个圆从第 0 帧就在，刻线，不位移。重叠处的可见宽度读 `src/motion/mask.ts` 的 `revealedWidth`。这是同一次揭开，不是在 `MaskReveal` 上再加一次位移，也不改那个组件。第 48 帧揭开。第 48 帧起到第 180 帧，宽度是终值。停稳长于 45 帧。

不上移，不淡入。没有 `lock-settle`。圆不是球体，没有渐变，也没有高光。

这一幕不抽 `CountUp`、`PlanarCamera` 或 `IconStagger`。没有统计数字要计。画面不推不摇。没有一组图标。也不抽 `TypewriterLine`、`MotionPresets` 或 `AmbientLoop`。句子不是逐字显现。这里没有预备、跟随或循环背景。

禁止：

- 每一行都上移再淡入。
- 用「高级感」「电影感」代替上面的名字。
- 同一幕里再加第二次主运动。
- 闪白、无意义的空黑场、随机抖动。需要变化时用确定的弹簧，不用随机噪声。乱码显现用固定字表，不用随机噪声。
- 默认的 `lock-settle` 上再叠 `type-on` 或 `scramble-resolve`。
- 把 `TypewriterLine` 和 `space-onelongtake` 放进同一个合成。
- 把 `MaskReveal` 和 `space-onelongtake` 放进同一个合成。
- 把 `MaskReveal` 当成成片模版，或做成硬切卡片。
- 遮罩默认使用液态、故障或碎裂。
- 在 `mask-reveal` 或 `shape-transition` 上再让内容位移或淡入。
- 把 `MotionPresets` 和 `space-onelongtake` 放进同一个合成。
- 把 `MotionPresets` 当成成片模版，或做成硬切卡片。
- 把 `wind-back`、`trail-settle` 或 `past-return` 叠进默认的 `lock-settle`、打字机或遮罩。
- 在 `trail-settle` 之外再给跟随件加一次过冲。
- 把 `AmbientLoop` 和 `space-onelongtake` 放进同一个合成。
- 把 `AmbientLoop` 当成成片模版，或做成硬切卡片。
- 把 `phase-drift` 叠进默认的 `lock-settle`、打字机、遮罩或运动预设。
- 把循环背景的两个不同相位当成停稳帧，要求它们相同。
- 给 `AmbientLoop` 再开一条色场循环。
- 把 `diagram-explain` 和 `space-onelongtake` 放进同一个合成。
- 把 `diagram-explain` 画成两列对照条，或放上没有出处的统计数字。
- 在 `stagger-beat` 或 `venn-overlap-reveal` 之外再加一次 `lock-settle`，或让图淡入、上移。
- 把维恩画成球体、渐变或高光。
- 为了这张图抽出 `CountUp`、`PlanarCamera` 或 `IconStagger`。
- 把 `CountUp` 和 `space-onelongtake` 放进同一个合成。
- 把 `CountUp` 当成成片模版，或做成硬切卡片。
- 没有出处仍把整数画上屏，或在句子、标签、出处里再写一个数字。
- 把 `count-settle` 叠进默认的 `lock-settle`、打字机、遮罩、运动预设或循环背景。
- 把 `CountUp` 做成环形百分数，或让一根条跟着数字长出来。
- 为了演示去改 `data-compare` 或 `diagram-explain` 已经停稳的画面。
- 把 `PlanarCamera` 和 `space-onelongtake` 放进同一个合成。
- 把 `PlanarCamera` 当成成片模版，或做成硬切卡片。
- 把 `planar-settle` 叠进默认的 `lock-settle`、打字机、遮罩、运动预设、循环背景或计数。
- 把平面推摇做成三维场景，或用 `useFrame()` 去推一台三维相机。
- 为了演示去改 `promo-sequence`、`intro-open`、`ui-feature-walk` 或 `space-onelongtake` 已经停稳的画面。
- 把 `IconStagger` 和 `space-onelongtake` 放进同一个合成。
- 把 `IconStagger` 当成成片模版，或做成硬切卡片。
- 把 `pop-settle` 叠进默认的 `lock-settle`、打字机、遮罩、运动预设、循环背景、计数或平面推摇。
- 把图标做成可辨识标志墙，或再开一种点亮变体。
- 为了演示去改 `StaggerList`、`CountUp` 或 `PlanarCamera` 已经停稳的画面。
- 把 `page-scroll` 和 `space-onelongtake` 放进同一个合成。
- 把 `page-scroll` 塞进硬切时间线，或把它做成口播课。
- 把 `scroll-settle` 做成相机路径，或用 `useFrame()` 去推一台三维相机。
- 在 `scroll-settle` 之外再加一次 `lock-settle`，或让句子淡入、横移、逐字显现。
- 把这一页做成落地页悬停、磁吸按钮，或再开一种滚动方向。
- 为了这一页抽出 `scroll-camera` 或 `DeviceFrame`。
- 为了演示去改 `promo-sequence`、`intro-open`、`ui-feature-walk`、`diagram-explain`、`IconStagger` 或 `space-onelongtake` 已经停稳的画面。
- 把 `scroll-camera` 和 `space-onelongtake` 放进同一个合成。
- 把 `scroll-camera` 塞进硬切时间线，或把它做成口播课。
- 把 `travel-settle` 做成固定窗里的页面滚动，或用 `PlanarCamera` 代替这次行走。
- 用 `useFrame()` 去推一台三维相机来走这条长卷。
- 在 `travel-settle` 之外再加一次 `lock-settle`，或让句子淡入、逐字显现。
- 为了这一条抽出 `DeviceFrame`，或再开一种行走方向。
- 为了演示去改 `page-scroll`、`PlanarCamera` 或 `space-onelongtake` 已经停稳的画面。
- 把 `RingPercent` 和 `space-onelongtake` 放进同一个合成。
- 把 `RingPercent` 当成成片模版，或做成硬切卡片。
- 没有出处仍把百分数画上屏，或在句子、出处里再写一个数字。
- 把 `ring-settle` 叠进默认的 `lock-settle`、打字机、遮罩、运动预设、循环背景或计数。
- 把环形百分数做成日历格、公式累加，或让一根条跟着百分数长出来。
- 为了演示去改 `CountUp`、`data-compare` 或 `diagram-explain` 已经停稳的画面。
- 把 `CalendarGrid` 和 `space-onelongtake` 放进同一个合成。
- 把 `CalendarGrid` 当成成片模版，或做成硬切卡片。
- 没有出处仍把日期画上屏，或在句子、出处里再写一个数字。
- 把 `date-settle` 叠进默认的 `lock-settle`、打字机、遮罩、运动预设、循环背景、计数或环形百分数。
- 把日历格做成产品日程、公式累加，或让一道环跟着日子转出来。
- 为了演示去改 `RingPercent`、`CountUp` 或 `IconStagger` 已经停稳的画面。
- 把 `FormulaStack` 和 `space-onelongtake` 放进同一个合成。
- 把 `FormulaStack` 当成成片模版，或做成硬切卡片。
- 没有出处仍把合计画上屏，或在句子、行名、出处里再写一个数字。
- 把 `sum-settle` 叠进默认的 `lock-settle`、打字机、遮罩、运动预设、循环背景、计数、环形百分数或日历格。
- 把公式累加做成环形百分数、日历格，或一次单独的计数。
- 为了演示去改 `CountUp`、`RingPercent` 或 `CalendarGrid` 已经停稳的画面。

## 数字递增

`CountUp` 不是成片模版，也不和一镜放在同一个合成里。它不接 `TypeLockup`、`TypewriterLine`、`MaskReveal`、`StaggerList`、`MotionPresets` 或 `AmbientLoop`。不给那些组件加字段。也不改 `data-compare` 和 `diagram-explain` 的画面。演示合成只证明一个有出处的整数能从起点计到终点，然后停住。

词汇总表未见与计数对等的专用词。未读到那张词表的逐条释义。这里新起一个名字，写在本仓文档里：

- `count-settle`：一个整数从起点计到终点，然后停在终点。计和停是同一次运动。

类型表只留一条实现。这里是整数递增，不是环形百分数，也不分成两条模版。

实现在 `src/motion/count.ts`，画面在 `CountUp`。打开 48 帧，用 `interpolate()`，两端 `clamp`，缓动是 `Easing.out(Easing.cubic)`。第 0 帧是起点 15。第 12 帧是 76。第 48 帧是终点 120。第 48 帧起到第 180 帧，整数是终点，后面的帧彼此相同。停稳长于 45 帧。

这两个端点是 `src/tokens.ts` 的眉题字号和标题字号。出处从第 0 帧就写在画面上。中途的整数是这两个端点之间的计数，不是另一条统计。句子里不再写第二个数字。没有「出处」就不画这个数。

标题复用 `TypeLockup`，`motion` 为 false。标题不位移，不淡入。数字不位移，不缩放，不涂锁黄。位数预留成两端里更长的那一格。

不把 `count-settle` 叠进默认的 `lock-settle`、打字机、遮罩、运动预设或循环背景。不调用时，那些默认路径不变。

## 平面推摇

`PlanarCamera` 不是成片模版，也不和一镜放在同一个合成里。它不接 `TypeLockup`、`TypewriterLine`、`MaskReveal`、`StaggerList`、`MotionPresets`、`AmbientLoop` 或 `CountUp`。不给那些组件加字段。也不改 `promo-sequence`、`intro-open`、`ui-feature-walk`、`diagram-explain` 或 `space-onelongtake` 的画面。演示合成只证明一块二维画幅能摇、能俯仰、能轻微推进，然后停住。一镜仍是 `space-onelongtake`。这里不重建那条长镜头。

词汇总表未见与推摇对等的专用词。未读到那张词表的逐条释义。这里新起一个名字，写在本仓文档里：

- `planar-settle`：平面摇过去、俯仰下来、再轻微推进，然后停住。摇、俯仰和推进是同一次运动的三条通道。

类型表只留一条实现。这里是一块二维平面，不是三维场景，也不分成三条模版。

实现在 `src/motion/planar.ts`，画面在 `PlanarCamera`。打开 48 帧，用 `interpolate()`，两端 `clamp`，缓动是 `Easing.out(Easing.cubic)`。第 0 帧，平面在右 64、下 40，缩放是 1。第 12 帧，右 27、下 16.875，缩放是 1.023125。第 48 帧，平移是 0，缩放是 1.04。第 48 帧起到第 180 帧，三条通道都是终值，后面的帧彼此相同。停稳长于 45 帧。

推进的原点是安全区左上角。缩放不把栏的起点再挪开。摇和俯仰把这个点从右下送回原位。标题复用 `TypeLockup`，`motion` 为 false。标题不另做 `lock-settle`，不淡入。空框不涂锁黄。下缘那根线不在平面上。

不把 `planar-settle` 叠进默认的 `lock-settle`、打字机、遮罩、运动预设、循环背景或计数。不调用时，那些默认路径不变。不用 `useFrame()`，也不进 `@react-three`。

## 图标交错

`IconStagger` 不是成片模版，也不和一镜放在同一个合成里。它不接 `TypeLockup`、`TypewriterLine`、`MaskReveal`、`StaggerList`、`MotionPresets`、`AmbientLoop`、`CountUp` 或 `PlanarCamera`。不给那些组件加字段。也不改 `promo-sequence`、`intro-open`、`ui-feature-walk`、`diagram-explain` 或 `space-onelongtake` 的画面。演示合成只证明三枚通用图标能按节拍弹出，然后停住。`StaggerList` 仍是句子清单。这里不把句子再画一遍。

节拍沿用已有的 `stagger-beat`。入场帧是 18、48、78。每枚 12 帧。到位帧是 30、60、90。这一次不横移。词汇总表未见与弹出对等的专用词。未读到那张词表的逐条释义。这里新起一个名字，写在本仓文档里：

- `pop-settle`：一枚图标从尺度 0 收到 1，然后停在 1。弹出和停是同一次运动。

类型表只留一条实现。这里是弹出，不是点亮，也不分成两种模版。图形是组件里的三枚刻线，不从图片或路径传进来。

实现在 `src/motion/icons.ts`，节拍仍读 `src/motion/stagger.ts`，画面在 `IconStagger`。用 `interpolate()`，两端 `clamp`，缓动是 `Easing.out(Easing.cubic)`。第 0 帧三枚都是 0。第 24 帧第一枚是 0.875，另外两枚是 0。第 30 帧第一枚是 1。第 60 帧前两枚是 1，第三枚是 0。第 90 帧三枚都是 1。第 90 帧起到第 180 帧，尺度是 1，后面的帧彼此相同。停稳长于 45 帧。

标题复用 `TypeLockup`，`motion` 为 false。标题不另做 `lock-settle`，不淡入。图标不涂锁黄，不横移，不上移。不调用 `MotionPresets`。这一次收到 1 就停，不过冲。

不把 `pop-settle` 叠进默认的 `lock-settle`、打字机、遮罩、运动预设、循环背景、计数或平面推摇。不调用时，那些默认路径不变。不用 `useFrame()`，也不进 `@react-three`。

## 页面滚动

`page-scroll` 不硬切，也不运镜，也不和一镜放在同一个合成里。它不是口播课。标题从第 0 帧就停在最终位置。窗从第 0 帧就开着。三句待在同一页上。主运动只有 `scroll-settle`。节拍沿用已有的 `stagger-beat` 入场帧，时钟仍读 `src/motion/stagger.ts`，位移在 `src/templates/page-scroll/scroll.ts`。句子不调用 `StaggerList`。那一份是横向锁进。这一页不横移。

词汇总表未见与页面滚动对等的专用词。未读到那张词表的逐条释义。这里新起一个名字，写在本仓文档里：

- `scroll-settle`：一页沿一个方向滚过固定的窗。一句完全进窗才算这一拍到位。滚动和揭示是同一次运动。然后停住。

类型表只留一条实现。这里是往上滚。不另做横向，也不分成两条模版。画幅不推、不摇。没有相机路径。长卷相机不在这一条里。窗是正文栏里的刻线，不是设备框。

入场帧是 18、48、78。每拍 12 帧。到位帧是 30、60、90。每句高 96。用 `interpolate()`，两端 `clamp`，缓动是 `Easing.out(Easing.cubic)`。第 0 帧位移是 0，窗是空的。第 18 帧位移仍是 0。第 24 帧位移是 84，第一句还没有整句进窗。第 30 帧位移是 96，第一句整句在窗里。第 48 帧位移仍是 96。第 60 帧位移是 192，前两句在窗里。第 90 帧位移是 288，三句都在窗里。第 90 帧起到第 180 帧，位移是终值，后面的帧彼此相同。停稳长于 45 帧。下一句开始动之前，上一句已经整句在窗里。

标题复用 `TypeLockup`，`motion` 为 false。标题不另做 `lock-settle`，不淡入。句子不涂锁黄，不横移，不缩放，不逐字显现。不调用 `MaskReveal`：窗不是再擦开一次。不调用 `MotionPresets`。不调用 `AmbientLoop`。不调用 `PlanarCamera`。

不把 `scroll-settle` 叠进默认的 `lock-settle`、打字机、遮罩、运动预设、循环背景、计数、平面推摇或图标弹出。不调用时，那些默认路径不变。不用 `useFrame()`，也不进 `@react-three`。

## 长卷相机

`scroll-camera` 不硬切，也不和一镜放在同一个合成里。它不是口播课，也不是 `page-scroll`。那一条的窗不动，页在窗里走。这一条没有窗。卷是固定的，相机沿卷走。它也不是 `PlanarCamera`。那一次是摇、俯仰和轻微推进，不走到下一站。

主运动只有 `travel-settle`。节拍沿用已有的 `stagger-beat` 入场帧，时钟仍读 `src/motion/stagger.ts`，位移在 `src/templates/scroll-camera/camera.ts`。句子不调用 `StaggerList`。

词汇总表未见与长卷相机对等的专用词。未读到那张词表的逐条释义。这里新起一个名字，写在本仓文档里：

- `travel-settle`：相机沿长卷只往一个方向走。一站完整占满画幅才算这一拍到位。行走和到站是同一次运动。然后停住。

类型表只留一条实现。这里是往前走。不另做往回走，也不分成两条模版。没有俯仰，没有推进，也没有三维相机。接缝是刻线，不是设备框。

入场帧是 18、48、78。每拍 12 帧。到位帧是 30、60、90。一站宽 1920。用 `interpolate()`，两端 `clamp`，缓动是 `Easing.out(Easing.cubic)`。第 0 帧位移是 0，第一站还在画外。第 18 帧位移仍是 0。第 24 帧位移是 1680，第一站还没有占满画幅。第 30 帧位移是 1920，第一站占满画幅。第 48 帧位移仍是 1920。第 60 帧位移是 3840，第二站占满画幅。第 90 帧位移是 5760，第三站占满画幅。第 90 帧起到第 180 帧，位移是终值，后面的帧彼此相同。停稳长于 45 帧。下一站开始动之前，上一站已经占满画幅。

第一站的标题复用 `TypeLockup`，`motion` 为 false。标题不另做 `lock-settle`，不淡入。句子不涂锁黄，不缩放，不逐字显现。不调用 `PlanarCamera`。不调用 `MaskReveal`。不调用 `MotionPresets`。不调用 `AmbientLoop`。

不把 `travel-settle` 叠进默认的 `lock-settle`、打字机、遮罩、运动预设、循环背景、计数、平面推摇、图标弹出或页面滚动。不调用时，那些默认路径不变。不用 `useFrame()`，也不进 `@react-three`。

## 设备框

`DeviceFrame` 不是成片模版，也不和一镜放在同一个合成里。它不改 `ui-feature-walk` 的合成。演示合成只证明一个直角描边框能把已经站稳的浮层走查放进屏幕里。

框从第 0 帧就在。位移始终是 0。不新起运动词。屏里的主运动仍是已有的 `stagger-beat`。`walk` 固定为 `overlay`。浮层高度仍读 `src/templates/ui-feature-walk/walk.ts` 的 `sheetOpen`，节拍仍读 `src/motion/stagger.ts`。

类型表只留一条实现。这里是直角等宽描边。不另做圆角，也不分成手机、平板或笔记本。没有透视，没有开孔，没有支架。

第 0 帧位移是 0，浮层是空的。第 24 帧位移仍是 0，浮层正在打开。第 30 帧浮层打开，第一条锁进。第 60 帧第二条锁进。第 90 帧三条都停。第 90 帧起到第 180 帧，框的位移仍是 0，走查也不再动，后面的帧彼此相同。停稳长于 45 帧。

标题复用走查里的 `TypeLockup`，`motion` 为 false。不另做 `lock-settle`。不调用 `MotionPresets`。不调用 `AmbientLoop`。不调用 `PlanarCamera`。

不把外框叠进默认的 `lock-settle`、打字机、遮罩、运动预设、循环背景、计数、平面推摇、图标弹出、页面滚动或长卷相机。不调用时，那些默认路径不变。不用 `useFrame()`，也不进 `@react-three`。

## 环形百分数

`RingPercent` 不是成片模版，也不和一镜放在同一个合成里。它不接 `TypeLockup`、`TypewriterLine`、`MaskReveal`、`StaggerList`、`MotionPresets`、`AmbientLoop`、`CountUp`、`PlanarCamera`、`IconStagger` 或 `DeviceFrame`。不给那些组件加字段。也不改 `data-compare` 和 `diagram-explain` 的画面。演示合成只证明一道环能沿弧线填到一个有出处的百分数，然后停住。

词汇总表未见与环形百分数对等的专用词。未读到那张词表的逐条释义。这里新起一个名字，写在本仓文档里：

- `ring-settle`：一道环沿弧线填到写明的百分数，然后停在那里。填和停是同一次运动。环心的整数是这次填色的读数，不是另一次计数。

类型表把环形百分数单独记账。这里只留一种实现。顺时针一道弧，不是日历格，也不是公式累加，也不分成两条模版。

实现在 `src/motion/ring.ts`，画面在 `RingPercent`。读数复用 `src/motion/count.ts` 的 `countAt`，所以打开的帧数和计数一样，是 48 帧。用 `interpolate()`，两端 `clamp`，缓动是 `Easing.out(Easing.cubic)`。第 0 帧是 0，底轨在，银弧还没画。第 12 帧是 35，弧是整圆的 35%。第 48 帧是终点 60，弧是整圆的 60%。第 48 帧起到第 180 帧，整数是终点，后面的帧彼此相同。停稳长于 45 帧。

这个终点是 `src/tokens.ts` 里底边留白占上下留白的份额。出处从第 0 帧就写在环下面。中途的整数是 0 和终点之间的读数，不是另一条统计。句子里不再写第二个数字。没有「出处」就不画这个环。

`CountUp` 那一行是标签加出处，放不进环心，所以环心只画读数和百分号。这不是把 `CountUp` 改成环，也不叫 `count-settle`。

标题复用 `TypeLockup`，`motion` 为 false。标题不位移，不淡入。环不位移，不缩放，不涂锁黄。整数不位移。不调用 `MotionPresets`。这一次填到终点就停，不过冲。

不把 `ring-settle` 叠进默认的 `lock-settle`、打字机、遮罩、运动预设、循环背景或计数。不调用时，那些默认路径不变。不用 `useFrame()`，也不进 `@react-three`。

## 日历格

`CalendarGrid` 不是成片模版，也不和一镜放在同一个合成里。它不接 `TypeLockup`、`TypewriterLine`、`MaskReveal`、`StaggerList`、`MotionPresets`、`AmbientLoop`、`CountUp`、`RingPercent`、`PlanarCamera`、`IconStagger` 或 `DeviceFrame`。不给那些组件加字段。也不改 `data-compare` 和 `diagram-explain` 的画面。演示合成只证明一组有出处的日期能落到二维格子里，然后停住。

节拍沿用已有的 `stagger-beat`。入场帧是 18、48。每格 12 帧。到位帧是 30、60。这一次不横移，也不调用 `IconStagger`。词汇总表未见与日历格对等的专用词。未读到那张词表的逐条释义。这里新起一个名字，写在本仓文档里：

- `date-settle`：一个有出处的日子落到自己的格子里，然后停在那里。落下和停是同一次运动。格子的边从第 0 帧就在，日子的尺度是这次落下的读数，不是另一次点亮。

类型表把日历格单独记账。这里只留一种实现。直角格子，周一为第一列。不是产品日历，也不是公式累加，也不分成两条模版。没被标中的格子不写数字。

实现在 `src/motion/calendar.ts`，节拍仍读 `src/motion/stagger.ts`，画面在 `CalendarGrid`。用 `interpolate()`，两端 `clamp`，缓动是 `Easing.out(Easing.cubic)`。第 0 帧两日都是 0，格子是空的。第 24 帧 2 日是 0.875，3 日是 0。第 30 帧 2 日是 1，3 日是 0。第 60 帧两日都是 1。第 60 帧起到第 180 帧，尺度是 1，后面的帧彼此相同。停稳长于 45 帧。后一日开始之前，前一日已经是 1。

这两日是 `docs/gates` 文首日期去重之后的 2 日和 3 日，月份是 2026 年 12 月。出处从第 0 帧就写在格子下面。月份是同一条出处，不另算一条统计。没有「出处」就不画这些日子。

`CountUp` 是一次计数，放不进格子。`RingPercent` 是一道弧。`IconStagger` 是三枚刻线。三份都不嵌进来。这不是把它们改成日历，也不叫 `count-settle`、`ring-settle` 或 `pop-settle`。

标题复用 `TypeLockup`，`motion` 为 false。标题不位移，不淡入。格子不位移，不涂锁黄。日子不横移，不淡入。不调用 `MotionPresets`。这一次落到 1 就停，不过冲。

不把 `date-settle` 叠进默认的 `lock-settle`、打字机、遮罩、运动预设、循环背景、计数或环形百分数。不调用时，那些默认路径不变。不用 `useFrame()`，也不进 `@react-three`。

## 公式累加

`FormulaStack` 不是成片模版，也不和一镜放在同一个合成里。它不接 `TypeLockup`、`TypewriterLine`、`MaskReveal`、`StaggerList`、`MotionPresets`、`AmbientLoop`、`CountUp`、`RingPercent`、`CalendarGrid`、`PlanarCamera`、`IconStagger` 或 `DeviceFrame`。不给那些组件加字段。也不改 `data-compare` 和 `diagram-explain` 的画面。演示合成只证明有出处的各项能逐个显现，合计停在各项之和上。

节拍沿用已有的 `stagger-beat`。入场帧是 18、48。每项 12 帧。到位帧是 30、60。这一次不横移，也不调用 `IconStagger`。词汇总表未见与公式累加对等的专用词。未读到那张词表的逐条释义。这里新起一个名字，写在本仓文档里：

- `sum-settle`：有出处的各项按节拍逐个显现，合计是已经显现的各项之和，然后停在全和上。显现和累加是同一次运动。横线从第 0 帧就在，整数是这次显现的读数，不是另一次计数。

类型表把公式累加单独记账。这里只留一种实现。两项相加。不是环形百分数，也不是日历格，也不分成两条模版。

实现在 `src/motion/formula.ts`，节拍仍读 `src/motion/stagger.ts`，画面在 `FormulaStack`。用 `interpolate()`，两端 `clamp`，缓动是 `Easing.out(Easing.cubic)`。第 0 帧两项都还没写出来，合计空着。第 24 帧上缘是 84，下缘空着，合计是 84。第 30 帧上缘是 96，下缘空着，合计是 96。第 60 帧合计是 240。第 60 帧起到第 180 帧，合计是 240，后面的帧彼此相同。停稳长于 45 帧。后一项开始之前，前一项已经是终值。

这两项是 `src/tokens.ts` 的 `safe.top` 和 `safe.bottom`。出处从第 0 帧就写在加法下面。合计是已经写上的整数之和，不另存一份。中途的整数是走到终值之前的读数，不是另一条统计。没有「出处」就不画这行加法。

`CountUp` 是一次 48 帧的计数，还自带一行出处，窗口对不上，也不嵌进来。`RingPercent` 是一道弧。`CalendarGrid` 是日子的尺度。三份都不嵌进来。这不是把它们改成公式，也不叫 `count-settle`、`ring-settle` 或 `date-settle`。

标题复用 `TypeLockup`，`motion` 为 false。标题不位移，不淡入。行不位移，不涂锁黄。整数不横移，不淡入。不调用 `MotionPresets`。这一次加到全和就停，不过冲。

不把 `sum-settle` 叠进默认的 `lock-settle`、打字机、遮罩、运动预设、循环背景、计数、环形百分数或日历格。不调用时，那些默认路径不变。不用 `useFrame()`，也不进 `@react-three`。
