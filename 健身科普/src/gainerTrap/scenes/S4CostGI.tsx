import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { AnimatedCounter, StaggeredMotion } from 'remotion-bits';
import { prog, vis } from '../../anim';
import { Anchor, Cite, Note, SceneFade, SilentCameraRig, Subtitle } from '../Chrome';
import { COST_DATA, DUR, GI_CURVES } from '../data';
import { F_CN, F_EN, F_SUB, GC, glow } from '../theme';

/** 将数值数组映射成 SVG 折线路径 */
const buildPoints = (arr: number[], x0: number, w: number, y0: number, h: number) =>
  arr
    .map((v, i) => {
      const x = x0 + (i / (arr.length - 1)) * w;
      const y = y0 + h - (v / 115) * h;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(' ');

/**
 * 段 4 · 第二笔账：血糖与成本账（1170–1830 帧 = 22s / 660 帧）
 * 参考素材库：reactvideoeditor/line-chart.tsx + ali-abassi/pricing-comparison.tsx + remotion-bits
 */
export const S4CostGI: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();

  // ===== 镜 4-1 & 4-2：三曲线 GI 血糖飙升（0..315） =====
  const drawP = prog(f, 16, 68);
  const x0 = 112;
  const chartW = 468;
  const y0 = 128;
  const chartH = 218;
  const totalLen = 680;

  const maltoPts = buildPoints(GI_CURVES.maltodextrin, x0, chartW, y0, chartH);
  const glucPts = buildPoints(GI_CURVES.glucose, x0, chartW, y0, chartH);
  const sucrPts = buildPoints(GI_CURVES.sucrose, x0, chartW, y0, chartH);
  const maltoArea = `${x0},${y0 + chartH} ${maltoPts} ${x0 + chartW},${y0 + chartH}`;

  const peakX = x0 + (3 / 6) * chartW;
  const peakMaltoY = y0 + chartH - (105 / 115) * chartH;
  const peakSucrY = y0 + chartH - (65 / 115) * chartH;

  // ===== 镜 4-3：每 100g 纯蛋白价格算账（315..495） =====
  const slashW = spring({ frame: f - 352, fps, config: { damping: 16, stiffness: 150 } });
  const slashG = spring({ frame: f - 364, fps, config: { damping: 16, stiffness: 150 } });
  const stampPop = spring({ frame: f - 418, fps, config: { damping: 12, stiffness: 170 } });

  // ===== 镜 4-4：原料拆解（495..660） =====
  const splitP = spring({ frame: f - 506, fps, config: { damping: 15, stiffness: 110 } });

  return (
    <SceneFade dur={DUR.costGi} fi={8} fo={8}>
      <SilentCameraRig dur={DUR.costGi} zoomFrom={0.995} zoomTo={1.03} tiltY={[0.9, -0.9]}>
        {/* ===== 镜 4-1 & 4-2：GI 升糖曲线竞速（0..315） ===== */}
        {f < 320 && (
          <div style={{ position: 'absolute', inset: 0, opacity: vis(f, 0, 316, 8, 8) }}>
            {/* 图表底板 */}
            <div
              style={{
                position: 'absolute',
                left: 62,
                top: 106,
                width: 644,
                height: 290,
                borderRadius: 14,
                background: 'rgba(18, 16, 13, 0.78)',
                border: '1px solid rgba(240,188,86,0.22)',
                boxShadow: '0 16px 40px rgba(0,0,0,0.55)',
              }}
            />

            <svg width={768} height={576} style={{ position: 'absolute', inset: 0 }}>
              <defs>
                <linearGradient id="maltoFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={GC.danger} stopOpacity={0.34} />
                  <stop offset="100%" stopColor={GC.danger} stopOpacity={0.0} />
                </linearGradient>
              </defs>

              {/* 水平网格与 Y 轴刻度 */}
              {[0, 50, 65, 100].map((val) => {
                const yy = y0 + chartH - (val / 115) * chartH;
                const isSugar = val === 65;
                return (
                  <g key={val}>
                    <line
                      x1={x0}
                      y1={yy}
                      x2={x0 + chartW}
                      y2={yy}
                      stroke={isSugar ? 'rgba(196,188,172,0.35)' : 'rgba(255,255,255,0.09)'}
                      strokeWidth={1}
                      strokeDasharray={isSugar ? '4 4' : undefined}
                    />
                    <text
                      x={x0 - 10}
                      y={yy + 4}
                      textAnchor="end"
                      fill={val === 100 ? GC.gold : GC.faint}
                      fontSize={11.5}
                      fontFamily={F_SUB}
                    >
                      {val}
                    </text>
                  </g>
                );
              })}

              {/* 坐标轴 */}
              <line x1={x0} y1={y0 + chartH} x2={x0 + chartW} y2={y0 + chartH} stroke="rgba(255,255,255,0.25)" strokeWidth={1.5} />
              <line x1={x0} y1={y0} x2={x0} y2={y0 + chartH} stroke="rgba(255,255,255,0.25)" strokeWidth={1.5} />

              {/* 麦芽糊精红渐变面积（随绘制渐显） */}
              <polygon points={maltoArea} fill="url(#maltoFill)" opacity={drawP * 0.9} />

              {/* 曲线 1：白砂糖 GI 65（灰虚线） */}
              <polyline
                points={sucrPts}
                fill="none"
                stroke="#B8B0A0"
                strokeWidth={2}
                strokeDasharray="6 4"
                opacity={Math.min(1, drawP * 1.4)}
              />

              {/* 曲线 2：葡萄糖 GI 100（米白基准线） */}
              <polyline
                points={glucPts}
                fill="none"
                stroke="rgba(242,236,224,0.68)"
                strokeWidth={1.8}
                strokeDasharray={totalLen}
                strokeDashoffset={totalLen * (1 - drawP)}
              />

              {/* 曲线 3：麦芽糊精 GI 95-105（珊瑚红主峰） */}
              <polyline
                points={maltoPts}
                fill="none"
                stroke={GC.danger}
                strokeWidth={3.4}
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray={totalLen}
                strokeDashoffset={totalLen * (1 - drawP)}
                style={{ filter: 'drop-shadow(0 0 8px rgba(240,114,89,0.9))' }}
              />

              {/* 峰值高亮节点 */}
              {drawP > 0.56 && (
                <>
                  <circle cx={peakX} cy={peakMaltoY} r={5.5} fill="#FFE2D9" stroke={GC.danger} strokeWidth={2.5} />
                  <circle cx={peakX} cy={peakSucrY} r={4} fill="#D4CCBC" />
                </>
              )}
            </svg>

            {/* 右侧图例（清晰不重叠） */}
            <div style={{ position: 'absolute', left: 590, top: 142, display: 'flex', flexDirection: 'column', gap: 18 }}>
              <div style={{ opacity: vis(f, 34) }}>
                <div style={{ fontFamily: F_CN, fontSize: 13.5, fontWeight: 900, color: GC.danger }}>● 麦芽糊精</div>
                <div style={{ fontFamily: F_SUB, fontSize: 15, fontWeight: 900, color: GC.text, marginTop: 2 }}>GI 95–105</div>
              </div>
              <div style={{ opacity: vis(f, 44) }}>
                <div style={{ fontFamily: F_CN, fontSize: 12.5, color: GC.text }}>— 葡萄糖</div>
                <div style={{ fontFamily: F_SUB, fontSize: 13.5, color: GC.dim, marginTop: 2 }}>GI 100 基准</div>
              </div>
              <div style={{ opacity: vis(f, 54) }}>
                <div style={{ fontFamily: F_CN, fontSize: 12.5, color: GC.dim }}>--- 白砂糖</div>
                <div style={{ fontFamily: F_SUB, fontSize: 13.5, color: GC.faint, marginTop: 2 }}>GI ≈ 65</div>
              </div>
            </div>

            {/* 镜 4-2（155 帧起）下方浮现三枚警示标签 */}
            {f >= 150 && (
              <StaggeredMotion
                transition={{ y: [18, 0], opacity: [0, 1], frames: [158, 184], stagger: 9, easing: 'easeOutCubic' }}
                style={{
                  position: 'absolute',
                  left: 0,
                  right: 0,
                  top: 416,
                  display: 'flex',
                  justifyContent: 'center',
                  gap: 18,
                }}
              >
                {[
                  { t: '口感不甜 · 极易麻痹', c: GC.gold },
                  { t: '升糖快过白砂糖', c: GC.danger },
                  { t: '多余热量迅速转脂肪', c: GC.danger },
                ].map((tag, idx) => (
                  <div
                    key={idx}
                    style={{
                      padding: '7px 16px',
                      borderRadius: 99,
                      background: idx === 0 ? GC.goldBg : GC.dangerBg,
                      border: `1px solid ${tag.c}88`,
                      fontFamily: F_CN,
                      fontSize: 13.5,
                      fontWeight: 700,
                      color: tag.c,
                    }}
                  >
                    {tag.t}
                  </div>
                ))}
              </StaggeredMotion>
            )}
          </div>
        )}

        {/* ===== 镜 4-3：每 100g 纯蛋白真实成本算账（315..495，参考 pricing-comparison.tsx） ===== */}
        {f >= 312 && f < 500 && (
          <div style={{ position: 'absolute', inset: 0, opacity: vis(f, 315, 496, 8, 8) }}>
            {[
              {
                x: 68,
                title: '纯乳清蛋白（5 磅）',
                rawPrice: `¥${COST_DATA.whey.totalPrice}`,
                meta: `蛋白占比 75% → 约 ${COST_DATA.whey.pureProteinG} g 纯蛋白`,
                realVal: COST_DATA.whey.per100gCost,
                accent: GC.gold,
                slash: slashW,
                isTrap: false,
              },
              {
                x: 404,
                title: '低价增肌粉（5 磅）',
                rawPrice: `¥${COST_DATA.gainer.totalPrice}`,
                meta: `蛋白占比 20% → 仅 ${COST_DATA.gainer.pureProteinG} g 纯蛋白`,
                realVal: COST_DATA.gainer.per100gCost,
                accent: GC.danger,
                slash: slashG,
                isTrap: true,
              },
            ].map((col, idx) => (
              <div
                key={idx}
                style={{
                  position: 'absolute',
                  left: col.x,
                  top: 126,
                  width: 296,
                  height: 304,
                  borderRadius: 14,
                  background: col.isTrap
                    ? 'linear-gradient(155deg, rgba(217,91,67,0.18), #14100E)'
                    : 'linear-gradient(155deg, rgba(240,188,86,0.12), #14110E)',
                  border: `1.8px solid ${col.accent}99`,
                  padding: '20px 22px',
                  boxSizing: 'border-box',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                }}
              >
                <div style={{ fontFamily: F_CN, fontSize: 18, fontWeight: 900, color: GC.text }}>{col.title}</div>

                {/* 表面总价 + 斜向删除线（源自 pricing-comparison.tsx） */}
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <span style={{ fontFamily: F_CN, fontSize: 12.5, color: GC.faint }}>表面标价</span>
                  <div style={{ position: 'relative', display: 'inline-block', fontFamily: F_EN, fontSize: 30, fontWeight: 700, color: GC.dim }}>
                    {col.rawPrice}
                    <div
                      style={{
                        position: 'absolute',
                        left: -6,
                        right: -6,
                        top: '50%',
                        height: 3.5,
                        borderRadius: 4,
                        background: col.accent,
                        transformOrigin: 'left',
                        transform: `rotate(-9deg) scaleX(${col.slash})`,
                      }}
                    />
                  </div>
                </div>

                <div
                  style={{
                    fontFamily: F_CN,
                    fontSize: 12.5,
                    color: GC.dim,
                    padding: '8px 10px',
                    borderRadius: 6,
                    background: 'rgba(0,0,0,0.35)',
                  }}
                >
                  {col.meta}
                </div>

                {/* 真实每 100g 蛋白单价（AnimatedCounter 跳数） */}
                <div>
                  <div style={{ fontFamily: F_CN, fontSize: 12, color: GC.faint }}>折合每 100 g 纯蛋白成本</div>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: 4, marginTop: 4 }}>
                    <span style={{ fontFamily: F_EN, fontSize: 24, fontWeight: 700, color: col.accent }}>¥</span>
                    <AnimatedCounter
                      toFixed={1}
                      transition={{ values: [0, col.realVal], frames: [368, 412], easing: 'easeOutCubic' }}
                      style={{
                        fontFamily: F_EN,
                        fontSize: 52,
                        fontWeight: 900,
                        lineHeight: 1,
                        color: col.accent,
                        textShadow: glow(col.accent, 0.52, 14),
                      }}
                    />
                  </div>
                </div>
              </div>
            ))}

            {/* 弹跳警示印章：贵近一倍（移至卡片右上外沿，彻底避让标题） */}
            {f >= 416 && (
              <div
                style={{
                  position: 'absolute',
                  right: 52,
                  top: 108,
                  padding: '5px 12px',
                  borderRadius: 6,
                  background: GC.seal,
                  border: `1.5px solid ${GC.danger}`,
                  color: '#FFF4EB',
                  fontFamily: F_CN,
                  fontSize: 13,
                  fontWeight: 900,
                  transform: `rotate(6deg) scale(${interpolate(stampPop, [0, 1], [1.7, 1])})`,
                  opacity: stampPop,
                  boxShadow: glow(GC.danger, 0.55, 16),
                }}
              >
                反而贵 +88%
              </div>
            )}
          </div>
        )}

        {/* ===== 镜 4-4：原料成本拆解（495..660，参考 product-exploded） ===== */}
        {f >= 492 && (
          <div style={{ position: 'absolute', inset: 0, opacity: vis(f, 495, 658, 8, 8) }}>
            {/* 左侧：一桶 5 磅增肌粉 */}
            <div
              style={{
                position: 'absolute',
                left: 72,
                top: 186,
                width: 170,
                height: 196,
                borderRadius: 14,
                background: 'linear-gradient(150deg, #251916, #120E0C)',
                border: `1.8px solid ${GC.danger}99`,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                padding: 14,
                boxSizing: 'border-box',
              }}
            >
              <div style={{ fontFamily: F_EN, fontSize: 11, color: GC.danger, letterSpacing: 2 }}>5 LBS GAINER</div>
              <div style={{ fontFamily: F_CN, fontSize: 22, fontWeight: 900, color: GC.text, marginTop: 8 }}>一桶增肌粉</div>
              <div style={{ fontFamily: F_SUB, fontSize: 15, color: GC.dim, marginTop: 8 }}>售价 ≈ ¥200</div>
            </div>

            {/* 拆解箭头 */}
            <svg width={768} height={576} style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
              <path
                d="M250 284 C290 284, 290 198, 344 198"
                fill="none"
                stroke={GC.gold}
                strokeWidth={2}
                strokeDasharray="5 4"
                opacity={splitP}
              />
              <path
                d="M250 284 C290 284, 290 344, 344 344"
                fill="none"
                stroke={GC.danger}
                strokeWidth={2.5}
                opacity={splitP}
              />
            </svg>

            {/* 右上：一小袋乳清蛋白 */}
            <div
              style={{
                position: 'absolute',
                left: 356,
                top: 148,
                width: 344,
                height: 98,
                borderRadius: 12,
                background: GC.goldBg,
                border: `1.5px solid ${GC.gold}88`,
                padding: '14px 18px',
                boxSizing: 'border-box',
                transform: `translateX(${interpolate(splitP, [0, 1], [-24, 0])}px)`,
                opacity: splitP,
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <div>
                <div style={{ fontFamily: F_CN, fontSize: 18, fontWeight: 900, color: GC.gold }}>一小袋 · 乳清蛋白</div>
                <div style={{ fontFamily: F_CN, fontSize: 12.5, color: GC.dim, marginTop: 4 }}>仅占整桶约 20%（约 454 g）</div>
              </div>
              <div style={{ fontFamily: F_EN, fontSize: 30, fontWeight: 900, color: GC.gold }}>20%</div>
            </div>

            {/* 右下：一大麻袋麦芽糊精 */}
            <div
              style={{
                position: 'absolute',
                left: 356,
                top: 266,
                width: 344,
                height: 156,
                borderRadius: 12,
                background: 'linear-gradient(145deg, rgba(217,91,67,0.22), rgba(20,14,12,0.95))',
                border: `2px solid ${GC.danger}`,
                boxShadow: `0 12px 32px rgba(217,91,67,0.22)`,
                padding: '18px 20px',
                boxSizing: 'border-box',
                transform: `translateX(${interpolate(splitP, [0, 1], [-24, 0])}px)`,
                opacity: splitP,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ fontFamily: F_CN, fontSize: 21, fontWeight: 900, color: GC.danger }}>一大袋 · 麦芽糊精</div>
                <div style={{ fontFamily: F_EN, fontSize: 34, fontWeight: 900, color: GC.danger }}>~70%</div>
              </div>
              <div style={{ fontFamily: F_CN, fontSize: 13.5, color: GC.text }}>
                食品级淀粉水解物 · 大宗原料批发价仅：
              </div>
              <div style={{ fontFamily: F_SUB, fontSize: 26, fontWeight: 900, color: GC.gold, textShadow: glow(GC.gold, 0.45, 10) }}>
                ¥{COST_DATA.maltoWholesaleMin} – ¥{COST_DATA.maltoWholesaleMax} / 斤
              </div>
            </div>
          </div>
        )}
      </SilentCameraRig>

      {/* 固定外层锚点、角标与字幕 */}
      <Anchor big="GI 95–105" small="麦芽糊精" inAt={0} outAt={315} />
      <Anchor big="成本拆解" small="5 磅示意" inAt={315} outAt={495} />
      <Anchor big="¥2–3 / 斤" small="工业原料" inAt={495} />

      <Cite en="Atkinson et al., 2021 (Sydney GI)" zh="国际 GI 数据库" seal="算" inAt={0} outAt={315} />
      <Cite en="Market Price Estimate (2025–2026)" zh="主流 5 磅示意算例" seal="算" inAt={315} />

      <Note text="示意算例：按主流 5 磅纯乳清 ¥400 (75%) 与增肌粉 ¥200 (20%) 折算" inAt={315} outAt={495} />
      <Note text="原料行情参考：食品级麦芽糊精 25kg 批发均价约 4000–4300 元/吨" inAt={495} />

      <Subtitle text="增肌粉里最多的不是白糖，而是 !!麦芽糊精!!。" inAt={6} outAt={152} />
      <Subtitle text="它喝着不甜，!!升糖速度!! 却比 **白砂糖** 还快。" inAt={156} outAt={312} />
      <Subtitle text="看着便宜一半，折算每克蛋白反而 !!贵近一倍!!。" inAt={318} outAt={492} />
      <Subtitle text="你以为捡了便宜，其实在为 !!几块钱一斤的淀粉!! 买单。" inAt={498} outAt={656} />
    </SceneFade>
  );
};
