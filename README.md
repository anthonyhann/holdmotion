# 持镜 holdmotion

这是一套开源的 Remotion 出片库，不是官方 Remotion 技能包的替代品，也不是 Vibe Motion 组织的产品。

只安装这一个 `holdmotion` 技能，就可以在本仓库里剪辑出 **Remotion 动效视频**，或者 **口播动效视频**。两种都算合格产出，不要求一次交出两段成片。第 1 周两条路径都已开工：

- 动效：`title-lock`（标题锁）
- 口播 / 横屏课：`landscape-lesson`（先章节过门，再硬切到一课；底带留给字幕）

带人声、把字幕锁进人声的那一步还没做。空的时间线字段已经定义，见 `docs/timeline.md`。

本库代码是 **MIT**。**Remotion 本身不是 MIT**，须遵守 [Remotion License](https://www.remotion.dev/docs/license)。个人或合计不超过 3 人的营利组织可以使用 Remotion 的免费许可（含商用出片）；更大的公司需要 Company License。这不是法律意见。

工作流可以叫 vibe motion。仓库、npm 包名和技能 id 用 `holdmotion`，中文名「持镜」。不要用光杆的 `vibe-motion` 当作安装名。

## 第 1 周有什么

| id | 是什么 |
| --- | --- |
| `SafeFrame` | 安全区。1920×1080，下缘留给字幕 |
| `TypeLockup` | 标题锁。一个词用锁色，整行只动一次 |
| `ChapterBumper` | 章节过门。序号锁住，标题不动 |
| `title-lock` | 动效场景 |
| `landscape-lesson` | 横屏课场景。硬切，一幕一事 |

每个进 `src/` 的 id 都有门禁记录：`docs/gates/<id>.md`。

还没做，不要当成已经能用：`portrait-explain`、`method-cards`、`data-compare`、`HookQuestionLockup`、`CaptionLayer`、`oral-timeline` 的成片命令、`space-onelongtake`。能力面对照在 `docs/capability-map.md`。

## 环境

Node `^20.19.0`、`^22.13.0` 或 `>=24`。Remotion 钉在 **4.0.548**。

不能执行本机命令的聊天宿主，最多得到时间线 JSON 和工程改动。MP4 要在能跑 CLI 的机器上渲染。

## 安装与预览

```bash
npm install
npm run still
npm run demo
npx remotion studio
```

`npm run still` 把五件东西的约定帧渲到 `docs/gates/frames/`。`npm run demo` 写出 `out/title-lock.mp4`。横屏课：

```bash
npm run demo:lesson
```

单帧：

```bash
npx remotion still src/index.ts title-lock out/title-lock.png --frame=60 --gl=angle
```

验收（会再渲一遍并对比哈希）：

```bash
npm run validate
npm run accept
```

用 pnpm 时，同样的脚本名可用：`pnpm install`、`pnpm still`、`pnpm demo`。本仓库提交的锁文件是 `package-lock.json`。

## 安装技能

只复制这一个目录，不要再套一层技能文件：

```bash
# DeepSeek Harness：项目内
# .agents/skills/holdmotion  或  .dsh/skills/holdmotion
cp -R skills/holdmotion .agents/skills/holdmotion
```

WorkBuddy 按客户端的上传技能或当时的技能目录放入整个文件夹。不要假设 `npx remotion skills add` 会写进 WorkBuddy。

豆包工作可按官方帮助中心上传本地技能文件夹。文件夹里要有带名称和描述的 `SKILL.md`。

这三种宿主上「只装 holdmotion 就出片」：**未实测**。细节见 `skills/holdmotion/references/hosts.md`。

技能正文是中文。组件名、props、命令和时间线字段是英文。

## 本机已经验过的

在 Linux 上用 Remotion 4.0.548 自带的 Chrome Headless Shell 158.0.8127.2、`gl=angle` 跑过 `npm run still` 和 `npm run accept`。第二次渲染的哈希与 `docs/gates/hashes.json` 一致。`npm run demo` 写出 5 秒的 `out/title-lock.mp4`。`npm run demo:lesson` 写出 8 秒的 `out/landscape-lesson.mp4`（还没有人声）。两段成片都不提交。三种宿主的出片仍是未实测。

## 色和字

默认色叫「夜门」，是一套起步色，没有用某个模型做过校准。底是 `#141716`，强调只用一处锁黄 `#F2E14C`。不用暖纸色底配陶土强调。说明在 `docs/taste.md`。

中文用 Noto Sans SC（OFL），随依赖安装，渲染时不请求字体 CDN。

## 许可

- 本仓库：MIT，见 `LICENSE`
- Remotion：不是 MIT
- 字体：SIL OFL 1.1，见 `NOTICE` 与 `THIRD_PARTY.md`

## English

Holdmotion (持镜) is an open-source Remotion project plus one skill. It is not a replacement for the official Remotion skills, and it is not a product of the Vibe Motion organization.

Installing the `holdmotion` skill is enough to edit either a Remotion motion video (`title-lock`) or an oral / landscape lesson (`landscape-lesson`). Week 1 starts both paths. A voiced cut with burned-in captions is not done yet; the timeline fields and an empty example are.

The code in this repo is MIT. Remotion itself is not MIT. See `LICENSE`.

```bash
npm install
npm run still
npm run demo
npx remotion studio
```

Copy `skills/holdmotion/` into the host skill directory. Do not nest another `SKILL.md` inside it. Loading instructions for DeepSeek Harness, WorkBuddy, and Doubao are in the skill, and those three hosts are **not yet verified** end to end.

Node `^20.19.0 || ^22.13.0 || >=24`. Remotion is pinned to 4.0.548.
