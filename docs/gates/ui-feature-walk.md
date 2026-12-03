# ui-feature-walk

- 日期：2026-12-03（Asia/Shanghai）
- 结果：通过

## 1. 选类型

界面功能走查。用一层通用界面演示打开、切换、逐步说明，服务功能介绍。不复刻某一个产品的界面。

三条走查共用一个 id：`ui-feature-walk`。`walk` 为 `overlay`、`segment` 或 `steps`。

## 2. 去识别

文案是持镜自己的句子。浮层是「浮层打开」，题解「先留出这一层的空位」。分段是「分段切换」，题解「只留这一次要换的三段」。步骤是「步骤指示」，题解「只留要依次点明的三步」。没有品牌名，没有来源图，没有栏头，没有产品名，没有标志，也没有设备外框。

超过三条的夹具 `fixtures/ui-too-many.json` 不能通过 schema。`walk` 写成 `device` 的夹具 `fixtures/ui-device.json` 也不能通过。这一条不收设备框。

未读到界面原组件的画面，也未读到设备框的原画面。没有把那些画面放进仓库。

## 3. 自撰实现

`src/templates/ui-feature-walk/UiFeatureWalk.tsx`。180 帧，30 帧每秒，1920×1080。安全区用 `SafeFrame`。标题用 `TypeLockup`，这一幕 `motion` 为 false。句子用已经有的 `StaggerList`，不另写一份。节拍仍是 `src/motion/stagger.ts`。浮层高度、分段选中线和步骤指示线都读 `beatMark`，函数在 `src/templates/ui-feature-walk/walk.ts`。

没有三维场景，也没有引用 `space-onelongtake`。没有圆角，没有淡入，没有上移。

没有抽出 `MaskReveal`。浮层是第一拍上的高度，到第 30 帧打开后就停，不是一块画面的遮罩擦除，也没有图形擦除。再抽一个遮罩，会变成第二次主运动。没有抽出 `TypewriterLine`：句子整句锁进槽里。没有抽出 `MotionPresets`：这一幕没有预备、跟随或过冲。没有抽出 `AmbientLoop`：循环背景会让停稳帧对不上。没有抽出 `DeviceFrame`：这一层是正文栏里的刻线，不是设备框，也不是三维样机。

示例：`skills/holdmotion/assets/examples/ui-feature-walk.json`、`ui-feature-walk-segment.json` 与 `ui-feature-walk-steps.json`。

## 4. 审美

设计计划在 `docs/taste-ui-feature-walk.md`。极简，夜门。没有新色值。锁黄只在「打开」「切换」或「指示」。序号 `05` 和行首 `01` 都是静字。

看过 `docs/gates/frames/ui-feature-walk-f0.png`：眉题 `OVERLAY` 和序号在上，英雄标题其次，「打开」是锁黄，题解再次。中间是一个空的矩形。下缘字幕带空着，底边一条刻线。第 30 帧矩形已经打开，第一条锁进层里，下面两条槽还空着。第 90 帧三条都在。

分段的第 0 帧是三个空框，序号 `01` `02` `03` 是静字，见 `ui-feature-walk-segment-f0.png`。第 30 帧选中线在第一段，第一条句子已停。第 90 帧选中线只在第三段，三条句子都在，见 `ui-feature-walk-segment-f90.png`。

步骤的第 0 帧是一条轨道和三个空方块，见 `ui-feature-walk-steps-f0.png`。第 30 帧第一格填上，指示线停在第一段。第 90 帧三格都填上，指示线走完，见 `ui-feature-walk-steps-f90.png`。

## 5. 运动

这一幕只有 `stagger-beat`，然后 `hold-read`。标题不位移。入场帧 18、48、78，到位帧 30、60、90。第 90 帧起到第 180 帧停住，长于 45 帧。

浮层高度在第 30 帧到位，之后不再变。后面的拍只让句子入场。分段的选中线一次只留一段。步骤的指示线逐拍加长，点到的方块留着。不上移，不淡入，不运镜。

## 6. 截帧

Linux，Remotion 4.0.548 自带 Chrome Headless Shell 158.0.8127.2，`gl=angle`，并打开 `--enable-unsafe-swiftshader`。后端仍是 angle。

浮层打开：

| 帧 | 文件 | sha256 | 关系 |
| --- | --- | --- | --- |
| 0 | `docs/gates/frames/ui-feature-walk-f0.png` | `cfcadac617b587816fee4f26e76a6d5bdd5319ff587e3480623dc12052c1d4d2` | 层是空的 |
| 30 | `docs/gates/frames/ui-feature-walk-f30.png` | `ec36aaadbe7c0f3f4b5198cbb6b2fcc5d7bdf73240d1c34c1da6fcde3f394008` | 层已打开，第一条已停 |
| 60 | `docs/gates/frames/ui-feature-walk-f60.png` | `d4f028cc8fad3c4e12ae36eacc66703e42621f255c76146be739ef0cb6129b65` | 第二条已停 |
| 90 | `docs/gates/frames/ui-feature-walk-f90.png` | `0334459cbf8c8b947748b993343b609dc70405a48cbee75ca5a9374d6dc024d6` | 三条都停 |
| 150 | `docs/gates/frames/ui-feature-walk-f150.png` | `0334459cbf8c8b947748b993343b609dc70405a48cbee75ca5a9374d6dc024d6` | 与第 90 帧相同 |

分段切换：

| 帧 | 文件 | sha256 | 关系 |
| --- | --- | --- | --- |
| 0 | `docs/gates/frames/ui-feature-walk-segment-f0.png` | `7ac67fdceefd2c603fb45b7d7f84bdeafba9c355d7062872f0f66d7cc6152e85` | 三段都空，与浮层第 0 帧不同 |
| 30 | `docs/gates/frames/ui-feature-walk-segment-f30.png` | `0117bce0a5cf74c15b02c855bedae6c97a8e2b33fb1c902dbed85c0174028afc` | 选中第一段 |
| 60 | `docs/gates/frames/ui-feature-walk-segment-f60.png` | `185e3ef3dd04db991ec9e03d5d4e9e76fa26087385ebfb753efe9b8bc6737498` | 选中换到第二段 |
| 90 | `docs/gates/frames/ui-feature-walk-segment-f90.png` | `cda3f6ecfd58c63380e0ce85bed9fbe1f5182fb09f36c13df50c397b293d46e9` | 选中停在第三段，与浮层第 90 帧不同 |
| 150 | `docs/gates/frames/ui-feature-walk-segment-f150.png` | `cda3f6ecfd58c63380e0ce85bed9fbe1f5182fb09f36c13df50c397b293d46e9` | 与第 90 帧相同 |

步骤指示：

| 帧 | 文件 | sha256 | 关系 |
| --- | --- | --- | --- |
| 0 | `docs/gates/frames/ui-feature-walk-steps-f0.png` | `641b80f5496c620d6501f4cfe44e67f324fd81abf500474339f75c00ce59e705` | 方块是空的，与浮层第 0 帧不同 |
| 30 | `docs/gates/frames/ui-feature-walk-steps-f30.png` | `149108e28002912f309218e146cd45431e2cdbc39055fd274e4c87932368c55f` | 第一步已点明 |
| 60 | `docs/gates/frames/ui-feature-walk-steps-f60.png` | `9ab7f3586e9a80c592d27e52ebaf52eea82c49031abdc97f29ae3c6e74b011be` | 第二步接上 |
| 90 | `docs/gates/frames/ui-feature-walk-steps-f90.png` | `7c4da7ef2ca1252089866e1042ddb4dfff23df1fac6dd243754fa14467d16a8e` | 三步都点明，与分段第 90 帧不同 |
| 150 | `docs/gates/frames/ui-feature-walk-steps-f150.png` | `7c4da7ef2ca1252089866e1042ddb4dfff23df1fac6dd243754fa14467d16a8e` | 与第 90 帧相同 |

第 1、2 周已有哈希没有改。一镜的像素差阈值没有改。

## 7. 入库

通过，进入 `src/templates/ui-feature-walk/`。`npm run demo:ui` 渲染浮层打开，`npm run demo:ui:segment` 渲染分段切换，`npm run demo:ui:steps` 渲染步骤指示。
