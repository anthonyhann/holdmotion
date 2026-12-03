# CountUp

- 日期：2026-12-03（Asia/Shanghai）
- 结果：通过

## 1. 选类型

数字递增。有出处的整数从起点计到终点，然后停住。给以后的 `data-compare` 和 `diagram-explain` 复用，不单独做成一条成片。这一轮不改那两张已经停稳的画面。

类型表只留一条实现。这里是整数计数。环形百分数仍往后，不在这一条里。

## 2. 去识别

文案是持镜自己的句子。标题「字号计到」，题解「只计本库两档字号」。整数的两端是本库字号：眉题 15，标题 120，都在 `src/tokens.ts` 的 `type`。出处写在画面上。中途出现的整数是这两个端点之间的计数，不是另一条统计。没有品牌名，没有来源图，没有栏头，没有产品名，没有标志，没有环形。

没有「出处」的夹具 `fixtures/count-no-source.json` 不能通过 schema。题解里再写一个数字的夹具 `fixtures/count-digit.json` 也不能通过。带序号的 `fixtures/count-with-index.json` 不能通过。多一个 `ring` 的 `fixtures/count-ring.json` 也不能通过。组件自己也会停住：没有「出处」，或者标签里再夹一个数字，就不画。

词汇总表未见与计数对等的专用词。新名字 `count-settle` 写在 `docs/taste-CountUp.md` 和 `skills/holdmotion/references/motion.md`。没有列图鉴对照项，没有把来源画面放进仓库，也没有建 `60-持镜蒸馏/`。

## 3. 自撰实现

组件 `src/components/CountUp.tsx`。时钟在 `src/motion/count.ts`。标题复用 `TypeLockup`，`motion` 为 false，所以这一幕没有 `lock-settle`。整数和出处是这一组件。位数预留成两端里更长的那一格，15 和 120 占同一块位置。

演示合成 `CountUp` 在 `src/previews/CountUpPreview.tsx`。180 帧，30 帧每秒，1920×1080。安全区用 `SafeFrame`。这个合成只为渲染和截帧，不进 `cardTemplateIdSchema`，也不是一条场景模版。

没有接到 `data-compare`、`diagram-explain`、`TypewriterLine`、`MaskReveal`、`StaggerList`、`MotionPresets` 或 `AmbientLoop` 上。没有改一镜的关键帧，也没有改 v1 的十二个 id。没有三维场景，也没有 `useFrame()`。

示例：`skills/holdmotion/assets/examples/count-up.json`。

## 4. 审美

设计计划在 `docs/taste-CountUp.md`。极简，夜门。没有新色值。锁黄只在「计到」，不在数字上，也不在出处上。

看过 `docs/gates/frames/CountUp-f0.png`：眉题 `COUNT`，标题「字号计到」，「计到」是锁黄。题解「只计本库两档字号」。标签「字号」在左，整数 15 在右。下面一行「出处：src/tokens.ts 的 type」。字幕带是空的，下缘只有一根静线。第 12 帧整数是 76，标题和出处都没动，见 `CountUp-f12.png`。第 48 帧整数是 120，见 `CountUp-f48.png`。没有序号，没有环形，没有第二处锁黄。

## 5. 运动

名字是 `count-settle`。

48 帧从 15 计到 120，用 `interpolate()`，两端 `clamp`，缓动是 `Easing.out(Easing.cubic)`。第 0 帧是 15。第 12 帧是 76。第 48 帧是 120。第 48 帧起到第 180 帧都是 120。停稳长于 45 帧。

标题不上移，不淡入。数字不位移，不缩放。没有第二条主运动。没有随机噪声。

## 6. 截帧

Linux，Remotion 4.0.548 自带 Chrome Headless Shell 158.0.8127.2，`gl=angle`，并打开 `--enable-unsafe-swiftshader`。后端仍是 angle。

| 帧 | 文件 | sha256 | 关系 |
| --- | --- | --- | --- |
| 0 | `docs/gates/frames/CountUp-f0.png` | `53fd3fa12c4828fa48146439bccc1f94b6bcba49b4276c0ae330554f9c931402` | 整数 15，出处已经在 |
| 12 | `docs/gates/frames/CountUp-f12.png` | `1f975b5f1d8e238fdc550b67ee3944004a73e0b88fcf6aae3acecddb9dc0bcc9` | 整数 76，与第 0 帧不同 |
| 48 | `docs/gates/frames/CountUp-f48.png` | `f23dc8403bf576cc70dfc17a08d067c6c931dd1ff01966fcc3948722b8d9b933` | 整数 120，已经停住 |
| 150 | `docs/gates/frames/CountUp-f150.png` | `f23dc8403bf576cc70dfc17a08d067c6c931dd1ff01966fcc3948722b8d9b933` | 与第 48 帧相同 |

第 1、2 周已有哈希没有改。`promo-sequence`、`intro-open`、`ui-feature-walk`、`TypewriterLine`、`MaskReveal`、`MotionPresets`、`AmbientLoop` 和 `diagram-explain` 已追加的哈希没有改。一镜的参考图和像素差阈值没有改。

## 7. 入库

通过，进入 `src/components/CountUp.tsx`。它不是一条成片模版。`npm run demo:countup` 渲染这个整数从 15 计到 120，出处一直在画面上。
