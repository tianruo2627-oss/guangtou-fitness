import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { AnimatedCounter, StaggeredMotion } from 'remotion-bits';
import { prog, vis } from '../../anim';
import { Anchor, Cite, Note, SceneFade, SilentCameraRig, Subtitle } from '../Chrome';
import { DUR, SERVING_COMPARE } from '../data';
import { F_CN, F_EN, F_SUB, GC, glow } from '../theme';

/** 精致线框米饭碗 SVG（镜 3-4 使用） */
const RiceBowl: React.FC<{ partial?: boolean }> = ({ partial = false }) => (
  <svg width={88} height={74} viewBox="0 0 88 74" style={{ opacity: partial ? 0.55 : 1 }}>
    {/* 微微升起的热气 */}
    <path d="M30 16 Q26 10 31 5" fill="none" stroke={GC.gold} strokeWidth={1.3} strokeLinecap="round" opacity={0.7} />
    <path d="M44 13 Q40 7 45 2" fill="none" stroke={GC.gold} strokeWidth={1.3} strokeLinecap="round" opacity={0.85} />
    <path d="M58 16 Q54 10 59 5" fill="none" stroke={GC.gold} strokeWidth={1.3} strokeLinecap="round" opacity={0.7} />
    {/* 米饭堆 */}
    <path
      d="M16 34 C20 18, 68 18, 72 34 Z"
      fill="rgba(242,236,224,0.12)"
      stroke={GC.text}
      strokeWidth={1.5}
      strokeDasharray={partial ? '4 3' : undefined}
    />
    {/* 碗身 */}
    <path
      d="M12 34 L76 34 C74 54, 62 63, 44 63 C26 63, 14 54, 12 34 Z"
      fill="rgba(217,91,67,0.18)"
      stroke={GC.danger}
      strokeWidth={1.8}
      strokeDasharray={partial ? '4 3' : undefined}
    />
    {/* 碗底圈 */}
    <path d="M31 63 L29 69 L59 69 L57 63" fill="none" stroke={GC.danger} strokeWidth={1.6} />
  </svg>
);

/**
 * 段 3 · 第一笔账：成分与热量账（570–1170 帧 = 20s / 600 帧）
 * 4 镜各 150 帧：
 *   3-1 (0..150)   国标分类双框对峙（GB 24154-2015）
 *   3-2 (150..300) X 光透视双罐填充（参考 remocn/x-ray-scan）
 *   3-3 (300..450) ON 官方单份对比 + remotion-bits AnimatedCounter 跳数
 *   3-4 (450..600) 1250 kcal 拆解成 5 碗米饭 + remotion-bits StaggeredMotion
 */
export const S3Formula: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 镜 3-1 动画
  const s1L = spring({ frame: f - 8, fps, config: { damping: 16, stiffness: 120 } });
  const s1R = spring({ frame: f - 18, fps, config: { damping: 16, stiffness: 120 } });

  // 镜 3-2 X 光激光扫光与双罐颗粒填充（150..300，扫描行程严格限定在罐体高度 136..358 内）
  const scanP = prog(f, 162, 62);
  const scanY = interpolate(scanP, [0, 1], [136, 358]);
  const fillP = prog(f, 166, 56);

  // 镜 3-3 卡片入场（300..450）
  const s3Pop = spring({ frame: f - 306, fps, config: { damping: 16, stiffness: 125 } });

  return (
    <SceneFade dur={DUR.formula} fi={8} fo={8}>
      <SilentCameraRig dur={DUR.formula} zoomFrom={0.995} zoomTo={1.03} tiltY={[-0.8, 0.8]}>
        {/* ===== 镜 3-1：GB 24154 国家标准分类（0..150） ===== */}
        {f < 156 && (
          <div style={{ position: 'absolute', inset: 0, opacity: vis(f, 0, 152, 8, 8) }}>
            {/* 左：补充蛋白质类 */}
            <div
              style={{
                position: 'absolute',
                left: 64,
                top: 146,
                width: 288,
                height: 274,
                borderRadius: 14,
                background: 'linear-gradient(160deg, rgba(240,188,86,0.13) 0%, rgba(21,19,16,0.92) 100%)',
                border: `1.8px solid ${GC.gold}99`,
                padding: '22px 22px',
                boxSizing: 'border-box',
                transform: `translateY(${interpolate(s1L, [0, 1], [28, 0])}px)`,
                opacity: s1L,
              }}
            >
              <div style={{ fontFamily: F_EN, fontSize: 11, letterSpacing: 2, color: GC.gold }}>CATEGORY A · GB 24154</div>
              <div style={{ fontFamily: F_CN, fontSize: 26, fontWeight: 900, color: GC.text, marginTop: 8 }}>补充蛋白质类</div>
              <div
                style={{
                  marginTop: 18,
                  padding: '12px 14px',
                  borderRadius: 8,
                  background: 'rgba(0,0,0,0.38)',
                  borderLeft: `3px solid ${GC.gold}`,
                }}
              >
                <div style={{ fontFamily: F_CN, fontSize: 12.5, color: GC.dim }}>国标技术要求（粉状）</div>
                <div style={{ fontFamily: F_SUB, fontSize: 22, fontWeight: 900, color: GC.gold, marginTop: 4 }}>
                  蛋白供能 ≥ 50%
                </div>
              </div>
              <div style={{ fontFamily: F_CN, fontSize: 13.5, color: GC.dim, marginTop: 18, lineHeight: 1.6 }}>
                代表产品：<span style={{ color: GC.text, fontWeight: 700 }}>纯乳清蛋白粉</span>
                <br />
                实测常见蛋白含量 70%–80%
              </div>
            </div>

            {/* 中间红色隔离警戒线 */}
            <div
              style={{
                position: 'absolute',
                left: 383,
                top: 136,
                width: 2,
                height: 294 * prog(f, 18, 28),
                background: `repeating-linear-gradient(180deg, ${GC.danger} 0 10px, transparent 10px 18px)`,
              }}
            />

            {/* 右：补充能量类 */}
            <div
              style={{
                position: 'absolute',
                right: 64,
                top: 146,
                width: 288,
                height: 274,
                borderRadius: 14,
                background: 'linear-gradient(160deg, rgba(217,91,67,0.16) 0%, rgba(21,19,16,0.92) 100%)',
                border: `1.8px solid ${GC.danger}AA`,
                padding: '22px 22px',
                boxSizing: 'border-box',
                transform: `translateY(${interpolate(s1R, [0, 1], [28, 0])}px)`,
                opacity: s1R,
              }}
            >
              <div style={{ fontFamily: F_EN, fontSize: 11, letterSpacing: 2, color: GC.danger }}>CATEGORY B · GB 24154</div>
              <div style={{ fontFamily: F_CN, fontSize: 26, fontWeight: 900, color: GC.text, marginTop: 8 }}>补充能量类</div>
              <div
                style={{
                  marginTop: 18,
                  padding: '12px 14px',
                  borderRadius: 8,
                  background: 'rgba(0,0,0,0.38)',
                  borderLeft: `3px solid ${GC.danger}`,
                }}
              >
                <div style={{ fontFamily: F_CN, fontSize: 12.5, color: GC.dim }}>国标技术要求</div>
                <div style={{ fontFamily: F_SUB, fontSize: 22, fontWeight: 900, color: GC.danger, marginTop: 4 }}>
                  碳水供能 ≥ 60%
                </div>
              </div>
              <div style={{ fontFamily: F_CN, fontSize: 13.5, color: GC.dim, marginTop: 18, lineHeight: 1.6 }}>
                代表产品：<span style={{ color: GC.danger, fontWeight: 700 }}>增肌粉 / 增重粉</span>
                <br />
                碳水常占整桶的 60%–75%
              </div>
            </div>
          </div>
        )}

        {/* ===== 镜 3-2：X 光透视双罐（150..300，参考 remocn/x-ray-scan） ===== */}
        {f >= 148 && f < 306 && (
          <div style={{ position: 'absolute', inset: 0, opacity: vis(f, 150, 302, 8, 8) }}>
            {/* 透视标题 */}
            <div
              style={{
                position: 'absolute',
                top: 98,
                width: '100%',
                textAlign: 'center',
                fontFamily: F_EN,
                fontSize: 11.5,
                letterSpacing: 3,
                color: GC.dim,
              }}
            >
              X-RAY FORMULA SCAN · 成分剖面透视
            </div>

            {/* 左侧透明乳清罐 */}
            {[
              {
                x: 158,
                title: '纯乳清蛋白粉',
                proteinPct: 77,
                carbPct: 10,
                accent: GC.gold,
              },
              {
                x: 430,
                title: '典型增肌粉',
                proteinPct: 15,
                carbPct: 75,
                accent: GC.danger,
              },
            ].map((can, idx) => {
              const bodyH = 228;
              const pH = bodyH * (can.proteinPct / 100) * fillP;
              const cH = bodyH * (can.carbPct / 100) * fillP;
              return (
                <div key={idx} style={{ position: 'absolute', left: can.x, top: 134, width: 180 }}>
                  {/* 透明罐体 */}
                  <div
                    style={{
                      position: 'relative',
                      width: 180,
                      height: bodyH,
                      borderRadius: '14px 14px 18px 18px',
                      border: `1.8px solid ${can.accent}AA`,
                      background: 'rgba(18,16,13,0.75)',
                      overflow: 'hidden',
                      boxShadow: `inset 0 0 24px rgba(0,0,0,0.8), 0 14px 32px rgba(0,0,0,0.6)`,
                    }}
                  >
                    {/* 底部：金色蛋白质层 */}
                    <div
                      style={{
                        position: 'absolute',
                        left: 0,
                        right: 0,
                        bottom: 0,
                        height: pH,
                        background: 'linear-gradient(180deg, rgba(240,188,86,0.78) 0%, rgba(189,138,50,0.92) 100%)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontFamily: F_SUB,
                        fontSize: can.proteinPct > 30 ? 22 : 14,
                        fontWeight: 900,
                        color: '#17120A',
                      }}
                    >
                      蛋白 {can.proteinPct}%
                    </div>
                    {/* 中上层：珊瑚红碳水层 */}
                    <div
                      style={{
                        position: 'absolute',
                        left: 0,
                        right: 0,
                        bottom: pH,
                        height: cH,
                        background:
                          idx === 1
                            ? 'linear-gradient(180deg, rgba(240,114,89,0.88) 0%, rgba(179,60,42,0.92) 100%)'
                            : 'rgba(196,188,172,0.28)',
                        borderTop: idx === 1 ? '1.5px solid #FFB4A2' : 'none',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontFamily: F_CN,
                        color: idx === 1 ? '#FFF4EE' : GC.dim,
                      }}
                    >
                      {idx === 1 ? (
                        <>
                          <span style={{ fontFamily: F_SUB, fontSize: 26, fontWeight: 900 }}>碳水 75%</span>
                          <span style={{ fontSize: 11.5, opacity: 0.9, marginTop: 2 }}>主要是麦芽糊精</span>
                        </>
                      ) : (
                        <span style={{ fontSize: 11 }}>碳水 {can.carbPct}%</span>
                      )}
                    </div>
                    {/* 罐壁纵深反光条 */}
                    <div
                      style={{
                        position: 'absolute',
                        left: 14,
                        top: 0,
                        bottom: 0,
                        width: 14,
                        background: 'linear-gradient(90deg, rgba(255,255,255,0.14), transparent)',
                        pointerEvents: 'none',
                      }}
                    />
                  </div>
                  <div
                    style={{
                      textAlign: 'center',
                      fontFamily: F_CN,
                      fontSize: 16,
                      fontWeight: 700,
                      color: can.accent,
                      marginTop: 12,
                    }}
                  >
                    {can.title}
                  </div>
                </div>
              );
            })}

            {/* 全屏 X-Ray 激光扫描线（仅扫过时显现） */}
            {scanP > 0.02 && scanP < 0.98 && (
              <div
                style={{
                  position: 'absolute',
                  left: 120,
                  right: 120,
                  top: scanY,
                  height: 2.5,
                  background: `linear-gradient(90deg, transparent, ${GC.gold}, #FFF6DC, ${GC.danger}, transparent)`,
                  boxShadow: `0 0 18px ${GC.gold}, 0 0 32px ${GC.danger}`,
                }}
              />
            )}
          </div>
        )}

        {/* ===== 镜 3-3：ON 官方单份实测跳数对比（300..450） ===== */}
        {f >= 298 && f < 456 && (
          <div style={{ position: 'absolute', inset: 0, opacity: vis(f, 300, 452, 8, 8) }}>
            {[
              {
                x: 68,
                item: SERVING_COMPARE.whey,
                accent: GC.gold,
                scoopText: '1 勺 = 31 g',
                barW: 26,
              },
              {
                x: 404,
                item: SERVING_COMPARE.gainer,
                accent: GC.danger,
                scoopText: '2 满勺 = 334 g',
                barW: 248,
              },
            ].map((card, i) => (
              <div
                key={i}
                style={{
                  position: 'absolute',
                  left: card.x,
                  top: 132,
                  width: 296,
                  height: 298,
                  borderRadius: 14,
                  background: i === 1 ? 'linear-gradient(155deg, rgba(217,91,67,0.18), #14110E)' : 'linear-gradient(155deg, rgba(240,188,86,0.12), #14110E)',
                  border: `1.8px solid ${card.accent}99`,
                  padding: '20px 22px',
                  boxSizing: 'border-box',
                  transform: `scale(${interpolate(s3Pop, [0, 1], [0.94, 1])})`,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                }}
              >
                <div>
                  <div style={{ fontFamily: F_EN, fontSize: 11, letterSpacing: 2, color: card.accent }}>{card.item.en}</div>
                  <div style={{ fontFamily: F_CN, fontSize: 20, fontWeight: 900, color: GC.text, marginTop: 4 }}>
                    {card.item.name}
                  </div>
                </div>

                {/* 热量大跳数（使用 remotion-bits AnimatedCounter） */}
                <div>
                  <div style={{ fontFamily: F_CN, fontSize: 12, color: GC.dim }}>单份推荐热量</div>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, marginTop: 2 }}>
                    <AnimatedCounter
                      transition={{ values: [0, card.item.kcal], frames: [308, 354], easing: 'easeOutCubic' }}
                      style={{
                        fontFamily: F_EN,
                        fontSize: 54,
                        fontWeight: 900,
                        lineHeight: 1,
                        color: card.accent,
                        textShadow: glow(card.accent, 0.5, 14),
                      }}
                    />
                    <span style={{ fontFamily: F_EN, fontSize: 16, color: GC.dim }}>kcal</span>
                  </div>
                </div>

                {/* 单份粉重可视化条（10 倍反差） */}
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: F_CN, fontSize: 12, color: GC.dim }}>
                    <span>单份粉重</span>
                    <span style={{ fontFamily: F_SUB, color: GC.text, fontWeight: 700 }}>{card.scoopText}</span>
                  </div>
                  <div style={{ width: '100%', height: 10, borderRadius: 5, background: 'rgba(255,255,255,0.08)', marginTop: 6, overflow: 'hidden' }}>
                    <div
                      style={{
                        width: card.barW * prog(f, 316, 40),
                        height: '100%',
                        borderRadius: 5,
                        background: card.accent,
                      }}
                    />
                  </div>
                  <div style={{ fontFamily: F_SUB, fontSize: 12, color: GC.dim, marginTop: 10 }}>
                    蛋白 {card.item.proteinG}g · 碳水 {card.item.carbG}g
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* ===== 镜 3-4：1250 kcal 炸裂拆成 5 碗米饭（450..600） ===== */}
        {f >= 448 && (
          <div style={{ position: 'absolute', inset: 0, opacity: vis(f, 450, 598, 8, 8) }}>
            <div style={{ position: 'absolute', top: 124, width: '100%', textAlign: 'center' }}>
              <div style={{ fontFamily: F_EN, fontSize: 12, letterSpacing: 3, color: GC.danger }}>CALORIE EQUIVALENT</div>
              <div
                style={{
                  fontFamily: F_EN,
                  fontSize: 58,
                  fontWeight: 900,
                  color: GC.danger,
                  textShadow: glow(GC.danger, 0.55, 16),
                  marginTop: 4,
                }}
              >
                1,250 kcal
              </div>
              <div style={{ fontFamily: F_CN, fontSize: 15, color: GC.dim, marginTop: 4 }}>
                ≈ <span style={{ color: GC.gold, fontWeight: 900 }}>5.4 碗</span> 200 g 熟米饭的热量
              </div>
            </div>

            {/* 使用 remotion-bits StaggeredMotion 错落弹出 5.4 碗米饭 */}
            <StaggeredMotion
              transition={{
                y: [28, 0],
                opacity: [0, 1],
                scale: [0.85, 1],
                frames: [462, 488],
                stagger: 8,
                easing: 'easeOutCubic',
              }}
              style={{
                position: 'absolute',
                left: 0,
                right: 0,
                top: 282,
                display: 'flex',
                justifyContent: 'center',
                gap: 16,
              }}
            >
              <RiceBowl />
              <RiceBowl />
              <RiceBowl />
              <RiceBowl />
              <RiceBowl />
              <RiceBowl partial />
            </StaggeredMotion>

            <div
              style={{
                position: 'absolute',
                top: 392,
                left: '50%',
                transform: 'translateX(-50%)',
                padding: '6px 18px',
                borderRadius: 99,
                background: GC.dangerBg,
                border: `1px solid ${GC.danger}88`,
                fontFamily: F_CN,
                fontSize: 13.5,
                color: GC.danger,
                fontWeight: 700,
                opacity: vis(f, 512),
              }}
            >
              减脂 / 塑形人群误喝 → 热量缺口瞬间击穿
            </div>
          </div>
        )}
      </SilentCameraRig>

      {/* 固定外层锚点、角标与字幕 */}
      <Anchor big="GB 24154" small="国家标准" inAt={0} outAt={150} />
      <Anchor big="77% vs 15%" small="蛋白占比" inAt={150} outAt={300} />
      <Anchor big="31 g vs 334 g" small="单份用量" inAt={300} outAt={450} />
      <Anchor big="1250 kcal" small="≈ 5 碗米饭" inAt={450} />

      <Cite en="GB 24154-2015 · ON Nutrition Facts" zh="国家标准 · 官方营养表" seal="算" />
      <Note text="典型大牌对照：ON Gold Standard Whey vs ON Serious Mass 官方标签" inAt={300} />

      <Subtitle text="在国家标准里，它们压根 !!不是同一类产品!!。" inAt={6} outAt={148} />
      <Subtitle text="蛋白粉大部分是 **蛋白**，增肌粉大半桶是 !!碳水!!。" inAt={154} outAt={298} />
      <Subtitle text="同样标榜增肌，增肌粉一份可达 !!1250 大卡!!。" inAt={304} outAt={448} />
      <Subtitle text="相当于一口气灌下 !!5 碗米饭!!，没练到位全变成 !!脂肪!!。" inAt={454} outAt={596} />
    </SceneFade>
  );
};
