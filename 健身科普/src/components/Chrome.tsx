import React from 'react';
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from 'remotion';
import { BASE_H, BASE_W, C, F_CN, F_EN, F_SUB, OUT_W } from '../theme';
import { vis } from '../anim';
import { Rich } from './Rich';
import { BGM_BASS, BGM_HIT } from '../bgmEnergy';

/** 读取指定全局帧的 BGM 低频能量与打击脉冲（0..1） */
export const getBeat = (absFrame: number) => {
  const idx = Math.max(0, Math.min(BGM_BASS.length - 1, Math.floor(absFrame)));
  return {
    bass: (BGM_BASS[idx] ?? 0) / 99,
    hit: (BGM_HIT[idx] ?? 0) / 99,
  };
};

/** 以 768×576 为设计坐标，整体缩放到输出尺寸 */
export const Stage: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <AbsoluteFill style={{ background: C.bg }}>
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

/** 黑底 + 随 BGM 低频呼吸的微光暗角 + 细颗粒 */
export const Background: React.FC = () => {
  const frame = useCurrentFrame();
  const { bass, hit } = getBeat(frame);
  const glowA = 0.06 + bass * 0.1 + hit * 0.06;
  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(ellipse at 50% 45%, #171510 0%, #0D0C0A 58%, #040403 100%)',
        }}
      />
      {/* 随低音鼓点呼吸的暖金光晕 */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `radial-gradient(circle at 50% 44%, rgba(232,176,74,${glowA.toFixed(3)}) 0%, rgba(79,168,106,${(glowA * 0.35).toFixed(3)}) 34%, transparent 70%)`,
        }}
      />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          opacity: 0.035,
          backgroundImage:
            'repeating-radial-gradient(circle at 20% 30%, rgba(255,248,230,.5) 0, rgba(255,248,230,.5) 1px, transparent 1px, transparent 4px)',
        }}
      />
    </div>
  );
};

/**
 * 运镜容器：为中间主体画面提供推拉缩放、平移摇镜、3D 微透视、入场冲击与 BGM 节拍脉冲。
 * 注意：底部 Subtitle 与四角固定元素放在 CameraRig 外层，保持阅读稳定。
 */
export const CameraRig: React.FC<{
  absOffset: number;
  localStart?: number; // 子镜头在当前 Sequence 中的起始帧
  dur: number;
  zoomFrom?: number;
  zoomTo?: number;
  panX?: [number, number];
  panY?: [number, number];
  tiltY?: [number, number]; // 3D Y轴微倾（度）
  tiltX?: [number, number]; // 3D X轴微倾（度）
  punchIn?: boolean; // 切入瞬间的快节奏推镜回弹
  beatStrength?: number; // 节拍缩放响应强度
  children: React.ReactNode;
}> = ({
  absOffset,
  localStart = 0,
  dur,
  zoomFrom = 1.0,
  zoomTo = 1.05,
  panX = [0, 0],
  panY = [0, 0],
  tiltY = [0, 0],
  tiltX = [0, 0],
  punchIn = true,
  beatStrength = 0.015,
  children,
}) => {
  const f = Math.max(0, useCurrentFrame() - localStart);
  const { bass, hit } = getBeat(absOffset + f);

  const z = interpolate(f, [0, dur], [zoomFrom, zoomTo], { extrapolateRight: 'clamp' });
  const tx = interpolate(f, [0, dur], panX, { extrapolateRight: 'clamp' });
  const ty = interpolate(f, [0, dur], panY, { extrapolateRight: 'clamp' });
  const ry = interpolate(f, [0, dur], tiltY, { extrapolateRight: 'clamp' });
  const rx = interpolate(f, [0, dur], tiltX, { extrapolateRight: 'clamp' });

  // 切入前 14 帧快速冲镜回弹
  const punch = punchIn
    ? interpolate(f, [0, 14], [0.09, 0], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
        easing: Easing.out(Easing.exp),
      })
    : 0;

  // 强鼓点脉冲
  const beatBoost = (hit > 0.45 ? (hit - 0.45) * 1.8 : 0) * beatStrength + bass * beatStrength * 0.25;
  // 轻微有机呼吸晃动
  const floatY = Math.sin((absOffset + f) * 0.045) * 2.2;
  const finalScale = z + punch + beatBoost;

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        perspective: 1100,
        transformOrigin: '50% 45%',
      }}
    >
      <div
        style={{
          position: 'absolute',
          inset: 0,
          transformOrigin: '50% 45%',
          transform: `translate3d(${tx.toFixed(2)}px, ${(ty + floatY).toFixed(2)}px, 0) scale(${finalScale.toFixed(4)}) rotateY(${ry.toFixed(2)}deg) rotateX(${rx.toFixed(2)}deg)`,
        }}
      >
        {children}
      </div>
    </div>
  );
};

export const Watermark: React.FC = () => (
  <div
    style={{
      position: 'absolute',
      right: 22,
      bottom: 12,
      fontFamily: F_CN,
      fontSize: 12.5,
      color: C.faint,
      letterSpacing: 0.6,
    }}
  >
    ◎ Vibe知识大赏
  </div>
);

/** 左上数字锚点（字号放大 + 提亮） */
export const Anchor: React.FC<{ big: string; small: string; inAt?: number; outAt?: number }> = ({
  big,
  small,
  inAt = 0,
  outAt,
}) => {
  const frame = useCurrentFrame();
  return (
    <div style={{ position: 'absolute', left: 30, top: 22, opacity: vis(frame, inAt, outAt, 10) }}>
      <div style={{ fontFamily: F_EN, fontSize: 28, color: C.anchor, lineHeight: 1.1 }}>{big}</div>
      <div style={{ fontFamily: F_CN, fontSize: 13.5, color: '#D4CCBC', marginTop: 4, letterSpacing: 1 }}>
        {small}
      </div>
      <div
        style={{
          marginTop: 8,
          width: 136,
          height: 1.5,
          background: 'linear-gradient(90deg, rgba(226,188,114,.65), rgba(226,188,114,0))',
        }}
      />
    </div>
  );
};

/** 右上文献角标 + "算"印章（字号放大 + 提亮） */
export const Cite: React.FC<{ en: string; zh: string; inAt?: number; outAt?: number }> = ({
  en,
  zh,
  inAt = 0,
  outAt,
}) => {
  const frame = useCurrentFrame();
  return (
    <div
      style={{
        position: 'absolute',
        right: 30,
        top: 22,
        textAlign: 'right',
        opacity: vis(frame, inAt, outAt, 10),
      }}
    >
      <div style={{ fontFamily: F_EN, fontStyle: 'italic', fontSize: 12.5, color: C.dim }}>{en}</div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 4, justifyContent: 'flex-end' }}>
        <span style={{ fontFamily: F_CN, fontSize: 13.5, color: '#E2DACB' }}>{zh}</span>
        <span
          style={{
            fontFamily: F_CN,
            fontSize: 11,
            color: '#FFF4EB',
            background: C.seal,
            padding: '1px 5px',
            borderRadius: 2,
          }}
        >
          算
        </span>
      </div>
    </div>
  );
};

/** 底部单行字幕（稳固居中，不随运镜摇晃） */
export const Subtitle: React.FC<{ text: string; inAt: number; outAt?: number; y?: number; size?: number }> = ({
  text,
  inAt,
  outAt,
  y = 500,
  size = 27,
}) => {
  const frame = useCurrentFrame();
  const o = vis(frame, inAt, outAt, 6, 5);
  const dy = interpolate(frame, [inAt, inAt + 8], [6, 0], {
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
        color: C.text,
        whiteSpace: 'nowrap',
        textShadow: '0 2px 10px rgba(0,0,0,.92), 0 0 8px rgba(255,240,210,.15)',
        opacity: o,
        transform: `translateY(${dy.toFixed(1)}px)`,
      }}
    >
      <Rich text={text} />
    </div>
  );
};

/** 角落小注（放大提亮） */
export const Note: React.FC<{ text: string; inAt?: number; outAt?: number }> = ({ text, inAt = 0, outAt }) => {
  const frame = useCurrentFrame();
  return (
    <div
      style={{
        position: 'absolute',
        left: 30,
        bottom: 12,
        fontFamily: F_CN,
        fontSize: 12.5,
        color: C.faint,
        opacity: vis(frame, inAt, outAt),
      }}
    >
      {text}
    </div>
  );
};

/** 场景整体淡入淡出 */
export const SceneFade: React.FC<{ dur: number; children: React.ReactNode; fi?: number; fo?: number }> = ({
  dur,
  children,
  fi = 8,
  fo = 8,
}) => {
  const frame = useCurrentFrame();
  return <div style={{ position: 'absolute', inset: 0, opacity: vis(frame, 0, dur, fi, fo) }}>{children}</div>;
};
