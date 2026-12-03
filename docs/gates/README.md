# 门禁

每件要进 `src/` 的东西都按这个顺序留下记录：

1. 选类型
2. 去掉来源识别
3. 自撰 Remotion 实现
4. 审美
5. 运动
6. 截帧
7. 才算入库

任一步失败，就不放进 `src/`。记录在 `docs/gates/<id>.md`。登记表只列出写明「通过」的 id。

第 1 周的 id：`SafeFrame`、`TypeLockup`、`ChapterBumper`、`title-lock`、`landscape-lesson`。

第 2 周的 id：`portrait-explain`、`method-cards`、`data-compare`、`HookQuestionLockup`、`CaptionLayer`、`oral-timeline`。

第 3–5 周的 id：`space-onelongtake`。三维帧用像素差，不进 `hashes.json`。像素差阈值不因后来的模版改动。

v1.1 已通过的 id：`StaggerList`、`promo-sequence`、`intro-open`、`ui-feature-walk`、`TypewriterLine`、`MaskReveal`、`MotionPresets`、`AmbientLoop`。`TypewriterLine`、`MaskReveal`、`MotionPresets` 和 `AmbientLoop` 是组件能力，不是场景模版。

v1.2 已通过的 id：`diagram-explain`、`CountUp`、`PlanarCamera`、`IconStagger`。`CountUp`、`PlanarCamera` 和 `IconStagger` 是组件能力，不是场景模版。新的二维帧只追加进 `hashes.json`。第 1、2 周已有的哈希不改。v1.1 已追加的哈希也不改。`diagram-explain`、`CountUp` 和 `PlanarCamera` 已追加的哈希也不改。像素差阈值也不改。

后置已通过的 id：`page-scroll`、`scroll-camera`、`DeviceFrame`。`page-scroll` 是场景模版。单向滚动里逐步揭示一组要点，然后停住。不是口播课，不是一镜，也不是长卷相机。`scroll-camera` 也是场景模版。相机沿一条长卷只往一个方向走到三站，然后停住。不是固定窗，不是平面推摇，也不是一镜。`DeviceFrame` 是组件能力，不是场景模版。一个直角等宽的平面描边框，屏里放已经站稳的浮层走查，框本身不动。不是新的走查场景，也不是三维样机。新的二维帧只追加进 `hashes.json`。前面已经记下的哈希不改。像素差阈值也不改。

数据零件已通过的 id：`RingPercent`、`CalendarGrid`、`FormulaStack`。它们单独记账，不并进 v1.1、v1.2 或上面那三项后置。`RingPercent` 是组件能力，不是场景模版。一道环沿弧线填到写明的百分数，然后停住。运动是 `ring-settle`。不是 `CountUp`，也不是 `data-compare`。不代替日历格，也不代替公式累加。`CalendarGrid` 也是组件能力，不是场景模版。一组有出处的日期按 `date-settle` 落到二维格子里，然后停住。节拍沿用 `stagger-beat`。不是 `RingPercent`，也不是公式累加。`FormulaStack` 也是组件能力，不是场景模版。有出处的各项按 `sum-settle` 逐个显现，合计停在各项之和上。节拍沿用 `stagger-beat`。不是 `CountUp`，也不是 `RingPercent`，也不是 `CalendarGrid`。这三项都已通过。新的二维帧只追加进 `hashes.json`。前面已经记下的哈希不改。像素差阈值也不改。
