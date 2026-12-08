import React from 'react';
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

interface ActionInfoCardProps {
  actionNumber: string;
  totalActions: string;
  titleCn: string;
  titleEn: string;
  benefitBadge: string;
  tipLine: string;
  left?: number;
  compact?: boolean;
}

export const ActionInfoCard: React.FC<ActionInfoCardProps> = ({
  actionNumber,
  totalActions,
  titleCn,
  titleEn,
  benefitBadge,
  tipLine,
  left = 72,
  compact = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 00:00 主标题丝滑入场
  const enter = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 120 },
  });

  // 00:00.45 金色下划线向右展开
  const lineExpand = interpolate(frame, [4, 22], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  // 00:00.65 收益标签框与要点依次延迟浮现（呼应参考视频分层入场节奏）
  const badgeEnter = spring({
    frame: Math.max(0, frame - Math.round(0.55 * fps)),
    fps,
    config: { damping: 15, stiffness: 130 },
  });
  const tipEnter = spring({
    frame: Math.max(0, frame - Math.round(0.8 * fps)),
    fps,
    config: { damping: 15, stiffness: 130 },
  });

  const translateX = interpolate(enter, [0, 1], [-42, 0]);
  const opacity = interpolate(enter, [0, 1], [0, 1]);

  return (
    <div
      style={{
        position: 'absolute',
        left,
        bottom: 76,
        transform: `translateX(${translateX}px)`,
        opacity,
        display: 'flex',
        flexDirection: 'column',
        gap: 10,
        fontFamily: '"Microsoft YaHei", "PingFang SC", "Noto Sans SC", sans-serif',
      }}
    >
      {/* ACTION 01 / 05（亮琥珀金） */}
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 10 }}>
        <span
          style={{
            fontSize: 23,
            fontWeight: 800,
            letterSpacing: 2.5,
            color: '#F5B82E',
            fontFamily: 'Consolas, "Arial Black", sans-serif',
            textShadow: '0 0 14px rgba(245, 184, 46, 0.35)',
          }}
        >
          ACTION {actionNumber}
        </span>
        <span
          style={{
            fontSize: 18,
            color: 'rgba(255,255,255,0.45)',
            fontFamily: 'Consolas, monospace',
          }}
        >
          / {totalActions}
        </span>
      </div>

      {/* 中文大标题 */}
      <div
        style={{
          fontSize: compact ? 58 : 66,
          fontWeight: 900,
          color: '#FFFFFF',
          lineHeight: 1.06,
          letterSpacing: 2,
          textShadow: '0 4px 26px rgba(0,0,0,0.9)',
        }}
      >
        {titleCn}
      </div>

      {/* 英文副标题 + 金色渐变细底线 */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: -2 }}>
        <div
          style={{
            fontSize: 17,
            fontWeight: 600,
            letterSpacing: 3.2,
            color: 'rgba(255, 224, 150, 0.78)',
            textTransform: 'uppercase',
          }}
        >
          {titleEn}
        </div>
        <div
          style={{
            width: `${lineExpand * 260}px`,
            height: 2,
            background: 'linear-gradient(90deg, #F5B82E 0%, rgba(245,184,46,0.12) 100%)',
          }}
        />
      </div>

      {/* 核心收益极简细框（参考视频风格：清透细金边框 + 亮金勾） */}
      <div
        style={{
          marginTop: 10,
          display: 'inline-flex',
          alignItems: 'center',
          alignSelf: 'flex-start',
          gap: 12,
          padding: '10px 24px',
          borderRadius: 4,
          border: '1.2px solid rgba(245, 184, 46, 0.55)',
          background:
            'linear-gradient(90deg, rgba(245, 184, 46, 0.14) 0%, rgba(20, 16, 8, 0.65) 100%)',
          boxShadow: '0 0 22px rgba(245, 184, 46, 0.12)',
          opacity: frame >= Math.round(0.55 * fps) ? interpolate(badgeEnter, [0, 1], [0, 1]) : 0,
          transform: `translateY(${frame >= Math.round(0.55 * fps) ? interpolate(badgeEnter, [0, 1], [16, 0]) : 16}px)`,
        }}
      >
        <span style={{ color: '#FFD147', fontSize: 22, fontWeight: 900 }}>✓</span>
        <span style={{ color: '#FFFFFF', fontSize: 27, fontWeight: 700, letterSpacing: 2 }}>
          {benefitBadge}
        </span>
      </div>

      {/* 动作要点（带微透暗底条 + 左侧细金竖线） */}
      <div
        style={{
          marginTop: 6,
          display: 'inline-flex',
          alignItems: 'center',
          alignSelf: 'flex-start',
          padding: '8px 18px 8px 14px',
          borderLeft: '2.5px solid #F5B82E',
          backgroundColor: 'rgba(18, 15, 10, 0.55)',
          borderRadius: '0 4px 4px 0',
          color: 'rgba(255, 255, 255, 0.88)',
          fontSize: 21,
          letterSpacing: 1.6,
          opacity: frame >= Math.round(0.8 * fps) ? interpolate(tipEnter, [0, 1], [0, 1]) : 0,
          transform: `translateX(${frame >= Math.round(0.8 * fps) ? interpolate(tipEnter, [0, 1], [-18, 0]) : -18}px)`,
        }}
      >
        {tipLine}
      </div>
    </div>
  );
};
