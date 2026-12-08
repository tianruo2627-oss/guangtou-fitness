import React from 'react';
import { Audio, interpolate, Series, staticFile } from 'remotion';
import { Background, Stage, Watermark } from './components/Chrome';
import { DUR, TOTAL } from './data';
import { S1Hook } from './scenes/S1Hook';
import { S2Chapter } from './scenes/S2Chapter';
import { S3Amino } from './scenes/S3Amino';
import { S4Total } from './scenes/S4Total';
import { S5Label } from './scenes/S5Label';
import { S6Verdict } from './scenes/S6Verdict';

export const YeastReview: React.FC = () => (
  <Stage>
    <Audio
      src={staticFile('bgm.mp3')}
      volume={(f) =>
        interpolate(f, [0, 15, TOTAL - 90, TOTAL], [0.2, 0.85, 0.85, 0], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        })
      }
    />
    <Background />
    <Series>
      <Series.Sequence durationInFrames={DUR.hook}>
        <S1Hook />
      </Series.Sequence>
      <Series.Sequence durationInFrames={DUR.chapter}>
        <S2Chapter dur={DUR.chapter} />
      </Series.Sequence>
      <Series.Sequence durationInFrames={DUR.amino}>
        <S3Amino />
      </Series.Sequence>
      <Series.Sequence durationInFrames={DUR.total}>
        <S4Total />
      </Series.Sequence>
      <Series.Sequence durationInFrames={DUR.label}>
        <S5Label />
      </Series.Sequence>
      <Series.Sequence durationInFrames={DUR.verdict}>
        <S6Verdict />
      </Series.Sequence>
    </Series>
    <Watermark />
  </Stage>
);
