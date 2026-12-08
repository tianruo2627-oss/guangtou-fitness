# 制作进度看板 · 增肌粉购买陷阱

- **CompositionId**：`GainerTrap`
- **规格**：`1440×1080`（设计基准 `768×576`）· `30fps` · `3060` 帧（`102.0s`）
- **音频模式**：沿用 `public/bgm.mp3`（0.52 平衡基底）+ 60 处 `-1 dBFS` 归一化 CC0 微音效（AAC 320k）
- **成片路径**：`D:\gemini\健身科普\out\gainer-trap-1080p-hq.mp4`（无损 PNG 捕获 + CRF 12 高画质母带）
- **当前阶段**：✅ 阶段 5 / 5（已渲染完成并通过 FFmpeg 质检交付）

## 阶段门禁
- [x] 阶段 1 · 全网事实核查与立意确认【停】
- [x] 阶段 2 · 6 段分镜脚本与素材库动效选型【停】
- [x] 阶段 3 · Remotion 编码装配与 `npm.cmd run typecheck` 通过
- [x] 阶段 4 · 关键帧拼图（Contact Sheet）目视自检与用户审片【停】
- [x] 阶段 5 · 1440×1080 30fps MP4 渲染与 FFmpeg 质检交付

## 分章审片追踪
| 章节 | 帧范围 | 核心素材库参考 | 自检 | 用户确认 | 修改备注 |
|---|---|---|---|---|---|
| S1 钩子 | 0–390 | `packaging-reveals` + `card-flip` | ✅ | ✅ | 已调优背面内边距，字距清晰 |
| S2 章节卡 | 390–570 | `chapter-title` + 双轨反差曲线 | ✅ | ✅ | 包装背后的陷阱 |
| S3 第一笔账 | 570–1170 | `x-ray-scan` + `AnimatedCounter` + `StaggeredMotion` | ✅ | ✅ | 已限定 X-Ray 扫描行程在罐体内 |
| S4 第二笔账 | 1170–1830 | `line-chart` + `pricing-comparison` + `AnimatedCounter` | ✅ | ✅ | 已将“反而贵+88%”印章移至右上外沿避让标题 |
| S5 第三笔账 | 1830–2370 | `x-ray-scan` + `StaggeredMotion` | ✅ | ✅ | 已取消锁定态穿字扫描线，改为高亮金框 |
| S6 表态收尾 | 2370–3060 | `StaggeredMotion` + `quote-cards-premium` | ✅ | ✅ | 边界 + 止损三连卡 + 2×2 结论 + 金句 |
