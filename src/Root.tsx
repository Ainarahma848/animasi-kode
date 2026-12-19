import React from 'react';
import {Composition} from 'remotion';
import {Animasi} from './Animasi';
export const Root: React.FC = () => (
  <Composition id="Animasi" component={Animasi} durationInFrames={240} fps={30} width={720} height={1280} />
);
