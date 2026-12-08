import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { StaggeredMotion } from 'remotion-bits';
import { prog, rise, vis } from '../../anim';
import { Anchor, SceneFade, SilentCameraRig, Subtitle } from '../Chrome';
import { DUR } from '../data';
import { F_CN, F_EN, GC, GainerRich, glow } from '../theme';

/**
 * 段 6 · 买错补救与终极表态（2370–3060 帧 = 23s / 690 帧）
 * 参考素材库：remotion-bits StaggeredMotion + ali-abassi/quote-cards-premium.tsx
 *   6-1 (0..180)   人群边界双卡
 *   6-2 (180..375) 买错止损三连卡
 *   6-3 (375..540) 2×2 结论矩阵
 *   6-4 (540..690) 居中高级金句收尾
 */
export const S6Verdict: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();

  const b1 = spring({ frame: f - 8, fps, config: { damping: 16, stiffness: 120 } });
  const b2 = spring({ frame: f - 18, fps, config: { damping: 16, stiffness: 120 } });

  return (
    <SceneFade dur={DUR.verdict} fi={8} fo={14}>
      <SilentCameraRig dur={DUR.verdict} zoomFrom={0.995} zoomTo={1.03} punchIn={false}>
        {/* ===== 镜 6-1：适用人群边界双卡（0..180） ===== */}
        {f < 186 && (
          <div style={{ position: 'absolute', inset: 0, opacity: vis(f, 0, 182, 8, 8) }}>
            {/* 窄红框：极少数硬核极瘦体质 */}
            <div
              style={{
                position: 'absolute',
                left: 64,
                top: 148,
                width: 226,
                height: 266,
                borderRadius: 14,
                background: 'linear-gradient(155deg, rgba(217,91,67,0.18), #14100E)',
                border: `1.8px solid ${GC.danger}99`,
                padding: '20px 18px',
                boxSizing: 'border-box',
                transform: `translateY(${interpolate(b1, [0, 1], [24, 0])}px)`,
                opacity: b1,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <div>
                <div style={{ fontFamily: F_EN, fontSize: 10.5, letterSpacing: 2, color: GC.danger }}>MINORITY · HARDGAINER</div>
                <div style={{ fontFamily: F_CN, fontSize: 22, fontWeight: 900, color: GC.danger, marginTop: 8 }}>增肌粉适用者</div>
              </div>
              <div style={{ fontFamily: F_CN, fontSize: 13.5, color: GC.text, lineHeight: 1.7 }}>
                • 极度消瘦、胃口极小
                <br />
                • 正常吃饭根本吃不够热量
                <br />
                • 配合高强度抗阻训练
              </div>
              <div style={{ fontFamily: F_CN, fontSize: 12, color: GC.dim, borderTop: `1px solid ${GC.danger}44`, paddingTop: 8 }}>
                定位：便捷的液体高热量加餐
              </div>
            </div>

            {/* 宽金框：绝大多数人 */}
            <div
              style={{
                position: 'absolute',
                left: 314,
                top: 148,
                width: 390,
                height: 266,
                borderRadius: 14,
                background: 'linear-gradient(155deg, rgba(240,188,86,0.14), #14110E)',
                border: `2px solid ${GC.gold}`,
                boxShadow: '0 0 28px rgba(240,188,86,0.14)',
                padding: '22px 24px',
                boxSizing: 'border-box',
                transform: `translateY(${interpolate(b2, [0, 1], [24, 0])}px)`,
                opacity: b2,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <div>
                <div style={{ fontFamily: F_EN, fontSize: 10.5, letterSpacing: 2, color: GC.gold }}>MAJORITY · 90%+ PEOPLE</div>
                <div style={{ fontFamily: F_CN, fontSize: 24, fontWeight: 900, color: GC.gold, marginTop: 8 }}>
                  普通增肌 / 减脂塑形人群
                </div>
              </div>
              <div style={{ fontFamily: F_CN, fontSize: 14.5, color: GC.text, lineHeight: 1.75 }}>
                首选 <span style={{ color: GC.gold, fontWeight: 900 }}>纯乳清蛋白粉</span> 补齐蛋白缺口，
                <br />
                碳水直接从米饭、燕麦、红薯等天然主食获取——
                <br />
                <span style={{ color: GC.dim }}>更便宜、更干净、也更好控体脂。</span>
              </div>
              <div style={{ fontFamily: F_CN, fontSize: 12.5, color: GC.gold, borderTop: `1px solid ${GC.gold}44`, paddingTop: 8 }}>
                ✓ 增肌粉自制平替：纯乳清 + 燕麦 + 香蕉 + 牛奶
              </div>
            </div>
          </div>
        )}

        {/* ===== 镜 6-2：买错止损三连卡（180..375，使用 remotion-bits StaggeredMotion） ===== */}
        {f >= 178 && f < 380 && (
          <div style={{ position: 'absolute', inset: 0, opacity: vis(f, 180, 376, 8, 8) }}>
            <div
              style={{
                position: 'absolute',
                top: 112,
                width: '100%',
                textAlign: 'center',
                fontFamily: F_CN,
                fontSize: 22,
                fontWeight: 900,
                color: GC.text,
                letterSpacing: 2,
              }}
            >
              已经买错成增肌粉 · <span style={{ color: GC.gold }}>三步止损方案</span>
            </div>

            <StaggeredMotion
              transition={{ y: [26, 0], opacity: [0, 1], frames: [192, 222], stagger: 12, easing: 'easeOutCubic' }}
              style={{
                position: 'absolute',
                left: 64,
                right: 64,
                top: 168,
                display: 'flex',
                gap: 18,
              }}
            >
              {[
                {
                  num: '01',
                  title: '尚未拆封',
                  desc: '直接申请退换货，换回标明 Whey Protein 的纯乳清蛋白。',
                  accent: GC.gold,
                },
                {
                  num: '02',
                  title: '正处减脂期',
                  desc: '果断转手或送给偏瘦的朋友，喝它只会直接击穿热量缺口。',
                  accent: GC.danger,
                },
                {
                  num: '03',
                  title: '已拆封想喝完',
                  desc: '用量直接砍半，只在大重量练后 30 分钟喝，或混纯乳清稀释；绝不睡前喝。',
                  accent: GC.gold,
                },
              ].map((c, i) => (
                <div
                  key={i}
                  style={{
                    flex: 1,
                    height: 252,
                    borderRadius: 14,
                    background: 'linear-gradient(160deg, #1A1713, #110F0C)',
                    border: `1.5px solid ${c.accent}88`,
                    padding: '20px 18px',
                    boxSizing: 'border-box',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                  }}
                >
                  <div>
                    <div style={{ fontFamily: F_EN, fontSize: 28, fontWeight: 900, color: c.accent, lineHeight: 1 }}>{c.num}</div>
                    <div style={{ fontFamily: F_CN, fontSize: 18, fontWeight: 900, color: GC.text, marginTop: 10 }}>{c.title}</div>
                  </div>
                  <div style={{ fontFamily: F_CN, fontSize: 13.5, color: GC.dim, lineHeight: 1.65 }}>{c.desc}</div>
                </div>
              ))}
            </StaggeredMotion>
          </div>
        )}

        {/* ===== 镜 6-3：2×2 结论矩阵（375..540） ===== */}
        {f >= 372 && f < 546 && (
          <div style={{ position: 'absolute', inset: 0, opacity: vis(f, 375, 542, 8, 8) }}>
            <div
              style={{
                position: 'absolute',
                left: 88,
                top: 126,
                width: 592,
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: 18,
              }}
            >
              {[
                { k: '本质', v: '大量淀粉兑少量蛋白', sub: '国标属“补充能量类”', c: GC.danger },
                { k: '升糖', v: '麦芽糊精 GI 95–105', sub: '喝着不甜，升糖快过白糖', c: GC.danger },
                { k: '账面', v: '看似半价，实则更贵', sub: '每百克纯蛋白贵近一倍', c: GC.gold },
                { k: '避坑', v: '认准 70%+ 与 Whey', sub: '翻看背面，首位拒选麦芽糊精', c: GC.gold },
              ].map((cell, i) => (
                <div
                  key={i}
                  style={{
                    borderRadius: 12,
                    background: 'linear-gradient(160deg, #191612, #110F0C)',
                    border: `1.5px solid ${cell.c}77`,
                    borderTop: `3.5px solid ${cell.c}`,
                    padding: '18px 20px',
                    boxSizing: 'border-box',
                    ...rise(f, 382 + i * 10),
                  }}
                >
                  <div style={{ fontFamily: F_CN, fontSize: 12.5, color: cell.c, letterSpacing: 2, fontWeight: 700 }}>{cell.k}</div>
                  <div style={{ fontFamily: F_CN, fontSize: 20, fontWeight: 900, color: GC.text, marginTop: 6 }}>{cell.v}</div>
                  <div style={{ fontFamily: F_CN, fontSize: 12.5, color: GC.dim, marginTop: 6 }}>{cell.sub}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ===== 镜 6-4：黑场高级居中金句收尾（540..690，参考 quote-cards-premium.tsx） ===== */}
        {f >= 538 && (
          <div style={{ position: 'absolute', inset: 0, opacity: vis(f, 540, 688, 12, 16) }}>
            {/* 顶部金色细线展开 */}
            <div
              style={{
                position: 'absolute',
                left: '50%',
                top: 196,
                width: 180 * prog(f, 546, 26),
                height: 1.5,
                transform: 'translateX(-50%)',
                background: `linear-gradient(90deg, transparent, ${GC.gold}, transparent)`,
              }}
            />

            <div
              style={{
                position: 'absolute',
                top: 222,
                width: '100%',
                textAlign: 'center',
                fontFamily: F_CN,
                fontWeight: 900,
                fontSize: 34,
                color: GC.text,
                lineHeight: 1.65,
                letterSpacing: 2,
                ...rise(f, 550),
              }}
            >
              <div>补剂没有魔法，</div>
              <div>
                <GainerRich text="先看 **配料表**，再掏 **钱包**。" scale={1.15} />
              </div>
            </div>

            {/* 底部金色细线展开 */}
            <div
              style={{
                position: 'absolute',
                left: '50%',
                top: 358,
                width: 180 * prog(f, 562, 26),
                height: 1.5,
                transform: 'translateX(-50%)',
                background: `linear-gradient(90deg, transparent, ${GC.gold}, transparent)`,
              }}
            />

            {/* 英文回扣眉标 */}
            <div
              style={{
                position: 'absolute',
                top: 386,
                width: '100%',
                textAlign: 'center',
                fontFamily: F_EN,
                fontSize: 12,
                letterSpacing: 3.6,
                color: GC.faint,
                opacity: vis(f, 582),
              }}
            >
              SAME LOOK, DIFFERENT FORMULA · ◎ VIBE 知识大赏
            </div>
          </div>
        )}
      </SilentCameraRig>

      {/* 固定外层锚点与单行字幕 */}
      <Anchor big="边界" small="谁该买？" inAt={0} outAt={180} />
      <Anchor big="止损" small="买错了？" inAt={180} outAt={375} />
      <Anchor big="2026" small="此刻·你" inAt={375} outAt={540} />

      <Subtitle text="增肌粉不是毒药，它只适合 !!吃不下饭的极瘦体质!!。" inAt={6} outAt={176} />
      <Subtitle text="已经拆封别硬灌：减量只在 **大训练后** 喝，绝不 !!睡前!! 喝。" inAt={184} outAt={372} size={23} />
      <Subtitle text="别被 **包装正面** 和 !!首页低价!! 骗了。" inAt={380} outAt={536} />
    </SceneFade>
  );
};
