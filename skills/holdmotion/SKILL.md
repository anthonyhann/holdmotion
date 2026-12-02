---
name: holdmotion
description: 持镜（holdmotion）是同仓交付的 Remotion 出片技能。用户要剪辑可再改的动效视频，或口播动效视频时使用。先判断题材、观众和主任务，写下含 4 到 6 个命名色的设计计划。一条影片最多一种命名风格，默认极简。再只选已过门禁的模版，排时间线并截帧验收。动效从 title-lock 进入，口播与横屏课从 landscape-lesson 进入。禁止复刻他人栏头、皮肤和品牌；没有出处的数字不上屏。口播时间线已定义，人声和字幕还没做。不能执行命令的宿主只交付时间线和工程。命令是 npm run still、npm run demo 和 npx remotion studio。验收失败就停。
license: MIT
---

# 持镜

库的目标是动画、口播和剪辑，不是做完两张卡片就结束。只装这一个技能，在 holdmotion 工程里剪辑出 Remotion 动效视频或者口播动效视频。两种都是合格产出。检查通过只需要其中一种成片。第 1 周两条路径都已开工：动效用 `title-lock`，口播画面用 `landscape-lesson`。带人声、把字幕锁进人声的成片还没有闭合，不要把它说成已经完成。

这个技能不替代官方 Remotion 技能包，也不是 Vibe Motion 组织的产品。官方技能可以另外安装，不是前提。

## 何时使用

- 要做一段可编辑的 Remotion 动效，标题先锁住再停稳。
- 要做横屏课或口播画面：一幕一事，底带留给以后的字幕。
- 已有 holdmotion 仓库，需要改文案、改时间线、截帧验收。

## 何时不要使用

- 宿主不能跑 Node，却被要求直接交 MP4。此时只写时间线 JSON 和工程改动，并说明渲染要到能跑 CLI 的机器上。
- 用户要复刻某位作者的栏头、皮肤、吉祥物或品牌包装。
- 用户要地图、公式动画引擎、剪映或专业剪辑工程导出、角色骨骼。这些不在第 1 周，也不要临时新造。
- `references/templates.md` 里没有的 id。没有门禁记录的模版不能选。

## 步骤

1. 判断这条片子是动效还是口播。动效选 `title-lock`。口播或横屏课选 `landscape-lesson`，时间线按 `references/timeline.md` 写。第 1 周的时间线示例是空的，不要塞进不存在的音频然后声称已经出口播成片。
2. 写设计计划，再动颜色和运动。计划里要有题材、观众、主任务，以及 4 到 6 个命名色。一条影片最多选用一种命名风格，词表在 `references/styles.md`。没有点名就走极简取向，色板仍是夜门，不要改成白纸。没有计划，不准改 `src/tokens.ts`，也不准加第二种主运动。
3. 只从 `references/templates.md` 里选状态为「通过」的 id。组件是 `SafeFrame`、`TypeLockup`、`ChapterBumper`。层级是眉题、序号、中文主标题、一行题解，列表最多三句。
4. 改文案。用这支片子自己的句子。对照 `references/constitution.md`。标题里的 `emphasis` 必须是标题中的一个词，而且只出现一次，整句不能都变成锁色。
5. 运动只用一次主运动：`lock-settle`，然后停住阅读。规则见 `references/motion.md`。不要给每一行都做上移淡入。
6. 硬切模版在信息停稳之后再切。`landscape-lesson` 是硬切。不要在同一条成片里混进连续长镜头。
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
- 画面上出现二维码、联系方式、外站引导、他人标志，或「由模型生成」这类声明。
- 一条影片用了两种以上的命名风格，或没写设计计划就离开极简。
- 使用了纸色暖底配陶土强调。默认色以 `references/tokens.md` 为准。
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

口播时间线的空示例：`assets/examples/oral-timeline.empty.json`。字段说明在 `references/timeline.md`。

## 命令

在 holdmotion 仓库根目录：

```bash
npm install
npm run validate
npm run still
npm run demo
npm run demo:lesson
npm run accept
npx remotion studio
```

`npm run demo` 渲染 `title-lock`。`npm run demo:lesson` 渲染没有人声的横屏课。`npm run still` 把约定帧写到 `docs/gates/frames/`。

若只复制了本技能目录、旁边没有仓库：

```bash
node skills/holdmotion/scripts/still.mjs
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
