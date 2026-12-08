import { butterflyAction } from './butterflyConfig';
import { FitnessVideoConfig } from '../types/videoConfig';

/**
 * 复刻参考视频 1 的黑金片头风格，主题替换为第 2 个视频「全球公认 · S级睡前长高训练」，
 * 角色替换为第 3 个视频的 3D 雕塑肌肉男，并无缝衔接动作 01 蝴蝶式拉伸（V2 优化版）。
 */
export const stierHeightConfig: FitnessVideoConfig = {
  fps: 30,
  width: 1920,
  height: 1080,
  sideRailTopText: 'GROW TALL',
  sideRailBottomText: 'SLEEP & STRETCH',
  intro: {
    durationInSeconds: 4.5,
    badgeText: 'S-TIER WORKOUT',
    titleLine1: '全球公认',
    titleLine2: 'S级睡前长高训练',
    titleFontSize: 92,
    subtitleEnLine1: 'S-Tier Pre-Sleep Height-Growth Workout',
    subtitleEnLine2: 'Globally Recognized Routine',
    metaLine: '5 STRETCHES · 30 SEC EACH',
    bgGhostWordTop: 'STRETCH',
    bgGhostWordBottom: 'GROW TALLER',
    portraitAsset: 'assets/intro-hero-anime.mp4',
    portraitType: 'video',
    portraitVignetteFade: false,
    actionList: [
      { index: '01', name: '蝴蝶式拉伸', benefit: '打开骨盆' },
      { index: '02', name: '胫骨拉伸', benefit: '拉伸小腿' },
      { index: '03', name: '跪趴式拉伸', benefit: '拉开背肩' },
      { index: '04', name: '单腿式拉伸', benefit: '拉开臀部' },
      { index: '05', name: '眼镜蛇拉伸', benefit: '伸展脊柱' },
    ],
  },
  actions: [
    {
      ...butterflyAction,
      actionNumber: '01',
      totalActions: '05',
    },
  ],
};
