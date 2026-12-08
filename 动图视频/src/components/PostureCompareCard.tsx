import React from 'react';
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';

interface PostureCompareCardProps {
  imageAsset: string;
  targetText: string;
  badgeEn?: string;
  subtitle?: string;
  beforeLabel?: string;
  afterLabel?: string;
  left?: number;
  cardWidth?: number;
}

/**
 * 左上角 POSTURE FIX / FAT LOSS 对比小窗：
 * 与右上角 MuscleMapCard 保持 1:1 黑金 HUD 对称尺寸与动效节奏
 */
export const PostureCompareCard: React.FC<PostureCompareCardProps> = ({
  imageAsset,
  targetText,
  badgeEn = 'POSTURE FIX',
  subtitle = '体态矫正对比',
  beforeLabel = '改善前',
  afterLabel = '改善后',
  left = 72,
  cardWidth = 350,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const imageHeight = Math.round((cardWidth * 9) / 16);

  const enter = spring({
    frame: Math.max(0, frame - 4),
    fps,
    config: { damping: 16, stiffness: 120 },
  });

  const reveal = interpolate(frame, [6, Math.round(0.95 * fps)], [0.65, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        position: 'absolute',
        top: 52,
        left,
        width: cardWidth,
        opacity: interpolate(enter, [0, 1], [0, 1]),
        transform: `translateY(${interpolate(enter, [0, 1], [-18, 0])}px)`,
        border: '1px solid rgba(245, 184, 46, 0.28)',
        backgroundColor: 'rgba(8, 7, 5, 0.78)',
        borderRadius: 4,
        overflow: 'hidden',
        boxShadow: '0 12px 36px rgba(0, 0, 0, 0.72)',
        fontFamily: '"Microsoft YaHei", "PingFang SC", sans-serif',
      }}
    >
      {/* 顶部细金渐变装饰条 */}
      <div
        style={{
          height: 2,
          width: '100%',
          background: 'linear-gradient(90deg, #F5B82E 0%, rgba(245,184,46,0.12) 100%)',
        }}
      />

      {/* 标题区 */}
      <div
        style={{
          padding: '10px 14px 6px',
          display: 'flex',
          flexDirection: 'column',
          gap: 2,
        }}
      >
        <span
          style={{
            fontSize: 12,
            letterSpacing: 2.6,
            color: '#F5B82E',
            fontFamily: 'Consolas, monospace',
          }}
        >
          {badgeEn}
        </span>
        <span style={{ fontSize: 18, fontWeight: 700, color: '#FFFFFF', letterSpacing: 1 }}>
          {subtitle}
        </span>
      </div>

      {/* 16:9 纯黑底体态对比图区域 */}
      <div
        style={{
          position: 'relative',
          width: '100%',
          height: imageHeight,
          backgroundColor: '#050403',
          overflow: 'hidden',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Img
          src={staticFile(imageAsset)}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center center',
            filter: `contrast(1.06) brightness(${0.86 + reveal * 0.16})`,
          }}
        />

        {/* 中央极细金色渐变分割线 */}
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: 12,
            bottom: 12,
            width: 1,
            transform: 'translateX(-0.5px)',
            background:
              'linear-gradient(180deg, rgba(245,184,46,0) 0%, rgba(245,184,46,0.45) 50%, rgba(245,184,46,0) 100%)',
            pointerEvents: 'none',
          }}
        />

        {/* 底部柔和暗场过渡 */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(180deg, rgba(5,4,3,0.12) 0%, rgba(5,4,3,0) 18%, rgba(5,4,3,0) 72%, rgba(5,4,3,0.88) 100%)',
            pointerEvents: 'none',
          }}
        />

        {/* 左右底部极简角标：改善前 vs 改善后 */}
        <div
          style={{
            position: 'absolute',
            left: 10,
            bottom: 8,
            display: 'inline-flex',
            alignItems: 'center',
            gap: 5,
            padding: '2px 8px',
            borderRadius: 3,
            backgroundColor: 'rgba(18, 10, 10, 0.78)',
            border: '1px solid rgba(255, 92, 74, 0.45)',
          }}
        >
          <span
            style={{
              width: 6,
              height: 6,
              borderRadius: '50%',
              backgroundColor: '#FF5C4A',
              boxShadow: '0 0 6px #FF5C4A',
            }}
          />
          <span style={{ fontSize: 12, fontWeight: 700, color: '#FFD4CE', letterSpacing: 1 }}>
            {beforeLabel}
          </span>
        </div>

        <div
          style={{
            position: 'absolute',
            right: 10,
            bottom: 8,
            display: 'inline-flex',
            alignItems: 'center',
            gap: 5,
            padding: '2px 8px',
            borderRadius: 3,
            backgroundColor: 'rgba(20, 16, 8, 0.78)',
            border: '1px solid rgba(245, 184, 46, 0.55)',
          }}
        >
          <span
            style={{
              width: 6,
              height: 6,
              borderRadius: '50%',
              backgroundColor: '#F5B82E',
              boxShadow: '0 0 6px #F5B82E',
            }}
          />
          <span style={{ fontSize: 12, fontWeight: 700, color: '#FFE6A3', letterSpacing: 1 }}>
            {afterLabel}
          </span>
        </div>
      </div>

      {/* 底部目标行（与 MuscleMapCard 的 TARGET 行对称） */}
      <div
        style={{
          padding: '10px 14px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          backgroundColor: 'rgba(245, 184, 46, 0.06)',
          borderTop: '1px solid rgba(245, 184, 46, 0.22)',
        }}
      >
        <span
          style={{
            fontSize: 13,
            fontWeight: 800,
            letterSpacing: 2.2,
            color: '#F5B82E',
            fontFamily: 'Consolas, monospace',
          }}
        >
          EFFECT
        </span>
        <span style={{ fontSize: 17, fontWeight: 700, color: '#FFFFFF', letterSpacing: 1 }}>
          {targetText}
        </span>
      </div>
    </div>
  );
};
