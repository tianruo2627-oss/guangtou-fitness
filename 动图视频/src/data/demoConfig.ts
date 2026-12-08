import { FitnessVideoConfig } from '../types/videoConfig';

/**
 * 默认演示配置：1:1 复刻参考视频风格（拉伸长高法 Demo）
 * 后续出新主题时，复制本文件并修改文案、素材路径与坐标即可。
 */
export const demoConfig: FitnessVideoConfig = {
  fps: 30,
  width: 1920,
  height: 1080,
  sideRailTopText: 'GROW TALL',
  sideRailBottomText: 'STRETCH SMART',
  intro: {
    durationInSeconds: 4.5,
    badgeText: 'EXTREME STRETCH',
    titleLine1: '鲁国最狠',
    titleLine2: '拉伸长高法',
    subtitleEnLine1: 'The Most Extreme Way to Grow Taller',
    subtitleEnLine2: 'In the State of LU',
    metaLine: '5 STRETCHES · 15-30 SEC EACH',
    bgGhostWordTop: 'STRETCH',
    bgGhostWordBottom: 'GROW TALLER',
    portraitAsset: 'assets/hero-portrait.jpg',
    actionList: [
      { index: '01', name: '眼镜蛇拉伸', benefit: '伸展脊柱' },
      { index: '02', name: '蝴蝶式拉伸', benefit: '打开骨盆' },
      { index: '03', name: '单腿式拉伸', benefit: '拉开臀部' },
      { index: '04', name: '肋骨拉伸', benefit: '俯仰腰腹' },
      { index: '05', name: '跪趴式拉伸', benefit: '拉开背肩' },
    ],
  },
  actions: [
    {
      id: 'child-pose',
      actionNumber: '05',
      totalActions: '05',
      durationInSeconds: 5,
      titleCn: '跪趴式拉伸',
      titleEn: "CHILD'S POSE STRETCH",
      benefitBadge: '拉开背肩',
      tipLine: '手臂前伸 · 臀坐回脚跟',
      keyCueText: '胸口下沉 · 放松呼吸',
      keyCueStartSec: 1.8,
      mediaAsset: '',
      mediaType: 'demo-animation',
      muteMedia: true,
      audioAsset: 'assets/breath-cycle.wav',
      callout: {
        labelCn: '上背',
        labelEn: 'LATISSIMUS DORSI',
        boxX: 38,
        boxY: 36,
        targetX: 50,
        targetY: 62,
        glowSpots: [
          { x: 48, y: 63, radius: 95 },
          { x: 52, y: 62, radius: 82 },
          { x: 45, y: 65, radius: 68 },
        ],
        glowStartSec: 0.6,
        glowPeakSec: 2.0,
      },
      muscleMap: {
        imageAsset: 'assets/muscle-map-upper.jpg',
        targetText: '目标：上背',
        dots: [
          { x: 35, y: 58 },
          { x: 65, y: 58 },
        ],
      },
      metrics: [
        { label: '背阔肌', startPercent: 2, peakPercent: 90, highlight: true },
        { label: '上背', startPercent: 0, peakPercent: 10, highlight: false },
      ],
      metricRampStartSec: 0.5,
      metricRampEndSec: 1.9,
    },
  ],
};
