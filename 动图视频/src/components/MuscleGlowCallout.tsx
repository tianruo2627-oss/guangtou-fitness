import React from 'react';
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { GlowSpot } from '../types/videoConfig';

interface MuscleGlowCalloutProps {
  labelCn: string;
  labelEn: string;
  boxX: number;
  boxY: number;
  targetX: number;
  targetY: number;
  glowSpots: GlowSpot[];
  glowStartSec: number;
  glowPeakSec: number;
  glowOpacityScale?: number;
}

/**
 * V3 琥珀金肌群标注动效：
 * - 阶段 1 (0.0s ~ 0.85s)：目标点爆发金色脉冲锁焦雷达圈（双层旋转刻度环 + 扩散金环）
 * - 阶段 2 (0.70s+)：锁焦环收束，无缝展开极简无框底线折线标注（白字中文 + 金字英文 + 金色细底线折向发力点）
 */
export const MuscleGlowCallout: React.FC<MuscleGlowCalloutProps> = ({
  labelCn,
  labelEn,
  boxX,
  boxY,
  targetX,
  targetY,
  glowSpots,
  glowStartSec,
  glowPeakSec,
  glowOpacityScale = 1,
}) => {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();
  const timeSec = frame / fps;

  const startFrame = Math.round(glowStartSec * fps);
  const peakFrame = Math.round(glowPeakSec * fps);

  // 肌群柔和琥珀金发光强度
  const baseIntensity = interpolate(frame, [startFrame, peakFrame], [0.1, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const breathePulse = frame > peakFrame ? 0.9 + Math.sin((timeSec - glowPeakSec) * 3.6) * 0.1 : 1;
  const glowIntensity = baseIntensity * breathePulse;

  // 阶段 1：00:00 ~ 00:00.90 金色脉冲聚焦雷达圈
  const ringEndFrame = Math.round(0.95 * fps);
  const ringOpacity = interpolate(
    frame,
    [0, 6, Math.round(0.65 * fps), ringEndFrame],
    [0, 1, 0.92, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );
  const ringRadius = interpolate(frame, [0, ringEndFrame], [125, 42], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const ringRotate = frame * 2.2;

  // 阶段 2：00:00.65 起无框折线与文字展开
  const lineStartFrame = Math.round(0.65 * fps);
  const lineEndFrame = Math.round(1.35 * fps);
  const lineProgress = interpolate(frame, [lineStartFrame, lineEndFrame], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  const textOpacity = interpolate(frame, [lineStartFrame + 4, lineStartFrame + 16], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const textSlideY = interpolate(frame, [lineStartFrame + 4, lineStartFrame + 18], [10, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  // 像素坐标
  const bx = (boxX / 100) * width;
  const by = (boxY / 100) * height;
  const tx = (targetX / 100) * width;
  const ty = (targetY / 100) * height;

  // 极简底线折线路径：从文字左侧底线起笔 → 穿过文字下方 → 向右延伸至目标 X 轴 → 垂直折下指向目标点
  const underlineStartX = bx - 118;
  const underlineY = by + 34;
  const elbowX = tx;
  const elbowY = underlineY;

  const pathLength =
    Math.hypot(elbowX - underlineStartX, elbowY - underlineY) +
    Math.hypot(tx - elbowX, ty - elbowY);

  return (
    <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
      {/* 1. 克制型琥珀金肌群热力辉光 */}
      {glowSpots.map((spot, idx) => (
        <div
          key={idx}
          style={{
            position: 'absolute',
            left: `${spot.x}%`,
            top: `${spot.y}%`,
            width: spot.radius * 2.2,
            height: spot.radius * 1.45,
            transform: 'translate(-50%, -50%)',
            borderRadius: '50%',
            opacity: glowIntensity * 0.85 * glowOpacityScale,
            background:
              'radial-gradient(ellipse at center, rgba(255, 232, 145, 0.92) 0%, rgba(245, 178, 38, 0.68) 42%, rgba(220, 110, 10, 0.24) 72%, rgba(220, 110, 10, 0) 100%)',
            filter: 'blur(16px)',
            mixBlendMode: 'screen',
          }}
        />
      ))}

      {/* 2. 00:00 金色脉冲锁焦雷达圈 + 00:01 极简底线折线 SVG */}
      <svg width={width} height={height} style={{ position: 'absolute', inset: 0 }}>
        <defs>
          <radialGradient id="focusRingGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFE899" stopOpacity="0.35" />
            <stop offset="70%" stopColor="#F5B82E" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#F5B82E" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* 00:00 聚焦锁定双层雷达圆环（参考视频招牌开场动效 + 科技刻度创新） */}
        {ringOpacity > 0.01 && (
          <g opacity={ringOpacity}>
            <circle cx={tx} cy={ty} r={ringRadius * 1.15} fill="url(#focusRingGlow)" />
            {/* 外层锐利金环 */}
            <circle
              cx={tx}
              cy={ty}
              r={ringRadius}
              fill="none"
              stroke="#FFD147"
              strokeWidth={2.5}
              style={{ filter: 'drop-shadow(0 0 12px rgba(255, 209, 71, 0.9))' }}
            />
            {/* 内层微旋转科技虚线刻度环 */}
            <circle
              cx={tx}
              cy={ty}
              r={ringRadius * 0.78}
              fill="none"
              stroke="rgba(255, 232, 160, 0.65)"
              strokeWidth={1.5}
              strokeDasharray="8 10"
              transform={`rotate(${ringRotate} ${tx} ${ty})`}
            />
          </g>
        )}

        {/* 极简无框底线折线主体 */}
        {lineProgress > 0 && (
          <path
            d={`M ${underlineStartX} ${underlineY} L ${elbowX} ${elbowY} L ${tx} ${ty}`}
            fill="none"
            stroke="#F5B82E"
            strokeWidth={2}
            strokeDasharray={pathLength}
            strokeDashoffset={pathLength * (1 - lineProgress)}
            style={{ filter: 'drop-shadow(0 0 8px rgba(245, 184, 46, 0.75))' }}
          />
        )}

        {/* 拐点小圆点 */}
        {lineProgress > 0.55 && <circle cx={elbowX} cy={elbowY} r={3.5} fill="#FFE07A" />}

        {/* 目标锚点小巧金色靶点 */}
        {lineProgress > 0.88 && (
          <>
            <circle
              cx={tx}
              cy={ty}
              r={12 + Math.sin(timeSec * 5.2) * 3.5}
              fill="none"
              stroke="rgba(255, 209, 71, 0.65)"
              strokeWidth={1.6}
            />
            <circle cx={tx} cy={ty} r={4.8} fill="#FFF8DC" stroke="#F5B82E" strokeWidth={2} />
          </>
        )}
      </svg>

      {/* 3. 极简无厚边框标题（白字中文 + 琥珀金英文，直接坐落在金色底线上方） */}
      <div
        style={{
          position: 'absolute',
          left: underlineStartX,
          top: underlineY - 68,
          opacity: textOpacity,
          transform: `translateY(${textSlideY}px)`,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          fontFamily: '"Microsoft YaHei", "PingFang SC", sans-serif',
          whiteSpace: 'nowrap',
        }}
      >
        <div
          style={{
            fontSize: 36,
            fontWeight: 900,
            color: '#FFFFFF',
            letterSpacing: 3,
            lineHeight: 1.1,
            textShadow: '0 3px 18px rgba(0,0,0,0.9)',
          }}
        >
          {labelCn}
        </div>
        <div
          style={{
            marginTop: 3,
            fontSize: 13,
            fontWeight: 700,
            letterSpacing: 2.2,
            color: '#F5B82E',
            fontFamily: 'Consolas, monospace',
          }}
        >
          {labelEn}
        </div>
      </div>
    </div>
  );
};
