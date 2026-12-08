import React from 'react';
import { C, glow } from '../theme';

/**
 * 富文本：**金色高亮**  ++绿色高亮++  ~~弱化灰~~
 * 高亮词带外发光，与参考片一致
 */
export const Rich: React.FC<{ text: string; scale?: number }> = ({ text, scale = 1 }) => {
  const parts = text.split(/(\*\*.+?\*\*|\+\+.+?\+\+|~~.+?~~)/g).filter(Boolean);
  return (
    <>
      {parts.map((p, i) => {
        if (p.startsWith('**'))
          return (
            <span key={i} style={{ color: C.gold, textShadow: glow(C.gold), fontSize: `${scale}em` }}>
              {p.slice(2, -2)}
            </span>
          );
        if (p.startsWith('++'))
          return (
            <span key={i} style={{ color: C.green, textShadow: glow(C.green), fontSize: `${scale}em` }}>
              {p.slice(2, -2)}
            </span>
          );
        if (p.startsWith('~~'))
          return (
            <span key={i} style={{ color: C.dim, fontSize: '0.85em', fontWeight: 500 }}>
              {p.slice(2, -2)}
            </span>
          );
        return <span key={i}>{p}</span>;
      })}
    </>
  );
};
