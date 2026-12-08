import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Anchor, CameraRig, Cite, getBeat, Note, SceneFade, Subtitle } from '../components/Chrome';
import { Rich } from '../components/Rich';
import { C, F_CN, F_EN, F_SUB, glow } from '../theme';
import { prog, rise, vis } from '../anim';
import { CUTS, DUR } from '../data';

// 535 帧（Drop 1B 17.83s）内三段：
const T1 = 148; // 金句 → 火柴人 + 公式
const T2 = 340; // 公式上移 + 正餐/蛋白粉占比条

const Stick: React.FC<{ o: number }> = ({ o }) => (
  <div style={{ position: 'absolute', left: 0, right: 0, top: 108, opacity: o }}>
    <svg width={768} height={160} style={{ position: 'absolute' }}>
      <circle cx={384} cy={12} r={9.5} fill="#EFE8DA" />
      <g stroke="#EFE8DA" strokeWidth={1.8} fill="none">
        <line x1={384} y1={22} x2={384} y2={62} />
        <line x1={384} y1={30} x2={369} y2={55} />
        <line x1={384} y1={30} x2={399} y2={55} />
        <line x1={384} y1={62} x2={371} y2={108} />
        <line x1={384} y1={62} x2={397} y2={108} />
      </g>
    </svg>
    <div
      style={{
        position: 'absolute',
        left: 318,
        top: 110,
        width: 132,
        height: 26,
        border: `1.2px solid ${C.whey}`,
        borderRadius: 2,
        background: 'rgba(212,174,100,.14)',
        textAlign: 'center',
        lineHeight: '26px',
        fontFamily: F_EN,
        fontSize: 15,
        color: '#F2ECE0',
      }}
    >
      70 kg
    </div>
  </div>
);

export const S4Total: React.FC = () => {
  const f = useCurrentFrame();
  const { hit } = getBeat(CUTS.total + f);
  const formulaY = 294 - prog(f, T2, 20) * 144;
  const piece = (t: string, at: number, style: React.CSSProperties = {}) => (
    <span style={{ opacity: vis(f, at), ...style }}>{t}</span>
  );
  const barP = prog(f, T2 + 16, 28);
  return (
    <SceneFade dur={DUR.total} fi={6} fo={8}>
      <Anchor big="1.6 g" small="每公斤体重 / 每天" />
      <Cite en="Morton · BJSM 2018" zh="《蛋白质摄入 meta 分析》" />

      {/* 4-1 金句（Drop 1B 冲镜重击） */}
      {f < T1 + 10 && (
        <CameraRig
          absOffset={CUTS.total}
          dur={T1}
          zoomFrom={0.94}
          zoomTo={1.1}
          tiltX={[-2, 1.5]}
          punchIn={true}
          beatStrength={0.022}
        >
          <div
            style={{
              position: 'absolute',
              top: 154,
              width: '100%',
              textAlign: 'center',
              fontFamily: F_CN,
              fontWeight: 700,
              color: C.text,
              opacity: vis(f, 0, T1, 1, 10),
            }}
          >
            <div style={{ fontSize: 30, ...rise(f, 4, undefined, 8) }}>长期增肌看的</div>
            <div style={{ fontSize: 30, marginTop: 10, ...rise(f, 22, undefined, 8) }}>
              <Rich text="不是**单次**" />
            </div>
            <div
              style={{
                fontSize: 44,
                marginTop: 8,
                fontWeight: 900,
                ...rise(f, 40, undefined, 8),
                transform: `scale(${(1 + hit * 0.035).toFixed(3)})`,
              }}
            >
              <Rich text="而是**总量**" />
            </div>
          </div>
        </CameraRig>
      )}

      {/* 4-2 火柴人 + 公式 + 占比条（连贯推拉运镜） */}
      {f >= T1 - 4 && (
        <CameraRig
          absOffset={CUTS.total + T1}
          localStart={T1}
          dur={DUR.total - T1}
          zoomFrom={1.06}
          zoomTo={1.0}
          panX={[-10, 10]}
          tiltY={[-2, 2]}
          punchIn={true}
          beatStrength={0.018}
        >
          <Stick o={vis(f, T1, T2 + 8, 10, 12)} />
          <div
            style={{
              position: 'absolute',
              top: formulaY,
              width: '100%',
              textAlign: 'center',
              fontFamily: F_EN,
              fontSize: 35,
              opacity: vis(f, T1),
            }}
          >
            {piece('70 kg', T1 + 10, { color: C.gold, textShadow: glow(C.gold, 0.55, 10) })}
            {piece(' × ', T1 + 18, { color: C.dim, fontSize: 24 })}
            {piece('1.6 g/kg', T1 + 22, { color: C.gold, textShadow: glow(C.gold, 0.55, 10) })}
            {piece(' = ', T1 + 34, { color: C.dim, fontSize: 24 })}
            {piece('112 g', T1 + 40, { color: '#FFF8EA', textShadow: glow('#FFF8EA', 0.6, 12) })}
            <div style={{ fontFamily: F_CN, fontSize: 16, color: '#DDD5C6', marginTop: 4, opacity: vis(f, T1 + 44) }}>
              每天
            </div>
          </div>
          <div
            style={{
              position: 'absolute',
              top: 432,
              width: '100%',
              textAlign: 'center',
              fontFamily: F_SUB,
              fontSize: 13.5,
              color: C.dim,
              opacity: vis(f, T1 + 48, T2, 10, 10),
            }}
          >
            Morton RW et al., BJSM 2018 · 力量训练推荐量（上限约 2.2 g/kg）
          </div>

          {/* 112 g 拆分：正餐 vs 蛋白粉 */}
          <div style={{ position: 'absolute', left: 134, top: 294, width: 500, opacity: vis(f, T2 + 12) }}>
            <div style={{ display: 'flex', height: 32, border: '1.5px solid rgba(212,174,100,.45)' }}>
              <div
                style={{
                  width: `${80 * barP}%`,
                  background: 'linear-gradient(90deg, rgba(212,174,100,.62), rgba(212,174,100,.38))',
                }}
              />
              <div
                style={{
                  width: `${20 * prog(f, T2 + 44, 18)}%`,
                  background: C.yeast,
                  boxShadow: glow(C.green, 0.4 + hit * 0.3, 14),
                }}
              />
            </div>
            <div style={{ display: 'flex', marginTop: 10, fontFamily: F_CN, fontSize: 15.5, fontWeight: 700 }}>
              <div style={{ width: '78%', color: '#EAE2D4', opacity: vis(f, T2 + 34) }}>
                正餐 <span style={{ fontFamily: F_EN }}>≈ 90 g</span>
              </div>
              <div style={{ width: '22%', color: C.green, opacity: vis(f, T2 + 56), whiteSpace: 'nowrap', textAlign: 'right' }}>
                蛋白粉 <span style={{ fontFamily: F_EN }}>≈ 22 g</span>
              </div>
            </div>
          </div>
        </CameraRig>
      )}

      <Note text="示意 · 非实测数据" inAt={T2 + 12} />
      <Subtitle text="70 公斤的人，每天约 **112 克**蛋白质。" inAt={T1 + 46} outAt={T2} />
      <Subtitle text="蛋白粉只占**一两成**，差距被**正餐稀释**。" inAt={T2 + 60} />
    </SceneFade>
  );
};
