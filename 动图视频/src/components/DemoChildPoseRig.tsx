import React from 'react';
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';

/**
 * 演示用程序化动作模型：素描光影风格「跪趴式拉伸 (Child's Pose Stretch)」
 * 当配置 mediaType === 'demo-animation' 时自动启用；
 * 实际出片时替换为 AI 生成的黑底 MP4（mediaType: 'video'）即可无缝切换。
 */
export const DemoChildPoseRig: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const timeSec = frame / fps;

  // 动作进度：0s~2.0s 从跪姿举手平滑俯身进入深度跪趴拉伸，2.0s~5.0s 随呼吸微幅下沉
  const foldProgress = interpolate(timeSec, [0.15, 2.05], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });

  const breathe = timeSec > 2.05 ? Math.sin((timeSec - 2.05) * 2.4) * 5 : 0;

  // 关键关节插值（SVG 坐标空间 1000 x 620，地面在 y=520）
  // 臀部（从跪立抬起 -> 坐回脚跟）
  const hipX = interpolate(foldProgress, [0, 1], [415, 365]);
  const hipY = interpolate(foldProgress, [0, 1], [355, 438]);

  // 膝盖与脚背固定在瑜伽垫上
  const kneeX = 438;
  const kneeY = 505;
  const footX = 305;
  const footY = 508;

  // 肩部（从竖直上方 -> 向前下方深度伸展）
  const shoulderX = interpolate(foldProgress, [0, 1], [442, 565]);
  const shoulderY = interpolate(foldProgress, [0, 1], [195, 430]) + breathe;

  // 胸背弓形控制点（模拟背阔肌延展弧度）
  const backCtrlX = interpolate(foldProgress, [0, 1], [405, 468]);
  const backCtrlY = interpolate(foldProgress, [0, 1], [272, 385]) + breathe * 0.6;

  // 头部
  const headX = interpolate(foldProgress, [0, 1], [452, 616]);
  const headY = interpolate(foldProgress, [0, 1], [126, 460]) + breathe;

  // 手肘与手掌（从高举 -> 笔直前伸贴垫）
  const elbowX = interpolate(foldProgress, [0, 1], [478, 668]);
  const elbowY = interpolate(foldProgress, [0, 1], [118, 476]) + breathe * 0.4;

  const handX = interpolate(foldProgress, [0, 1], [504, 775]);
  const handY = interpolate(foldProgress, [0, 1], [52, 504]);

  // 背阔肌/上背发力热力发光强度
  const muscleHeat = interpolate(foldProgress, [0.25, 1], [0.1, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <svg width={1000} height={620} viewBox="0 0 1000 620" style={{ overflow: 'visible' }}>
      <defs>
        {/* 素描肌肉明暗质感渐变 */}
        <linearGradient id="sketchBody" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F5F5F5" />
          <stop offset="45%" stopColor="#B8B8B8" />
          <stop offset="85%" stopColor="#525252" />
          <stop offset="100%" stopColor="#262626" />
        </linearGradient>

        {/* 短裤暗灰渐变 */}
        <linearGradient id="shortsGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#3B3532" />
          <stop offset="100%" stopColor="#161412" />
        </linearGradient>

        {/* 发力肌群炽热橙红渐变 */}
        <linearGradient id="heatMuscle" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#FF4500" stopOpacity="0.2" />
          <stop offset="50%" stopColor="#FF9500" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#FFE17D" stopOpacity="0.95" />
        </linearGradient>

        <filter id="glowBlur" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="14" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* 地面投影 */}
      <ellipse cx={520} cy={522} rx={260} ry={14} fill="rgba(0,0,0,0.85)" />

      {/* 小腿与脚背 */}
      <path
        d={`M ${kneeX} ${kneeY} Q ${(kneeX + footX) / 2} ${kneeY + 12} ${footX} ${footY}`}
        fill="none"
        stroke="url(#sketchBody)"
        strokeWidth={34}
        strokeLinecap="round"
      />

      {/* 大腿 */}
      <path
        d={`M ${hipX} ${hipY} L ${kneeX} ${kneeY - 8}`}
        fill="none"
        stroke="url(#sketchBody)"
        strokeWidth={54}
        strokeLinecap="round"
      />

      {/* 运动短裤覆盖臀部与大腿上段 */}
      <path
        d={`M ${hipX - 18} ${hipY - 12} Q ${hipX + 26} ${hipY + 26} ${kneeX - 12} ${kneeY - 26} L ${hipX - 24} ${hipY + 34} Z`}
        fill="url(#shortsGrad)"
        stroke="rgba(255,255,255,0.18)"
        strokeWidth={1.5}
      />

      {/* 躯干（带素描边缘高光） */}
      <path
        d={`M ${hipX} ${hipY} Q ${backCtrlX} ${backCtrlY} ${shoulderX} ${shoulderY}`}
        fill="none"
        stroke="url(#sketchBody)"
        strokeWidth={66}
        strokeLinecap="round"
      />

      {/* 躯干外轮廓素描描边 */}
      <path
        d={`M ${hipX - 6} ${hipY - 22} Q ${backCtrlX - 4} ${backCtrlY - 28} ${shoulderX + 6} ${shoulderY - 22}`}
        fill="none"
        stroke="rgba(255,255,255,0.75)"
        strokeWidth={3}
        strokeLinecap="round"
      />

      {/* 背阔肌与上背热力发光带（随拉伸到位点亮） */}
      <path
        d={`M ${hipX + 12} ${hipY - 14} Q ${backCtrlX} ${backCtrlY - 18} ${shoulderX - 4} ${shoulderY - 12}`}
        fill="none"
        stroke="url(#heatMuscle)"
        strokeWidth={24}
        strokeLinecap="round"
        opacity={muscleHeat}
        filter="url(#glowBlur)"
      />

      {/* 手臂（上臂 + 前臂） */}
      <path
        d={`M ${shoulderX} ${shoulderY} Q ${elbowX} ${elbowY} ${handX} ${handY}`}
        fill="none"
        stroke="url(#sketchBody)"
        strokeWidth={28}
        strokeLinecap="round"
      />
      <path
        d={`M ${shoulderX} ${shoulderY - 10} Q ${elbowX} ${elbowY - 10} ${handX} ${handY - 6}`}
        fill="none"
        stroke="rgba(255,255,255,0.62)"
        strokeWidth={2}
        strokeLinecap="round"
      />

      {/* 头部轮廓 */}
      <circle
        cx={headX}
        cy={headY}
        r={32}
        fill="url(#sketchBody)"
        stroke="rgba(255,255,255,0.55)"
        strokeWidth={2}
      />
      {/* 头发剪影 */}
      <path
        d={`M ${headX - 28} ${headY - 8} Q ${headX - 4} ${headY - 40} ${headX + 28} ${headY - 14} Q ${headX + 8} ${headY - 20} ${headX - 28} ${headY - 8} Z`}
        fill="#1B1B1B"
      />
    </svg>
  );
};
