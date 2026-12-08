import React from 'react';
import { Series, useVideoConfig } from 'remotion';
import { FitnessVideoConfig } from '../types/videoConfig';
import { ActionScene } from './ActionScene';
import { IntroScene } from './IntroScene';

export type FullVideoProps = {
  config: FitnessVideoConfig;
};

export const FullVideo: React.FC<FullVideoProps> = ({ config }) => {
  const { fps } = useVideoConfig();
  const introFrames = Math.round(config.intro.durationInSeconds * fps);

  return (
    <Series>
      <Series.Sequence durationInFrames={introFrames}>
        <IntroScene config={config} />
      </Series.Sequence>

      {config.actions.map((action) => {
        const frames = Math.round(action.durationInSeconds * fps);
        return (
          <Series.Sequence key={action.id} durationInFrames={frames}>
            <ActionScene config={config} action={action} />
          </Series.Sequence>
        );
      })}
    </Series>
  );
};
