import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Anchor, CameraRig, Cite, getBeat, Note, SceneFade, Subtitle } from '../components/Chrome';
import { C, F_CN, F_EN, glow } from '../theme';
import { prog, rise, vis } from '../anim';
import { AMINO, CUTS, DUR, LEU_THRESHOLD, WHEY_LEU, WHEY_NEED, YEAST_LEU, YEAST_NEED } from '../data';

// 511 帧（Drop 1A 17.03s）内三分段：
const T1 = 175; // 3-1 9柱图 → 3-2 亮氨酸放大
const T2 = 340; // 3-2 → 3-3 剂量换算

const Legend: React.FC<{ o: number }> = ({ o }) => (
  <div
    style={{
      position: 'absolute',
      top: 96,
      width: '100%',
      display: 'flex',
      justifyContent: 'center',
      gap: 28,
      fontFamily: F_CN,
      fontSize: 14.5,
      color: C.text,
      opacity: o,
    }}
  >
    {[
      [C.whey, '乳清蛋白'],
      [C.yeast, '酵母蛋白'],
    ].map(([c, t]) => (
      <span key={t} style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
        <span style={{ width: 16, height: 11, background: c }} />
        {t}
      </span>
    ))}
    <span style={{ display: 'flex', alignItems: 'center', gap: 7, color: C.red, fontWeight: 700 }}>
      <span style={{ width: 16, height: 2.5, background: C.red }} />
      FAO 最低需求
    </span>
  </div>
);

/** 3-1：9 组必需氨基酸柱状图（带横移扫视运镜） */
const AllBars: React.FC<{ f: number; hit: number }> = ({ f, hit }) => {
  const x0 = 40;
  const gw = (768 - 80) / 9;
  const base = 426;
  const k = 26;
  const bw = 26;
  return (
    <CameraRig
      absOffset={CUTS.amino}
      dur={T1}
      zoomFrom={1.06}
      zoomTo={1.0}
      panX={[18, -14]}
      tiltY={[-3, 2]}
      punchIn={true}
      beatStrength={0.018}
    >
      <div style={{ opacity: vis(f, 0, T1, 6, 10) }}>
        <Legend o={vis(f, 4)} />
        {AMINO.map((a, i) => {
          const p = prog(f, 8 + i * 4, 20);
          const cx = x0 + gw * i + gw / 2;
          const pulse = a.en === 'Leu' ? 1 + hit * 0.04 : 1;
          return (
            <React.Fragment key={a.en}>
              <div
                style={{
                  position: 'absolute',
                  left: cx - bw,
                  top: base - a.whey * k * p * pulse,
                  width: bw,
                  height: a.whey * k * p * pulse,
                  background: C.whey,
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  left: cx,
                  top: base - a.yeast * k * p * pulse,
                  width: bw,
                  height: a.yeast * k * p * pulse,
                  background: C.yeast,
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  left: cx - bw - 3,
                  top: base - a.fao * k,
                  width: bw * 2 + 6,
                  borderTop: `1.8px dashed ${C.red}`,
                  opacity: vis(f, 52 + i * 2),
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  left: cx - 40,
                  width: 80,
                  top: base + 8,
                  textAlign: 'center',
                  opacity: vis(f, 8 + i * 4),
                }}
              >
                <div style={{ fontFamily: F_EN, fontSize: 14, color: '#EAE2D4', fontWeight: 700 }}>{a.en}</div>
                <div style={{ fontFamily: F_CN, fontSize: 12, color: C.dim, marginTop: 2 }}>{a.zh}</div>
              </div>
            </React.Fragment>
          );
        })}
      </div>
    </CameraRig>
  );
};

/** 3-2：亮氨酸单独放大（推镜特写） */
const LeuBars: React.FC<{ f: number; hit: number }> = ({ f, hit }) => {
  const base = 424;
  const k = 26.5;
  const p = prog(f, T1 + 4, 20);
  const bars = [
    { v: WHEY_LEU, c: C.whey, label: '乳清', tc: C.gold, x: 258 },
    { v: YEAST_LEU, c: C.yeast, label: '酵母', tc: C.green, x: 392 },
  ];
  return (
    <CameraRig
      absOffset={CUTS.amino + T1}
      localStart={T1}
      dur={T2 - T1}
      zoomFrom={0.94}
      zoomTo={1.07}
      tiltY={[3, -2]}
      punchIn={true}
      beatStrength={0.02}
    >
      <div style={{ opacity: vis(f, T1, T2, 10, 10) }}>
        {bars.map((b) => (
          <React.Fragment key={b.label}>
            <div
              style={{
                position: 'absolute',
                left: b.x,
                top: base - b.v * k * p,
                width: 116,
                height: b.v * k * p,
                background: b.c,
                boxShadow: glow(b.c, 0.22 + hit * 0.25, 18),
              }}
            />
            <div
              style={{
                position: 'absolute',
                left: b.x - 22,
                width: 160,
                top: base - b.v * k - 36,
                textAlign: 'center',
                fontFamily: F_CN,
                fontWeight: 700,
                fontSize: 20,
                color: b.tc,
                textShadow: glow(b.tc, 0.55, 10),
                opacity: vis(f, T1 + 22),
              }}
            >
              {b.label} <span style={{ fontFamily: F_EN, fontWeight: 400 }}>{b.v}%</span>
            </div>
          </React.Fragment>
        ))}
        <div
          style={{
            position: 'absolute',
            left: 230,
            width: 304,
            top: base - 5.9 * k,
            borderTop: `2px dashed ${C.red}`,
            opacity: vis(f, T1 + 26),
          }}
        />
        <div
          style={{
            position: 'absolute',
            left: 544,
            top: base - 5.9 * k - 14,
            fontFamily: F_CN,
            fontWeight: 700,
            fontSize: 13.5,
            color: C.red,
            lineHeight: 1.35,
            opacity: vis(f, T1 + 26),
          }}
        >
          FAO 需求
          <br />≥ 5.9%
        </div>
        <div
          style={{
            position: 'absolute',
            top: base + 12,
            width: '100%',
            textAlign: 'center',
            fontFamily: F_EN,
            fontSize: 16,
            color: '#EAE2D4',
            opacity: vis(f, T1 + 8),
          }}
        >
          Leu <span style={{ color: C.dim }}>·</span> <span style={{ fontFamily: F_CN }}>亮氨酸</span>
        </div>
      </div>
    </CameraRig>
  );
};

/** 3-3：剂量换算（拉镜展示 + 强拍脉冲） */
const Dose: React.FC<{ f: number; hit: number }> = ({ f, hit }) => {
  const row = (y: number, pct: number, need: number, color: string, at: number, name: string) => (
    <div
      style={{
        position: 'absolute',
        top: y,
        width: '100%',
        textAlign: 'center',
        fontFamily: F_EN,
        fontSize: 34,
        color: C.text,
        ...rise(f, at, undefined, 10),
      }}
    >
      <span style={{ fontFamily: F_CN, fontSize: 18, fontWeight: 700, color, marginRight: 16 }}>{name}</span>
      <span style={{ color: '#EAE2D4' }}>{LEU_THRESHOLD} g</span>
      <span style={{ color: C.dim, fontSize: 24, margin: '0 10px' }}>÷</span>
      <span style={{ color }}>{pct}%</span>
      <span style={{ color: C.dim, fontSize: 24, margin: '0 10px' }}>≈</span>
      <span style={{ color, textShadow: glow(color, 0.65, 12) }}>{need} g</span>
    </div>
  );
  return (
    <CameraRig
      absOffset={CUTS.amino + T2}
      localStart={T2}
      dur={DUR.amino - T2}
      zoomFrom={1.08}
      zoomTo={0.98}
      panY={[-8, 6]}
      punchIn={true}
      beatStrength={0.022}
    >
      <div style={{ opacity: vis(f, T2, DUR.amino, 10, 8) }}>
        <div
          style={{
            position: 'absolute',
            top: 140,
            width: '100%',
            textAlign: 'center',
            fontFamily: F_CN,
            fontSize: 16,
            color: '#DDD5C6',
            letterSpacing: 1,
            opacity: vis(f, T2 + 4),
          }}
        >
          一餐吃够 {LEU_THRESHOLD} g 亮氨酸，需要多少蛋白？
        </div>
        {row(194, WHEY_LEU, WHEY_NEED, C.gold, T2 + 14, '乳清')}
        {row(258, YEAST_LEU, YEAST_NEED, C.green, T2 + 34, '酵母')}
        <div
          style={{
            position: 'absolute',
            left: 294,
            top: 342,
            width: 180,
            padding: '10px 0',
            textAlign: 'center',
            border: `1.5px solid ${C.yeast}`,
            background: 'rgba(85,184,116,.1)',
            boxShadow: glow(C.green, 0.3 + hit * 0.35, 16),
            ...rise(f, T2 + 56, undefined, 10),
            transform: `scale(${(1 + hit * 0.04).toFixed(3)})`,
          }}
        >
          <div style={{ fontFamily: F_EN, fontSize: 30, color: C.green, textShadow: glow(C.green, 0.65, 10) }}>
            ≈ +30%
          </div>
          <div style={{ fontFamily: F_CN, fontSize: 13.5, color: '#DDD5C6', marginTop: 4 }}>酵母蛋白用量</div>
        </div>
      </div>
    </CameraRig>
  );
};

export const S3Amino: React.FC = () => {
  const f = useCurrentFrame();
  const { hit } = getBeat(CUTS.amino + f);
  return (
    <SceneFade dur={DUR.amino} fi={6} fo={8}>
      <Anchor big="EAA" small="必需氨基酸对比" inAt={0} outAt={T1} />
      <Anchor big="Leu" small="亮氨酸" inAt={T1} outAt={T2} />
      <Anchor big="2.5 g" small="每餐亮氨酸 · 常用估算" inAt={T2} />
      <Cite en="Amino acid profile · 示意参考" zh="《氨基酸组成对比》" inAt={0} outAt={T2} />
      <Cite en="Leucine threshold" zh="《亮氨酸阈值 · 常用估算》" inAt={T2} />

      {f < T1 + 8 && <AllBars f={f} hit={hit} />}
      {f >= T1 - 4 && f < T2 + 8 && <LeuBars f={f} hit={hit} />}
      {f >= T2 - 4 && <Dose f={f} hit={hit} />}

      <Note text="示意图 · 除亮氨酸外为示意数据" inAt={0} outAt={T1} />
      <Subtitle text="9 种必需氨基酸，两者**都达标**。" inAt={62} outAt={T1} />
      <Subtitle text="差距在**亮氨酸**：酵母**少了约两成**。" inAt={T1 + 30} outAt={T2} />
      <Subtitle text="想吃到同样的亮氨酸，酵母要**多喝约三成**。" inAt={T2 + 62} />
    </SceneFade>
  );
};
