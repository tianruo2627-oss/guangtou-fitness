import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { Anchor, CameraRig, getBeat, SceneFade, Subtitle } from '../components/Chrome';
import { C, F_CN, F_EN, glow } from '../theme';
import { prog, vis } from '../anim';
import { CUTS, DUR } from '../data';

// 485 帧（中段冷静回落 + Break 2 蓄力）：
// 0..125 整体登场 | 125..254 一看蛋白 | 254..370 二看复配(Break2 钢琴点) | 370..485 三看核酸
const S = [0, 125, 254, 370];

const Row: React.FC<{
  f: number;
  idx: number;
  label: string;
  children: React.ReactNode;
  tag?: React.ReactNode;
}> = ({ f, idx, label, children, tag }) => {
  const on = vis(f, S[idx + 1], idx < 2 ? S[idx + 2] : undefined, 8, 8);
  const anyActive = f >= S[1];
  const o = anyActive ? 0.48 + 0.52 * on : 1;
  return (
    <div
      style={{
        position: 'relative',
        height: 82,
        borderTop: '1px solid rgba(242,236,224,.3)',
        display: 'flex',
        alignItems: 'center',
        padding: '0 20px',
        opacity: o,
        background: `rgba(240,188,86,${0.1 * on})`,
        boxShadow: on > 0.01 ? `inset 0 0 0 1.5px rgba(240,188,86,${0.8 * on}), ${glow(C.gold, 0.28 * on, 16)}` : 'none',
      }}
    >
      <div style={{ width: 132, fontFamily: F_CN, fontSize: 15, fontWeight: 700, color: '#DDD5C6' }}>{label}</div>
      <div style={{ flex: 1, fontFamily: F_CN, fontSize: 16.5, color: C.text }}>{children}</div>
      {tag}
    </div>
  );
};

export const S5Label: React.FC = () => {
  const f = useCurrentFrame();
  const { hit } = getBeat(CUTS.label + f);
  const slide = prog(f, 4, 22);
  const meter = prog(f, S[1] + 10, 26);

  // 随高亮行逐行轻微下移聚焦，制造镜头扫读配料表的动感
  const focusY =
    interpolate(f, [S[1], S[1] + 14], [0, 10], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) +
    interpolate(f, [S[2], S[2] + 14], [0, -14], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) +
    interpolate(f, [S[3], S[3] + 14], [0, -18], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <SceneFade dur={DUR.label} fi={8} fo={8}>
      <Anchor big="LABEL" small="配料表" />

      <CameraRig
        absOffset={CUTS.label}
        dur={DUR.label}
        zoomFrom={0.97}
        zoomTo={1.08}
        tiltY={[-2.5, 2.5]}
        tiltX={[2, -1]}
        punchIn={true}
        beatStrength={0.014}
      >
        <div
          style={{
            position: 'absolute',
            left: 144,
            top: 98 + focusY,
            width: 480,
            border: '1.8px solid rgba(242,236,224,.65)',
            background: 'rgba(20,18,15,.72)',
            opacity: slide,
            transform: `translateY(${(1 - slide) * 28}px)`,
          }}
        >
          <div style={{ padding: '14px 20px 12px', borderBottom: '4px solid rgba(242,236,224,.6)' }}>
            <div style={{ fontFamily: F_CN, fontWeight: 900, fontSize: 22, color: C.text, letterSpacing: 2 }}>
              营养成分表 <span style={{ fontWeight: 400, fontSize: 14.5, color: C.dim }}>· 配料</span>
            </div>
            <div style={{ fontFamily: F_EN, fontSize: 12, color: C.dim, marginTop: 3, letterSpacing: 1.5 }}>
              NUTRITION FACTS · INGREDIENTS
            </div>
          </div>
          <Row f={f} idx={0} label="蛋白质 / 100 g">
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{ width: 155, height: 10, border: '1.2px solid rgba(240,188,86,.65)' }}>
                <div
                  style={{
                    width: `${78 * meter}%`,
                    height: '100%',
                    background: C.gold,
                    boxShadow: glow(C.gold, 0.55, 8),
                  }}
                />
              </div>
              <span style={{ fontFamily: F_EN, color: C.gold, fontSize: 18, fontWeight: 700 }}>?? g</span>
            </div>
          </Row>
          <Row f={f} idx={1} label="配料">
            <span style={{ fontWeight: 700 }}>酵母蛋白</span>
            <span style={{ color: C.dim }}>、大豆分离蛋白、麦芽糊精……</span>
          </Row>
          <Row
            f={f}
            idx={2}
            label="核酸 / 嘌呤"
            tag={
              <span
                style={{
                  fontFamily: F_CN,
                  fontSize: 13,
                  fontWeight: 700,
                  color: '#FFF2EC',
                  background: C.seal,
                  padding: '3px 8px',
                  borderRadius: 2,
                  boxShadow: glow(C.red, 0.45 + hit * 0.35, 10),
                }}
              >
                留意
              </span>
            }
          >
            <span style={{ color: '#EAE2D4' }}>查看检测报告</span>
          </Row>
        </div>
      </CameraRig>

      <Subtitle text="真正该算的账，在**配料表**里。" inAt={22} outAt={S[1]} />
      <Subtitle text="一看**蛋白含量**：一勺到底几克蛋白。" inAt={S[1] + 6} outAt={S[2]} />
      <Subtitle text="二看**是否复配**：别让“酵母”只是噱头。" inAt={S[2] + 6} outAt={S[3]} />
      <Subtitle text="三看**核酸**：酵母核酸偏高，尿酸高的人要留意。" inAt={S[3] + 6} />
    </SceneFade>
  );
};
