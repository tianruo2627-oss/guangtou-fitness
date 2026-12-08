import React from 'react';
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { prog, vis } from '../../anim';
import { Anchor, SceneFade, SilentCameraRig, Subtitle, TubMockup } from '../Chrome';
import { DUR } from '../data';
import { F_CN, F_EN, F_SUB, GC, glow } from '../theme';

/**
 * 段 1 · 钩子：正面标着 50 克蛋白的陷阱（0–390 帧 = 13s）
 * 参考素材库：ali-abassi/packaging-reveals.tsx + reactvideoeditor/card-flip.tsx
 */
export const S1Hook: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 双桶滑入（0..35）
  const leftIn = spring({ frame: f - 4, fps, config: { damping: 16, stiffness: 120 } });
  const rightIn = spring({ frame: f - 14, fps, config: { damping: 16, stiffness: 120 } });

  // 金属扫光周期
  const sheen = interpolate(f % 150, [0, 150], [0, 1]);

  // 镜 1-2 光标移动与点击（135..240）
  const cursorAppear = vis(f, 138, 245, 10, 8);
  const cursorMove = prog(f, 145, 38);
  const cx = interpolate(cursorMove, [0, 1], [360, 520]);
  const cy = interpolate(cursorMove, [0, 1], [150, 340]);
  const clicked = f >= 186;
  const clickRing = prog(f, 186, 28);

  // 镜 1-3 右桶 180° 3D 翻转（240..390）
  const flipSpring = spring({ frame: f - 246, fps, config: { damping: 14, mass: 0.75, stiffness: 95 } });
  const rightRotateY = interpolate(flipSpring, [0, 1], [0, 180]);
  const leftFade = interpolate(f, [240, 268], [1, 0.22], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const rightShiftX = interpolate(flipSpring, [0, 1], [0, -118]);
  const rightScale = interpolate(flipSpring, [0, 1], [1, 1.08]);

  const badgePop = spring({ frame: f - 278, fps, config: { damping: 13, stiffness: 150 } });

  return (
    <SceneFade dur={DUR.hook} fi={10} fo={8}>
      <SilentCameraRig
        dur={DUR.hook}
        zoomFrom={0.99}
        zoomTo={1.035}
        tiltY={[-1.2, 1.4]}
        punchIn
      >
        {/* 左侧：纯乳清蛋白桶 */}
        <div
          style={{
            position: 'absolute',
            left: 148,
            top: 142,
            opacity: leftIn * leftFade,
            transform: `translateX(${interpolate(leftIn, [0, 1], [-46, 0])}px)`,
          }}
        >
          <TubMockup
            accent={GC.gold}
            eyebrow="WHEY PROTEIN"
            bigNumber="24g"
            bigUnit="PROTEIN"
            zhTitle="纯乳清蛋白粉"
            subTag="每份 31 g · 5 磅装"
            priceTag="¥400 / 桶"
            sheenProgress={sheen}
          />
        </div>

        {/* 中央分隔线（翻转前可见） */}
        <div
          style={{
            position: 'absolute',
            left: 383,
            top: 196,
            width: 1.5,
            height: 170,
            background: `linear-gradient(180deg, transparent, ${GC.goldDim}66, transparent)`,
            opacity: vis(f, 18, 250, 14, 10),
          }}
        />
        <div
          style={{
            position: 'absolute',
            left: 363,
            top: 266,
            width: 42,
            height: 28,
            borderRadius: 6,
            background: GC.bg,
            border: `1px solid ${GC.goldDim}66`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: F_EN,
            fontSize: 12,
            color: GC.dim,
            letterSpacing: 1.5,
            opacity: vis(f, 22, 250, 12, 10),
          }}
        >
          VS
        </div>

        {/* 右侧：增肌粉桶（支持 180° 翻转露出背面配料表） */}
        <div
          style={{
            position: 'absolute',
            left: 424,
            top: 142,
            opacity: rightIn,
            transform: `translateX(${interpolate(rightIn, [0, 1], [46, 0]) + rightShiftX}px) scale(${rightScale})`,
          }}
        >
          <TubMockup
            accent={GC.danger}
            eyebrow="MASS GAINER"
            bigNumber="50g"
            bigUnit="PROTEIN"
            zhTitle="乳清蛋白增肌粉"
            subTag="高能复合 · 5 磅装"
            priceTag="¥200 / 桶"
            rotateY={rightRotateY}
            sheenProgress={(sheen + 0.45) % 1}
            highlighted={clicked}
            backContent={
              <div style={{ display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'space-between' }}>
                <div
                  style={{
                    borderBottom: `1.5px solid ${GC.danger}99`,
                    paddingBottom: 5,
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  }}
                >
                  <span style={{ fontFamily: F_CN, fontSize: 12, fontWeight: 900, color: GC.text }}>营养成分表</span>
                  <span style={{ fontFamily: F_EN, fontSize: 9.5, color: GC.danger, fontWeight: 700 }}>BACK LABEL</span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6, fontFamily: F_CN, fontSize: 11 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', color: GC.dim }}>
                    <span>单份用量</span>
                    <span style={{ fontFamily: F_SUB, color: GC.danger, fontWeight: 700 }}>334 g (2勺)</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', color: GC.dim }}>
                    <span>蛋白质占比</span>
                    <span style={{ fontFamily: F_SUB, color: GC.gold, fontWeight: 700 }}>仅 15%</span>
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      padding: '4px 6px',
                      borderRadius: 4,
                      background: 'rgba(240,114,89,0.2)',
                      border: `1px solid ${GC.danger}88`,
                    }}
                  >
                    <span style={{ color: GC.text, fontWeight: 700 }}>碳水</span>
                    <span style={{ fontFamily: F_SUB, color: GC.danger, fontWeight: 900 }}>75% (252g)</span>
                  </div>
                </div>
                <div
                  style={{
                    padding: '5px 7px',
                    borderRadius: 5,
                    background: 'rgba(0,0,0,0.45)',
                    borderLeft: `3px solid ${GC.danger}`,
                  }}
                >
                  <div style={{ fontFamily: F_CN, fontSize: 10, color: GC.faint }}>配料表第一位</div>
                  <div style={{ fontFamily: F_CN, fontSize: 13.5, fontWeight: 900, color: GC.danger, marginTop: 1 }}>
                    麦芽糊精（淀粉糖）
                  </div>
                </div>
              </div>
            }
          />
        </div>

        {/* 镜 1-2：点击脉冲与已选徽标 */}
        {clicked && f < 246 && (
          <>
            <div
              style={{
                position: 'absolute',
                left: 520 - 34 * clickRing,
                top: 340 - 34 * clickRing,
                width: 68 * clickRing,
                height: 68 * clickRing,
                borderRadius: '50%',
                border: `2px solid ${GC.danger}`,
                opacity: 1 - clickRing,
                pointerEvents: 'none',
              }}
            />
            <div
              style={{
                position: 'absolute',
                left: 462,
                top: 112,
                padding: '4px 12px',
                borderRadius: 99,
                background: GC.danger,
                color: '#120C0A',
                fontFamily: F_CN,
                fontSize: 12,
                fontWeight: 900,
                boxShadow: glow(GC.danger, 0.6, 14),
                opacity: vis(f, 190, 246, 8, 6),
              }}
            >
              ✓ 便宜一半 · 立刻下单
            </div>
          </>
        )}

        {/* 矢量光标 */}
        {cursorAppear > 0.01 && (
          <svg
            width={28}
            height={28}
            viewBox="0 0 24 24"
            style={{
              position: 'absolute',
              left: cx,
              top: cy,
              opacity: cursorAppear,
              transform: `scale(${clicked ? 0.88 : 1})`,
              filter: 'drop-shadow(0 3px 6px rgba(0,0,0,0.85))',
              pointerEvents: 'none',
            }}
          >
            <path d="M4 2 L19 13 L12 14.5 L15 21 L12.2 22.3 L9.2 15.8 L4 19.5 Z" fill="#FFF7E6" stroke="#181410" strokeWidth="1.4" />
          </svg>
        )}

        {/* 镜 1-3：翻转后右侧弹出真相警示标签 */}
        {f >= 274 && (
          <div
            style={{
              position: 'absolute',
              left: 526,
              top: 186,
              width: 196,
              opacity: badgePop,
              transform: `translateX(${interpolate(badgePop, [0, 1], [24, 0], { easing: Easing.out(Easing.cubic) })}px)`,
            }}
          >
            <div
              style={{
                display: 'inline-block',
                padding: '3px 9px',
                borderRadius: 4,
                background: GC.seal,
                color: '#FFF4EB',
                fontFamily: F_CN,
                fontSize: 11.5,
                fontWeight: 700,
                letterSpacing: 1,
              }}
            >
              包装背面真相
            </div>
            <div
              style={{
                fontFamily: F_CN,
                fontSize: 22,
                fontWeight: 900,
                color: GC.danger,
                marginTop: 8,
                textShadow: glow(GC.danger, 0.5, 10),
              }}
            >
              实际是增肌粉
            </div>
            <div style={{ fontFamily: F_CN, fontSize: 12.5, color: GC.dim, lineHeight: 1.55, marginTop: 8 }}>
              正面写 50g 蛋白，靠的是
              <span style={{ color: GC.text, fontWeight: 700 }}> 334g 巨量单份</span>
              堆出来的数字。
            </div>
          </div>
        )}
      </SilentCameraRig>

      {/* 固定外层锚点与单行字幕 */}
      <Anchor big="01" small="货架错觉" inAt={0} outAt={240} />
      <Anchor big="01" small="翻看背面" inAt={240} />

      <Subtitle text="两桶长得几乎一样，右边还标着 **50 克蛋白**，价却 !!便宜一半!!。" inAt={6} outAt={135} size={23} />
      <Subtitle text="没看懂英文、也没翻背面，顺手就下了单。" inAt={138} outAt={238} />
      <Subtitle text="直到越喝 !!肚子越圆!!，翻看背面才发现是 !!增肌粉!!。" inAt={242} outAt={386} />
    </SceneFade>
  );
};
