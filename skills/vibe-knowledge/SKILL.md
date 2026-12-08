---
name: vibe-knowledge
description: >-
  4:3 横屏（768×576 设计基准 / 1440×1080 渲染输出）30fps 黑金细颗粒「Vibe知识大赏」纯字幕无音频知识科普与时评视频全流程工作台。
  当用户提到“Vibe知识大赏”“vibe科普”“vibe知识科普视频”“黑金纯字幕科普”，或要求复用健身/营养/泛知识科普 Remotion 模板、基于本地动画素材库制作精美数据可视化科普成片时激活本技能。
  覆盖全网事实查证与观点探讨、6 段式纯字幕分镜脚本与 PROGRESS.md 进度看板、先查本地 5 大 Remotion 素材库再装配精美动画、关键帧拼图（Contact Sheet）目视自检与用户审片，以及静音 H.264 MP4 渲染与 FFmpeg 质检交付的完整闭环。
---

# Vibe 知识大赏（黑金纯字幕 · 素材库驱动科普视频工作台）

本技能融合了 `one-minute-remotion` 的**分阶段门禁审片机制**、`vibe-knowledge` 的**纯字幕视觉节奏美学**，以及本机已落盘的 **Remotion 4 + 5 大开源动画素材库**，专门用于产出高质感、高可信度、拒绝 PPT 廉价感的知识科普与时评视频。

---

## 一、核心铁律（默认生效，无需反复询问）

1. **默认纯字幕、无音频（静音输出）**：
   - 全片默认 **无口播、无 BGM**，不引入 `<Audio />`，最终渲染强制加 `--muted`（仅当用户明确提出“加 BGM”或“加配音”时，才切入音频与节拍驱动模式）。
   - 无音频时，背景微光呼吸与 `CameraRig` 镜头脉冲采用平滑的程序化正弦/缓动节奏曲线，确保画面依然灵动。
2. **先查素材库，再写精美动画（严禁手搓廉价 PPT）**：
   - 写每一个章节的场景动效前，**必须先从本机 5 大素材库中查阅并借鉴成熟的精美动效原型**（见 [animation-and-bits-guide.md](./references/animation-and-bits-guide.md)），再统一换皮为黑金视觉规范。
   - 优先使用 **连续空间运镜、3D 翻转（`Scene3D`）、数据跳数（`AnimatedCounter`）、错落入场（`StaggeredMotion`）、粒子微尘（`Particles`）、高质量 SVG 图表与精细转场**，杜绝静态图文硬切。
3. **事实零编造红线**：
   - 科普涉及的国标、学术论文、营养成分表、价格行情，**必须先通过联网检索核实**；未核实的数据必须标 `⚠️`，示意算例在画面角落明确标注“示意算例”，绝不编造出处。
   - 探讨选题时保持独立判断，有实证依据时主动指出逻辑漏洞或更优切入点。
4. **双坐标等比画布与字幕阅读公式**：
   - 统一采用 **4:3 横屏**（设计坐标 `768×576`，输出渲染 `1440×1080`，`30fps`），整体通过 `Stage` 等比 `scale(1.875)` 渲染。
   - 无口播纯字幕每条停留时长**必须满足**：`停留秒数 ≥ 字数 × 0.18 + 1.0`；中英文与数字之间留半角空格；字幕放在 `CameraRig` 外层保持阅读稳定。
5. **分阶段【停】门禁，绝不一口气盲目出片**：
   - 标有 **【停】** 的节点必须输出阶段交付物并等待用户确认后，再进入下一步；**未经用户明确同意“出片 / 渲染”，不执行全量 MP4 渲染**。

---

## 二、本机固定环境与 5 大动画素材库

- **主 Remotion 工程**：`d:\gemini\健身科普`（已安装 `remotion@4.0.242`、`react@18.3.1`、`remotion-bits@0.2.1` + 补装其运行时缺失依赖 `culori`；新建工程引入 `remotion-bits` 时务必一并安装 `culori`）
- **Windows CLI 规范**：本机 PowerShell 禁用 `.ps1` 脚本执行，**所有 `npm` / `npx` 必须改用 `npm.cmd` / `npx.cmd`**。
- **内置 FFmpeg**（系统无全局 `ffmpeg` 时直接调用）：
  `d:\gemini\健身科普\node_modules\@remotion\renderer\node_modules\@remotion\compositor-win32-x64-msvc\ffmpeg.exe`
  > ⚠️ 该内置版本为精简编译版，不含 `hstack` 滤镜与 `f32le` 裸格式输出：拼接 Contact Sheet 统一用 PowerShell `.NET System.Drawing`，批量音频归一化/混音用标准 16-bit 48kHz WAV 读写。
- **本机 5 大动画素材库（写动画前必查）**：
  1. **`remotion-bits`（已装入项目依赖）**：直接 `import { ... } from 'remotion-bits'`，提供 `Scene3D / Step / Element3D`、`AnimatedCounter`、`AnimatedText`、`TypeWriter`、`StaggeredMotion`、`Particles`、`GradientTransition` 等。
  2. **`remocn`（256+ 排版与动效组件）**：`D:\gemini\remotion-libraries\remocn\registry\`
  3. **`remotion-scenes`（200+ 分类动效场景）**：`D:\gemini\remotion-libraries\remotion-scenes\src\scenes\`
  4. **`reactvideoeditor-templates`（80 个单文件图表/转场/卡片模板）**：`D:\gemini\remotion-libraries\reactvideoeditor-templates\templates\`
  5. **`ali-abassi-templates`（多家族程序化模板引擎）**：`D:\gemini\remotion-libraries\ali-abassi-templates\`

> 详细素材库分类映射、组件挑选表与 `CameraRig` 用法，执行阶段 3 前必读：[references/animation-and-bits-guide.md](./references/animation-and-bits-guide.md)。
> 完整色板、字体、字幕与印章样式规范，执行阶段 2/3 前必读：[references/visual-and-subtitle-spec.md](./references/visual-and-subtitle-spec.md)。
> 本地 2 大 CC0 音效库（`D:\gemini\remotion-sfx\sfx-kit`、`uisfx`）与克制微音效设计规范（加音效时必读）：[references/sfx-sound-design.md](./references/sfx-sound-design.md)。
> 分镜脚本与 `PROGRESS.md` 模板见：[references/script-and-progress-templates.md](./references/script-and-progress-templates.md)。

---

## 三、标准 5 阶段执行闭环（标【停】处必须等待用户确认）

### 阶段 1 · 选题查证与立意探讨【停】
1. 针对用户给出的主题，先做全网深度检索（高赞视频/文章、权威国标或论文、真实商品与市场数据）。
2. 输出精炼的调研简报：**核心争议点 + 已核实数据表 + 推荐切入角度**（如用户原始设想存在事实偏差，基于实证坦诚讨论并给出更强钩子）。
3. 确认角度、核心论点与对比主色（如平替类用翠绿、避坑类用赭红、科技类用冷青）。

### 阶段 2 · 6 段分镜脚本、动效选型与进度看板【停】
1. 按 [script-and-progress-templates.md](./references/script-and-progress-templates.md) 输出完整 Markdown 脚本 `脚本_<主题>.md`（默认 6 段结构：`钩子 → 章节卡 → 账 1 → 账 2 → 账 3 → 结论与金句`，总长约 80–110 秒）。
2. **强制为每一镜标注准备参考的素材库原型**（例如：`参考 remotion-bits Scene3D 翻转`、`参考 reactvideoeditor line-chart.tsx`、`参考 remocn 文字揭示`），并按阅读公式校对每句停留时长。
3. 同步创建/更新 `PROGRESS_<主题>.md` 进度看板，记录 6 个章节的状态。
4. 呈交用户审阅脚本与动效选型，**确认后再进入编码**。

### 阶段 3 · 素材库借鉴、Remotion 装配与类型校验
1. 在 `src/` 下为新主题建立独立数据模块（如 `src/<topic>/data.ts`）与 6 段场景组件，在 `src/Root.tsx` 注册独立 Composition（`1440×1080`, `30fps`），不破坏已有作品。
2. 先读取目标参考素材库的源码，提炼其缓动曲线、SVG 结构、3D 变换或粒子算法，按 [visual-and-subtitle-spec.md](./references/visual-and-subtitle-spec.md) 统一换皮为黑金细颗粒体系：
   - 外层复用 `Stage`、`Background`（无音频程序化微光呼吸）、`Watermark`；
   - 主视觉放入 `CameraRig`（或 `remotion-bits` 的 `Scene3D`），底部 `Subtitle`、左上 `Anchor`、右上 `Cite` 留在外层确保读字稳定。
3. 运行静态类型检查，确保 0 报错：
   ```powershell
   npm.cmd run typecheck
   ```

### 阶段 4 · 关键帧抽帧拼图（Contact Sheet）目视自检与用户审片【停】
1. 优先用 Node 脚本调用 `@remotion/bundler` + `@remotion/renderer`（单次打包 + 单浏览器实例）为 6 个章节的核心高潮帧极速导出 PNG 预览图至 `out/preview_<主题>/`（每段至少 2 帧，覆盖入场完成与核心可视化定格瞬间）。
2. 用 PowerShell `.NET System.Drawing` 将预览帧拼成 3×2 高清 Contact Sheet（`2160×1080`），**先由 Agent 用 `read_file` 逐张目视自检 6 条视觉红线**（发现问题立刻改代码局部重出，直到全过）：
   - [ ] **精美度达标**：图形有层次、光晕、描边或 3D 纵深，绝无粗糙白板/PPT 观感；
   - [ ] **零重叠遮挡**：主视觉严格控制在安全区（`y: 85..475`），不撞左上 `Anchor`、右上 `Cite` 与底部 `Subtitle`；
   - [ ] **单行不折行**：所有底部字幕单行居中不越界，无掉孤字，中英数字间有半角空格；
   - [ ] **高对比可读**：深底上所有次要灰字、坐标轴、角标字号与亮度清晰可辨；
   - [ ] **出处与算例诚实**：文献/国标/“示意算例”角标与印章准确无编造；
   - [ ] **高亮颜色一致**：主体米白、核心/正面亮金、对比/警示亮辅色，全片视觉统一。
3. 将关键预览帧复制到当前对话 Artifact 目录并展示给用户审片，更新 `PROGRESS_<主题>.md`；若用户对某章提出修改意见，只重做对应章节并重出该章预览帧。

### 阶段 5 · 母带级 1080p MP4 渲染与 FFmpeg 质检交付
1. **仅在用户明确同意“出片 / 渲染”后执行**，强制使用 **无损 PNG 逐帧捕获 + CRF 12 母带画质**（消除默认 JPEG 80% 的暗部色带与细宋体发虚）：
   - **默认静音版**：
     ```powershell
     npx.cmd remotion render src/index.ts <CompositionId> out/<filename>.mp4 --codec=h264 --pixel-format=yuv420p --image-format=png --crf=12 --muted --log=error
     ```
   - **带 BGM + 高密度微音效版**（BGM 基底 `0.52`，SFX 预归一化至 `-1 dBFS`）：
     ```powershell
     npx.cmd remotion render src/index.ts <CompositionId> out/<filename>-1080p-hq.mp4 --codec=h264 --pixel-format=yuv420p --image-format=png --crf=12 --audio-codec=aac --audio-bitrate=320k
     ```
2. 使用内置 `ffmpeg.exe` 探测成片参数，核验并汇报：
   - 分辨率 `1440x1080`（1080p · 4:3）、帧率 `30 fps`、`h264` (`yuv420p`)、高码率（通常 5–7 Mbps）
   - 准确时长与音轨状态（静音或 AAC 320k）
   - 文件体积与可点击 `file://` 交付链接
3. 将 `PROGRESS_<主题>.md` 全部标记为完成。
