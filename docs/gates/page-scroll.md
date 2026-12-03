# page-scroll

- 日期：2026-12-03（Asia/Shanghai）
- 结果：通过

## 1. 选类型

页面滚动演示。单向滚动里逐步揭示一组要点。不是口播课，也不是一镜成片。长卷相机是下一项，这一页不走相机路径。

类型表只留一条实现。这里是一页往上滚过一个固定的窗。不另做横向滚动，也不另做第二种窗。

## 2. 去识别

文案是持镜自己的句子。标题「要点滚进」，题解「只留要在这一窗里读完的三句」。三句是「这一窗先空着」「下一句从窗底进来」「三句停稳再读完」。没有品牌名，没有来源图，没有栏头，没有产品名，没有标志，没有滚动条，没有按钮，也没有设备框。

四句的夹具 `fixtures/page-four.json` 不能通过 schema。多一个 `camera` 的 `fixtures/page-camera.json` 不能通过。多一个 `device` 的 `fixtures/page-device.json` 不能通过。题解里再写一个数字的 `fixtures/page-digit.json` 不能通过。多一个 `hover` 的 `fixtures/page-hover.json` 也不能通过。

节拍沿用已有的 `stagger-beat` 入场帧。词汇总表未见与页面滚动对等的专用词。新名字 `scroll-settle` 写在 `docs/taste-page-scroll.md` 和 `skills/holdmotion/references/motion.md`。没有列图鉴对照项，没有把来源画面放进仓库，也没有建 `60-持镜蒸馏/`。

## 3. 自撰实现

`src/templates/page-scroll/PageScroll.tsx`。时钟在 `src/templates/page-scroll/scroll.ts`，入场帧仍读 `src/motion/stagger.ts`。标题复用 `TypeLockup`，`motion` 为 false，所以这一幕没有 `lock-settle`。窗从第 0 帧就在。三句待在同一页上，页只往上走。

180 帧，30 帧每秒，1920×1080。安全区用 `SafeFrame`。合成 id 是 `page-scroll`。它不进 `cardTemplateIdSchema`。

没有接到 `promo-sequence`、`intro-open`、`ui-feature-walk`、`diagram-explain`、`CountUp`、`PlanarCamera`、`IconStagger`、`TypewriterLine`、`MaskReveal`、`StaggerList`、`MotionPresets` 或 `AmbientLoop` 上。没有改一镜的关键帧，也没有改 v1 的十二个 id。没有三维场景，也没有 `useFrame()`。

没有调用 `StaggerList`。那一份是横向锁进句子。这一页不横移。没有调用 `MaskReveal`。窗从第 0 帧就开着，不是遮罩再擦开。没有调用 `TypewriterLine`。句子整句待在页上。没有调用 `MotionPresets`。这一幕没有预备、跟随或过冲。没有调用 `AmbientLoop`。循环背景会让停稳帧对不上。没有调用 `PlanarCamera`。画幅不推、不摇。没有抽出 `scroll-camera`，也没有抽出 `DeviceFrame`。

示例：`skills/holdmotion/assets/examples/page-scroll.json`。

## 4. 审美

设计计划在 `docs/taste-page-scroll.md`。极简，夜门。没有新色值。锁黄只在「滚进」，不在句子上，也不在窗上。序号 `07` 和句首 `01` 都是静字。

看过 `docs/gates/frames/page-scroll-f0.png`：眉题 `SCROLL` 和序号 `07` 在上，英雄标题其次，「滚进」是锁黄，题解再次。中间是一个空的矩形窗。字幕带是空的，下缘有一根静线。第 24 帧第一句从窗的下缘露出，`01` 和「这一窗先空着」贴着下边，上半仍空，见 `page-scroll-f24.png`。第 30 帧第一句整句停在窗的下缘，上半仍空，见 `page-scroll-f30.png`。第 60 帧前两句在窗里，第二句是「下一句从窗底进来」，第三句仍在窗外，见 `page-scroll-f60.png`。第 90 帧三句从上到下占满窗，第三句是「三句停稳再读完」，见 `page-scroll-f90.png`。没有滚动条，没有按钮，没有圆角，没有第二处锁黄，也没有设备框。

## 5. 运动

名字是 `scroll-settle`。节拍是 `stagger-beat` 的入场帧。

入场帧 18、48、78。每拍 12 帧，用 `interpolate()`，两端 `clamp`，缓动是 `Easing.out(Easing.cubic)`。每句高 96。第 0 帧位移是 0。第 18 帧位移仍是 0。第 24 帧位移是 84，第一句还没有整句进窗。第 30 帧位移是 96，第一句整句在窗里，另外两句仍在窗外。第 48 帧位移仍是 96。第 60 帧位移是 192，前两句在窗里，第三句仍在窗外。第 90 帧位移是 288，三句都在窗里。第 90 帧起到第 180 帧都停在这里。停稳长于 45 帧。下一句开始动之前，上一句已经整句在窗里。

标题不上移，不淡入。句子不横移，不缩放，不逐字显现。没有第二条主运动。没有随机噪声。不调用 `MotionPresets`。收到终值就停，不过冲。画幅不推、不摇。

## 6. 截帧

Linux，Remotion 4.0.548 自带 Chrome Headless Shell 158.0.8127.2，`gl=angle`，并打开 `--enable-unsafe-swiftshader`。后端仍是 angle。

| 帧 | 文件 | sha256 | 关系 |
| --- | --- | --- | --- |
| 0 | `docs/gates/frames/page-scroll-f0.png` | `a5d45bac857d2c4dee9635d7f26ac5ff3c0d00137401a7c8397fa4403061c936` | 窗是空的 |
| 24 | `docs/gates/frames/page-scroll-f24.png` | `3a9b38640a2273321e3d612cd9e29af8b6ced88058b5a5893a9d9e9e129592d4` | 第一句正在从窗底滚进，与第 0 帧不同 |
| 30 | `docs/gates/frames/page-scroll-f30.png` | `c7df4f1a77c919c5fa578fff908f1b314e08b8bb2fc18cdc1430f16742464107` | 第一句已经整句进窗 |
| 60 | `docs/gates/frames/page-scroll-f60.png` | `4a623018adc9f066f4503c8a71d8e887aa30663f8c127bc2f64e8642607ed9a2` | 第二句已经进窗 |
| 90 | `docs/gates/frames/page-scroll-f90.png` | `8aa79152e53c43bcde2bc5766feffb37733a69f4040aceb202ee8217dac10759` | 第三句已经进窗，三句都停住 |
| 150 | `docs/gates/frames/page-scroll-f150.png` | `8aa79152e53c43bcde2bc5766feffb37733a69f4040aceb202ee8217dac10759` | 与第 90 帧相同 |

第 1、2 周已有哈希没有改。`promo-sequence`、`intro-open`、`ui-feature-walk`、`TypewriterLine`、`MaskReveal`、`MotionPresets`、`AmbientLoop`、`diagram-explain`、`CountUp`、`PlanarCamera` 和 `IconStagger` 已追加的哈希没有改。一镜的参考图和像素差阈值没有改。

## 7. 入库

通过，进入 `src/templates/page-scroll/`。`npm run demo:scroll` 渲染这一页单向滚过，三句依次进窗，然后停住。
