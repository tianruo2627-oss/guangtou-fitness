import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';

interface BackgroundHUDProps {
  sideRailTopText: string;
  sideRailBottomText: string;
  showLensFlare?: boolean;
  showEcgWave?: boolean;
  showTopMeter?: boolean;
  showSpotlightParticles?: boolean;
  ghostWordTop?: string;
  ghostWordBottom?: string;
  ghostOpacity?: number;
}

/** 确定性伪随机，保证 Remotion 逐帧渲染绝对稳定无闪烁 */
const seededRandom = (seed: number) => {
  const x = Math.sin(seed * 9301 + 49297) * 233280;
  return x - Math.floor(x);
};

// 全场极细微金色尘埃
const AMBIENT_PARTICLES = Array.from({ length: 28 }, (_, i) => ({
  id: i,
  x: seededRandom(i + 1) * 100,
  y: seededRandom(i + 101) * 100,
  size: 1.4 + seededRandom(i + 201) * 2.4,
  speedY: 0.03 + seededRandom(i + 301) * 0.07,
  driftX: (seededRandom(i + 401) - 0.5) * 0.025,
  opacity: 0.2 + seededRandom(i + 501) * 0.45,
}));

// 舞台光束锥形区内的专属浮游金尘（仅在中央 30%~70% 区域闪烁飘动）
const SPOTLIGHT_MOTES = Array.from({ length: 26 }, (_, i) => ({
  id: i,
  x: 32 + seededRandom(i + 601) * 36,
  y: 8 + seededRandom(i + 701) * 76,
  size: 1.8 + seededRandom(i + 801) * 3.0,
  speedY: 0.05 + seededRandom(i + 901) * 0.09,
  driftX: (seededRandom(i + 1001) - 0.5) * 0.04,
  phase: seededRandom(i + 1101) * Math.PI * 2,
}));

export const BackgroundHUD: React.FC<BackgroundHUDProps> = ({
  sideRailTopText,
  sideRailBottomText,
  showLensFlare = true,
  showEcgWave = true,
  showTopMeter = false,
  showSpotlightParticles = false,
  ghostWordTop,
  ghostWordBottom,
  ghostOpacity = 0.09,
}) => {
  const frame = useCurrentFrame();
  const { width, fps } = useVideoConfig();
  const timeSec = frame / fps;

  const flarePulse = 0.85 + Math.sin(timeSec * 2.2) * 0.15;
  const ecgShift = (frame * 3.2) % 320;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#050403',
        overflow: 'hidden',
        fontFamily: '"Microsoft YaHei", "PingFang SC", "Noto Sans SC", sans-serif',
      }}
    >
      {/* 暗黑琥珀金径向环境光 */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(ellipse 62% 56% at 50% 42%, rgba(245, 184, 46, 0.13) 0%, rgba(120, 74, 12, 0.06) 46%, rgba(5, 4, 3, 0.99) 82%)',
        }}
      />

      {/* 底部微金透视地面暗光 */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 0,
          height: '26%',
          background:
            'linear-gradient(180deg, rgba(245,184,46,0) 0%, rgba(245,176,35,0.05) 58%, rgba(245,184,46,0.1) 100%)',
        }}
      />

      {/* 超大描边英文底纹 */}
      {ghostWordTop && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            pointerEvents: 'none',
            opacity: ghostOpacity,
            transform: `translateY(${Math.sin(timeSec * 0.8) * 6}px)`,
          }}
        >
          <div
            style={{
              fontSize: 270,
              fontWeight: 900,
              letterSpacing: 16,
              lineHeight: 0.9,
              color: 'transparent',
              WebkitTextStroke: '2px rgba(255, 212, 110, 0.55)',
              fontFamily: 'Impact, "Arial Black", sans-serif',
            }}
          >
            {ghostWordTop}
          </div>
          {ghostWordBottom && (
            <div
              style={{
                fontSize: 135,
                fontWeight: 900,
                letterSpacing: 14,
                marginTop: 18,
                color: 'transparent',
                WebkitTextStroke: '1.5px rgba(255, 200, 95, 0.4)',
                fontFamily: 'Impact, "Arial Black", sans-serif',
              }}
            >
              {ghostWordBottom}
            </div>
          )}
        </div>
      )}

      {/* 水平琥珀金镜头光斑 */}
      {showLensFlare && (
        <div
          style={{
            position: 'absolute',
            left: '-5%',
            right: '-5%',
            top: '50%',
            height: 4,
            opacity: flarePulse,
            background:
              'linear-gradient(90deg, rgba(245,184,46,0) 0%, rgba(245,184,46,0.35) 28%, rgba(255,235,175,0.88) 52%, rgba(245,184,46,0.35) 78%, rgba(245,184,46,0) 100%)',
            boxShadow: '0 0 36px 8px rgba(245, 184, 46, 0.3)',
          }}
        />
      )}

      {/* 全场微弱尘埃 */}
      {AMBIENT_PARTICLES.map((p) => {
        const y = (p.y - frame * p.speedY + 1000) % 100;
        const x = (p.x + frame * p.driftX + 1000) % 100;
        const twinkle = 0.55 + Math.sin(timeSec * 2.6 + p.id) * 0.45;
        return (
          <div
            key={p.id}
            style={{
              position: 'absolute',
              left: `${x}%`,
              top: `${y}%`,
              width: p.size,
              height: p.size,
              borderRadius: '50%',
              backgroundColor: '#FFE08A',
              opacity: p.opacity * twinkle,
              boxShadow: '0 0 6px rgba(245, 184, 46, 0.5)',
            }}
          />
        );
      })}

      {/* 舞台光束内的高亮浮游金尘 */}
      {showSpotlightParticles &&
        SPOTLIGHT_MOTES.map((m) => {
          const y = ((m.y - frame * m.speedY + 1000) % 78) + 8;
          const x = m.x + Math.sin(timeSec * 1.4 + m.phase) * 1.2 + frame * m.driftX;
          const twinkle = 0.35 + Math.sin(timeSec * 3.8 + m.phase) * 0.65;
          return (
            <div
              key={`mote-${m.id}`}
              style={{
                position: 'absolute',
                left: `${x}%`,
                top: `${y}%`,
                width: m.size,
                height: m.size,
                borderRadius: '50%',
                backgroundColor: '#FFF3C4',
                opacity: twinkle * 0.72,
                boxShadow: '0 0 10px 2px rgba(255, 208, 72, 0.75)',
              }}
            />
          );
        })}

      {/* 顶部科技状态条 FORM / TEMPO / FOCUS */}
      {showTopMeter && (
        <div
          style={{
            position: 'absolute',
            top: 96,
            left: '36.5%',
            display: 'flex',
            flexDirection: 'column',
            gap: 6,
            opacity: 0.78,
          }}
        >
          {[
            { label: 'FORM', ratio: 0.85, color: '#F5B82E' },
            { label: 'TEMPO', ratio: 0.62, color: '#E0C79A' },
            { label: 'FOCUS', ratio: 0.74, color: '#9E9E9E' },
          ].map((item) => (
            <div key={item.label} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <span
                style={{
                  width: 48,
                  fontSize: 12,
                  letterSpacing: 1.5,
                  color: 'rgba(255,255,255,0.65)',
                  fontFamily: 'Consolas, monospace',
                  textAlign: 'right',
                }}
              >
                {item.label}
              </span>
              <div
                style={{
                  width: 68,
                  height: 5,
                  backgroundColor: 'rgba(255,255,255,0.12)',
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    width: `${item.ratio * 100}%`,
                    height: '100%',
                    backgroundColor: item.color,
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      )}

      {/* 左侧竖排 HUD 装饰文字（对齐参考视频极简淡金色） */}
      <div
        style={{
          position: 'absolute',
          left: 22,
          top: '50%',
          transform: 'translateY(-50%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 24,
          opacity: 0.52,
        }}
      >
        <div style={{ width: 1, height: 68, backgroundColor: 'rgba(245, 184, 46, 0.4)' }} />
        <div
          style={{
            writingMode: 'vertical-rl',
            transform: 'rotate(180deg)',
            fontSize: 13,
            letterSpacing: 3.5,
            color: '#F5C451',
            fontFamily: 'Consolas, monospace',
          }}
        >
          {sideRailTopText} · {sideRailBottomText}
        </div>
        <div style={{ width: 1, height: 68, backgroundColor: 'rgba(245, 184, 46, 0.4)' }} />
      </div>

      {/* 四角极细科技边框折角线 */}
      {[
        { top: 24, left: 24, borderTop: '1.5px solid rgba(245,184,46,0.45)', borderLeft: '1.5px solid rgba(245,184,46,0.45)' },
        { top: 24, right: 24, borderTop: '1.5px solid rgba(245,184,46,0.45)', borderRight: '1.5px solid rgba(245,184,46,0.45)' },
        { bottom: 24, left: 24, borderBottom: '1.5px solid rgba(245,184,46,0.45)', borderLeft: '1.5px solid rgba(245,184,46,0.45)' },
        { bottom: 24, right: 24, borderBottom: '1.5px solid rgba(245,184,46,0.45)', borderRight: '1.5px solid rgba(245,184,46,0.45)' },
      ].map((corner, idx) => (
        <div
          key={idx}
          style={{
            position: 'absolute',
            width: 32,
            height: 32,
            ...corner,
          }}
        />
      ))}

      {/* 右下角极简状态尾标 FORM · TEMPO · FOCUS */}
      <div
        style={{
          position: 'absolute',
          right: 68,
          bottom: 34,
          fontSize: 12,
          letterSpacing: 3.5,
          color: 'rgba(255, 232, 180, 0.38)',
          fontFamily: 'Consolas, monospace',
        }}
      >
        FORM · TEMPO · FOCUS
      </div>

      {/* 底部心电图波形（片头使用） */}
      {showEcgWave && (
        <svg
          width={width}
          height={90}
          style={{
            position: 'absolute',
            bottom: 18,
            left: 0,
            opacity: interpolate(Math.sin(timeSec * 2), [-1, 1], [0.22, 0.42]),
          }}
        >
          <g transform={`translate(${-ecgShift}, 0)`}>
            {Array.from({ length: 8 }).map((_, idx) => {
              const ox = idx * 320;
              return (
                <path
                  key={idx}
                  d={`M ${ox} 55 L ${ox + 110} 55 L ${ox + 128} 44 L ${ox + 142} 66 L ${ox + 158} 18 L ${ox + 174} 78 L ${ox + 188} 50 L ${ox + 204} 55 L ${ox + 320} 55`}
                  fill="none"
                  stroke="#F5B82E"
                  strokeWidth={2}
                />
              );
            })}
          </g>
        </svg>
      )}
    </AbsoluteFill>
  );
};
