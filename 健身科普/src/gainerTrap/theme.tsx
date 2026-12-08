import React from 'react';
import { BASE_H, BASE_W, F_CN, F_EN, F_SUB, FPS, OUT_H, OUT_W, glow } from '../theme';

export { BASE_H, BASE_W, F_CN, F_EN, F_SUB, FPS, OUT_H, OUT_W, glow };

/** 本期专属黑金 + 警示赭红配色（避坑拆解主题） */
export const GC = {
  bg: '#0D0C0A',
  panel: '#151310',
  panelLight: '#1D1A15',
  text: '#F2ECE0',
  gold: '#F0BC56',
  goldDim: '#D4AE64',
  goldDeep: '#9E7835',
  danger: '#F07259', // 亮珊瑚红（字幕高亮 / 警示数字）
  dangerLine: '#D95B43', // 赭红（柱体 / 边框 / 麦芽糊精）
  dangerBg: 'rgba(217, 91, 67, 0.14)',
  goldBg: 'rgba(240, 188, 86, 0.11)',
  dim: '#C4BCAC',
  faint: '#A8A092',
  anchor: '#E2BC72',
  seal: '#9E3429',
  ok: '#68DE94',
};

/**
 * 富文本解析：
 * **亮金高亮**   !!珊瑚红警示高亮!!   ~~弱化灰~~
 */
export const GainerRich: React.FC<{ text: string; scale?: number }> = ({ text, scale = 1 }) => {
  const parts = text.split(/(\*\*.+?\*\*|!!.+?!!|~~.+?~~)/g).filter(Boolean);
  return (
    <>
      {parts.map((p, i) => {
        if (p.startsWith('**')) {
          return (
            <span key={i} style={{ color: GC.gold, textShadow: glow(GC.gold, 0.58, 12), fontSize: `${scale}em` }}>
              {p.slice(2, -2)}
            </span>
          );
        }
        if (p.startsWith('!!')) {
          return (
            <span key={i} style={{ color: GC.danger, textShadow: glow(GC.danger, 0.58, 12), fontSize: `${scale}em` }}>
              {p.slice(2, -2)}
            </span>
          );
        }
        if (p.startsWith('~~')) {
          return (
            <span key={i} style={{ color: GC.dim, fontSize: '0.85em', fontWeight: 500 }}>
              {p.slice(2, -2)}
            </span>
          );
        }
        return <span key={i}>{p}</span>;
      })}
    </>
  );
};
