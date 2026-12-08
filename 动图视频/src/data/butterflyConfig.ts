import { demoConfig } from './demoConfig';
import { ActionSegmentConfig, FitnessVideoConfig } from '../types/videoConfig';

/**
 * 01 蝴蝶式拉伸 V3（琥珀金舞台光束 + 金色涟漪瑜伽垫 + 00:00 脉冲雷达锁焦圈 + 黑白动漫局部 MUSCLE MAP）
 */
export const butterflyAction: ActionSegmentConfig = {
  id: 'butterfly-stretch',
  actionNumber: '01',
  totalActions: '05',
  durationInSeconds: 4.0,
  titleCn: '蝴蝶式拉伸',
  titleEn: 'BUTTERFLY STRETCH',
  benefitBadge: '打开骨盆',
  tipLine: '脚掌相对 · 俯身下压膝盖',
  keyCueText: '呼气下沉 · 膝盖自然贴地',
  keyCueStartSec: 0.72,
  mediaAsset: 'assets/butterfly-4s.mp4',
  mediaType: 'video',
  muteMedia: true,
  audioAsset: 'assets/real-breath.wav',
  videoVignetteMask: true,
  showYogaMat: true,
  mediaScale: 0.68,
  mediaOffsetY: 54,
  warmGrade: true,
  glowOpacityScale: 0.24,
  muscleMapSubtitle: '拉伸定位',
  muscleMapMode: 'image',
  muscleMapObjectPosition: 'center center',
  feelPanelTitleEn: 'STRETCH FEEL',
  feelPanelTitleCn: '拉伸感受分布',
  callout: {
    labelCn: '大腿内侧',
    labelEn: 'HIP ADDUCTORS',
    boxX: 33,
    boxY: 34,
    targetX: 45.2,
    targetY: 70.0,
    glowSpots: [
      { x: 45.2, y: 70.2, radius: 44 },
      { x: 54.8, y: 70.2, radius: 44 },
    ],
    glowStartSec: 0.45,
    glowPeakSec: 1.8,
  },
  muscleMap: {
    imageAsset: 'assets/muscle-map-adductors.jpg',
    targetText: '目标：大腿内侧 · 髋部',
    dots: [
      { x: 43, y: 68 },
      { x: 57, y: 68 },
    ],
  },
  metrics: [
    { label: '大腿内收肌', startPercent: 4, peakPercent: 86, highlight: true },
    { label: '髋关节', startPercent: 2, peakPercent: 24, highlight: false },
  ],
  metricRampStartSec: 0.55,
  metricRampEndSec: 1.85,
};

export const butterflyConfig: FitnessVideoConfig = {
  ...demoConfig,
  sideRailTopText: 'POSTURE',
  sideRailBottomText: 'GROW TALL',
  actions: [butterflyAction],
};
