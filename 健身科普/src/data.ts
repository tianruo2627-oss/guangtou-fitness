// 数据与精确 BGM 段落切点（对齐《We Never / 若如初见》30fps 节拍分析）
export const AMINO = [
  { en: 'His', zh: '组氨酸', whey: 1.8, yeast: 2.3, fao: 1.5 },
  { en: 'Ile', zh: '异亮氨酸', whey: 6.2, yeast: 5.6, fao: 3.0 },
  { en: 'Leu', zh: '亮氨酸', whey: 10.5, yeast: 8.1, fao: 5.9 },
  { en: 'Lys', zh: '赖氨酸', whey: 9.0, yeast: 7.6, fao: 4.5 },
  { en: 'SAA', zh: '含硫', whey: 4.3, yeast: 3.6, fao: 2.2 },
  { en: 'AAA', zh: '芳香族', whey: 5.6, yeast: 7.3, fao: 3.8 },
  { en: 'Thr', zh: '苏氨酸', whey: 6.8, yeast: 5.3, fao: 2.3 },
  { en: 'Trp', zh: '色氨酸', whey: 1.8, yeast: 1.3, fao: 0.6 },
  { en: 'Val', zh: '缬氨酸', whey: 5.8, yeast: 5.7, fao: 3.9 },
];

export const LEU_THRESHOLD = 2.5; // g/餐，常用估算
export const WHEY_LEU = 10.5;
export const YEAST_LEU = 8.1;
export const WHEY_NEED = Math.round(LEU_THRESHOLD / (WHEY_LEU / 100)); // 24
export const YEAST_NEED = Math.round(LEU_THRESHOLD / (YEAST_LEU / 100)); // 31

// BGM 黄金段落帧号（30fps）
// 0: 前奏 | 283: Break1 | 514: Drop1A | 1025: Drop1B | 1560: Mid/Break2 | 2045: Drop2A | 2580: Drop2B | 3066: Outro | 3360: End
export const CUTS = {
  hook: 0,
  chapter: 283,
  amino: 514,
  total: 1025,
  label: 1560,
  verdict: 2045,
  end: 3360,
};

export const DUR = {
  hook: CUTS.chapter - CUTS.hook, // 283 (9.43s)
  chapter: CUTS.amino - CUTS.chapter, // 231 (7.70s)
  amino: CUTS.total - CUTS.amino, // 511 (17.03s)
  total: CUTS.label - CUTS.total, // 535 (17.83s)
  label: CUTS.verdict - CUTS.label, // 485 (16.17s)
  verdict: CUTS.end - CUTS.verdict, // 1315 (43.83s)
};

export const TOTAL = CUTS.end; // 3360 帧 = 112.0 秒
