import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Anchor, CameraRig, getBeat, SceneFade, Subtitle } from '../components/Chrome';
import { Rich } from '../components/Rich';
import { C, F_CN, F_SUB, glow } from '../theme';
import { rise, vis } from '../anim';
import { CUTS, DUR } from '../data';
import { ChapterCard } from './S2Chapter';

// 1315 帧（Drop 2A → Drop 2B → Outro）：
// 0..265: 三绿卡(Drop2A前) | 265..535: 金卡压阵(Drop2A后) | 535..725: 金句重击(Drop2B 2580)
// 725..1021: 2×2 结论卡 | 1021..1315: Outro 回扣章节卡(3066)
const T1 = 265;
const T2 = 535; // 2045 + 535 = 2580 (Drop 2B 强爆发点！)
const T3 = 725;
const T4 = 1021; // 2045 + 1021 = 3066 (Outro 温柔尾声点！)

const GreenCard: React.FC<{ x: number; head: string; val: string; foot: string; at: number; dim: number; hit: number }> = ({
  x,
  head,
  val,
  foot,
  at,
  dim,
  hit,
}) => {
  const f = useCurrentFrame();
  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: 112,
        width: 204,
        height: 176,
        border: '1.4px solid rgba(104,222,148,.65)',
        borderRadius: 4,
        background: 'rgba(85,184,116,.08)',
        boxShadow: glow(C.green, 0.18 + hit * 0.2 * dim, 16),
        textAlign: 'center',
        ...rise(f, at, undefined, 10),
        opacity: vis(f, at, undefined, 10) * dim,
      }}
    >
      <div style={{ fontFamily: F_CN, fontSize: 16, fontWeight: 700, color: '#E2DACB', marginTop: 24 }}>{head}</div>
      <div
        style={{
          fontFamily: F_SUB,
          fontWeight: 700,
          fontSize: 30,
          color: C.green,
          textShadow: glow(C.green, 0.65, 12),
          marginTop: 18,
        }}
      >
        {val}
      </div>
      <div style={{ fontFamily: F_CN, fontSize: 13.5, color: C.dim, marginTop: 18 }}>{foot}</div>
    </div>
  );
};

const GoldCell: React.FC<{ x: number; y: number; head: string; val: string; at: number; hit: number }> = ({
  x,
  y,
  head,
  val,
  at,
  hit,
}) => {
  const f = useCurrentFrame();
  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        width: 294,
        height: 108,
        border: '1.4px solid rgba(212,174,100,.58)',
        borderRadius: 4,
        background: 'rgba(212,174,100,.07)',
        boxShadow: glow(C.gold, 0.12 + hit * 0.18, 12),
        textAlign: 'center',
        ...rise(f, at, undefined, 9),
      }}
    >
      <div style={{ fontFamily: F_CN, fontSize: 15.5, fontWeight: 700, color: '#E2DACB', marginTop: 18 }}>{head}</div>
      <div
        style={{
          fontFamily: F_SUB,
          fontWeight: 700,
          fontSize: 26,
          color: C.gold,
          textShadow: glow(C.gold, 0.6, 10),
          marginTop: 10,
        }}
      >
        {val}
      </div>
    </div>
  );
};

export const S6Verdict: React.FC = () => {
  const f = useCurrentFrame();
  const { hit } = getBeat(CUTS.verdict + f);
  const cardsDim = 1 - 0.52 * vis(f, T1 + 8);
  return (
    <SceneFade dur={DUR.verdict} fi={6} fo={24}>
      <Anchor big="2026" small="此刻 · 你" outAt={T4} />

      {/* 6-1 / 6-2 卡片（Drop 2A 冲镜 + 缓推） */}
      {f < T2 + 10 && (
        <CameraRig
          absOffset={CUTS.verdict}
          dur={T2}
          zoomFrom={0.96}
          zoomTo={1.06}
          tiltY={[-2.5, 2.5]}
          punchIn={true}
          beatStrength={0.02}
        >
          <div style={{ opacity: vis(f, 0, T2, 1, 10) }}>
            <GreenCard x={52} head="乳糖不耐" val="更友好" foot="不含乳糖" at={8} dim={cardsDim} hit={hit} />
            <GreenCard x={282} head="素食人群" val="可选择" foot="非动物来源" at={22} dim={cardsDim} hit={hit} />
            <GreenCard x={512} head="风味体验" val="新选择" foot="换个口味尝试" at={36} dim={cardsDim} hit={hit} />
            <div
              style={{
                position: 'absolute',
                left: 184,
                top: 314,
                width: 400,
                height: 104,
                border: '1.6px solid rgba(240,188,86,.82)',
                borderRadius: 4,
                background: 'rgba(240,188,86,.1)',
                boxShadow: glow(C.gold, 0.35 + hit * 0.3, 20),
                textAlign: 'center',
                ...rise(f, T1 + 8, undefined, 10),
              }}
            >
              <div style={{ fontFamily: F_CN, fontSize: 15.5, color: '#E5DDD0', marginTop: 18 }}>
                追求单次刺激最大化
              </div>
              <div
                style={{
                  fontFamily: F_CN,
                  fontWeight: 900,
                  fontSize: 30,
                  color: C.gold,
                  textShadow: glow(C.gold, 0.65, 14),
                  marginTop: 8,
                }}
              >
                乳清仍是标杆
              </div>
            </div>
          </div>
        </CameraRig>
      )}
      <Subtitle text="乳糖不耐、吃素、想换口味——它是++好选择++。" inAt={44} outAt={T1} />
      <Subtitle text="追求单次效果最大化，**乳清仍是标杆**。" inAt={T1 + 16} outAt={T2} />

      {/* 6-3 居中金句（Drop 2B 爆发点冲镜！） */}
      {f >= T2 - 4 && f < T3 + 10 && (
        <CameraRig
          absOffset={CUTS.verdict + T2}
          localStart={T2}
          dur={T3 - T2}
          zoomFrom={0.94}
          zoomTo={1.1}
          tiltX={[2, -2]}
          punchIn={true}
          beatStrength={0.024}
        >
          <div
            style={{
              position: 'absolute',
              top: 196,
              width: '100%',
              textAlign: 'center',
              fontFamily: F_CN,
              fontWeight: 700,
              color: C.text,
              opacity: vis(f, T2, T3, 4, 10),
            }}
          >
            <div style={{ fontSize: 36, ...rise(f, T2 + 6, undefined, 8) }}>平替不是替代品，</div>
            <div style={{ fontSize: 36, marginTop: 18, ...rise(f, T2 + 30, undefined, 8) }}>
              是<Rich text="**多一个选项**" scale={1.22} />。
            </div>
          </div>
        </CameraRig>
      )}

      {/* 6-4 2×2 结论卡（高潮收束缓拉） */}
      {f >= T3 - 4 && f < T4 + 12 && (
        <CameraRig
          absOffset={CUTS.verdict + T3}
          localStart={T3}
          dur={T4 - T3}
          zoomFrom={1.06}
          zoomTo={0.99}
          tiltY={[2, -2]}
          punchIn={true}
          beatStrength={0.018}
        >
          <div style={{ opacity: vis(f, T3, T4, 6, 12) }}>
            <GoldCell x={78} y={104} head="氨基酸谱" val="两者都达标" at={T3 + 6} hit={hit} />
            <GoldCell x={396} y={104} head="亮氨酸" val="乳清略高" at={T3 + 16} hit={hit} />
            <GoldCell x={78} y={230} head="决定效果" val="每日总摄入量" at={T3 + 26} hit={hit} />
            <GoldCell x={396} y={230} head="购买关键" val="看配料表" at={T3 + 36} hit={hit} />
            <div
              style={{
                position: 'absolute',
                top: 382,
                width: '100%',
                textAlign: 'center',
                fontFamily: F_SUB,
                fontWeight: 700,
                fontSize: 28,
                color: C.text,
                ...rise(f, T3 + 52, undefined, 10),
              }}
            >
              <Rich text="~~结论：~~别为**概念**买单，为**配料表**买单。" />
            </div>
          </div>
        </CameraRig>
      )}

      {/* 6-5 回扣章节卡（Outro 温柔缓拉收尾） */}
      {f >= T4 - 4 && (
        <CameraRig
          absOffset={CUTS.verdict + T4}
          localStart={T4}
          dur={DUR.verdict - T4}
          zoomFrom={1.06}
          zoomTo={0.96}
          punchIn={false}
          beatStrength={0.008}
        >
          <div style={{ position: 'absolute', inset: 0, opacity: vis(f, T4, undefined, 14) }}>
            <ChapterCard start={T4} caption="别为概念买单，为配料表买单。" />
          </div>
        </CameraRig>
      )}
    </SceneFade>
  );
};
