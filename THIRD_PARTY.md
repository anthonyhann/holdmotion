# 第三方

| 名称 | 使用方式 | 许可 |
| --- | --- | --- |
| Remotion 4.0.548，以及同号的 `@remotion/cli`、`@remotion/bundler`、`@remotion/renderer` | 渲染引擎。版本钉死 | 不是 MIT。见 [Remotion License](https://www.remotion.dev/docs/license) 与本仓库 LICENSE 中的说明 |
| `@remotion/three` 4.0.548 | `<ThreeCanvas>`。版本与 Remotion 同号 | 该包自己的 package.json 写着 MIT。Remotion 本身仍不是 MIT |
| `three` 0.178.0 | 三维几何。版本跟 Remotion 4.0.548 仓库 catalog | MIT |
| `@react-three/fiber` 9.2.0 | Three.js 的 React 渲染器。版本跟同一份 catalog | MIT |
| `@react-three/drei` 10.0.7 | `PerspectiveCamera` 与 `Environment`。peer 是 fiber `^9`、three `>=0.159`、react `^19`，与本仓库一致。版本与 Remotion 4.0.548 示例仓库里写的相同 | MIT |
| `@types/three` 0.170.0 | 类型。版本跟同一份 catalog | MIT |
| React 19.3.1、react-dom | UI 运行时 | MIT |
| Zod 4.6.7 | props 与时间线 schema | MIT |
| Noto Sans SC，npm `@fontsource-variable/noto-sans-sc@5.3.1` | 中文与拉丁正文。不从字体 CDN 拉取 | 字体软件 © Google Inc.，SIL Open Font License 1.1。全文在该包的 `LICENSE` |

没有把其他模版库、循环视频、预览图或品牌标识打进本仓库。
