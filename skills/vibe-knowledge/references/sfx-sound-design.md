# 本地音效库索引与高密度清晰微音效规范（CC0 免版权）

> 实战验证铁律：带 BGM 科普视频绝不能直接把未归一化的 `soft/subtle` 音效按 `0.25–0.35` 叠在 `0.85` 满音量音乐上（会被完全吞没）。必须遵守 **“BGM 退让至 0.52 + 全部 SFX 预归一化至 -1 dBFS + 选穿透力强的 crisp 音色 + 高密度分层铺点（每 100 秒约 50–65 处）”**，做到声画紧咬、清脆过瘾、绝不刺耳。

---

## 一、本机 2 大 CC0 开源音效素材库（共 1,256+ 音效）

1. **`wyzowl/sfx-kit`（320 个 48kHz / 24-bit 无损 WAV + `sounds.json`）**
   - 位置：`D:\gemini\remotion-sfx\sfx-kit\sounds\`
   - 元数据：`D:\gemini\remotion-sfx\sfx-kit\sounds.json`、`catalogue.md`
   - 27 个高频动效大类：`appear-and-vanish`、`booms-and-bass`、`cinematic-hits`、`data`、`digital`、`impacts`、`interface`、`mechanical`、`money`、`pops`、`reverse-whooshes`、`risers-and-fallers`、`shimmers`、`swipes`、`swishes-and-zips`、`whooshes`、`writing-and-drawing` 等。

2. **`romainsimon/uisfx`（936 个现代语义 UI 微音效，MP3 / OGG）**
   - 位置：`D:\gemini\remotion-sfx\uisfx\packages\uisfx\sounds\<pack>\`
   - 12 套质感风格包：`cinematic`、`minimal`、`glass`、`studio`、`soft`、`mechanical`、`zen`、`scifi`、`dreamy`、`organic`、`rubber`、`arcade`（黑金科普优先选 `cinematic` / `minimal` / `glass` / `studio`）。

---

## 二、声场平衡与预处理铁律（实测黄金比例）

1. **BGM 音量下压**：接入 BGM 时主音量设为 **`0.52`**（开头 15 帧 `0.15 → 0.52` 淡入，结尾 90 帧 `0.52 → 0` 淡出），为音效留出 4–5 dB 清晰声场。
2. **SFX 强制 `-1 dBFS` 峰值归一化**：拷贝进工程 `public/sfx/` 的 WAV 必须先用 48kHz 立体声 16-bit WAV 脚本将峰值归一化至 `0.89`（`-1 dBFS`），彻底消除不同素材原始响度忽大忽小的问题。
3. **高密度三层铺点策略**（100 秒视频建议 **50–65 处**，精确对齐 React 动画起始帧）：
   - **大动作 / 反转重音（`0.90–1.05`）**：章节大字、3D 翻转、反转揭晓、红印章砸下、标价斜线划掉、结尾金句；
   - **中动作 / 数据演化（`0.78–0.90`）**：对象分别滑入、光标点击+下单、X-Ray 激光扫描、颗粒灌装、跳数起跑与落定、曲线绘制、三眼逐行机械锁定、标尺滑动；
   - **高频细节 / 错落连击（`0.68–0.84`）**：`StaggeredMotion` 图标逐个连弹（如米饭碗 6 连弹）、标签 3 连弹、止损卡 3 连弹、2×2 结论卡 4 连落定。

---

## 三、黑金科普高频动作 → 实战精选音色表（归一化后适用）

| 画面动作 | 推荐素材（`sfx-kit/sounds/...`） | 建议音量 | 听感定位 |
|---|---|---|---|
| 对象滑入 / 拆解展开 | `whooshes/whoosh-medium-medium.wav` / `whoosh-fast-medium.wav` | `0.78–0.85` | 饱满空气流，清晰不刺耳 |
| 隔离线划开 / 切镜扫过 | `swipes/swipe-fast-firm.wav` / `swishes-and-zips/swish-medium.wav` | `0.72` | 利落切镜感 |
| 光标点击 / 下单提示 | `interface/click-mouse-firm.wav` + `money/money-register.wav` | `0.82–0.95` | 干脆真实，直击电商场景 |
| 3D 包装 / 卡片 180° 翻转 | `appear-and-vanish/appear-flip-slow.wav` | `0.95` | 强空间翻面物理感 |
| 章节大标题点亮 | `cinematic-hits/cinematic-drum-big.wav` | `0.95` | 电影级低频厚重定音 |
| 反转红标 / 红印章砸下 | `impacts/impact-deep-firm.wav` / `impact-medium-firm.wav` | `0.90–1.05` | 沉稳定锤，瞬间抓耳 |
| X-Ray 激光扫描线扫过 | `digital/digital-scan-clear.wav` | `0.85–0.88` | 清晰科技透视感 |
| 折线 / 曲线图表生长 | `data/data-chart-reveal.wav` | `0.82–0.88` | 曲线攀升动势 |
| 热量 / 单价跳数与落定 | `data/data-countup-medium.wav` + `data/data-number-land.wav` | `0.82–0.88` | 机械跳数 + 清脆定格 |
| 颗粒层 / 柱体增长 | `data/data-bar-grow.wav` | `0.80` | 液位/数据攀升感 |
| 标尺游标 / 逐行锁定 | `mechanical/mechanical-lock-light.wav` / `mechanical-slider-heavy.wav` | `0.82–0.88` | 精密仪器锁定与滑行感 |
| 表面标价被红斜线划掉 | `writing-and-drawing/writing-marker-draw.wav` | `0.92` | 极度干脆的划除爽感 |
| 卡片 / 饭碗 / 标签连击弹出 | `pops/pop-small-in.wav` / `pop-medium-in.wav` / `click-snap-firm.wav` / `data/data-tick.wav` | `0.68–0.84` | 错落节奏连击，酥爽不吵 |
| 结尾黑场居中金句定音+微光 | `booms-and-bass/boom-hit-medium.wav` + `shimmers/shimmer-medium-bright.wav` | `0.88–0.90` | 厚重落定 + 亮金余韵 |

---

## 四、落地方式

1. **Remotion 原生集成（推荐，配合母带画质一步渲染）**：拷贝精选 WAV 至 `public/sfx/` → 跑 `-1 dBFS` 归一化脚本 → 在 `SfxTrack.tsx` 用 `<Sequence from={frame} durationInFrames={90}><Audio src={staticFile(...)} volume={...} /></Sequence>` 挂载 → 与 `--image-format=png --crf=12 --audio-bitrate=320k` 一次性原生渲染。
2. **仅调音不重渲画面（秒级迭代）**：若画面已满意，用 Node 读取标准 16-bit 48kHz WAV 做精确采样叠加 + 软限幅，再用内置 `ffmpeg.exe` 执行 `-c:v copy -c:a aac -b:a 320k` 无损合流，4 秒即可出新音轨试听版。
