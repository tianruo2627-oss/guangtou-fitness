import React from 'react';
import { Audio, Sequence, staticFile } from 'remotion';

export interface SfxCue {
  frame: number;
  file: string;
  volume: number;
  label: string;
}

/**
 * 《增肌粉购买陷阱》高密度声画同步微音效清单（58 处精准落点）
 * 来源：wyzowl/sfx-kit（CC0 48kHz / 24-bit WAV）
 */
export const GAINER_SFX_CUES: SfxCue[] = [
  // ===== S1 钩子 (0..390) =====
  { frame: 4, file: 'whoosh-medium-medium.wav', volume: 0.85, label: 'S1 左桶滑入' },
  { frame: 14, file: 'whoosh-medium-medium.wav', volume: 0.85, label: 'S1 右桶滑入' },
  { frame: 22, file: 'click-snap-firm.wav', volume: 0.65, label: 'S1 VS徽标弹出' },
  { frame: 138, file: 'swish-medium.wav', volume: 0.72, label: 'S1 光标入画切镜' },
  { frame: 186, file: 'click-mouse-firm.wav', volume: 0.95, label: 'S1 光标点击右桶' },
  { frame: 190, file: 'money-register.wav', volume: 0.82, label: 'S1 便宜一半立刻下单' },
  { frame: 244, file: 'appear-flip-slow.wav', volume: 0.95, label: 'S1 右桶 180° 3D 翻转' },
  { frame: 278, file: 'impact-deep-firm.wav', volume: 1.0, label: 'S1 实际是增肌粉定音' },

  // ===== S2 章节卡 (390..570) =====
  { frame: 396, file: 'cinematic-drum-big.wav', volume: 0.95, label: 'S2 章节大字《包装背后的陷阱》' },
  { frame: 414, file: 'data-chart-reveal.wav', volume: 0.82, label: 'S2 反差双曲线生长' },
  { frame: 458, file: 'data-number-land.wav', volume: 0.75, label: 'S2 双曲线末端标注亮起' },

  // ===== S3 成分与热量账 (570..1170) =====
  { frame: 578, file: 'pop-medium-in.wav', volume: 0.78, label: 'S3 左国标卡浮现' },
  { frame: 588, file: 'pop-medium-in.wav', volume: 0.78, label: 'S3 右国标卡浮现' },
  { frame: 594, file: 'swipe-fast-firm.wav', volume: 0.72, label: 'S3 中央红色隔离线划开' },
  { frame: 720, file: 'whoosh-fast-medium.wav', volume: 0.78, label: 'S3 切入双罐透视' },
  { frame: 732, file: 'digital-scan-clear.wav', volume: 0.88, label: 'S3 X-Ray 激光扫描线' },
  { frame: 742, file: 'data-bar-grow.wav', volume: 0.80, label: 'S3 双罐蛋白与碳水灌装' },
  { frame: 870, file: 'whoosh-fast-medium.wav', volume: 0.78, label: 'S3 切入 ON 官方实测' },
  { frame: 878, file: 'data-countup-medium.wav', volume: 0.85, label: 'S3 120 vs 1250 kcal 跳数' },
  { frame: 924, file: 'data-number-land.wav', volume: 0.85, label: 'S3 热量跳数落定' },
  { frame: 1020, file: 'impact-medium-firm.wav', volume: 0.90, label: 'S3 1,250 kcal 居中弹出' },
  // 5.4 碗米饭 6 连清脆弹出（stagger=8）
  { frame: 1032, file: 'pop-small-in.wav', volume: 0.72, label: 'S3 米饭碗 1' },
  { frame: 1040, file: 'pop-small-in.wav', volume: 0.74, label: 'S3 米饭碗 2' },
  { frame: 1048, file: 'pop-small-in.wav', volume: 0.76, label: 'S3 米饭碗 3' },
  { frame: 1056, file: 'pop-small-in.wav', volume: 0.78, label: 'S3 米饭碗 4' },
  { frame: 1064, file: 'pop-small-in.wav', volume: 0.80, label: 'S3 米饭碗 5' },
  { frame: 1072, file: 'pop-small-in.wav', volume: 0.68, label: 'S3 米饭碗 5.4' },
  { frame: 1082, file: 'digital-blip-clear.wav', volume: 0.75, label: 'S3 减脂击穿警示条' },

  // ===== S4 血糖与成本账 (1170..1830) =====
  { frame: 1176, file: 'whoosh-medium-medium.wav', volume: 0.75, label: 'S4 GI 图表入场' },
  { frame: 1186, file: 'data-chart-reveal.wav', volume: 0.88, label: 'S4 三曲线升糖飙升起跑' },
  { frame: 1226, file: 'data-number-land.wav', volume: 0.82, label: 'S4 麦芽糊精峰值亮起' },
  // 三枚警示标签 3 连弹（stagger=9）
  { frame: 1328, file: 'click-tap-medium.wav', volume: 0.72, label: 'S4 标签 1：口感不甜' },
  { frame: 1337, file: 'click-tap-medium.wav', volume: 0.76, label: 'S4 标签 2：升糖快过白糖' },
  { frame: 1346, file: 'click-tap-medium.wav', volume: 0.80, label: 'S4 标签 3：迅速转脂肪' },
  { frame: 1485, file: 'whoosh-fast-medium.wav', volume: 0.80, label: 'S4 切入成本算账板' },
  { frame: 1522, file: 'writing-marker-draw.wav', volume: 0.92, label: 'S4 ¥400 表面价划掉' },
  { frame: 1534, file: 'writing-marker-draw.wav', volume: 0.92, label: 'S4 ¥200 表面价划掉' },
  { frame: 1540, file: 'data-countup-medium.wav', volume: 0.82, label: 'S4 ¥23.5/¥44.1 跳数' },
  { frame: 1588, file: 'impact-deep-firm.wav', volume: 1.05, label: 'S4 反而贵 +88% 印章重砸' },
  { frame: 1668, file: 'whoosh-medium-medium.wav', volume: 0.85, label: 'S4 一桶增肌粉拆解展开' },
  { frame: 1682, file: 'impact-medium-firm.wav', volume: 0.88, label: 'S4 ¥2-3/斤 麦芽糊精揭示' },

  // ===== S5 防坑三眼法 (1830..2370) =====
  { frame: 1834, file: 'whoosh-medium-medium.wav', volume: 0.80, label: 'S5 核验主板滑入' },
  { frame: 1852, file: 'digital-scan-clear.wav', volume: 0.85, label: 'S5 预扫激光全表扫过' },
  { frame: 1965, file: 'mechanical-lock-light.wav', volume: 0.88, label: 'S5 锁定第 1 眼：配料表首位' },
  { frame: 2100, file: 'mechanical-lock-light.wav', volume: 0.88, label: 'S5 锁定第 2 眼：每 100g 蛋白' },
  { frame: 2112, file: 'mechanical-slider-heavy.wav', volume: 0.82, label: 'S5 蛋白标尺游标滑动' },
  { frame: 2235, file: 'mechanical-lock-light.wav', volume: 0.88, label: 'S5 锁定第 3 眼：英文与 SKU' },
  { frame: 2248, file: 'digital-blip-clear.wav', volume: 0.72, label: 'S5 SKU 警示提示' },

  // ===== S6 止损与终极表态 (2370..3060) =====
  { frame: 2378, file: 'pop-medium-in.wav', volume: 0.78, label: 'S6 极瘦边界卡' },
  { frame: 2388, file: 'pop-medium-in.wav', volume: 0.82, label: 'S6 普通人群宽金卡' },
  { frame: 2550, file: 'whoosh-fast-medium.wav', volume: 0.78, label: 'S6 切入三步止损方案' },
  // 止损三连卡（stagger=12）
  { frame: 2562, file: 'click-snap-firm.wav', volume: 0.76, label: 'S6 止损 01' },
  { frame: 2574, file: 'click-snap-firm.wav', volume: 0.80, label: 'S6 止损 02' },
  { frame: 2586, file: 'click-snap-firm.wav', volume: 0.84, label: 'S6 止损 03' },
  // 2×2 结论矩阵 4 连落定（间隔 10 帧）
  { frame: 2752, file: 'data-tick.wav', volume: 0.78, label: 'S6 结论格 1：本质' },
  { frame: 2762, file: 'data-tick.wav', volume: 0.80, label: 'S6 结论格 2：升糖' },
  { frame: 2772, file: 'data-tick.wav', volume: 0.82, label: 'S6 结论格 3：账面' },
  { frame: 2782, file: 'data-number-land.wav', volume: 0.88, label: 'S6 结论格 4：避坑' },
  // 终极金句微光定音
  { frame: 2914, file: 'boom-hit-medium.wav', volume: 0.88, label: 'S6 居中金句低频定音' },
  { frame: 2922, file: 'shimmer-medium-bright.wav', volume: 0.90, label: 'S6 居中金句亮金微光' },
];

export const SfxTrack: React.FC = () => (
  <>
    {GAINER_SFX_CUES.map((cue, idx) => (
      <Sequence key={idx} from={cue.frame} durationInFrames={90}>
        <Audio src={staticFile(`sfx/${cue.file}`)} volume={cue.volume} />
      </Sequence>
    ))}
  </>
);
