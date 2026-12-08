import React from 'react';
import { Audio, interpolate, Series, staticFile } from 'remotion';
import { SilentBackground, Stage, Watermark } from './Chrome';
import { DUR, TOTAL } from './data';
import { SfxTrack } from './SfxTrack';
import { S1Hook } from './scenes/S1Hook';
import { S2Chapter } from './scenes/S2Chapter';
import { S3Formula } from './scenes/S3Formula';
import { S4CostGI } from './scenes/S4CostGI';
import { S5Checklist } from './scenes/S5Checklist';
import { S6Verdict } from './scenes/S6Verdict';

/**
 * 《增肌粉购买陷阱》主合成（4:3 · 1440×1080 · 30fps · 102 秒 · 沿用同款 BGM）
 */
export const GainerTrap: React.FC = () => (
  <Stage>
    <Audio
      src={staticFile('bgm.mp3')}
      volume={(f) =>
        interpolate(f, [0, 15, TOTAL - 90, TOTAL], [0.15, 0.52, 0.52, 0], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        })
      }
    />
    <SfxTrack />
    <SilentBackground accentTone="danger" />
    <Series>
      <Series.Sequence durationInFrames={DUR.hook}>
        <S1Hook />
      </Series.Sequence>
      <Series.Sequence durationInFrames={DUR.chapter}>
        <S2Chapter />
      </Series.Sequence>
      <Series.Sequence durationInFrames={DUR.formula}>
        <S3Formula />
      </Series.Sequence>
      <Series.Sequence durationInFrames={DUR.costGi}>
        <S4CostGI />
      </Series.Sequence>
      <Series.Sequence durationInFrames={DUR.checklist}>
        <S5Checklist />
      </Series.Sequence>
      <Series.Sequence durationInFrames={DUR.verdict}>
        <S6Verdict />
      </Series.Sequence>
    </Series>
    <Watermark />
  </Stage>
);
