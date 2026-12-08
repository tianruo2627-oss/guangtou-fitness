# 光头健身 · AI 健身科普与动态视频工作台（AI 协作规则）

本仓库为 **光头健身** 开源视频创作工作台，优先适配 **反重力（Antigravity）** 本机一条龙工作流，同时向下兼容 Claude Code 与 Codex。

## 1. 风格与技能路由
- **总入口选单导航（用户未指定风格，或只说「带我做条健身视频 / 打开光头健身工作台」时）**：
  `skills/guangtou-fitness-launcher/SKILL.md`（先弹出点击式风格选择卡片，选定后再读取下方对应 `SKILL.md`）
- **风格 1 · Vibe 知识大赏（4:3 横屏 1440×1080 · 黑金纯字幕 / 60 处 CC0 微音效数据科普）**：
  `skills/vibe-knowledge/SKILL.md`（对应工程：`健身科普/`）
- **风格 2 · 黑金科技 HUD 动态视频（16:9 横屏 1920×1080 · 4 秒分段式无音乐动作/体态/拉伸科普）**：
  `skills/动态视频/SKILL.md`（对应工程：`动图视频/`）

> 新增第 3+ 种风格时：将新技能放入 `skills/<新风格名>/SKILL.md`，在上方路由表、总入口 `guangtou-fitness-launcher/SKILL.md` 与 `README.md` 风格表各加一行即可无缝接入。

## 2. 反重力（Antigravity）交互与本机执行约定
- **选择题与进度看板**：需要用户做风格或方案选择时，优先使用原生点击式选择题工具（`ask_question`）；进入多步流水线后，用步骤面板（`update_steps`）同步展示进度，遇到标有 **【停】** 的节点必须等待用户确认。
- **Windows CLI 规范**：本机 PowerShell 禁用 `.ps1` 脚本执行时，所有 `npm` / `npx` 命令一律使用 `npm.cmd` / `npx.cmd`；运行 `.ps1` 脚本时使用 `powershell -ExecutionPolicy Bypass -File <脚本>`。
- **环境与依赖自检**：开工前可运行 `powershell -ExecutionPolicy Bypass -File scripts/check-env.ps1` 检查 Node、Remotion 依赖、中文字体及本地素材库状态。
- **安全红线**：严禁在代码、文档或提交记录中写入任何 API Key、Token、密码或第三方版权音乐文件。
