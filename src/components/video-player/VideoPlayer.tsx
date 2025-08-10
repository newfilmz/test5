'use client';

import React from 'react';
import { VideoPlayerContainer } from './VideoPlayerContainer';
import { VideoPlayerProps } from '@/types/videoPlayer';

export const VideoPlayer: React.FC<VideoPlayerProps> = (props) => {
  return <VideoPlayerContainer {...props} />;
};