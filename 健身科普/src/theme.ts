// 全局视觉规范：对照参考视频（Vibe知识大赏）并强化小字可读性与对比度
// 设计基准画布 768×576，渲染时整体放大到 1440×1080
export const BASE_W = 768;
export const BASE_H = 576;
export const OUT_W = 1440;
export const OUT_H = 1080;
export const FPS = 30;

export const C = {
  bg: '#0D0C0A',
  text: '#F2ECE0', // 主体亮米白（微提亮）
  gold: '#F0BC56', // 高亮金
  whey: '#D4AE64', // 乳清（柱/线框）
  green: '#68DE94', // 高亮绿
  yeast: '#55B874', // 酵母（柱/线框）
  dim: '#C4BCAC', // 次要信息（较旧版大幅提亮，清晰可读）
  faint: '#A8A092', // 角标/水印（提亮，告别发暗看不清）
  anchor: '#E2BC72', // 左上锚点金（提亮）
  red: '#EB605C', // FAO 红线（更鲜明）
  seal: '#9E3429', // "算"印章
};

// 中文主字体：思源宋体（本机 NotoSerifSC-VF）
export const F_CN = "'Noto Serif SC', 'Source Han Serif SC', 'SimSun', serif";
// 字幕：英文/数字走等宽衬线（与参考片一致），中文回退到思源宋体
export const F_SUB = "'Courier New', 'Noto Serif SC', 'SimSun', monospace";
// 锚点/数字/英文：Georgia（旧式数字）
export const F_EN = "Georgia, 'Noto Serif SC', serif";

export const glow = (color: string, a = 0.55, r = 12) => {
  const hex = color.replace('#', '');
  const n = parseInt(hex, 16);
  const rgb = `${(n >> 16) & 255},${(n >> 8) & 255},${n & 255}`;
  return `0 0 ${r}px rgba(${rgb},${a})`;
};
