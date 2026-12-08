# 动画素材库速查与运镜指南（5 大本地素材库索引）

> **核心原则**：严禁从零手搓粗糙 PPT 动效！写每个镜头前，先从下面 5 个本地素材库挑选最契合的动效原型（直接 `read_file` 查阅源码），抽取其缓动曲线、SVG/3D 结构与视觉层次，再统一换皮为黑金细颗粒体系。

---

## 一、本机 5 大素材库定位与路径

| 素材库 | 本地位置 / 调用方式 | 核心特长 |
|---|---|---|
| **1. `remotion-bits`**（已装入项目） | 直接 `import { ... } from 'remotion-bits'`；CLI：`npx.cmd remotion-bits find "<词>"` | 3D 空间运镜/翻转（`Scene3D`）、跳数器（`AnimatedCounter`）、粒子系统（`Particles`）、错落入场（`StaggeredMotion`） |
| **2. `remocn`**（7,000+ 文件大型组件库） | `D:\gemini\remotion-libraries\remocn\registry\remocn\` | 顶级排版与信息图微动效（X 光扫描、对峙分屏、天平对比、划掉替换、光束边框、动态图表、高级字幕） |
| **3. `remotion-scenes`**（253 文件，16 大分类） | `D:\gemini\remotion-libraries\remotion-scenes\src\scenes\` | 完整电影级场景、数据动画、粒子、液体、转场、UI 与列表动效 |
| **4. `reactvideoeditor-templates`**（80 个单文件 TSX） | `D:\gemini\remotion-libraries\reactvideoeditor-templates\templates\` | 极简零依赖单文件图表、卡片翻转、章节标题、聚光灯、噪点与转场，**最易直接改造复用** |
| **5. `ali-abassi-templates`**（2,246 文件，80+ 动效家族） | `D:\gemini\remotion-libraries\ali-abassi-templates\src\families\` | **科普级重型弹药库**：包装揭示、产品爆炸拆解、价格对比、纪录片画框、信息图、科学可视化、表格榜单、高级金句卡 |

---

## 二、按镜头需求精准挑组件（科普视频高频场景映射）

### 1. 开场钩子 / 包装对比 / 概念翻转
- **3D 罐子/卡片 180° 翻转 + 推进**：`remotion-bits` 的 `Scene3D`、`Step`、`Element3D`；或参考 `reactvideoeditor-templates\templates\card-flip.tsx`
- **包装揭示与产品拆解**：`ali-abassi-templates\src\families\packaging-reveals.tsx`、`product-exploded.tsx`、`object-turntables.tsx`、`documentary-frames.tsx`
- **双对象正面对峙 / 前后反差**：`remocn\registry\remocn\versus-split`、`before-after`、`balance-beam`、`wireframe-to-final`
- **揭秘透视 / 配料表扫描**：`remocn\registry\remocn\x-ray-scan`、`spotlight-reveal.tsx`（reactvideoeditor）；`ali-abassi-templates\src\families\ui-annotations.tsx`

### 2. 章节卡 / 大标题 / 电影级转场
- **章节大标题**：`reactvideoeditor-templates\templates\chapter-title.tsx`、`cinematic-title-intro.tsx`、`title-split.tsx`；`ali-abassi-templates\src\families\editorial-headlines.tsx`、`title-cards.tsx`
- **高级光效与转场**：`remocn\registry\remocn\border-beam`、`volumetric-rays`、`anamorphic-flare`、`beam-sweep`；`remotion-scenes\src\scenes\CinematicAnimations\`、`TransitionAnimations\`；`ali-abassi-templates\src\families\transitions.tsx`

### 3. 数据可视化（“三笔账”核心区）
- **柱状图 / 对比条 / 性价比算账**：`remocn\registry\remocn\animated-bar-chart`、`benchmark-race`、`area-compare`；`reactvideoeditor-templates\templates\comparison-chart.tsx`、`progress-bars.tsx`；`ali-abassi-templates\src\families\pricing-comparison.tsx`、`tables-rankings.tsx`、`finance-explainers.tsx`
- **折线 / 血糖 GI 曲线 / 科学机制**：`remocn\registry\remocn\animated-line-chart`、`chart-morph`、`waterfall-chart`；`reactvideoeditor-templates\templates\line-chart.tsx`、`area-chart.tsx`；`ali-abassi-templates\src\families\chart-animations.tsx`、`data-viz.tsx`、`science-visuals.tsx`、`explainer-diagrams.tsx`
- **饼图 / 环图 / 成分占比**：`reactvideoeditor-templates\templates\donut-chart.tsx`、`pie-chart.tsx`、`circular-progress.tsx`；`remocn\registry\remocn\treemap-split`、`time-breakdown`；`ali-abassi-templates\src\families\infographics.tsx`
- **金额 / 热量 / 克数跳动**：`remotion-bits` 的 `AnimatedCounter`；`reactvideoeditor-templates\templates\stat-counter.tsx`；`remocn\registry\remocn\abacus-count`、`value-swap`、`stat-sequence`；`ali-abassi-templates\src\families\stats-counters.tsx`、`kpi-reports.tsx`
- **综合数据场景**：`remotion-scenes\src\scenes\DataAnimations\`

### 4. 防坑清单 / 步骤核验 / 结论金句
- **三步防坑核验**：`remocn\registry\remocn\three-steps`、`check-list`、`audit-boxes`、`strikethrough-replace`；`reactvideoeditor-templates\templates\progress-steps.tsx`、`animated-list.tsx`；`ali-abassi-templates\src\families\process-flows.tsx`、`lesson-cards.tsx`
- **错落入场容器**：`remotion-bits` 的 `StaggeredMotion`
- **金句卡片与字幕动效**：`reactvideoeditor-templates\templates\quote-card.tsx`、`text-highlight.tsx`；`remocn\registry\remocn\caption-rise`、`caption-highlight-box`、`staggered-fade-up`、`tracking-in`；`remotion-scenes\src\scenes\TextAnimations\`；`ali-abassi-templates\src\families\quote-cards-premium.tsx`、`kinetic-typography.tsx`

### 5. 黑金氛围与粒子层次
- **微尘 / 蛋白颗粒灌装**：`remotion-bits` 的 `Particles`、`Spawner`、`Behavior`；`remotion-scenes\src\scenes\ParticleAnimations\`
- **暗角与胶片颗粒**：`reactvideoeditor-templates\templates\noise-grain.tsx`、`vignette-pulse.tsx`

---

## 三、静音无音频模式下的运镜与节奏规范

由于本技能**默认无音频（`--muted`）**，禁止强依赖 `bgmEnergy.ts` 的音频文件才能运行；改用平滑程序化呼吸曲线驱动画面律动：

1. **背景呼吸微光**：
   - 使用慢周期正弦 `0.06 + (Math.sin(frame * 0.05) * 0.5 + 0.5) * 0.06` 驱动径向暖金光晕，既高级又克制。
2. **`CameraRig` 镜头运动原则**：
   - 每个镜头切入前 `12–14 帧` 给轻度推镜回弹（`Easing.out(Easing.exp)`），中段保持 `1.00 → 1.04` 缓慢推拉或 `±2°` 3D 微倾，让画面始终“活着”；
   - **底部 `Subtitle`、左上 `Anchor`、右上 `Cite` 与右下 `Watermark` 必须放在 `CameraRig` 外层**，保证文字稳固不晕眼。
3. **仅当用户明确要求加 BGM 时**：
   - 才接入 `<Audio src={staticFile('bgm.mp3')} />`，并按音乐的 `Break / Drop / Outro` 帧号微调 `CUTS` 切点。
