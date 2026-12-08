import { interpolate, Easing } from 'remotion';

/** 区间显隐：inAt 淡入，outAt 淡出（outAt 为空则不淡出） */
export const vis = (frame: number, inAt: number, outAt?: number, fi = 10, fo = 8) => {
  const a = interpolate(frame, [inAt, inAt + fi], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  if (outAt === undefined) return a;
  const b = interpolate(frame, [outAt - fo, outAt], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  return Math.min(a, b);
};

/** 0→1 缓出进度 */
export const prog = (frame: number, start: number, dur: number) =>
  interpolate(frame, [start, start + dur], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

/** 淡入 + 上浮 8px */
export const rise = (frame: number, inAt: number, outAt?: number, fi = 12) => {
  const o = vis(frame, inAt, outAt, fi);
  const y = (1 - prog(frame, inAt, fi + 4)) * 8;
  return { opacity: o, transform: `translateY(${y}px)` };
};
