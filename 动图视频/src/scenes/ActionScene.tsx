import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Img,
  OffthreadVideo,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { ActionInfoCard } from '../components/ActionInfoCard';
import { BackgroundHUD } from '../components/BackgroundHUD';
import { DemoChildPoseRig } from '../components/DemoChildPoseRig';
import { MuscleGlowCallout } from '../components/MuscleGlowCallout';
import { MuscleMapCard } from '../components/MuscleMapCard';
import { PostureCompareCard } from '../components/PostureCompareCard';
import { StretchFeelPanel } from '../components/StretchFeelPanel';
import { ActionSegmentConfig, FitnessVideoConfig } from '../types/videoConfig';

export type ActionSceneProps = {
  config: FitnessVideoConfig;
  action: ActionSegmentConfig;
};

export const ActionScene: React.FC<ActionSceneProps> = ({ config, action }) => {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();
  const timeSec = frame / fps;

  // 抖音右侧头像/点赞/评论栏安全避让模式（仅当 config.douyinSafeRight > 0 时启用，不影响旧项目）
  const safeRight = config.douyinSafeRight ?? 0;
  const isDouyinSafe = safeRight > 0;
  const sideCardWidth = isDouyinSafe ? 312 : 350;
  const sidePanelWidth = isDouyinSafe ? 312 : 360;
  const leftMargin = isDouyinSafe ? 52 : 72;
  const rightMargin = isDouyinSafe ? safeRight : 68;
  const centerShiftX = isDouyinSafe ? -Math.round((safeRight - leftMargin) / 2) : 0;
  const stageCenterX = width / 2 + centerShiftX;

  // 静图模式下的平滑呼吸模拟
  const imageBreatheY = Math.sin(timeSec * 1.45) * 8;
  const imageScale = interpolate(timeSec, [0, action.durationInSeconds], [1.0, 1.045], {
    extrapolateRight: 'clamp',
  });

  // 舞台体积光束轻柔呼吸波动
  const rayBreath = 0.86 + Math.sin(timeSec * 1.9) * 0.14;
  const fadeIn = interpolate(frame, [0, 8], [0, 1], { extrapolateRight: 'clamp' });

  // 地面金色同心涟漪动态扩散（3 层错峰向外漾开，赏心悦目）
  const ripples = [0, 0.33, 0.66].map((offset, idx) => {
    const prog = (timeSec * 0.42 + offset) % 1;
    const rx = 180 + prog * 360;
    const ry = 20 + prog * 46;
    const opacity = Math.sin(prog * Math.PI) * 0.42;
    return { idx, rx, ry, opacity };
  });

  return (
    <AbsoluteFill style={{ opacity: fadeIn }}>
      {/* 1. 黑金科技 HUD 背景 + 舞台光柱浮游金尘 */}
      <BackgroundHUD
        sideRailTopText={config.sideRailTopText}
        sideRailBottomText={config.sideRailBottomText}
        showLensFlare={false}
        showEcgWave={false}
        showTopMeter={false}
        showSpotlightParticles
      />

      {/* 2. 地面动态金色同心水波纹 + 透视磨砂质感瑜伽垫（置于人物下方更真实自然） */}
      {action.showYogaMat !== false && (
        <svg
          width={width}
          height={340}
          viewBox={`0 0 ${width} 340`}
          style={{
            position: 'absolute',
            left: 0,
            bottom: 0,
            pointerEvents: 'none',
          }}
        >
          <defs>
            <linearGradient id="matSurface" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#26211B" stopOpacity="0.92" />
              <stop offset="50%" stopColor="#1B1712" stopOpacity="0.96" />
              <stop offset="100%" stopColor="#110E0B" stopOpacity="0.98" />
            </linearGradient>
            <linearGradient id="matEdgeGold" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#F5B82E" stopOpacity="0.08" />
              <stop offset="25%" stopColor="#F5B82E" stopOpacity="0.45" />
              <stop offset="50%" stopColor="#FFE17D" stopOpacity="0.72" />
              <stop offset="75%" stopColor="#F5B82E" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#F5B82E" stopOpacity="0.08" />
            </linearGradient>
            <radialGradient id="floorGoldGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#F5B82E" stopOpacity="0.28" />
              <stop offset="60%" stopColor="#F5B82E" stopOpacity="0.08" />
              <stop offset="100%" stopColor="#F5B82E" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* 地板中心琥珀金漫反射 */}
          <ellipse cx={stageCenterX} cy={222} rx={480} ry={66} fill="url(#floorGoldGlow)" />

          {/* 动态向外漾开的金色同心椭圆涟漪波纹 */}
          {ripples.map((r) => (
            <ellipse
              key={r.idx}
              cx={stageCenterX}
              cy={228}
              rx={r.rx}
              ry={r.ry}
              fill="none"
              stroke="#F5B82E"
              strokeWidth={1.6}
              opacity={r.opacity}
            />
          ))}

          {/* 透视深灰磨砂质感瑜伽垫（梯形透视 + 厚度底边 + 细金高光边） */}
          <polygon
            points={`${stageCenterX - 430},166 ${stageCenterX + 430},166 ${stageCenterX + 485},216 ${stageCenterX - 485},216`}
            fill="url(#matSurface)"
            stroke="url(#matEdgeGold)"
            strokeWidth={1.5}
          />
          {/* 瑜伽垫厚度立面 */}
          <rect
            x={stageCenterX - 485}
            y={216}
            width={970}
            height={6}
            rx={2}
            fill="#0D0B08"
            stroke="rgba(245, 184, 46, 0.25)"
            strokeWidth={0.8}
          />
        </svg>
      )}

      {/* 3. 中央动作主体（支持真实 MP4 视频、程序化演示或 AI 素描静图） */}
      {action.mediaType === 'video' && action.videoVignetteMask ? (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              position: 'relative',
              width: '100%',
              height: '100%',
              transform: `translate(${centerShiftX + (action.mediaOffsetX ?? 0)}px, ${action.mediaOffsetY ?? 0}px) scale(${action.mediaScale ?? 1.0})`,
              transformOrigin: 'center center',
              mixBlendMode: 'lighten',
              WebkitMaskImage:
                'radial-gradient(ellipse 46% 56% at 50% 56%, rgba(0,0,0,1) 0%, rgba(0,0,0,0.96) 64%, rgba(0,0,0,0.16) 86%, rgba(0,0,0,0) 100%)',
              maskImage:
                'radial-gradient(ellipse 46% 56% at 50% 56%, rgba(0,0,0,1) 0%, rgba(0,0,0,0.96) 64%, rgba(0,0,0,0.16) 86%, rgba(0,0,0,0) 100%)',
            }}
          >
            <OffthreadVideo
              src={staticFile(action.mediaAsset)}
              muted={action.muteMedia ?? true}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                filter: action.warmGrade
                  ? 'contrast(1.24) brightness(0.9) sepia(0.16) saturate(1.12)'
                  : 'contrast(1.12) saturate(0.75) brightness(0.95)',
              }}
            />
            {/* 彻底消除原视频左上角自带的旧字幕 */}
            <div
              style={{
                position: 'absolute',
                left: 0,
                top: 0,
                width: action.topLeftMaskSize?.width ?? '38%',
                height: action.topLeftMaskSize?.height ?? '22%',
                background:
                  'radial-gradient(ellipse 92% 78% at 34% 22%, rgba(5,4,3,1) 0%, rgba(5,4,3,1) 58%, rgba(5,4,3,0) 100%)',
                pointerEvents: 'none',
              }}
            />
          </div>
        </div>
      ) : (
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: '54%',
            width: 1120,
            height: 680,
            transform: 'translate(-50%, -50%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            overflow: 'hidden',
          }}
        >
          {action.mediaType === 'video' ? (
            <OffthreadVideo
              src={staticFile(action.mediaAsset)}
              muted={action.muteMedia ?? true}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'contain',
                mixBlendMode: 'lighten',
                filter: 'contrast(1.08)',
              }}
            />
          ) : action.mediaType === 'demo-animation' ? (
            <DemoChildPoseRig />
          ) : (
            <Img
              src={staticFile(action.mediaAsset)}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'contain',
                mixBlendMode: 'lighten',
                filter: 'contrast(1.1) brightness(1.02)',
                transform: `translateY(${imageBreatheY}px) scale(${imageScale})`,
              }}
            />
          )}
        </div>
      )}

      {/* 4. 顶部神圣舞台体积光束（God Rays / Volumetric Spotlight，叠加在人物上方营造电影级顶光穿透感） */}
      <svg
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        style={{
          position: 'absolute',
          inset: 0,
          mixBlendMode: 'screen',
          opacity: rayBreath,
          pointerEvents: 'none',
        }}
      >
        <defs>
          <linearGradient id="godRayMain" x1="50%" y1="0%" x2="50%" y2="100%">
            <stop offset="0%" stopColor="#FFE17D" stopOpacity="0.28" />
            <stop offset="48%" stopColor="#F5B82E" stopOpacity="0.11" />
            <stop offset="100%" stopColor="#F5B82E" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="godRayBeam" x1="50%" y1="0%" x2="50%" y2="100%">
            <stop offset="0%" stopColor="#FFF2B8" stopOpacity="0.24" />
            <stop offset="65%" stopColor="#F5B82E" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#F5B82E" stopOpacity="0" />
          </linearGradient>
          <filter id="rayBlur">
            <feGaussianBlur stdDeviation="24" />
          </filter>
        </defs>
        {/* 主宽光锥 */}
        <polygon
          points={`${stageCenterX - 120},0 ${stageCenterX + 120},0 ${stageCenterX + 440},920 ${stageCenterX - 440},920`}
          fill="url(#godRayMain)"
          filter="url(#rayBlur)"
        />
        {/* 内部细光束条纹（模拟真实空气丁达尔光线） */}
        <polygon
          points={`${stageCenterX - 42},0 ${stageCenterX + 18},0 ${stageCenterX + 150},860 ${stageCenterX - 190},860`}
          fill="url(#godRayBeam)"
          filter="url(#rayBlur)"
        />
        <polygon
          points={`${stageCenterX + 30},0 ${stageCenterX + 78},0 ${stageCenterX + 310},840 ${stageCenterX + 120},840`}
          fill="url(#godRayBeam)"
          filter="url(#rayBlur)"
        />
      </svg>

      {/* 5. 肌群发光热力 + 00:00 金色脉冲锁焦雷达圈 + 00:01 极简无框底线折线标注 */}
      <MuscleGlowCallout
        labelCn={action.callout.labelCn}
        labelEn={action.callout.labelEn}
        boxX={action.callout.boxX}
        boxY={action.callout.boxY}
        targetX={action.callout.targetX}
        targetY={action.callout.targetY}
        glowSpots={action.callout.glowSpots}
        glowStartSec={action.callout.glowStartSec}
        glowPeakSec={action.callout.glowPeakSec}
        glowOpacityScale={action.glowOpacityScale}
      />

      {/* 6. 左下角动作信息卡片 */}
      <ActionInfoCard
        actionNumber={action.actionNumber}
        totalActions={action.totalActions}
        titleCn={action.titleCn}
        titleEn={action.titleEn}
        benefitBadge={action.benefitBadge}
        tipLine={action.tipLine}
        left={leftMargin}
        compact={isDouyinSafe}
      />

      {/* 6.5 左上角体态/减脂对比小窗（可选，与右上角 MUSCLE MAP 左右对称） */}
      {action.postureCompare && (
        <PostureCompareCard
          imageAsset={action.postureCompare.imageAsset}
          targetText={action.postureCompare.targetText}
          badgeEn={action.postureCompare.badgeEn}
          subtitle={action.postureCompare.subtitle}
          beforeLabel={action.postureCompare.beforeLabel}
          afterLabel={action.postureCompare.afterLabel}
          left={leftMargin}
          cardWidth={sideCardWidth}
        />
      )}

      {/* 7. 右上角 MUSCLE MAP 动漫部位定位小窗 */}
      <MuscleMapCard
        imageAsset={action.muscleMap.imageAsset}
        targetText={action.muscleMap.targetText}
        dots={action.muscleMap.dots}
        subtitle={action.muscleMapSubtitle}
        objectPosition={action.muscleMapObjectPosition}
        mode={action.muscleMapMode}
        right={rightMargin}
        cardWidth={sideCardWidth}
      />

      {/* 8. 右下角极简 KEY CUE 口令 + STRETCH FEEL 实时百分比 */}
      <StretchFeelPanel
        keyCueText={action.keyCueText}
        keyCueStartSec={action.keyCueStartSec}
        metrics={action.metrics}
        rampStartSec={action.metricRampStartSec}
        rampEndSec={action.metricRampEndSec}
        titleEn={action.feelPanelTitleEn}
        titleCn={action.feelPanelTitleCn}
        right={rightMargin}
        panelWidth={sidePanelWidth}
      />

      {/* 9. 呼吸/环境音效 */}
      {action.audioAsset && <Audio src={staticFile(action.audioAsset)} volume={0.75} />}
    </AbsoluteFill>
  );
};
