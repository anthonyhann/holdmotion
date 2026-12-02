# intro-open

- 日期：2026-12-02（Asia/Shanghai）
- 结果：通过

## 1. 选类型

片头开场。冷开场到标题锁定，或一个短 ident。不是课中的章节过门。

两条开场共用一个 id：`intro-open`。`open` 为 `cold` 或 `ident`。

运动名字用词汇里已有的 `black-open-then-title`。仓库在这条之前没有这个词。类型表只写了这个名字，以及「冷开场到标题锁定」。没有读到这个词的更长释义，这里不补。

## 2. 去识别

文案是持镜自己的句子。冷开场是「黑场开题」，题解「先空一场再把标题锁上」。短 ident 是「名号落定」，题解「只留这一下的识别」。没有品牌名，没有来源图，没有栏头，没有章节序号，也没有可辨识的片头皮肤。

门形刻线是两根竖线和一根顶线，用已有的刻线色，里面没有字。它不是标志。

带章节序号的夹具 `fixtures/intro-with-index.json` 不能通过 schema。`ChapterBumper` 仍然要求序号。这条不收序号。

未读到 Jitter「视频标题」的原画面，也没有把三维片头洗进来。

## 3. 自撰实现

`src/templates/intro-open/IntroOpen.tsx`。180 帧，30 帧每秒，1920×1080。安全区用 `SafeFrame`。标题用 `TypeLockup`，不另写一把锁。空场时钟在 `src/motion/blackOpen.ts`。标题放进 `Sequence`，从第 36 帧开始，这样 `lock-settle` 从标题出现的那一帧算起。

短 ident 的门从第 0 帧就在，不位移。下缘字幕带空着，底边一条刻线标出它，这条线也不动。

没有三维场景，也没有引用 `space-onelongtake`。没有抽出 `MaskReveal`、`AmbientLoop` 或 `TypewriterLine`。标题的进入已经由 `TypeLockup` 承担。循环背景会让停稳帧对不上。打字机是另一套字的进入。遮罩擦除会变成第二次主运动。

示例：`skills/holdmotion/assets/examples/intro-open.json` 与 `intro-open-ident.json`。

## 4. 审美

设计计划在 `docs/taste-intro-open.md`。极简，夜门。没有新色值。锁黄只在「开题」或「落定」。这一幕没有序号。

看过 `docs/gates/frames/intro-open-f0.png`：只有夜场，和底边那条字幕带刻线，没有字。第 36 帧标题才出现，还偏在左边。第 81 帧标题回到轴上，「开题」是锁黄，眉题是 `COLD OPEN`，没有 `01`，也没有 `CHAPTER`。

短 ident 的第 0 帧多一个开口的门，见 `intro-open-ident-f0.png`。第 81 帧门仍在原处，标题是「名号落定」，见 `intro-open-ident-f81.png`。

## 5. 运动

这一幕的名字是 `black-open-then-title`，然后 `hold-read`。空场是前 36 帧。标题的位移就是 `TypeLockup` 已有的 `lock-settle`，不另写。`TypeLockup` 的门禁已经说明到自身第 45 帧位移是 0，所以这里第 81 帧停住。第 81 帧起到第 180 帧相同，停稳长于 45 帧。

门和底边刻线都不参加这次位移。不上移，不淡入，不运镜，也不切到正文。

## 6. 截帧

Linux，Remotion 4.0.548 自带 Chrome Headless Shell 158.0.8127.2，`gl=angle`，并打开 `--enable-unsafe-swiftshader`。后端仍是 angle。

冷开场：

| 帧 | 文件 | sha256 | 关系 |
| --- | --- | --- | --- |
| 0 | `docs/gates/frames/intro-open-f0.png` | `1337dcd34860da1fe3024f823670a4f6dc7136cf591a751a5569e27de2da2879` | 夜场，没有字 |
| 36 | `docs/gates/frames/intro-open-f36.png` | `9d8e73a5abb0fb0bdfe67d5652459e91bb936bb13e2975e70e583c8eeda148df` | 标题出现，与第 0 帧不同 |
| 81 | `docs/gates/frames/intro-open-f81.png` | `2c6b64571216c0a7804dfb7ad13af2ddcb031620f9be06313ae7afafacd372b9` | 标题已停，与第 36 帧不同 |
| 150 | `docs/gates/frames/intro-open-f150.png` | `2c6b64571216c0a7804dfb7ad13af2ddcb031620f9be06313ae7afafacd372b9` | 与第 81 帧相同 |

短 ident：

| 帧 | 文件 | sha256 | 关系 |
| --- | --- | --- | --- |
| 0 | `docs/gates/frames/intro-open-ident-f0.png` | `183ac43b6564398c3e2824b4aeda93ea5a2b27982b51a9a929d0fd92dc54a8af` | 只有门和底边刻线，与冷开场第 0 帧不同 |
| 36 | `docs/gates/frames/intro-open-ident-f36.png` | `365fe88176f3863f8ac1bbcab2d2a22439d76a0ecc49be27d930b2d72fe0b79a` | 标题出现 |
| 81 | `docs/gates/frames/intro-open-ident-f81.png` | `f0351130a6562141ec557d048823b0a0c314d5d3a8c77db32eb0185fc94c59ba` | 标题已停，与冷开场第 81 帧不同 |
| 150 | `docs/gates/frames/intro-open-ident-f150.png` | `f0351130a6562141ec557d048823b0a0c314d5d3a8c77db32eb0185fc94c59ba` | 与第 81 帧相同 |

第 1、2 周已有哈希没有改。一镜的像素差阈值没有改。

## 7. 入库

通过，进入 `src/templates/intro-open/`。`npm run demo:intro` 渲染冷开场，`npm run demo:intro:ident` 渲染短 ident。
