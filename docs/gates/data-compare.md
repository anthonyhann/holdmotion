# data-compare

- 日期：2026-12-02（Asia/Shanghai）
- 结果：通过

## 1. 选类型

有出处的数据对照。只比本库字号阶里的三档，不引入没有出处的外部数字。

## 2. 去识别

数字是 `src/tokens.ts` 的字号：眉题 15、题解 26、标题 120。出处写在画面上。没有图表皮肤，没有坐标轴，没有第二套强调色。

## 3. 自撰实现

`src/templates/data-compare/DataCompare.tsx`。150 帧，1920×1080。标题用 `TypeLockup`。条的长度按这三档相对标题字号的比例画出，底轨是刻线，填充是银字。schema 要求 `source` 里有「出处」。夹具 `fixtures/data-no-source.json` 不能通过。

示例：`skills/holdmotion/assets/examples/data-compare.json`。

## 4. 审美

设计计划在 `docs/taste-week2.md`。极简，夜门。锁黄只在「对照」，不在数字上，也不在条上。题解「只比本库三档字号」是挑选标准。看过 `docs/gates/frames/data-compare-f45.png`：三行左对齐，出处在条下面，字幕带空着。

## 5. 运动

这一幕只有标题的 `lock-settle`。三条从第 0 帧就在，不再逐条长出来。停稳后长于 45 帧。

## 6. 截帧

Linux，Remotion 4.0.548 自带 Chrome Headless Shell 158.0.8127.2，`gl=angle`。

| 帧 | 文件 | sha256 | 关系 |
| --- | --- | --- | --- |
| 0 | `docs/gates/frames/data-compare-f0.png` | `a8d7227e7918693cbcb789f35aa8cd58676978d96c22d8749a239e22875d5229` | 与第 45 帧不同 |
| 45 | `docs/gates/frames/data-compare-f45.png` | `c5a64a415a69d2c1f6654ad84988f5075e08cb50c4c67a55b6eeaae4ca88c453` | 停稳 |
| 120 | `docs/gates/frames/data-compare-f120.png` | `c5a64a415a69d2c1f6654ad84988f5075e08cb50c4c67a55b6eeaae4ca88c453` | 与第 45 帧相同 |

## 7. 入库

通过，进入 `src/templates/data-compare/`。`npm run demo:compare` 渲染的就是这条。
