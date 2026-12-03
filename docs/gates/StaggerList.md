# StaggerList

- 日期：2026-12-02（Asia/Shanghai）
- 结果：通过

## 1. 选类型

列表交错。一组条目按节拍依次入场，而不是整块同时出现。给 `promo-sequence` 和 `ui-feature-walk` 复用，不单独做成一条成片。`ui-feature-walk` 调用这一份，不另写一份列表。

## 2. 去识别

只抽象「按拍锁进预留槽」。不搬某条功能介绍或发布会的版式。序号是静字，不是锁黄，也不是品牌角标。

## 3. 自撰实现

`src/components/StaggerList.tsx`。节拍函数在 `src/motion/stagger.ts`。最多三句，多了就抛错。槽从第 0 帧就占好高度和刻线。字在入场帧出现，水平位移和节拍线长度都走 `interpolate()`，两端 `clamp`。

组件不单独注册合成。截帧看 `promo-sequence` 里它实际画出来的那几帧。

## 4. 审美

沿用 `docs/taste-v1.1.md`。没有新色值。行内只用静字、刻线和银字。锁黄留在标题的 `TypeLockup` 上，不进这个组件。

看过 `docs/gates/frames/promo-sequence-f0.png` 到 `promo-sequence-f90.png`：空槽先在，句子再逐条锁上。发布节拍只是线更长，见 `promo-sequence-release-f90.png`。

## 5. 运动

名字是 `stagger-beat`。入场帧 18、48、78，每条 12 帧，缓动 `Easing.out(Easing.cubic)`。到位之后位移是 0，线长是终值。不上移，不淡入。测试在 `src/motion/stagger.test.ts`：停稳帧位移为 0，下一条开始前上一条已经到位，整段停稳长于 45 帧。

## 6. 截帧

不另开一套 PNG。`promo-sequence` 的第 0、30、60、90、150 帧就是这个组件的验收：第 0 帧只有槽，其后每一拍多一条，第 90 帧与第 150 帧相同。哈希表在 `docs/gates/promo-sequence.md`。

## 7. 入库

通过，进入 `src/components/StaggerList.tsx`。它不是一条可以单独渲染的影片。`ui-feature-walk` 也调用这一份。那条成片自己的截帧在 `docs/gates/ui-feature-walk.md`，不改这里已经记下的宣传节奏哈希。
