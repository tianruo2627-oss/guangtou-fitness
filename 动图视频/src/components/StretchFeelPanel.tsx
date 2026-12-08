import React from 'react';
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { MuscleMetric } from '../types/videoConfig';

interface StretchFeelPanelProps {
  keyCueText: string;
  keyCueStartSec: number;
  metrics: MuscleMetric[];
  rampStartSec: number;
  rampEndSec: number;
  titleEn?: string;
  titleCn?: string;
  right?: number;
  panelWidth?: number;
}

export const StretchFeelPanel: React.FC<StretchFeelPanelProps> = ({
  keyCueText,
  keyCueStartSec,
  metrics,
  rampStartSec,
  rampEndSec,
  titleEn = 'STRETCH FEEL',
  titleCn = '拉伸感受分布',
  right = 68,
  panelWidth = 360,
}) => {
  const isCompact = panelWidth < 340;
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const timeSec = frame / fps;

  // 00:00.75 起整个右侧面板平滑淡入（参考视频中 00:00 干净留白，00:01 渐出）
  const panelStartFrame = Math.round(0.55 * fps);
  const panelEnter = spring({
    frame: Math.max(0, frame - panelStartFrame),
    fps,
    config: { damping: 16, stiffness: 120 },
  });

  const cueStartFrame = Math.round(keyCueStartSec * fps);
  const cueSpring = spring({
    frame: Math.max(0, frame - cueStartFrame),
    fps,
    config: { damping: 14, stiffness: 130 },
  });
  const cueVisible = frame >= cueStartFrame;

  const rampStartFrame = Math.round(rampStartSec * fps);
  const rampEndFrame = Math.round(rampEndSec * fps);

  // 创新细节：呼吸节拍微光条（随吸气充能 -> 呼气柔和沉降）
  const breathCycle = (Math.sin(timeSec * 1.65 - 0.6) + 1) / 2;

  return (
    <div
      style={{
        position: 'absolute',
        right,
        bottom: 80,
        width: panelWidth,
        display: 'flex',
        flexDirection: 'column',
        gap: 18,
        fontFamily: '"Microsoft YaHei", "PingFang SC", sans-serif',
      }}
    >
      {/* 极简无厚边框 KEY CUE 口令区（1:1 复刻新参考视频的高级清爽感） */}
      <div
        style={{
          opacity: cueVisible ? interpolate(cueSpring, [0, 1], [0, 1]) : 0,
          transform: `translateY(${cueVisible ? interpolate(cueSpring, [0, 1], [14, 0]) : 14}px)`,
          display: 'flex',
          flexDirection: 'column',
          gap: 6,
          paddingBottom: 16,
          borderBottom: '1px solid rgba(255, 255, 255, 0.14)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span
            style={{
              fontSize: 13,
              fontWeight: 700,
              letterSpacing: 2.5,
              color: '#F5B82E',
              fontFamily: 'Consolas, monospace',
            }}
          >
            KEY CUE
          </span>
          {/* 呼吸节拍微指示点 */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <div
              style={{
                width: 36,
                height: 3,
                borderRadius: 2,
                backgroundColor: 'rgba(255,255,255,0.12)',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  width: `${25 + breathCycle * 75}%`,
                  height: '100%',
                  backgroundColor: '#FFD147',
                  boxShadow: '0 0 8px rgba(255, 209, 71, 0.8)',
                }}
              />
            </div>
            <span
              style={{
                fontSize: 11,
                color: 'rgba(255, 224, 150, 0.68)',
                fontFamily: 'Consolas, monospace',
                letterSpacing: 1,
              }}
            >
              BREATH
            </span>
          </div>
        </div>
        <div
          style={{
            fontSize: isCompact ? 22 : 26,
            fontWeight: 800,
            color: '#FFFFFF',
            letterSpacing: isCompact ? 1 : 1.5,
            whiteSpace: 'nowrap',
            textShadow: '0 2px 14px rgba(0,0,0,0.8)',
          }}
        >
          {keyCueText}
        </div>
      </div>

      {/* STRETCH FEEL 实时百分比分布面板 */}
      <div
        style={{
          opacity: frame >= panelStartFrame ? interpolate(panelEnter, [0, 1], [0, 1]) : 0,
          transform: `translateY(${frame >= panelStartFrame ? interpolate(panelEnter, [0, 1], [16, 0]) : 16}px)`,
          display: 'flex',
          flexDirection: 'column',
          gap: 16,
        }}
      >
        <div>
          <div
            style={{
              fontSize: 12,
              letterSpacing: 2.8,
              color: '#F5B82E',
              fontFamily: 'Consolas, monospace',
            }}
          >
            {titleEn}
          </div>
          <div style={{ fontSize: 21, fontWeight: 700, color: '#FFFFFF', marginTop: 2, letterSpacing: 1 }}>
            {titleCn}
          </div>
        </div>

        {metrics.map((m) => {
          const rawVal = interpolate(
            frame,
            [rampStartFrame, rampEndFrame],
            [m.startPercent, m.peakPercent],
            {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
              easing: Easing.out(Easing.cubic),
            }
          );
          const displayVal = Math.round(rawVal);

          return (
            <div key={m.label} style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'baseline',
                }}
              >
                <span
                  style={{
                    fontSize: isCompact ? 21 : 24,
                    fontWeight: m.highlight ? 700 : 500,
                    color: m.highlight ? '#FFFFFF' : 'rgba(255,255,255,0.72)',
                  }}
                >
                  {m.label}
                </span>
                <span
                  style={{
                    fontSize: m.highlight ? (isCompact ? 42 : 48) : isCompact ? 30 : 34,
                    fontWeight: 900,
                    fontFamily: 'Impact, "Arial Black", sans-serif',
                    letterSpacing: 1,
                    color: m.highlight ? '#FFD147' : 'rgba(255,255,255,0.84)',
                    textShadow: m.highlight ? '0 0 20px rgba(245, 184, 46, 0.42)' : 'none',
                  }}
                >
                  {displayVal}%
                </span>
              </div>

              {/* 极简细进度条 */}
              <div
                style={{
                  width: '100%',
                  height: 4,
                  borderRadius: 2,
                  backgroundColor: 'rgba(255,255,255,0.12)',
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    width: `${Math.min(100, rawVal)}%`,
                    height: '100%',
                    borderRadius: 2,
                    background: m.highlight
                      ? 'linear-gradient(90deg, #D99518 0%, #FFE066 100%)'
                      : 'rgba(255,255,255,0.52)',
                    boxShadow: m.highlight ? '0 0 12px rgba(255, 209, 71, 0.85)' : 'none',
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
