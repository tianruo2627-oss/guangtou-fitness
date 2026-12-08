import { demoConfig } from './demoConfig';
import { ActionSegmentConfig, FitnessVideoConfig } from '../types/videoConfig';

/**
 * 单独针对用户上传视频中的「高抬腿 (High Knees)」定制的 4 秒黑金 HUD 动作演示配置
 */
export const highKneesAction: ActionSegmentConfig = {
  id: 'high-knees',
  actionNumber: '03',
  totalActions: '03',
  durationInSeconds: 4.0,
  titleCn: '原地高抬腿',
  titleEn: 'HIGH KNEES RUN',
  benefitBadge: '燃脂提心率',
  tipLine: '核心收紧 · 膝盖抬至髋高',
  keyCueText: '前脚掌缓冲 · 保持高频',
  keyCueStartSec: 1.2,
  mediaAsset: 'assets/high-knees-4s.mp4',
  mediaType: 'video',
  muteMedia: false, // 保留原视频清脆的脚步落地节奏音效
  videoVignetteMask: true,
  showYogaMat: false,
  mediaScale: 1.04,
  muscleMapSubtitle: '发力定位',
  muscleMapObjectPosition: 'center 76%',
  feelPanelTitleEn: 'MUSCLE FEEL',
  feelPanelTitleCn: '发力感受分布',
  callout: {
    labelCn: '股四头肌',
    labelEn: 'QUADRICEPS & CORE',
    boxX: 25,
    boxY: 31,
    targetX: 47,
    targetY: 57,
    glowSpots: [
      { x: 47, y: 58, radius: 90 },
      { x: 52, y: 58, radius: 85 },
      { x: 49.5, y: 42, radius: 68 },
    ],
    glowStartSec: 0.35,
    glowPeakSec: 1.4,
  },
  muscleMap: {
    imageAsset: 'assets/muscle-map-legs.jpg',
    targetText: '目标：股四头肌 · 核心',
    dots: [
      { x: 45, y: 56 },
      { x: 55, y: 56 },
    ],
  },
  metrics: [
    { label: '股四头肌', startPercent: 12, peakPercent: 88, highlight: true },
    { label: '核心肌群', startPercent: 5, peakPercent: 42, highlight: false },
  ],
  metricRampStartSec: 0.3,
  metricRampEndSec: 1.6,
};

export const highKneesConfig: FitnessVideoConfig = {
  ...demoConfig,
  sideRailTopText: 'HIIT BURN',
  sideRailBottomText: 'CORE POWER',
  actions: [highKneesAction],
};
