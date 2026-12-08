import React from 'react';
import { Easing, interpolate, useCurrentFrame } from 'remotion';
import { prog, vis } from '../../anim';
import { Anchor, Cite, SceneFade, SilentCameraRig, Subtitle } from '../Chrome';
import { DUR } from '../data';
import { F_CN, F_EN, F_SUB, GC, glow } from '../theme';

/**
 * 段 5 · 第三笔账：货架防坑三眼法（1830–2370 帧 = 18s / 540 帧）
 * 参考素材库：remocn/x-ray-scan 激光扫描线 + 精细黑金营养核验面板
 * 4 镜各 135 帧：5-1 总览预扫 → 5-2 一看配料表首位 → 5-3 二看每 100g 蛋白 → 5-4 三看英文与 SKU
 */
export const S5Checklist: React.FC = () => {
  const f = useCurrentFrame();

  const cardIn = prog(f, 0, 26);

  // 当前激活核验行：0=预扫, 1=配料表, 2=每100g蛋白, 3=英文与SKU
  const step = f < 135 ? 0 : f < 270 ? 1 : f < 405 ? 2 : 3;

  // 激光扫描线纵坐标（仅预扫阶段 0 扫全表；锁定行时贴合对应高亮行顶边，绝不横穿文字）
  const scanY =
    step === 0
      ? interpolate(prog(f, 22, 85), [0, 1], [126, 434])
      : step === 1
        ? 170
        : step === 2
          ? 258
          : 364;

  // 第 2 眼：每 100g 蛋白刻度游标（从危险区滑向 75g 达标区）
  const gaugeP = prog(f, 282, 46);
  const redX = interpolate(gaugeP, [0, 1], [0, 92]); // ~20g
  const goldX = interpolate(gaugeP, [0, 1], [0, 342]); // ~75g

  const rowStyle = (active: boolean): React.CSSProperties => ({
    position: 'relative',
    padding: '14px 18px',
    borderRadius: 10,
    background: active ? 'rgba(240, 188, 86, 0.11)' : 'rgba(255, 255, 255, 0.025)',
    border: `1.5px solid ${active ? GC.gold : 'rgba(196,188,172,0.16)'}`,
    boxShadow: active ? `0 0 22px rgba(240,188,86,0.18)` : 'none',
    opacity: step === 0 ? 0.85 : active ? 1 : 0.34,
    transform: `scale(${active ? 1.015 : 1})`,
  });

  return (
    <SceneFade dur={DUR.checklist} fi={8} fo={8}>
      <SilentCameraRig dur={DUR.checklist} zoomFrom={0.99} zoomTo={1.025} punchIn>
        {/* 中央营养表核验主板 */}
        <div
          style={{
            position: 'absolute',
            left: 84,
            top: 112,
            width: 600,
            height: 342,
            borderRadius: 16,
            background: 'linear-gradient(160deg, #191612 0%, #100E0B 100%)',
            border: '1.5px solid rgba(240,188,86,0.36)',
            boxShadow: '0 24px 50px rgba(0,0,0,0.75)',
            padding: '16px 22px',
            boxSizing: 'border-box',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            transform: `translateY(${interpolate(cardIn, [0, 1], [34, 0], { easing: Easing.out(Easing.cubic) })}px)`,
            opacity: cardIn,
          }}
        >
          {/* 表头 */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid rgba(240,188,86,0.22)', paddingBottom: 8 }}>
            <span style={{ fontFamily: F_CN, fontSize: 15, fontWeight: 900, color: GC.gold, letterSpacing: 1.5 }}>
              下单前 10 秒 · 背面核验清单
            </span>
            <span style={{ fontFamily: F_EN, fontSize: 11, color: GC.dim, letterSpacing: 2 }}>BACK LABEL AUDIT</span>
          </div>

          {/* 第 1 眼：配料表首位 */}
          <div style={rowStyle(step === 1)}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontFamily: F_CN, fontSize: 14.5, fontWeight: 900, color: GC.text }}>01 · 配料表第一位</span>
              <div style={{ display: 'flex', gap: 12, fontFamily: F_CN, fontSize: 13 }}>
                <span style={{ color: GC.gold, fontWeight: 700, padding: '2px 10px', borderRadius: 6, background: GC.goldBg, border: `1px solid ${GC.gold}77` }}>
                  ✓ 浓缩 / 分离乳清蛋白
                </span>
                <span style={{ color: GC.danger, fontWeight: 700, padding: '2px 10px', borderRadius: 6, background: GC.dangerBg, border: `1px solid ${GC.danger}77`, textDecoration: step === 1 ? 'line-through' : 'none' }}>
                  ✕ 麦芽糊精 / 葡萄糖
                </span>
              </div>
            </div>
          </div>

          {/* 第 2 眼：每 100g 蛋白质刻度标尺 */}
          <div style={rowStyle(step === 2)}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
              <span style={{ fontFamily: F_CN, fontSize: 14.5, fontWeight: 900, color: GC.text }}>02 · 营养成分表（每 100 g 蛋白）</span>
              <span style={{ fontFamily: F_SUB, fontSize: 12.5, color: GC.gold, fontWeight: 700 }}>纯乳清基准 ≥ 70 g</span>
            </div>
            <div style={{ position: 'relative', height: 22, borderRadius: 6, background: 'rgba(255,255,255,0.06)', overflow: 'hidden' }}>
              {/* 危险区 0..35% */}
              <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: '35%', background: 'rgba(217,91,67,0.22)' }} />
              {/* 达标区 70..100% */}
              <div style={{ position: 'absolute', left: '70%', right: 0, top: 0, bottom: 0, background: 'rgba(240,188,86,0.2)' }} />
              {/* 70g 分界线 */}
              <div style={{ position: 'absolute', left: '70%', top: 0, bottom: 0, width: 2, background: GC.gold }} />
              {/* 动态指示点 */}
              <div
                style={{
                  position: 'absolute',
                  left: 14 + redX,
                  top: 4,
                  padding: '0 7px',
                  height: 14,
                  borderRadius: 4,
                  background: GC.danger,
                  color: '#160D0B',
                  fontFamily: F_SUB,
                  fontSize: 10.5,
                  fontWeight: 900,
                  lineHeight: '14px',
                }}
              >
                增肌粉 15–30g
              </div>
              <div
                style={{
                  position: 'absolute',
                  left: 14 + goldX,
                  top: 4,
                  padding: '0 7px',
                  height: 14,
                  borderRadius: 4,
                  background: GC.gold,
                  color: '#161108',
                  fontFamily: F_SUB,
                  fontSize: 10.5,
                  fontWeight: 900,
                  lineHeight: '14px',
                }}
              >
                纯乳清 75g+
              </div>
            </div>
          </div>

          {/* 第 3 眼：英文品名与 SKU */}
          <div style={rowStyle(step === 3)}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontFamily: F_CN, fontSize: 14.5, fontWeight: 900, color: GC.text }}>03 · 瓶身英文与 SKU</span>
              <div style={{ display: 'flex', gap: 12, fontFamily: F_EN, fontSize: 12.5, fontWeight: 700 }}>
                <span style={{ color: GC.gold, padding: '3px 10px', borderRadius: 6, background: GC.goldBg, border: `1px solid ${GC.gold}88` }}>
                  ✓ WHEY PROTEIN
                </span>
                <span style={{ color: GC.danger, padding: '3px 10px', borderRadius: 6, background: GC.dangerBg, border: `1px solid ${GC.danger}88` }}>
                  ✕ MASS / WEIGHT GAINER
                </span>
              </div>
            </div>
            {step === 3 && (
              <div style={{ fontFamily: F_CN, fontSize: 11.5, color: GC.dim, marginTop: 6, textAlign: 'right' }}>
                警惕同一链接混放 SKU，不贪首页最低价
              </div>
            )}
          </div>
        </div>

        {/* X-Ray 水平激光扫描光束（仅在预扫阶段全表扫过；锁定具体行后由该行金色发光边框接管，绝不压字） */}
        {step === 0 && (
          <div
            style={{
              position: 'absolute',
              left: 74,
              right: 74,
              top: scanY,
              height: 2,
              background: `linear-gradient(90deg, transparent, ${GC.gold}, #FFF6DE, ${GC.gold}, transparent)`,
              boxShadow: glow(GC.gold, 0.85, 14),
              opacity: 0.9,
              pointerEvents: 'none',
            }}
          />
        )}
      </SilentCameraRig>

      {/* 固定外层锚点、角标与字幕 */}
      <Anchor big="LABEL" small="翻看背面" inAt={0} outAt={135} />
      <Anchor big="01" small="看配料表" inAt={135} outAt={270} />
      <Anchor big="02" small="看蛋白比" inAt={270} outAt={405} />
      <Anchor big="03" small="看英文 SKU" inAt={405} />

      <Cite en="Shopping Audit Checklist" zh="电商避坑核验" seal="坑" />

      <Subtitle text="别只看正面，下单前只需核对 **三眼**。" inAt={6} outAt={132} />
      <Subtitle text="一看 **配料表首位**：写 !!麦芽糊精!! 的直接划走。" inAt={138} outAt={267} />
      <Subtitle text="二看 **每 100 克蛋白**：低于 **70 克** 的别当纯蛋白买。" inAt={273} outAt={402} />
      <Subtitle text="三看 **英文与 SKU**：认准 **Whey**，避开 !!Gainer!!。" inAt={408} outAt={536} />
    </SceneFade>
  );
};
