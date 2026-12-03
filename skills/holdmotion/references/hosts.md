# 宿主

默认路径：把 `skills/holdmotion/` 整个目录放到宿主会扫描的技能根目录里。渲染在能跑 Node 和 Remotion CLI 的本机做。装上技能不等于已经出过片。

下面三种宿主，本仓库都还没有做「只装 holdmotion 就出片」的实测。写「未实测」的地方不要改成已经适配。第 2 周的模版没有改变这件事。v1.1 的 `promo-sequence`、`intro-open`、`ui-feature-walk`、`TypewriterLine`、`MaskReveal`、`MotionPresets` 和 `AmbientLoop` 也没有改变这件事。v1.2 的 `diagram-explain`、`CountUp`、`PlanarCamera` 和 `IconStagger` 也没有改变这件事。后置的 `page-scroll` 也没有改变这件事。后置的 `scroll-camera` 也没有改变这件事。后置的 `DeviceFrame` 也没有改变这件事。后置的 `RingPercent` 也没有改变这件事。片头、界面走查、示意图解、页面滚动和长卷相机都不是必须同时交出的另一种成片。打字机行、遮罩显现、运动预设、背景循环、数字递增、平面推摇、图标交错、设备框和环形百分数是组件能力，不是另一种必须交出的成片。DeepSeek、WorkBuddy 和豆包的宿主渲染仍未实测。

## DeepSeek Harness

项目内可放 `/.agents/skills/holdmotion` 或 `/.dsh/skills/holdmotion`。复制本仓库的 `skills/holdmotion` 目录。不要在里面再嵌套 `SKILL.md`，Harness 不递归发现更深层的技能。模块放在 `references/`。

出片实测：未实测。

## WorkBuddy

按客户端当时的「上传技能」，或它的用户级、项目级技能目录，放入整个 `holdmotion` 文件夹。不要假设 `npx remotion skills add` 或 `npx skills add` 会写进 WorkBuddy。社区指南里的 `~/.workbuddy/skills` 没有用当前官方页复核过。

出片实测：未实测。

## 豆包工作

可按官方帮助中心的「上传本地技能文件或文件夹」。文件夹里至少要有带 YAML `name` 和 `description` 的 `SKILL.md`。若该环境不能执行 Remotion CLI，技能只产出时间线 JSON 和工程改动，渲染改到本机。

豆包应用插件不是出片宿主。

出片实测：未实测。

## 官方 Remotion 技能

可以另行用官方命令安装，当作可选增强。不把那些正文放进本仓库，也不把它当成使用持镜的前提。
