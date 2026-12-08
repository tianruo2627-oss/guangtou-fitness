/**
 * 《增肌粉购买陷阱》数据与时间轴（30fps，纯字幕静音版）
 * 总时长：3060 帧 = 102.0 秒
 */

export const CUTS = {
  hook: 0, // 0:00 (13s = 390f)
  chapter: 390, // 0:13 (6s = 180f)
  formula: 570, // 0:19 (20s = 600f)
  costGi: 1170, // 0:39 (22s = 660f)
  checklist: 1830, // 1:01 (18s = 540f)
  verdict: 2370, // 1:19 (23s = 690f)
  end: 3060, // 1:42
};

export const DUR = {
  hook: CUTS.chapter - CUTS.hook, // 390
  chapter: CUTS.formula - CUTS.chapter, // 180
  formula: CUTS.costGi - CUTS.formula, // 600
  costGi: CUTS.checklist - CUTS.costGi, // 660
  checklist: CUTS.verdict - CUTS.checklist, // 540
  verdict: CUTS.end - CUTS.verdict, // 690
};

export const TOTAL = CUTS.end; // 3060 帧 = 102.0 秒

/** 已核实的代表品牌实测对比（ON 官方营养成分表） */
export const SERVING_COMPARE = {
  whey: {
    name: '纯乳清蛋白',
    en: 'WHEY PROTEIN',
    servingG: 31,
    proteinG: 24,
    proteinPct: 77,
    carbG: 3,
    carbPct: 10,
    kcal: 120,
  },
  gainer: {
    name: '典型增肌粉',
    en: 'MASS GAINER',
    servingG: 334,
    proteinG: 50,
    proteinPct: 15,
    carbG: 252,
    carbPct: 75,
    kcal: 1250,
  },
};

/** 升糖指数 GI 曲线数据点（Atkinson et al., 2021 / Sydney GI Database） */
export const GI_CURVES = {
  // 横轴 0..6 代表饮用后 0..90 分钟血糖响应趋势（以 GI 峰值为锚点示意）
  maltodextrin: [0, 38, 86, 105, 94, 62, 34], // GI 95-105
  glucose: [0, 35, 80, 100, 88, 58, 30], // GI 100 基准
  sucrose: [0, 22, 52, 65, 58, 44, 26], // 白砂糖 GI 65
};

/** 5 磅（2270g）市场行情示意算例 */
export const COST_DATA = {
  whey: {
    totalPrice: 400,
    proteinPct: 75,
    pureProteinG: 1703,
    per100gCost: 23.5,
  },
  gainer: {
    totalPrice: 200,
    proteinPct: 20,
    pureProteinG: 454,
    per100gCost: 44.1,
  },
  maltoWholesaleMin: 2,
  maltoWholesaleMax: 3,
};
