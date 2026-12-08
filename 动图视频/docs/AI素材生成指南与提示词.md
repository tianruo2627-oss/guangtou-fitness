# 黑金科技 HUD 健身科普视频：AI 素材生成指南与模板使用手册

本工程已将所有 **暗黑黑金 HUD、心电图、星芒圆环、肌群发光热力、动态折线标注、实时百分比进度条、呼吸音效合成** 封装为可复用 Remotion 代码模板。

后续制作任何新主题视频，只需 **2 步**：
1. 用下方提示词生成人物素材（纯黑背景）；
2. 修改 `src/data/demoConfig.ts` 中的文案、素材路径与坐标，执行 `npm run render` 即可一键导出 1080p MP4。

---

## 一、AI 素材提示词模板（保持统一素描肌肉画风）

> **核心秘诀**：所有图片和视频底片必须要求 **纯黑背景（Pure solid black background #000000）**，模板内部已默认启用 `mix-blend-mode: lighten`，纯黑底会自动透明融合进黑金 HUD 背景，无需繁琐抠像。

### 1. 片头半身立绘（`hero-portrait.png`）
推荐工具：Midjourney / 即梦 / Flux / Nano Banana
```text
High-contrast monochrome charcoal sketch and realistic manga illustration of an athletic Asian male fitness model, upper body portrait, finely sculpted chest, abs, deltoids and collarbones with crisp cross-hatching shading and dramatic rim lighting, slightly messy short hair, looking slightly up with determined expression, fading naturally at the bottom into a pure solid black background (#000000), no text, no watermark, vertical 3:4 composition
```

### 2. 右上角肌群定位小图（`muscle-map-xxx.png`）
```text
Monochrome anatomical sketch illustration of a muscular athletic man front/back upper torso (head to chest and shoulders), symmetrical centered view, crisp pencil hatching showing trapezius, deltoids, latissimus dorsi and upper back muscles, pure solid black background (#000000), no glow, no text, no watermark, 16:9 horizontal framing
```

### 3. 动作底片首帧图（供图生视频使用）
将 `[动作英文描述]` 替换为具体动作（如 `Cobra Stretch`, `Butterfly Stretch`, `Child's Pose Stretch`）：
```text
Monochrome 3D-realistic charcoal sketch style muscular male athlete wearing minimalist dark grey athletic shorts, pure side profile view, performing [动作英文描述] on a dark minimalist surface, crisp anatomical muscle definition and dramatic rim lighting, pure solid black background (#000000), clean composition, centered, no text, no UI, no glow effects, 16:9 widescreen
```

### 4. 图生视频提示词（可灵 Kling / 即梦 / Runway / Veo）
上传上一步生成的动作首帧图（或首尾帧两张图），输入：
```text
Smooth, slow, controlled fitness stretching demonstration in pure side view. The athlete gradually moves from starting posture into deep [动作英文描述], holding the stretch steadily with subtle breathing chest movement. Fixed static camera, locked tripod shot, consistent monochrome sketch lighting, pure solid black background with no camera shake and no background artifacts.
```

---

## 二、如何将新素材接入模板

1. 将生成的图片/视频放入 `public/assets/` 目录，例如 `public/assets/action-cobra.mp4`。
2. 打开 `src/data/demoConfig.ts`，在 `actions` 数组中新增或修改一项：
   - 若使用 **MP4 动作视频**：设置 `mediaType: 'video'`，`mediaAsset: 'assets/action-cobra.mp4'`；
   - 若先用 **静图预览**：设置 `mediaType: 'image'`，`mediaAsset: 'assets/action-cobra.png'`；
   - 调整 `callout.targetX / targetY`（折线指向身体发力点的百分比坐标）与 `callout.glowSpots`（发光热力中心）。
3. 常用命令：
   - **实时可视化调坐标/预览**：`npm run dev`（浏览器打开 Remotion Studio，逐帧拖动预览并微调发光坐标）
   - **导出完整成片（片头 + 全部动作）**：`npm run render` → 输出至 `out/demo-full.mp4`
   - **单独导出片头**：`npm run render:intro` → 输出至 `out/demo-intro.mp4`
   - **单独导出单个动作**：`npm run render:action` → 输出至 `out/demo-action.mp4`
