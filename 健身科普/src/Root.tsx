import React from 'react';
import { Composition } from 'remotion';
import { YeastReview } from './YeastReview';
import { GainerTrap } from './gainerTrap/GainerTrap';
import { FPS, OUT_H, OUT_W } from './theme';
import { TOTAL } from './data';
import { TOTAL as GAINER_TOTAL } from './gainerTrap/data';

export const RemotionRoot: React.FC = () => (
  <>
    <Composition
      id="YeastReview"
      component={YeastReview}
      durationInFrames={TOTAL}
      fps={FPS}
      width={OUT_W}
      height={OUT_H}
    />
    <Composition
      id="GainerTrap"
      component={GainerTrap}
      durationInFrames={GAINER_TOTAL}
      fps={FPS}
      width={OUT_W}
      height={OUT_H}
    />
  </>
);
