# 光头健身 · AI 健身科普与动态视频工作台（反重力 Antigravity 优先）

基于 **Remotion 4 + React + TypeScript** 与 **Agent Skills** 打造的健身科普与动作动态视频一站式创作工作台。**优先适配 反重力（Antigravity）本机一条龙工作流**（同时向下兼容 Claude Code / Codex）：全网事实查证、分镜脚本、素材库驱动精美动效、Contact Sheet 关键帧目视自检、高密度 CC0 微音效配音，以及 1080p 母带级 H.264 成片渲染。

---

## 现有风格

| 风格 | 画布与帧率 | 画面与剪辑路线 | 核心特点 |
| --- | --- | --- | --- |
| **Vibe 知识大赏**（`vibe-knowledge`） | 4:3 横屏 `1440×1080` · 30fps | 全网查证 → 6 段纯字幕分镜 → 5 大 Remotion 动画素材库装配 → Contact Sheet 审片 → PNG+CRF12 母带出片 | 黑金细颗粒、思源宋体单行高亮字幕、国标/文献红印章、3D 翻转与 X-Ray 透视、60 处 `-1 dBFS` CC0 微音效，适合深度科普与避坑时评（已沉淀《酵母蛋白平替时评》《增肌粉购买陷阱》两期源码） |
| **黑金科技 HUD 动态视频**（`动态视频`） | 16:9 横屏 `1920×1080` · 30fps | 动作视频抽帧分析 → Codex 分步生成黑底受力/对比图 → Remotion 四角对称 HUD 装配 → 静态预览帧审图 → 批量导出 4 秒静音独立片段 | 纯黑底无缝融合、四角对称数据 HUD、动作红区折线标注、默认分段式 4 秒无音乐交付，适合体态矫正、腹部/拉伸与动作科普量产 |
| **更多风格持续扩展中** | 自定义 | 往 `skills/` 新增技能目录 + 在 `AGENTS.md` 注册一行路由即可无缝接入 | 统一共享工作台环境、动画素材库与 CC0 音效库 |

---

## 快速开始（一字不改丢给反重力，自动安装并弹窗选风格）

1. **第一次用**：新开一个 **反重力（Antigravity）** 对话（Claude Code / Codex 同样可用），把下面这段话**一字不改整段复制发送**。反重力会自动克隆仓库、把全套技能装进本机（免重启立即生效），并**直接在屏幕上弹出选择题卡片让你点选这次想做的风格**：

```text
我要使用「光头健身」开源视频创作工作台做视频（我用的是 反重力 Antigravity，也兼容 Claude / Codex）。

仓库地址：https://github.com/tianruo2627-oss/guangtou-fitness

请按下面顺序自己帮我办好，不要让我手动找隐藏目录：

1. 如果我电脑上还没有装好这套工作台和技能，请先帮我把仓库拉取到本机（优先 git clone，没装 git 就下载压缩包解压），并运行根目录的安装脚本（Windows 用 powershell -ExecutionPolicy Bypass -File install.ps1，Mac/Linux 用 bash install.sh），把全部技能装进反重力 skills 目录（~/.gemini/config/skills/，免重启当场生效，同时兼容 Claude/Codex）。
2. 如果当前网络访问 GitHub 不通，请直接告诉我：在浏览器打开上面仓库点 Code → Download ZIP，下载后把文件夹拖进对话即可。
3. 装好后读取 skills/guangtou-fitness-launcher/SKILL.md，直接弹出选择题卡片让我点选这次要做的视频风格；我选定后，立刻运行 scripts/check-env.ps1 做环境自检，并读取对应风格的 SKILL.md 从第 1 步手把手带我做。遇到「【停】」的地方一定等我确认后再继续。
```

2. **第二次及以后**：因为全套技能已经装入反重力，以后新开对话**连仓库链接都不用发**，直接输入一句：
   > **带我做条健身视频**

   反重力会自动唤起 `guangtou-fitness-launcher` 弹出风格选择卡片；你也可以直接点名风格（例如：“用 `vibe-knowledge` 技能做一期关于肌酸的科普视频” 或 “用 `动态视频` 技能做一套圆肩驼背矫正”）。

---

## 你需要自己准备

1. **选题或原始素材**：
   - 做 **Vibe 知识大赏**：只需给一个主题或观点，反重力会自动联网查证国标/论文/商品数据；
   - 做 **黑金 HUD 动态视频**：提供动作演示视频片段 + 主角参考图（配图任务单由技能自动生成）。
2. **背景音乐（可选）**：
   - 公开仓库不含版权音乐 `健身科普/public/bgm.mp3`；默认支持纯静音输出（`--muted`），如需配 BGM 请本地自备有授权音频放入 `健身科普/public/bgm.mp3`。
3. **本机运行环境**：
   - Node.js 18+（Windows PowerShell 统一使用 `npm.cmd` / `npx.cmd`）；
   - 安装两套工程依赖后自带 Remotion 内置 FFmpeg（无需额外折腾全局 FFmpeg）；
   - 推荐运行 `scripts/fetch-libraries.ps1` 一键拉取 4 大开源动画素材库与 2 大 CC0 音效库。

---

## 仓库里有什么

| 路径 | 内容 |
| --- | --- |
| `.agents/skills.json`、`AGENTS.md` | 反重力工作区免安装技能自动发现与总风格路由规则 |
| `install.ps1`、`install.sh` | 一键安装脚本（优先装入反重力 `~/.gemini/config/skills`，向下兼容 Claude / Codex） |
| `skills/guangtou-fitness-launcher/` | 总入口导航技能：一句话弹窗点选视频风格 |
| `skills/vibe-knowledge/` | **Vibe 知识大赏**完整工作台技能（含视觉规范、5 大动画素材库索引、CC0 音效平衡规范、分镜与看板模板） |
| `skills/动态视频/` | **黑金科技 HUD 动态视频**完整工作台技能（含 Codex 分步出图门禁与 5 条审图红线） |
| `scripts/fetch-libraries.ps1` | 一键拉取 4 大开源 Remotion 动画库（`remocn`、`remotion-scenes`、`reactvideoeditor`、`ali-abassi`）+ 2 大 CC0 音效库（`sfx-kit`、`uisfx`） |
| `scripts/check-env.ps1` | 一键环境自检脚本（Node / npm / 两套工程依赖 / 技能状态 / 素材库状态） |
| `健身科普/` | Vibe 知识大赏 Remotion 4 工程源码、归一化 CC0 微音效（`public/sfx/`）、实战分镜脚本与进度看板 |
| `动图视频/` | 黑金 HUD 4 秒分段式动态视频 Remotion 工程源码、素材与 AI 出图验收文档 |

---

## 本地渲染命令速查

```powershell
# 1. 一键环境自检
powershell -ExecutionPolicy Bypass -File .\scripts\check-env.ps1

# 2. 一键拉取外部动画库与 CC0 音效库（可选，推荐）
powershell -ExecutionPolicy Bypass -File .\scripts\fetch-libraries.ps1

# 3. 健身科普 · 1080p 母带级高画质渲染（无损 PNG 捕获 + CRF 12）
cd 健身科普
npm.cmd install
npx.cmd remotion render src/index.ts GainerTrap out/gainer-trap-1080p-hq.mp4 --codec=h264 --pixel-format=yuv420p --image-format=png --crf=12 --audio-codec=aac --audio-bitrate=320k
```

---

## 更新与扩展

- **日常同步更新**：在仓库目录运行 `git pull` 后再跑一次 `install.ps1`（或 `bash install.sh`），即可同步最新技能与模板；你本地的成品视频 `out/`、版权 BGM 和外部下载库不会被覆盖。
- **扩展新风格**：只需新建一个业务子目录 + 在 `skills/` 放入对应 `SKILL.md`，并在 `AGENTS.md` 与 `skills/guangtou-fitness-launcher/SKILL.md` 补一行选项即可。

## 更新记录

- **2026-12-08**：全面升级为反重力（Antigravity）开箱即用工作台布局——新增 `.agents/skills.json`、`AGENTS.md`、总启动导航技能 `guangtou-fitness-launcher`、跨平台 `install.ps1 / install.sh` 与环境自检脚本 `scripts/check-env.ps1`；固化 `vibe-knowledge` 的 PNG+CRF12 母带画质与 `-1 dBFS` 高密度 CC0 音效规范；完整收录《增肌粉购买陷阱》与《动图视频》双流水线。
