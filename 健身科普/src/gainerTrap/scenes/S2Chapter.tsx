import React from 'react';
import { useCurrentFrame } from 'remotion';
import { prog, vis } from '../../anim';
import { SceneFade, SilentCameraRig, Subtitle } from '../Chrome';
import { DUR } from '../data';
import { F_CN, F_EN, GC } from '../theme';

/**
 * 段 2 · 章节卡：包装背后的陷阱（390–570 帧 = 6s）
 * 参考素材库：reactvideoeditor/chapter-title.tsx + 现有 S2Chapter 双轨反差曲线
 */
export const S2Chapter: React.FC = () => {
  const f = useCurrentFrame();
  const title = '包装背后的陷阱';
  const p = prog(f, 24, 52);

  // 正面标称（上扬：24g -> 50g） vs 真实蛋白占比（骤降：77% -> 15%）
  const hypePath = 'M 218 394 C 316 392, 412 366, 514 312';
  const realPath = 'M 218 394 C 316 396, 412 422, 514 446';
  const len = 340;

  return (
    <SceneFade dur={DUR.chapter} fi={8} fo={8}>
      <SilentCameraRig dur={DUR.chapter} zoomFrom={0.98} zoomTo={1.04} punchIn>
        {/* 英文眉标 */}
        <div
          style={{
            position: 'absolute',
            top: 158,
            width: '100%',
            textAlign: 'center',
            fontFamily: F_EN,
            fontSize: 12.5,
            letterSpacing: 3.8,
            color: '#C8B282',
            opacity: vis(f, 0, undefined, 12),
          }}
        >
          SAME LOOK, DIFFERENT FORMULA
        </div>

        {/* 逐字点亮金色主标题 */}
        <div
          style={{
            position: 'absolute',
            top: 186,
            width: '100%',
            textAlign: 'center',
            fontFamily: F_CN,
            fontWeight: 900,
            fontSize: 52,
            letterSpacing: 8,
          }}
        >
          {title.split('').map((ch, i) => (
            <span
              key={i}
              style={{
                background: 'linear-gradient(180deg, #FCE4A2 0%, #DFAB50 60%, #BD8A32 100%)',
                WebkitBackgroundClip: 'text',
                color: 'transparent',
                filter: 'drop-shadow(0 0 12px rgba(240,188,86,.52))',
                opacity: vis(f, 6 + i * 4, undefined, 9),
              }}
            >
              {ch}
            </span>
          ))}
        </div>

        {/* 居中细金装饰线 */}
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: 266,
            width: 240 * prog(f, 16, 30),
            height: 1.2,
            transform: 'translateX(-50%)',
            background: `linear-gradient(90deg, transparent, ${GC.gold}, transparent)`,
          }}
        />

        {/* 反差趋势双曲线 */}
        <svg width={768} height={576} style={{ position: 'absolute', inset: 0 }}>
          {/* 起点水平基准线 */}
          <line
            x1={206}
            y1={394}
            x2={528}
            y2={394}
            stroke="rgba(196,188,172,0.22)"
            strokeWidth={1}
            strokeDasharray="4 4"
            opacity={vis(f, 20)}
          />
          {/* 正面标称上扬金线 */}
          <path
            d={hypePath}
            fill="none"
            stroke={GC.gold}
            strokeWidth={2.4}
            strokeLinecap="round"
            strokeDasharray={len}
            strokeDashoffset={len * (1 - p)}
            style={{ filter: 'drop-shadow(0 0 7px rgba(240,188,86,.85))' }}
          />
          {/* 真实蛋白比例塌陷红线 */}
          <path
            d={realPath}
            fill="none"
            stroke={GC.danger}
            strokeWidth={2.4}
            strokeLinecap="round"
            strokeDasharray={len}
            strokeDashoffset={len * (1 - p)}
            style={{ filter: 'drop-shadow(0 0 7px rgba(240,114,89,.85))' }}
          />
          {p > 0.92 && (
            <>
              <circle cx={514} cy={312} r={4} fill="#FFF5D6" />
              <circle cx={514} cy={446} r={4} fill="#FFD6CC" />
            </>
          )}
        </svg>

        {/* 曲线末端标注 */}
        <div
          style={{
            position: 'absolute',
            left: 528,
            top: 300,
            fontFamily: F_CN,
            fontSize: 13.5,
            fontWeight: 700,
            color: GC.gold,
            opacity: vis(f, 68),
          }}
        >
          正面标称（50 g）
        </div>
        <div
          style={{
            position: 'absolute',
            left: 528,
            top: 435,
            fontFamily: F_CN,
            fontSize: 13.5,
            fontWeight: 700,
            color: GC.danger,
            opacity: vis(f, 68),
          }}
        >
          真实蛋白比（15%）
        </div>
      </SilentCameraRig>

      <Subtitle text="标得更高、卖得更便宜，差在哪？我们算清 **三笔账**。" inAt={26} outAt={174} />
    </SceneFade>
  );
};
