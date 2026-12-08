import React from 'react';
import { useCurrentFrame } from 'remotion';
import { CameraRig, SceneFade } from '../components/Chrome';
import { C, F_CN, F_EN, F_SUB } from '../theme';
import { prog, rise, vis } from '../anim';
import { CUTS } from '../data';

/** 章节卡：平替的真相（小字全面放大提亮，片尾回扣复用） */
export const ChapterCard: React.FC<{ caption?: string; start?: number }> = ({ caption, start = 0 }) => {
  const f = useCurrentFrame() - start;
  const title = '平替的真相';
  const p = prog(f, 22, 48); // 曲线绘制进度
  const hype = 'M 255 438 C 350 436, 425 416, 505 352';
  const real = 'M 255 438 C 350 436, 425 430, 505 416';
  const len = 280;
  return (
    <>
      <div
        style={{
          position: 'absolute',
          top: 194,
          width: '100%',
          textAlign: 'center',
          fontFamily: F_EN,
          fontSize: 13,
          letterSpacing: 3.8,
          color: '#C8B282',
          opacity: vis(f, 0, undefined, 12),
        }}
      >
        THE TRUTH OF “ALTERNATIVE”
      </div>
      <div
        style={{
          position: 'absolute',
          top: 222,
          width: '100%',
          textAlign: 'center',
          fontFamily: F_CN,
          fontWeight: 900,
          fontSize: 54,
          letterSpacing: 9,
        }}
      >
        {title.split('').map((ch, i) => (
          <span
            key={i}
            style={{
              background: 'linear-gradient(180deg, #FCE4A2 0%, #DFAB50 60%, #BD8A32 100%)',
              WebkitBackgroundClip: 'text',
              color: 'transparent',
              filter: 'drop-shadow(0 0 12px rgba(240,188,86,.5))',
              opacity: vis(f, 6 + i * 5, undefined, 9),
            }}
          >
            {ch}
          </span>
        ))}
      </div>
      <svg width={768} height={576} style={{ position: 'absolute', inset: 0 }}>
        <path
          d={real}
          fill="none"
          stroke="#B5A178"
          strokeWidth={1.4}
          strokeDasharray="4 4"
          opacity={0.85 * Math.min(1, p * 1.2)}
        />
        <path
          d={hype}
          fill="none"
          stroke={C.gold}
          strokeWidth={2}
          strokeDasharray={len}
          strokeDashoffset={len * (1 - p)}
          style={{ filter: 'drop-shadow(0 0 6px rgba(240,188,86,.85))' }}
        />
        {p > 0.94 && <circle cx={505} cy={352} r={3.2} fill="#FFF5D6" />}
      </svg>
      <div
        style={{
          position: 'absolute',
          left: 515,
          top: 342,
          fontFamily: F_CN,
          fontSize: 14,
          fontWeight: 700,
          color: '#F0DCAC',
          opacity: vis(f, 62),
        }}
      >
        宣传
      </div>
      <div
        style={{
          position: 'absolute',
          left: 515,
          top: 406,
          fontFamily: F_CN,
          fontSize: 14,
          color: '#D2C9B8',
          opacity: vis(f, 62),
        }}
      >
        实际
      </div>
      {caption && (
        <div
          style={{
            position: 'absolute',
            top: 468,
            width: '100%',
            textAlign: 'center',
            fontFamily: F_SUB,
            fontWeight: 700,
            fontSize: 21,
            color: '#E5DDD0',
            ...rise(f, 74),
          }}
        >
          {caption}
        </div>
      )}
    </>
  );
};

export const S2Chapter: React.FC<{ dur: number }> = ({ dur }) => (
  <SceneFade dur={dur} fi={10} fo={10}>
    {/* 柔和 Break 段：缓慢推镜蓄力，准备迎接 Drop 1 */}
    <CameraRig
      absOffset={CUTS.chapter}
      dur={dur}
      zoomFrom={0.95}
      zoomTo={1.09}
      tiltX={[2, -1]}
      punchIn={false}
      beatStrength={0.01}
    >
      <ChapterCard caption="判断平替，只看三笔账。" />
    </CameraRig>
  </SceneFade>
);
