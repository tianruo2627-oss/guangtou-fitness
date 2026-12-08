import React from 'react';
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { MuscleMapDot } from '../types/videoConfig';

type MuscleMapMode =
  | 'image'
  | 'lower-body-svg'
  | 'quads-svg'
  | 'upper-back-svg'
  | 'hip-flexor-svg'
  | 'core-front-svg';

interface MuscleMapCardProps {
  imageAsset: string;
  targetText: string;
  dots: MuscleMapDot[];
  subtitle?: string;
  objectPosition?: string;
  mode?: MuscleMapMode;
  right?: number;
  cardWidth?: number;
}

/**
 * 右上角 MUSCLE MAP 拉伸定位窗（1:1 复刻新参考视频极简黑金风格）：
 * 优先展示纯黑底黑白写实动漫肌肉局部图 + 琥珀金脉冲定位点
 */
export const MuscleMapCard: React.FC<MuscleMapCardProps> = ({
  imageAsset,
  targetText,
  dots,
  subtitle = '拉伸定位',
  objectPosition = 'center center',
  mode = 'image',
  right = 68,
  cardWidth = 350,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const timeSec = frame / fps;
  const imageHeight = Math.round((cardWidth * 9) / 16);

  // 平滑淡入并随动作进入高亮状态
  const enter = spring({
    frame: Math.max(0, frame - 4),
    fps,
    config: { damping: 16, stiffness: 120 },
  });
  const highlightRamp = interpolate(frame, [6, Math.round(1.1 * fps)], [0.45, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const pulse = 0.78 + Math.sin(timeSec * 4.8) * 0.22;

  return (
    <div
      style={{
        position: 'absolute',
        top: 52,
        right,
        width: cardWidth,
        opacity: interpolate(enter, [0, 1], [0, 1]),
        transform: `translateY(${interpolate(enter, [0, 1], [-18, 0])}px)`,
        border: '1px solid rgba(245, 184, 46, 0.28)',
        backgroundColor: 'rgba(8, 7, 5, 0.72)',
        borderRadius: 4,
        overflow: 'hidden',
        boxShadow: '0 12px 36px rgba(0, 0, 0, 0.7)',
        fontFamily: '"Microsoft YaHei", "PingFang SC", sans-serif',
      }}
    >
      {/* 顶部极简细金装饰条 + 标题 */}
      <div
        style={{
          height: 2,
          width: '100%',
          background: 'linear-gradient(90deg, #F5B82E 0%, rgba(245,184,46,0.12) 100%)',
        }}
      />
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
          MUSCLE MAP
        </span>
        <span style={{ fontSize: 18, fontWeight: 700, color: '#FFFFFF', letterSpacing: 1 }}>
          {subtitle}
        </span>
      </div>

      {/* 黑白动漫肌肉局部图 + 琥珀金双层脉冲定位点 */}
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
        {mode === 'image' && imageAsset ? (
          <>
            <Img
              src={staticFile(imageAsset)}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition,
                mixBlendMode: 'lighten',
                filter: `contrast(1.16) brightness(${0.72 + highlightRamp * 0.34})`,
              }}
            />
            {/* 底部轻度暗场渐隐，让人物自然融进卡片底边 */}
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background:
                  'linear-gradient(180deg, rgba(5,4,3,0.2) 0%, rgba(5,4,3,0) 20%, rgba(5,4,3,0) 76%, rgba(5,4,3,0.85) 100%)',
                pointerEvents: 'none',
              }}
            />
            {dots.map((dot, idx) => (
              <React.Fragment key={idx}>
                {/* 外圈琥珀金呼吸热晕 */}
                <div
                  style={{
                    position: 'absolute',
                    left: `${dot.x}%`,
                    top: `${dot.y}%`,
                    width: 68,
                    height: 68,
                    transform: `translate(-50%, -50%) scale(${0.92 + pulse * 0.16})`,
                    borderRadius: '50%',
                    opacity: highlightRamp,
                    background:
                      'radial-gradient(circle, rgba(255, 224, 110, 0.9) 0%, rgba(245, 178, 38, 0.45) 45%, rgba(245, 178, 38, 0) 76%)',
                    mixBlendMode: 'screen',
                  }}
                />
                {/* 中层细金环 */}
                <div
                  style={{
                    position: 'absolute',
                    left: `${dot.x}%`,
                    top: `${dot.y}%`,
                    width: 24,
                    height: 24,
                    transform: `translate(-50%, -50%) scale(${0.95 + pulse * 0.15})`,
                    borderRadius: '50%',
                    opacity: highlightRamp * 0.85,
                    border: '1.5px solid rgba(255, 224, 120, 0.85)',
                  }}
                />
                {/* 核心亮白金点 */}
                <div
                  style={{
                    position: 'absolute',
                    left: `${dot.x}%`,
                    top: `${dot.y}%`,
                    width: 8,
                    height: 8,
                    transform: 'translate(-50%, -50%)',
                    borderRadius: '50%',
                    opacity: highlightRamp,
                    backgroundColor: '#FFF9E0',
                    boxShadow: '0 0 12px 4px #F5B82E',
                  }}
                />
              </React.Fragment>
            ))}
          </>
        ) : (
          /* 兜底兼容：若未提供动漫局部图，则显示琥珀金医学线框解剖图 */
          <svg width={340} height={195} viewBox="0 0 340 195">
            <defs>
              <radialGradient id="muscleHotGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#FFF0A8" stopOpacity={0.95 * pulse} />
                <stop offset="45%" stopColor="#F5B82E" stopOpacity={0.72 * pulse} />
                <stop offset="100%" stopColor="#D98A12" stopOpacity="0" />
              </radialGradient>
              <linearGradient id="bodyWire" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#D8D8D8" stopOpacity="0.88" />
                <stop offset="100%" stopColor="#686868" stopOpacity="0.55" />
              </linearGradient>
            </defs>
            <line x1="170" y1="10" x2="170" y2="185" stroke="rgba(245,184,46,0.14)" strokeDasharray="3 4" />
            <path
              d="M 134 12 C 132 36, 114 54, 112 80 C 110 112, 118 150, 126 186 L 154 186 C 156 146, 162 118, 170 98 C 178 118, 184 146, 186 186 L 214 186 C 222 150, 230 112, 228 80 C 226 54, 208 36, 206 12 Z"
              fill="rgba(255,255,255,0.06)"
              stroke="url(#bodyWire)"
              strokeWidth="1.6"
            />
            <ellipse cx="157" cy="122" rx="22" ry="34" fill="url(#muscleHotGlow)" />
            <ellipse cx="183" cy="122" rx="22" ry="34" fill="url(#muscleHotGlow)" />
          </svg>
        )}
      </div>

      {/* 底部 TARGET 行 */}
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
          TARGET
        </span>
        <span style={{ fontSize: 17, fontWeight: 700, color: '#FFFFFF', letterSpacing: 1 }}>
          {targetText}
        </span>
      </div>
    </div>
  );
};
