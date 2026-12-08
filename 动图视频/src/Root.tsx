import React from 'react';
import { Composition } from 'remotion';
import {
  bellyAction01Clap,
  bellyAction02KneePress,
  bellyAction03CrossKnee,
  bellyAction04SideKnee,
  bellyAction05Burpee,
  bellyBaseConfig,
} from './data/bellyConfig';
import { butterflyAction, butterflyConfig } from './data/butterflyConfig';
import { demoConfig } from './data/demoConfig';
import { highKneesAction, highKneesConfig } from './data/highKneesConfig';
import {
  postureAction01Camel,
  postureAction02Backbend,
  postureAction03ChildPose,
  postureAction04Bridge,
  postureAction05Crunch,
  postureBaseConfig,
} from './data/postureConfig';
import {
  action02Tibialis,
  action03ChildPose,
  action04Lunge,
  action05Cobra,
  stierBaseConfig,
} from './data/stierActionsConfig';
import { stierHeightConfig } from './data/stierHeightConfig';
import { ActionScene } from './scenes/ActionScene';
import { FullVideo } from './scenes/FullVideo';
import { IntroScene } from './scenes/IntroScene';

export const RemotionRoot: React.FC = () => {
  const { fps, width, height, intro, actions } = demoConfig;

  const introFrames = Math.round(intro.durationInSeconds * fps);
  const firstAction = actions[0];
  const firstActionFrames = Math.round(firstAction.durationInSeconds * fps);
  const totalFrames =
    introFrames +
    actions.reduce((sum, item) => sum + Math.round(item.durationInSeconds * fps), 0);

  return (
    <>
      {/* 完整成片：片头 + 所有动作段 */}
      <Composition
        id="FullVideo"
        component={FullVideo}
        durationInFrames={totalFrames}
        fps={fps}
        width={width}
        height={height}
        defaultProps={{ config: demoConfig }}
      />

      {/* 单独预览/渲染：片头目录段 */}
      <Composition
        id="IntroScene"
        component={IntroScene}
        durationInFrames={introFrames}
        fps={fps}
        width={width}
        height={height}
        defaultProps={{ config: demoConfig }}
      />

      {/* 单独预览/渲染：单个动作演示段 */}
      <Composition
        id="ActionScene"
        component={ActionScene}
        durationInFrames={firstActionFrames}
        fps={fps}
        width={width}
        height={height}
        defaultProps={{ config: demoConfig, action: firstAction }}
      />

      {/* 定制单动作：原地高抬腿 4 秒黑金 HUD 成片 */}
      <Composition
        id="HighKneesAction"
        component={ActionScene}
        durationInFrames={Math.round(highKneesAction.durationInSeconds * fps)}
        fps={fps}
        width={width}
        height={height}
        defaultProps={{ config: highKneesConfig, action: highKneesAction }}
      />

      {/* 定制单动作：蝴蝶式拉伸 4 秒黑金 HUD 成片 */}
      <Composition
        id="ButterflyAction"
        component={ActionScene}
        durationInFrames={Math.round(butterflyAction.durationInSeconds * fps)}
        fps={fps}
        width={width}
        height={height}
        defaultProps={{ config: butterflyConfig, action: butterflyAction }}
      />

      {/* 定制片头：全球公认 S级睡前长高训练（雕塑角色版） */}
      <Composition
        id="STierIntro"
        component={IntroScene}
        durationInFrames={Math.round(stierHeightConfig.intro.durationInSeconds * fps)}
        fps={fps}
        width={width}
        height={height}
        defaultProps={{ config: stierHeightConfig }}
      />

      {/* 定制完整预览：S级睡前长高训练片头 + 动作01蝴蝶式拉伸 */}
      <Composition
        id="STierFullPreview"
        component={FullVideo}
        durationInFrames={
          Math.round(stierHeightConfig.intro.durationInSeconds * fps) +
          stierHeightConfig.actions.reduce((s, a) => s + Math.round(a.durationInSeconds * fps), 0)
        }
        fps={fps}
        width={width}
        height={height}
        defaultProps={{ config: stierHeightConfig }}
      />
      {/* 独立动作 02~05（S级睡前长高训练系列） */}
      <Composition
        id="Action02Tibialis"
        component={ActionScene}
        durationInFrames={Math.round(action02Tibialis.durationInSeconds * fps)}
        fps={fps}
        width={width}
        height={height}
        defaultProps={{ config: stierBaseConfig, action: action02Tibialis }}
      />
      <Composition
        id="Action03ChildPose"
        component={ActionScene}
        durationInFrames={Math.round(action03ChildPose.durationInSeconds * fps)}
        fps={fps}
        width={width}
        height={height}
        defaultProps={{ config: stierBaseConfig, action: action03ChildPose }}
      />
      <Composition
        id="Action04Lunge"
        component={ActionScene}
        durationInFrames={Math.round(action04Lunge.durationInSeconds * fps)}
        fps={fps}
        width={width}
        height={height}
        defaultProps={{ config: stierBaseConfig, action: action04Lunge }}
      />
      <Composition
        id="Action05Cobra"
        component={ActionScene}
        durationInFrames={Math.round(action05Cobra.durationInSeconds * fps)}
        fps={fps}
        width={width}
        height={height}
        defaultProps={{ config: stierBaseConfig, action: action05Cobra }}
      />

      {/* 新主题：全球公认五个 S 级矫正体态动作（全部 4 秒独立单片段，1080p 30fps） */}
      <Composition
        id="PostureIntro"
        component={IntroScene}
        durationInFrames={Math.round(postureBaseConfig.intro.durationInSeconds * fps)}
        fps={fps}
        width={width}
        height={height}
        defaultProps={{ config: postureBaseConfig }}
      />
      <Composition
        id="PostureAction01Camel"
        component={ActionScene}
        durationInFrames={Math.round(postureAction01Camel.durationInSeconds * fps)}
        fps={fps}
        width={width}
        height={height}
        defaultProps={{ config: postureBaseConfig, action: postureAction01Camel }}
      />
      <Composition
        id="PostureAction02Backbend"
        component={ActionScene}
        durationInFrames={Math.round(postureAction02Backbend.durationInSeconds * fps)}
        fps={fps}
        width={width}
        height={height}
        defaultProps={{ config: postureBaseConfig, action: postureAction02Backbend }}
      />
      <Composition
        id="PostureAction03ChildPose"
        component={ActionScene}
        durationInFrames={Math.round(postureAction03ChildPose.durationInSeconds * fps)}
        fps={fps}
        width={width}
        height={height}
        defaultProps={{ config: postureBaseConfig, action: postureAction03ChildPose }}
      />
      <Composition
        id="PostureAction04Bridge"
        component={ActionScene}
        durationInFrames={Math.round(postureAction04Bridge.durationInSeconds * fps)}
        fps={fps}
        width={width}
        height={height}
        defaultProps={{ config: postureBaseConfig, action: postureAction04Bridge }}
      />
      <Composition
        id="PostureAction05Crunch"
        component={ActionScene}
        durationInFrames={Math.round(postureAction05Crunch.durationInSeconds * fps)}
        fps={fps}
        width={width}
        height={height}
        defaultProps={{ config: postureBaseConfig, action: postureAction05Crunch }}
      />

      {/* 新主题：全球公认瘦肚子最快的运动（抖音右侧避让版，全部 4 秒独立单片段，1080p 30fps） */}
      <Composition
        id="BellyIntro"
        component={IntroScene}
        durationInFrames={Math.round(bellyBaseConfig.intro.durationInSeconds * fps)}
        fps={fps}
        width={width}
        height={height}
        defaultProps={{ config: bellyBaseConfig }}
      />
      <Composition
        id="BellyAction01Clap"
        component={ActionScene}
        durationInFrames={Math.round(bellyAction01Clap.durationInSeconds * fps)}
        fps={fps}
        width={width}
        height={height}
        defaultProps={{ config: bellyBaseConfig, action: bellyAction01Clap }}
      />
      <Composition
        id="BellyAction02KneePress"
        component={ActionScene}
        durationInFrames={Math.round(bellyAction02KneePress.durationInSeconds * fps)}
        fps={fps}
        width={width}
        height={height}
        defaultProps={{ config: bellyBaseConfig, action: bellyAction02KneePress }}
      />
      <Composition
        id="BellyAction03CrossKnee"
        component={ActionScene}
        durationInFrames={Math.round(bellyAction03CrossKnee.durationInSeconds * fps)}
        fps={fps}
        width={width}
        height={height}
        defaultProps={{ config: bellyBaseConfig, action: bellyAction03CrossKnee }}
      />
      <Composition
        id="BellyAction04SideKnee"
        component={ActionScene}
        durationInFrames={Math.round(bellyAction04SideKnee.durationInSeconds * fps)}
        fps={fps}
        width={width}
        height={height}
        defaultProps={{ config: bellyBaseConfig, action: bellyAction04SideKnee }}
      />
      <Composition
        id="BellyAction05Burpee"
        component={ActionScene}
        durationInFrames={Math.round(bellyAction05Burpee.durationInSeconds * fps)}
        fps={fps}
        width={width}
        height={height}
        defaultProps={{ config: bellyBaseConfig, action: bellyAction05Burpee }}
      />
    </>
  );
};
