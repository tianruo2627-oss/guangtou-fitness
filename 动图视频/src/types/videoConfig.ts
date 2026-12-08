/**
 * 黑金 HUD 健身拉伸视频模板数据结构定义
 * 后续新主题只需新建/修改配置文件即可一键出片
 */

export interface IntroActionSummary {
  index: string;       // 例如 "01"
  name: string;        // 例如 "眼镜蛇拉伸"
  benefit: string;     // 例如 "伸展脊柱"
}

export interface IntroConfig {
  durationInSeconds: number;
  badgeText: string;            // 左上橙色标签，如 "EXTREME STRETCH"
  titleLine1: string;           // 主标题第1行，如 "鲁国最狠"
  titleLine2: string;           // 主标题第2行，如 "拉伸长高法"
  subtitleEnLine1: string;      // 英文副标题第1行
  subtitleEnLine2: string;      // 英文副标题第2行
  metaLine: string;             // 例如 "5 STRETCHES · 15-30 SEC EACH"
  bgGhostWordTop: string;       // 背景超大描边英文，如 "STRETCH"
  bgGhostWordBottom: string;    // 背景下方描边英文，如 "GROW TALLER"
  portraitAsset: string;        // public/ 下的相对路径，如 "assets/hero-portrait.png"
  /** 立绘类型：'image'（静图）或 'video'（纯黑底动态人物视频） */
  portraitType?: 'image' | 'video';
  /** 是否对半身立绘开启四周/底部羽化渐隐与黑金暖暗调色（适合从灰底视频裁切的角色立绘） */
  portraitVignetteFade?: boolean;
  /** 主标题字号微调（默认 108，字数较多时可设为 88~96 避免撞到右侧立绘） */
  titleFontSize?: number;
  actionList: IntroActionSummary[];
}

export interface MuscleMetric {
  label: string;                // 如 "背阔肌"
  startPercent: number;         // 起始感受百分比，如 2
  peakPercent: number;          // 动作到位时峰值百分比，如 90
  highlight?: boolean;          // 是否橙色高亮主肌群
}

export interface GlowSpot {
  /** 相对画布百分比坐标 (0-100) */
  x: number;
  y: number;
  radius: number;               // 发光半径 px
}

export interface MuscleMapDot {
  /** 相对 MuscleMap 小窗的百分比坐标 (0-100) */
  x: number;
  y: number;
}

export interface PostureCompareConfig {
  imageAsset: string;           // 相对于 public/，如 "assets/posture-issue-01-rounded-shoulders.jpg"
  targetText: string;           // 底部目标文案，如 "改善肩膀内扣"
  badgeEn?: string;             // 顶部英文小标，默认 "POSTURE FIX"
  subtitle?: string;            // 卡片副标题，默认 "体态矫正对比"
  beforeLabel?: string;         // 左侧小标签，默认 "改善前"
  afterLabel?: string;          // 右侧小标签，默认 "改善后"
}

export interface ActionSegmentConfig {
  id: string;
  actionNumber: string;         // 例如 "05"
  totalActions: string;         // 例如 "05"
  durationInSeconds: number;
  titleCn: string;              // 例如 "跪趴式拉伸"
  titleEn: string;              // 例如 "CHILD'S POSE STRETCH"
  benefitBadge: string;         // 例如 "拉开背肩"
  tipLine: string;              // 例如 "手臂前伸 · 臀坐回脚跟"
  keyCueText: string;           // 右下角弹出呼吸/发力口令，如 "胸口下沉 · 放松呼吸"
  keyCueStartSec: number;       // 口令弹出时间（秒）
  /**
   * 动作主体底片：支持 .mp4/.webm 视频，也支持 .png/.jpg 静图（自动附加呼吸缓动模拟）
   * 路径相对于 public/
   */
  mediaAsset: string;
  mediaType: 'video' | 'image' | 'demo-animation';
  /** 视频静音（如果自带环境杂音建议静音，用独立呼吸音效） */
  muteMedia?: boolean;
  /** 是否对视频底片四周做深黑径向羽化暗角（适合带实景/健身房背景的视频，让人物自然融入黑金 HUD） */
  videoVignetteMask?: boolean;
  /** 是否显示底部发光瑜伽垫（站立/跑跳类动作可关闭） */
  showYogaMat?: boolean;
  /** 视频缩放微调（默认 1） */
  mediaScale?: number;
  /** 视频横轴偏移 px（正值向右，负值向左） */
  mediaOffsetX?: number;
  /** 视频纵轴偏移 px（正值向下，方便让缩小后的人物稳稳坐实到瑜伽垫上） */
  mediaOffsetY?: number;
  /** 是否对冷灰底片施加黑金暖暗电影调色统一 */
  warmGrade?: boolean;
  /** 发光热力叠加整体透明度倍率（0~1，底片本身已有红光时建议调低如 0.35） */
  glowOpacityScale?: number;
  /** 右上角定位卡片副标题（默认 "拉伸定位"） */
  muscleMapSubtitle?: string;
  /** 右上角定位图模式：图片或 5 种专业黑金解剖线框图 */
  muscleMapMode?:
    | 'image'
    | 'lower-body-svg'
    | 'quads-svg'
    | 'upper-back-svg'
    | 'hip-flexor-svg'
    | 'core-front-svg';
  /** 右上角定位图纵轴裁切位置，如 "center 25%" 或 "center 75%" */
  muscleMapObjectPosition?: string;
  /** 右下角感受面板英文/中文标题（默认 "STRETCH FEEL" / "拉伸感受分布"） */
  feelPanelTitleEn?: string;
  feelPanelTitleCn?: string;
  /** 独立呼吸音效（相对于 public/），可选 */
  audioAsset?: string;
  /** 肌群发光热力与折线标注 */
  callout: {
    labelCn: string;            // 如 "上背"
    labelEn: string;            // 如 "LATISSIMUS DORSI"
    /** 标注框中心在画布中的百分比位置 */
    boxX: number;
    boxY: number;
    /** 折线终点（指向身体发力点）百分比位置 */
    targetX: number;
    targetY: number;
    /** 额外发光热力点（可放 1~3 个沿着发力肌群分布） */
    glowSpots: GlowSpot[];
    /** 发光开始与达到峰值的时间（秒） */
    glowStartSec: number;
    glowPeakSec: number;
  };
  /** 右上角肌肉定位小窗 */
  muscleMap: {
    imageAsset: string;         // 如 "assets/muscle-map-upper.png"
    targetText: string;         // 如 "目标：上背"
    dots: MuscleMapDot[];
  };
  /** 左上角体态对比小窗（可选，与右上角 MUSCLE MAP 左右对称） */
  postureCompare?: PostureCompareConfig;
  /** 原视频左上角自带字幕深黑羽化遮罩尺寸（可选，默认 36% x 24%） */
  topLeftMaskSize?: {
    width: string;
    height: string;
  };
  /** 右下角拉伸感受分布 */
  metrics: MuscleMetric[];
  /** 百分比从起始拉升到峰值的时间区间（秒） */
  metricRampStartSec: number;
  metricRampEndSec: number;
}

export interface FitnessVideoConfig {
  fps: number;
  width: number;
  height: number;
  sideRailTopText: string;      // 左侧竖排装饰文字，如 "GROW TALL"
  sideRailBottomText: string;   // 左侧竖排装饰文字，如 "STRETCH SMART"
  /** 抖音右侧头像/点赞/评论栏避让宽度 px（如 255；不设或 0 则沿用原标准居中布局） */
  douyinSafeRight?: number;
  intro: IntroConfig;
  actions: ActionSegmentConfig[];
}
