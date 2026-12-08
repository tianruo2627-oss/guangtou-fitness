import React from 'react';
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from 'remotion';
import { vis } from '../anim';
import { BASE_H, BASE_W, F_CN, F_EN, F_SUB, GC, GainerRich, OUT_W } from './theme';

/** 以 768×576 设计坐标等比缩放至 1440×1080 */
export const Stage: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <AbsoluteFill style={{ background: GC.bg }}>
    <div
      style={{
        position: 'absolute',
        width: BASE_W,
        height: BASE_H,
        transform: `scale(${OUT_W / BASE_W})`,
        transformOrigin: '0 0',
        overflow: 'hidden',
      }}
    >
      {children}
    </div>
  </AbsoluteFill>
);

/** 静音程序化黑金细颗粒背景 + 缓慢呼吸暖金光晕 + 漂浮金尘微粒 */
export const SilentBackground: React.FC<{ accentTone?: 'gold' | 'danger' }> = ({ accentTone = 'gold' }) => {
  const frame = useCurrentFrame();
  const breath = Math.sin(frame * 0.045) * 0.5 + 0.5;
  const goldA = 0.07 + breath * 0.055;
  const subColor = accentTone === 'danger' ? '217,91,67' : '240,188,86';

  // 16 颗确定性缓慢上浮的暖金微尘粒子（营造空气纵深）
  const motes = React.useMemo(
    () =>
      Array.from({ length: 16 }, (_, i) => ({
        x: ((i * 97 + 41) % 720) + 24,
        y0: ((i * 73 + 29) % 520) + 28,
        speed: 0.14 + (i % 4) * 0.06,
        r: 1.1 + (i % 3) * 0.55,
        phase: i * 1.1,
        isRed: i % 5 === 0,
      })),
    [],
  );

  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      {/* 深黑暖底暗角 */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(ellipse at 50% 44%, #1A1611 0%, #0D0C0A 58%, #040403 100%)',
        }}
      />
      {/* 程序化呼吸暖光 */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `radial-gradient(circle at 50% 43%, rgba(240,188,86,${goldA.toFixed(3)}) 0%, rgba(${subColor},${(goldA * 0.42).toFixed(3)}) 34%, transparent 70%)`,
        }}
      />
      {/* 极细胶片颗粒 */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          opacity: 0.036,
          backgroundImage:
            'repeating-radial-gradient(circle at 20% 30%, rgba(255,248,230,.55) 0, rgba(255,248,230,.55) 1px, transparent 1px, transparent 4px)',
        }}
      />
      {/* 确定性飘尘粒子 */}
      <svg width={BASE_W} height={BASE_H} style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
        {motes.map((m, i) => {
          const y = ((m.y0 - frame * m.speed) % BASE_H + BASE_H) % BASE_H;
          const x = m.x + Math.sin(frame * 0.025 + m.phase) * 7;
          const op = (0.14 + (Math.sin(frame * 0.06 + m.phase) * 0.5 + 0.5) * 0.22).toFixed(2);
          return (
            <circle
              key={i}
              cx={x}
              cy={y}
              r={m.r}
              fill={m.isRed ? GC.danger : GC.gold}
              opacity={op}
            />
          );
        })}
      </svg>
    </div>
  );
};

/** 静音程序化运镜容器（推拉 + 3D 微倾 + 入场冲镜回弹；字幕放外层保持稳定） */
export const SilentCameraRig: React.FC<{
  localStart?: number;
  dur: number;
  zoomFrom?: number;
  zoomTo?: number;
  panX?: [number, number];
  panY?: [number, number];
  tiltY?: [number, number];
  tiltX?: [number, number];
  punchIn?: boolean;
  children: React.ReactNode;
}> = ({
  localStart = 0,
  dur,
  zoomFrom = 1.0,
  zoomTo = 1.035,
  panX = [0, 0],
  panY = [0, 0],
  tiltY = [0, 0],
  tiltX = [0, 0],
  punchIn = true,
  children,
}) => {
  const f = Math.max(0, useCurrentFrame() - localStart);
  const z = interpolate(f, [0, dur], [zoomFrom, zoomTo], { extrapolateRight: 'clamp' });
  const tx = interpolate(f, [0, dur], panX, { extrapolateRight: 'clamp' });
  const ty = interpolate(f, [0, dur], panY, { extrapolateRight: 'clamp' });
  const ry = interpolate(f, [0, dur], tiltY, { extrapolateRight: 'clamp' });
  const rx = interpolate(f, [0, dur], tiltX, { extrapolateRight: 'clamp' });

  const punch = punchIn
    ? interpolate(f, [0, 14], [0.06, 0], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
        easing: Easing.out(Easing.exp),
      })
    : 0;
  const floatY = Math.sin(f * 0.045) * 1.8;

  return (
    <div style={{ position: 'absolute', inset: 0, perspective: 1100, transformOrigin: '50% 45%' }}>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          transformOrigin: '50% 45%',
          transform: `translate3d(${tx.toFixed(2)}px, ${(ty + floatY).toFixed(2)}px, 0) scale(${(z + punch).toFixed(4)}) rotateY(${ry.toFixed(2)}deg) rotateX(${rx.toFixed(2)}deg)`,
        }}
      >
        {children}
      </div>
    </div>
  );
};

/** 左上角数字锚点 */
export const Anchor: React.FC<{ big: string; small: string; inAt?: number; outAt?: number }> = ({
  big,
  small,
  inAt = 0,
  outAt,
}) => {
  const frame = useCurrentFrame();
  return (
    <div style={{ position: 'absolute', left: 30, top: 20, opacity: vis(frame, inAt, outAt, 10) }}>
      <div style={{ fontFamily: F_EN, fontSize: 26, color: GC.anchor, lineHeight: 1.1 }}>{big}</div>
      <div style={{ fontFamily: F_CN, fontSize: 13, color: '#D4CCBC', marginTop: 3, letterSpacing: 1 }}>{small}</div>
      <div
        style={{
          marginTop: 7,
          width: 136,
          height: 1.5,
          background: 'linear-gradient(90deg, rgba(226,188,114,.68), rgba(226,188,114,0))',
        }}
      />
    </div>
  );
};

/** 右上文献/国标角标 + 红底小印章 */
export const Cite: React.FC<{ en: string; zh: string; seal?: string; inAt?: number; outAt?: number }> = ({
  en,
  zh,
  seal = '算',
  inAt = 0,
  outAt,
}) => {
  const frame = useCurrentFrame();
  return (
    <div
      style={{
        position: 'absolute',
        right: 30,
        top: 20,
        textAlign: 'right',
        opacity: vis(frame, inAt, outAt, 10),
      }}
    >
      <div style={{ fontFamily: F_EN, fontStyle: 'italic', fontSize: 12, color: GC.dim }}>{en}</div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 4, justifyContent: 'flex-end' }}>
        <span style={{ fontFamily: F_CN, fontSize: 13, color: '#E2DACB' }}>{zh}</span>
        <span
          style={{
            fontFamily: F_CN,
            fontSize: 11,
            color: '#FFF4EB',
            background: GC.seal,
            padding: '1px 5px',
            borderRadius: 2,
          }}
        >
          {seal}
        </span>
      </div>
    </div>
  );
};

/** 底部稳固单行字幕（放 CameraRig 外层） */
export const Subtitle: React.FC<{ text: string; inAt: number; outAt?: number; y?: number; size?: number }> = ({
  text,
  inAt,
  outAt,
  y = 502,
  size = 25,
}) => {
  const frame = useCurrentFrame();
  const o = vis(frame, inAt, outAt, 7, 6);
  const dy = interpolate(frame, [inAt, inAt + 9], [6, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  return (
    <div
      style={{
        position: 'absolute',
        left: 0,
        right: 0,
        top: y,
        textAlign: 'center',
        fontFamily: F_SUB,
        fontWeight: 700,
        fontSize: size,
        color: GC.text,
        whiteSpace: 'nowrap',
        textShadow: '0 2px 10px rgba(0,0,0,.95), 0 0 8px rgba(255,240,210,.12)',
        opacity: o,
        transform: `translateY(${dy.toFixed(1)}px)`,
      }}
    >
      <GainerRich text={text} />
    </div>
  );
};

export const Note: React.FC<{ text: string; inAt?: number; outAt?: number }> = ({ text, inAt = 0, outAt }) => {
  const frame = useCurrentFrame();
  return (
    <div
      style={{
        position: 'absolute',
        left: 30,
        bottom: 11,
        fontFamily: F_CN,
        fontSize: 12,
        color: GC.faint,
        opacity: vis(frame, inAt, outAt),
      }}
    >
      {text}
    </div>
  );
};

export const Watermark: React.FC = () => (
  <div
    style={{
      position: 'absolute',
      right: 22,
      bottom: 11,
      fontFamily: F_CN,
      fontSize: 12.5,
      color: GC.faint,
      letterSpacing: 0.6,
    }}
  >
    ◎ Vibe知识大赏
  </div>
);

export const SceneFade: React.FC<{ dur: number; children: React.ReactNode; fi?: number; fo?: number }> = ({
  dur,
  children,
  fi = 8,
  fo = 8,
}) => {
  const frame = useCurrentFrame();
  return <div style={{ position: 'absolute', inset: 0, opacity: vis(frame, 0, dur, fi, fo) }}>{children}</div>;
};

/**
 * 3D 质感运动补剂大桶组件（融合 ali-abassi/packaging-reveals.tsx 与 reactvideoeditor/card-flip.tsx）
 * 支持正面标牌 + 斜向金属高光扫光 + 180° 3D 翻转背面营养成分表
 */
export const TubMockup: React.FC<{
  accent: string;
  eyebrow: string;
  bigNumber: string;
  bigUnit: string;
  zhTitle: string;
  subTag: string;
  priceTag: string;
  rotateY?: number;
  sheenProgress?: number;
  backContent?: React.ReactNode;
  highlighted?: boolean;
}> = ({
  accent,
  eyebrow,
  bigNumber,
  bigUnit,
  zhTitle,
  subTag,
  priceTag,
  rotateY = 0,
  sheenProgress = 0.35,
  backContent,
  highlighted = false,
}) => {
  const sheenX = interpolate(sheenProgress, [0, 1], [-120, 190]);
  return (
    <div style={{ position: 'relative', width: 196, height: 266, perspective: 1000 }}>
      {/* 底部椭圆投影（源自 packaging-reveals Stage） */}
      <div
        style={{
          position: 'absolute',
          left: 14,
          right: 14,
          bottom: -16,
          height: 28,
          borderRadius: '50%',
          background: `radial-gradient(ellipse, ${accent}48 0%, rgba(0,0,0,0.65) 55%, transparent 78%)`,
          filter: 'blur(3px)',
        }}
      />
      <div
        style={{
          position: 'relative',
          width: '100%',
          height: '100%',
          transformStyle: 'preserve-3d',
          transform: `rotateY(${rotateY}deg)`,
        }}
      >
        {/* 正面 */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backfaceVisibility: 'hidden',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
          }}
        >
          {/* 桶盖 */}
          <div
            style={{
              width: 142,
              height: 24,
              borderRadius: '8px 8px 3px 3px',
              background: `linear-gradient(90deg, #171410, #3A3329 36%, #594F40 50%, #24201A 78%, #100E0C)`,
              border: `1.5px solid ${accent}80`,
              boxShadow: `inset 0 2px 4px rgba(255,255,255,0.14)`,
            }}
          />
          {/* 桶肩 */}
          <div
            style={{
              width: 170,
              height: 12,
              borderRadius: '10px 10px 0 0',
              background: 'linear-gradient(90deg, #12100E, #28231C 48%, #100E0C)',
              borderLeft: `1.5px solid ${accent}55`,
              borderRight: `1.5px solid ${accent}55`,
              borderTop: `1px solid ${accent}55`,
            }}
          />
          {/* 桶身 */}
          <div
            style={{
              position: 'relative',
              width: 190,
              height: 214,
              borderRadius: '10px 10px 16px 16px',
              background: 'linear-gradient(110deg, #1E1A15 0%, #14120F 48%, #0B0A08 100%)',
              border: `1.8px solid ${highlighted ? accent : `${accent}88`}`,
              boxShadow: highlighted
                ? `0 18px 36px rgba(0,0,0,0.75), 0 0 24px ${accent}45, inset 10px 6px 20px rgba(255,255,255,0.06)`
                : `0 18px 36px rgba(0,0,0,0.7), inset 10px 6px 20px rgba(255,255,255,0.05)`,
              overflow: 'hidden',
              padding: '14px 12px',
              boxSizing: 'border-box',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            {/* 金属斜向高光扫光 */}
            <div
              style={{
                position: 'absolute',
                top: -20,
                bottom: -20,
                width: 68,
                left: sheenX,
                background: 'linear-gradient(105deg, transparent 0%, rgba(255,244,214,0.16) 48%, transparent 100%)',
                transform: 'skewX(-14deg)',
                pointerEvents: 'none',
              }}
            />
            <div
              style={{
                fontFamily: F_EN,
                fontSize: 10,
                letterSpacing: 2.2,
                color: GC.dim,
                textTransform: 'uppercase',
              }}
            >
              {eyebrow}
            </div>
            {/* 核心数字大字（24g vs 50g PROTEIN） */}
            <div style={{ textAlign: 'center', marginTop: 2 }}>
              <div
                style={{
                  fontFamily: F_EN,
                  fontSize: 44,
                  fontWeight: 900,
                  lineHeight: 0.95,
                  color: accent,
                  textShadow: `0 0 18px ${accent}66`,
                }}
              >
                {bigNumber}
              </div>
              <div
                style={{
                  fontFamily: F_EN,
                  fontSize: 12,
                  fontWeight: 700,
                  letterSpacing: 2.4,
                  color: GC.text,
                  marginTop: 4,
                }}
              >
                {bigUnit}
              </div>
            </div>
            {/* 中文品名条 */}
            <div
              style={{
                width: '100%',
                padding: '6px 4px',
                borderTop: `1px solid ${accent}45`,
                borderBottom: `1px solid ${accent}45`,
                textAlign: 'center',
                background: 'rgba(0,0,0,0.28)',
              }}
            >
              <div style={{ fontFamily: F_CN, fontSize: 14, fontWeight: 700, color: GC.text }}>{zhTitle}</div>
              <div style={{ fontFamily: F_EN, fontSize: 9.5, color: GC.faint, marginTop: 2 }}>{subTag}</div>
            </div>
            {/* 底部价签 */}
            <div
              style={{
                padding: '4px 12px',
                borderRadius: 99,
                background: `${accent}24`,
                border: `1px solid ${accent}85`,
                fontFamily: F_SUB,
                fontSize: 13.5,
                fontWeight: 700,
                color: accent,
              }}
            >
              {priceTag}
            </div>
          </div>
        </div>

        {/* 背面（180° 翻转后露出营养成分表） */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
          }}
        >
          <div
            style={{
              width: 142,
              height: 24,
              borderRadius: '8px 8px 3px 3px',
              background: `linear-gradient(90deg, #171410, #3A3329 50%, #100E0C)`,
              border: `1.5px solid ${GC.danger}99`,
            }}
          />
          <div
            style={{
              width: 170,
              height: 12,
              borderRadius: '10px 10px 0 0',
              background: '#171310',
              borderLeft: `1.5px solid ${GC.danger}66`,
              borderRight: `1.5px solid ${GC.danger}66`,
              borderTop: `1px solid ${GC.danger}66`,
            }}
          />
          <div
            style={{
              width: 190,
              height: 214,
              borderRadius: '10px 10px 16px 16px',
              background: 'linear-gradient(155deg, #211411 0%, #130E0C 100%)',
              border: `2px solid ${GC.danger}`,
              boxShadow: `0 18px 36px rgba(0,0,0,0.8), 0 0 28px rgba(240,114,89,0.35)`,
              padding: '12px 12px',
              boxSizing: 'border-box',
            }}
          >
            {backContent}
          </div>
        </div>
      </div>
    </div>
  );
};
