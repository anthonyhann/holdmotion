# diagram-explain

- 日期：2026-12-03（Asia/Shanghai）
- 结果：通过

## 1. 选类型

示意图解。用流程、矩阵或维恩讲清一个关系。不重做 `data-compare` 的两列数字对照。

三条图共用一个 id：`diagram-explain`。`diagram` 为 `flow`、`matrix` 或 `venn`。

## 2. 去识别

文案是持镜自己的句子。流程是「先后三步」，题解「只留要按序走完的三步」。矩阵是「出处四格」，题解「只留要分清出处的四格」。维恩是「重叠一块」，题解「只留两边都要守的那一块」。没有品牌名，没有来源图，没有栏头，没有百分数，也没有统计数字。「四格」是这张矩阵的格子数，挑选标准写在题解上。有出处的字号对照仍走 `data-compare`。

`diagram` 写成 `bars` 的夹具 `fixtures/diagram-bars.json` 不能通过 schema。流程写成四步的夹具 `fixtures/diagram-four-steps.json` 也不能通过。句子里带数字的夹具 `fixtures/diagram-digit.json` 也不能通过。序号 `06` 仍是章节序号，不是数据。

未读到流程图、矩阵或维恩的源站画面。没有把那些画面放进仓库，也没有建 `60-持镜蒸馏/`。

## 3. 自撰实现

`src/templates/diagram-explain/DiagramExplain.tsx`。180 帧，30 帧每秒，1920×1080。安全区用 `SafeFrame`。标题用 `TypeLockup`，这一幕 `motion` 为 false。几何在 `src/templates/diagram-explain/diagram.ts`。

流程和矩阵的时钟是已经有的 `src/motion/stagger.ts`。维恩重叠处的可见宽度读 `src/motion/mask.ts` 的 `revealedWidth`。名字用词汇里已有的 `venn-overlap-reveal`。仓库在这条之前没有这个词。类型表只写了这个名字。没有读到更长释义，这里不补。圆不位移。这是同一次揭开，不改 `MaskReveal` 组件。

props 里三组句子都在。画面只画 `diagram` 选中的那一组。Remotion 会把输入 props 合并到默认 props 上，所以三组字段都留着，避免合并之后多出一个键。

没有三维场景，也没有 `useFrame()`。没有抽出 `CountUp`、`PlanarCamera` 或 `IconStagger`。没有圆角卡片，没有淡入，没有上移。

示例：`skills/holdmotion/assets/examples/diagram-explain.json`、`diagram-explain-matrix.json` 与 `diagram-explain-venn.json`。

## 4. 审美

设计计划在 `docs/taste-diagram-explain.md`。极简，夜门。没有新色值。锁黄只在「先后」「四格」或「重叠」。序号 `06` 和流程上的 `01` 都是静字。矩阵的轴也是静字。

看过 `docs/gates/frames/diagram-explain-f0.png`：眉题 `FLOW` 和序号在上，英雄标题其次，「先后」是锁黄，题解再次。下面三个空框，序号 `01` `02` `03` 是静字。框与框之间还没有连线。下缘字幕带空着，底边一条刻线。第 30 帧第一句锁进第一框。第 90 帧三句都在，两段竖向连线都接到下一框。

矩阵的第 0 帧是轴和空格，见 `diagram-explain-matrix-f0.png`。第 120 帧四格都写上句子，没有柱，也没有数字，见 `diagram-explain-matrix-f120.png`。

维恩的第 0 帧是两个刻线圆，「动效」和「口播」分在两边，重叠处还空着，见 `diagram-explain-venn-f0.png`。第 8 帧重叠处从左边揭开一截，字被切开。第 48 帧重叠处是一块平的刻线色，中间是「可再改」，见 `diagram-explain-venn-f48.png`。圆不是球体，没有渐变，也没有高光。

## 5. 运动

流程和矩阵这一幕只有 `stagger-beat`，然后 `hold-read`。标题不位移。流程入场帧 18、48、78，到位帧 30、60、90。第 90 帧起到第 180 帧停住，长于 45 帧。连线用下一拍的 `beatMark`，长完就停。

矩阵按阅读顺序走同一套节拍。第四格入场帧 108，到位帧 120。第 120 帧起到第 180 帧停住。四格不是第四条清单。`StaggerList` 仍最多三句，这张图不调用它。

维恩的主运动是 `venn-overlap-reveal`。第 48 帧揭开，之后停住，长于 45 帧。不上移，不淡入，不运镜。

## 6. 截帧

Linux，Remotion 4.0.548 自带 Chrome Headless Shell 158.0.8127.2，`gl=angle`，并打开 `--enable-unsafe-swiftshader`。后端仍是 angle。

流程：

| 帧 | 文件 | sha256 | 关系 |
| --- | --- | --- | --- |
| 0 | `docs/gates/frames/diagram-explain-f0.png` | `b3dd9d656286fbe56f4f7d69c18959c5acc68f000ee8620f8cc8add853941ff7` | 三个框是空的 |
| 30 | `docs/gates/frames/diagram-explain-f30.png` | `8a75a8157fe9f9dead7f31821292db5a8c762eed37d2b7e6094097ac92e031b9` | 第一句已停 |
| 60 | `docs/gates/frames/diagram-explain-f60.png` | `d9e034dfec81c9e7cda6f3576827491a005a661d1ee44f1d6d8ccee5a91923e2` | 第二句已停，第一段连线接上 |
| 90 | `docs/gates/frames/diagram-explain-f90.png` | `be22e38a8ec691e5046bd8c4026a7eca76e16634c6dca5190e2c170ebe81ef21` | 三步都停 |
| 150 | `docs/gates/frames/diagram-explain-f150.png` | `be22e38a8ec691e5046bd8c4026a7eca76e16634c6dca5190e2c170ebe81ef21` | 与第 90 帧相同 |

矩阵：

| 帧 | 文件 | sha256 | 关系 |
| --- | --- | --- | --- |
| 0 | `docs/gates/frames/diagram-explain-matrix-f0.png` | `9e01c93c7d194ddf83339511656d60dc3f9f76ecd662c284af5daeb5fbe3324a` | 轴在，四格是空的，与流程第 0 帧不同 |
| 30 | `docs/gates/frames/diagram-explain-matrix-f30.png` | `460310726824ba4c1d6b3610035f6482452eb4c5d4c9b54ae688294f69b05f91` | 第一格已停 |
| 60 | `docs/gates/frames/diagram-explain-matrix-f60.png` | `5dd8fa830dc018ab1b66b6859da83dfe2b6f3ce2ff3e83463641cecc64a56556` | 第二格已停 |
| 90 | `docs/gates/frames/diagram-explain-matrix-f90.png` | `1f07da2d916f7bc4771599215ef471bb1772c29332d65ad2dc223317c3db4f8a` | 第三格已停，与流程第 90 帧不同 |
| 120 | `docs/gates/frames/diagram-explain-matrix-f120.png` | `1945388127f229ccf38f9dfa369ec0118a665191dbd4ec95541090a075c1aa94` | 四格都停 |
| 150 | `docs/gates/frames/diagram-explain-matrix-f150.png` | `1945388127f229ccf38f9dfa369ec0118a665191dbd4ec95541090a075c1aa94` | 与第 120 帧相同 |

维恩：

| 帧 | 文件 | sha256 | 关系 |
| --- | --- | --- | --- |
| 0 | `docs/gates/frames/diagram-explain-venn-f0.png` | `91dac970284a1e973e5d69ba89b166c83b9c367adc9d9c81d0f087b36399ed0b` | 两个圆在，重叠处是空的，与流程第 0 帧不同 |
| 8 | `docs/gates/frames/diagram-explain-venn-f8.png` | `7eeaaa756bcbb1eb221685afd280f6ef2934c1480f437e79ecfab39a152c3f63` | 重叠处揭开一截 |
| 48 | `docs/gates/frames/diagram-explain-venn-f48.png` | `e30af2b06dd64c9103c61c3ee1a5a78528e0af7478df442c18337142df9d1be7` | 重叠处揭开 |
| 150 | `docs/gates/frames/diagram-explain-venn-f150.png` | `e30af2b06dd64c9103c61c3ee1a5a78528e0af7478df442c18337142df9d1be7` | 与第 48 帧相同 |

第 1、2 周已有哈希没有改。v1.1 已追加的哈希没有改。一镜的像素差阈值没有改。

## 7. 入库

通过，进入 `src/templates/diagram-explain/`。`npm run demo:diagram` 渲染流程，`npm run demo:diagram:matrix` 渲染矩阵，`npm run demo:diagram:venn` 渲染维恩。
