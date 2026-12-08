---
name: guangtou-fitness-launcher
description: >-
  光头健身视频创作工作台总入口导航。
  当用户说“带我做条健身视频”“带我做条视频”“打开光头健身工作台”“用光头健身模板做视频”，但尚未指明具体视频风格时激活本技能。
  使用选择题卡片让用户点选风格（Vibe 知识大赏 4:3 数据科普 或 黑金 HUD 16:9 动态视频），选定后立即运行环境自检并加载对应风格的 SKILL.md 从第 1 步开始执行。
---

# 光头健身 · 工作台总入口（风格导航）

## 执行步骤

### 第 1 步：弹出风格选择题卡片
使用 `ask_question`（单选）让用户直接点选本次要制作的视频风格：

- **问题**：这次想制作哪种风格的健身视频？
- **选项**：
  1. `(Recommended) Vibe 知识大赏（4:3 黑金纯字幕/微音效 · 深度数据科普与避坑时评）`
  2. `黑金科技 HUD 动态视频（16:9 4 秒分段式无音乐 · 动作/体态/拉伸演示）`

### 第 2 步：运行轻量环境自检
根据用户环境运行仓库根目录的环境检查脚本（若当前目录已有该脚本）：
```powershell
powershell -ExecutionPolicy Bypass -File scripts/check-env.ps1
```
如提示缺少外部动画素材库或 CC0 音效库，告知用户可运行 `scripts/fetch-libraries.ps1` 一键拉取（不强行阻断起步）。

### 第 3 步：路由到对应风格技能并开工
- 用户选择 **Vibe 知识大赏**：立刻读取并严格执行 `skills/vibe-knowledge/SKILL.md`（或全局 `~/.gemini/config/skills/vibe-knowledge/SKILL.md`），从「阶段 1 · 选题查证与立意探讨【停】」开始。
- 用户选择 **黑金科技 HUD 动态视频**：立刻读取并严格执行 `skills/动态视频/SKILL.md`（或全局 `~/.gemini/config/skills/动态视频/SKILL.md`），从「第 1 步：素材探测与方案对齐【停】」开始。

> 严格遵守对应技能中的【停】门禁：审脚本、审预览帧均需等用户确认后再进入全量 MP4 渲染。
