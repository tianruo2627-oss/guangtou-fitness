import React from 'react';
import { Easing, interpolate, useCurrentFrame } from 'remotion';
import { Anchor, CameraRig, getBeat, SceneFade, Subtitle } from '../components/Chrome';
import { Rich } from '../components/Rich';
import { C, F_CN, F_EN, F_SUB, glow } from '../theme';
import { prog, rise, vis } from '../anim';
import { CUTS, DUR } from '../data';

const T_CAN = 158; // ~5.27s 切入双罐对比

/** 线框罐（带节拍微发光） */
const Can: React.FC<{ x: number; color: string; en: string; zh: string; p: number; hit: number }> = ({
  x,
  color,
  en,
  zh,
  p,
  hit,
}) => (
  <div
    style={{
      position: 'absolute',
      left: x,
      top: 138,
      width: 156,
      height: 236,
      border: `1.8px solid ${color}`,
      borderRadius: '6px 6px 10px 10px',
      boxShadow: `${glow(color, 0.3 + hit * 0.35, 16 + hit * 10)}, inset ${glow(color, 0.14, 22)}`,
      opacity: p,
      transform: `translateX(${(1 - p) * (x < 384 ? -52 : 52)}px) scale(${1 + hit * 0.025})`,
    }}
  >
    <div
      style={{
        position: 'absolute',
        top: -8,
        left: -1.8,
        right: -1.8,
        height: 16,
        borderRadius: '50%',
        border: `1.8px solid ${color}`,
        background: '#0D0C0A',
      }}
    />
    <div
      style={{
        position: 'absolute',
        left: 16,
        right: 16,
        top: 76,
        padding: '10px 0',
        border: `1.2px solid ${color}`,
        textAlign: 'center',
        background: 'rgba(255,255,255,.03)',
      }}
    >
      <div style={{ fontFamily: F_EN, fontSize: 22, color, textShadow: glow(color, 0.55, 8), letterSpacing: 1 }}>{en}</div>
      <div style={{ fontFamily: F_CN, fontSize: 14, color: C.text, marginTop: 4 }}>{zh}</div>
    </div>
  </div>
);

export const S1Hook: React.FC = () => {
  const f = useCurrentFrame();
  const { hit } = getBeat(CUTS.hook + f);
  const lead = interpolate(f, [0, 22, 42, 54], [0, 0.65, 0.65, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const titlePop = interpolate(f, [56, 70], [1.18, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.back(1.4)),
  });
  const qScale = 1 + hit * 0.14;
  return (
    <SceneFade dur={DUR.hook} fi={1} fo={8}>
      <Anchor big="2026" small="货架 · 你" inAt={30} />

      {/* 镜头 1-1 / 1-2：缓推 + 轻微 3D 俯仰 */}
      {f < T_CAN + 12 && (
        <CameraRig
          absOffset={CUTS.hook}
          dur={T_CAN}
          zoomFrom={0.96}
          zoomTo={1.08}
          tiltY={[-2.2, 2.2]}
          punchIn={false}
          beatStrength={0.018}
        >
          <div style={{ opacity: vis(f, 0, T_CAN, 1, 10) }}>
            <div
              style={{
                position: 'absolute',
                top: 152,
                width: '100%',
                textAlign: 'center',
                fontFamily: F_SUB,
                fontWeight: 700,
                fontSize: 23,
                color: C.text,
                opacity: lead,
              }}
            >
              今年货架上，突然多了一种蛋白粉——
            </div>
            <div
              style={{
                position: 'absolute',
                top: 204,
                width: '100%',
                textAlign: 'center',
                fontFamily: F_CN,
                fontWeight: 900,
                fontSize: 64,
                letterSpacing: 5,
                color: '#94F4B6',
                textShadow: `${glow(C.green, 0.85, 20)}, ${glow(C.green, 0.45, 40)}`,
                opacity: vis(f, 56, undefined, 8),
                transform: `scale(${(titlePop + hit * 0.03).toFixed(4)})`,
              }}
            >
              酵母蛋白
            </div>
            <div
              style={{
                position: 'absolute',
                top: 302,
                width: '100%',
                textAlign: 'center',
                fontFamily: F_SUB,
                fontWeight: 700,
                fontSize: 32,
                color: C.text,
                ...rise(f, 92, undefined, 10),
              }}
            >
              <Rich text="号称乳清**平替**。" />
            </div>
          </div>
        </CameraRig>
      )}

      {/* 镜头 1-3：双罐推拉对比（强节奏切入） */}
      {f >= T_CAN - 4 && (
        <CameraRig
          absOffset={CUTS.hook + T_CAN}
          localStart={T_CAN}
          dur={DUR.hook - T_CAN}
          zoomFrom={1.08}
          zoomTo={0.99}
          panY={[6, -4]}
          tiltY={[2.5, -2.5]}
          punchIn={true}
          beatStrength={0.02}
        >
          <Can x={162} color={C.whey} en="WHEY" zh="乳清蛋白" p={prog(f, T_CAN, 16)} hit={hit} />
          <Can x={450} color={C.yeast} en="YEAST" zh="酵母蛋白" p={prog(f, T_CAN + 6, 16)} hit={hit} />
          <div
            style={{
              position: 'absolute',
              left: 0,
              right: 0,
              top: 210,
              textAlign: 'center',
              fontFamily: F_EN,
              fontSize: 62,
              color: C.gold,
              textShadow: glow(C.gold, 0.75, 18),
              opacity: vis(f, T_CAN + 18),
              transform: `scale(${qScale.toFixed(3)})`,
            }}
          >
            ?
          </div>
        </CameraRig>
      )}

      <Subtitle text="是真平替，还是**新概念**？" inAt={T_CAN + 20} />
    </SceneFade>
  );
};
