import React from 'react';
import {
  AbsoluteFill,
  Easing,
  Img,
  OffthreadVideo,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { BackgroundHUD } from '../components/BackgroundHUD';
import { FitnessVideoConfig } from '../types/videoConfig';

export type IntroSceneProps = {
  config: FitnessVideoConfig;
};

export const IntroScene: React.FC<IntroSceneProps> = ({ config }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { intro } = config;
  const timeSec = frame / fps;

  // 抖音右侧头像/点赞/评论栏避让布局（仅当 config.douyinSafeRight > 0 时启用）
  const safeRight = config.douyinSafeRight ?? 0;
  const isDouyinSafe = safeRight > 0;
  const leftEdge = isDouyinSafe ? 76 : 118;
  const ringRight = isDouyinSafe ? 120 + Math.round(safeRight * 0.56) : 120;
  const portraitRightBase = intro.portraitVignetteFade ? 140 : 190;
  const portraitRight = isDouyinSafe ? portraitRightBase + Math.round(safeRight * 0.52) : portraitRightBase;
  const titleStartX = isDouyinSafe ? 960 - Math.round(safeRight * 0.42) : 960;

  // 阶段 1 (0 ~ 0.9s): 大标题居中出现
  const titlePop = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 120 },
  });

  // 阶段 2 (0.85s ~ 1.55s): 标题左移并缩放到左上角
  const shiftProgress = interpolate(frame, [Math.round(0.85 * fps), Math.round(1.55 * fps)], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });

  const titleX = interpolate(shiftProgress, [0, 1], [titleStartX, leftEdge]);
  const titleY = interpolate(shiftProgress, [0, 1], [500, 265]);
  const titleScale = interpolate(shiftProgress, [0, 1], [1.28, 0.78]);
  const titleOriginX = interpolate(shiftProgress, [0, 1], [50, 0]);

  // 阶段 3 (0.95s ~ 1.8s): 素描肌肉男立绘与几何星芒入场
  const portraitEnter = interpolate(frame, [Math.round(0.95 * fps), Math.round(1.75 * fps)], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  // 阶段 4 (1.55s+): 橙色徽章 & 英文副标题出现
  const metaEnter = interpolate(frame, [Math.round(1.55 * fps), Math.round(2.1 * fps)], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  // 右侧圆环缓慢旋转
  const ringRotate = frame * 0.25;
  const starPulse = 0.8 + Math.sin(timeSec * 4) * 0.2;

  return (
    <AbsoluteFill>
      <BackgroundHUD
        sideRailTopText={config.sideRailTopText}
        sideRailBottomText={config.sideRailBottomText}
        showLensFlare
        showEcgWave
        showTopMeter
        ghostWordTop={intro.bgGhostWordTop}
        ghostWordBottom={intro.bgGhostWordBottom}
        ghostOpacity={0.1}
      />

      {/* 右侧几何圆环 + 十字准星 + 高亮星芒 */}
      <div
        style={{
          position: 'absolute',
          right: ringRight,
          top: 90,
          width: 780,
          height: 780,
          opacity: portraitEnter * 0.85,
          pointerEvents: 'none',
        }}
      >
        {/* 细橙色科技圆环 */}
        <svg
          width={780}
          height={780}
          style={{
            position: 'absolute',
            inset: 0,
            transform: `rotate(${ringRotate}deg)`,
          }}
        >
          <circle
            cx={390}
            cy={390}
            r={345}
            fill="none"
            stroke="rgba(255, 130, 30, 0.32)"
            strokeWidth={1.5}
          />
          <circle
            cx={390}
            cy={390}
            r={320}
            fill="none"
            stroke="rgba(255, 165, 90, 0.16)"
            strokeWidth={1}
            strokeDasharray="12 18"
          />
        </svg>

        {/* 十字准星与右上亮点星芒 */}
        <div
          style={{
            position: 'absolute',
            right: 112,
            top: 158,
            width: 1,
            height: 620,
            transform: 'translateY(-140px)',
            background:
              'linear-gradient(180deg, rgba(255,150,50,0) 0%, rgba(255,190,110,0.65) 26%, rgba(255,150,50,0) 100%)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            right: -120,
            top: 158,
            width: 560,
            height: 1.5,
            background:
              'linear-gradient(90deg, rgba(255,150,50,0) 0%, rgba(255,220,160,0.85) 58%, rgba(255,150,50,0) 100%)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            right: 102,
            top: 148,
            width: 22,
            height: 22,
            borderRadius: '50%',
            backgroundColor: '#FFF7E6',
            boxShadow: '0 0 36px 14px rgba(255, 165, 60, 0.85)',
            transform: `scale(${starPulse})`,
          }}
        />
      </div>

      {/* 右侧角色半身立绘 */}
      <div
        style={{
          position: 'absolute',
          right: portraitRight,
          bottom: intro.portraitVignetteFade ? 35 : 0,
          width: intro.portraitVignetteFade ? 760 : 780,
          height: intro.portraitVignetteFade ? 860 : 1000,
          opacity: portraitEnter,
          mixBlendMode: 'lighten',
          transform: `translateY(${interpolate(portraitEnter, [0, 1], [60, 0])}px) scale(${1 + Math.sin(timeSec * 1.1) * 0.012})`,
          transformOrigin: 'bottom center',
          pointerEvents: 'none',
          ...(intro.portraitVignetteFade
            ? {
                WebkitMaskImage:
                  'radial-gradient(ellipse 46% 52% at 50% 42%, rgba(0,0,0,1) 0%, rgba(0,0,0,0.96) 58%, rgba(0,0,0,0.12) 84%, rgba(0,0,0,0) 100%)',
                maskImage:
                  'radial-gradient(ellipse 46% 52% at 50% 42%, rgba(0,0,0,1) 0%, rgba(0,0,0,0.96) 58%, rgba(0,0,0,0.12) 84%, rgba(0,0,0,0) 100%)',
              }
            : {}),
        }}
      >
        {intro.portraitType === 'video' ? (
          <div style={{ position: 'relative', width: '100%', height: '100%' }}>
            <OffthreadVideo
              src={staticFile(intro.portraitAsset)}
              muted
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'contain',
                objectPosition: 'bottom center',
                filter: 'contrast(1.15)',
              }}
            />
            {/* 遮去原视频左肩外侧边缘的极小英文残留（外层 lighten 混合下纯黑即完全透明） */}
            <div
              style={{
                position: 'absolute',
                left: 0,
                top: '37%',
                width: 115,
                height: 92,
                backgroundColor: '#000000',
                pointerEvents: 'none',
              }}
            />
          </div>
        ) : (
          <Img
            src={staticFile(intro.portraitAsset)}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'contain',
              objectPosition: 'bottom center',
              filter: intro.portraitVignetteFade
                ? 'contrast(1.26) brightness(0.84) sepia(0.18) saturate(1.12)'
                : 'contrast(1.12)',
            }}
          />
        )}
      </div>

      {/* 左上角橙色徽章 EXTREME STRETCH */}
      <div
        style={{
          position: 'absolute',
          left: leftEdge,
          top: 132,
          opacity: metaEnter,
          transform: `translateX(${interpolate(metaEnter, [0, 1], [-24, 0])}px)`,
          padding: '6px 18px',
          backgroundColor: '#FF6A00',
          borderRadius: 3,
          boxShadow: '0 0 20px rgba(255, 106, 0, 0.55)',
          fontSize: 20,
          fontWeight: 900,
          letterSpacing: 2.5,
          color: '#0D0804',
          fontFamily: 'Impact, "Arial Black", sans-serif',
        }}
      >
        {intro.badgeText}
      </div>

      {/* 核心主标题（先居中爆出，再左移缩小） */}
      <div
        style={{
          position: 'absolute',
          left: titleX,
          top: titleY,
          transform: `translate(-${titleOriginX}%, -50%) scale(${titleScale * interpolate(titlePop, [0, 1], [0.85, 1])})`,
          opacity: interpolate(titlePop, [0, 1], [0, 1]),
          display: 'flex',
          flexDirection: 'column',
          alignItems: shiftProgress < 0.5 ? 'center' : 'flex-start',
          fontFamily: '"Microsoft YaHei", "PingFang SC", "Noto Sans SC", sans-serif',
          whiteSpace: 'nowrap',
        }}
      >
        <div
          style={{
            fontSize: intro.titleFontSize ?? 108,
            fontWeight: 900,
            color: '#FFFFFF',
            lineHeight: 1.08,
            letterSpacing: 6,
            textShadow: '0 6px 32px rgba(0,0,0,0.9), 0 0 18px rgba(255,255,255,0.2)',
          }}
        >
          {intro.titleLine1}
        </div>
        <div
          style={{
            fontSize: intro.titleFontSize ?? 108,
            fontWeight: 900,
            lineHeight: 1.1,
            letterSpacing: 6,
            background: 'linear-gradient(90deg, #FFFFFF 0%, #FFE0B8 42%, #FF7A18 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            filter: 'drop-shadow(0 6px 26px rgba(255, 106, 0, 0.52))',
          }}
        >
          {intro.titleLine2}
        </div>
      </div>

      {/* 左侧英文副标题 + 分隔线 */}
      <div
        style={{
          position: 'absolute',
          left: leftEdge,
          top: 505,
          opacity: metaEnter,
          transform: `translateY(${interpolate(metaEnter, [0, 1], [20, 0])}px)`,
          display: 'flex',
          flexDirection: 'column',
          gap: 6,
        }}
      >
        <div
          style={{
            fontSize: 34,
            fontWeight: 800,
            color: '#FFFFFF',
            letterSpacing: 0.5,
            fontFamily: 'Impact, "Arial Narrow", sans-serif',
          }}
        >
          {intro.subtitleEnLine1}
        </div>
        <div
          style={{
            fontSize: 34,
            fontWeight: 800,
            color: '#FF8A2B',
            letterSpacing: 0.5,
            fontFamily: 'Impact, "Arial Narrow", sans-serif',
          }}
        >
          {intro.subtitleEnLine2}
        </div>
        <div
          style={{
            marginTop: 10,
            fontSize: 16,
            fontWeight: 600,
            letterSpacing: 3,
            color: 'rgba(255,255,255,0.62)',
            fontFamily: 'Consolas, monospace',
          }}
        >
          {intro.metaLine}
        </div>
      </div>

      {/* 左下角 01~05 动作总览清单（逐条滑入） */}
      <div
        style={{
          position: 'absolute',
          left: leftEdge,
          bottom: 92,
          display: 'flex',
          flexDirection: 'column',
          gap: 12,
          fontFamily: '"Microsoft YaHei", "PingFang SC", sans-serif',
        }}
      >
        {intro.actionList.map((item, idx) => {
          const itemStart = Math.round((2.05 + idx * 0.14) * fps);
          const itemProg = spring({
            frame: Math.max(0, frame - itemStart),
            fps,
            config: { damping: 16, stiffness: 150 },
          });
          const visible = frame >= itemStart;

          return (
            <div
              key={item.index}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 18,
                opacity: visible ? interpolate(itemProg, [0, 1], [0, 1]) : 0,
                transform: `translateX(${visible ? interpolate(itemProg, [0, 1], [-30, 0]) : -30}px)`,
                paddingLeft: 14,
                borderLeft: '2.5px solid #FF7A18',
              }}
            >
              <span
                style={{
                  fontSize: 22,
                  fontWeight: 800,
                  color: '#FF7A18',
                  fontFamily: 'Consolas, monospace',
                  width: 34,
                }}
              >
                {item.index}
              </span>
              <span
                style={{
                  fontSize: 25,
                  fontWeight: 800,
                  color: '#FFFFFF',
                  width: 175,
                  letterSpacing: 1,
                }}
              >
                {item.name}
              </span>
              <span
                style={{
                  fontSize: 21,
                  color: 'rgba(255, 225, 195, 0.72)',
                  letterSpacing: 1,
                }}
              >
                {item.benefit}
              </span>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
