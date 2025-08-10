'use client';

import React from 'react';
import { VideoFullscreenProps } from '@/types/videoPlayer';
import { Button } from '@/components/ui/button';
import { Maximize, Minimize } from 'lucide-react';

export const VideoFullscreen: React.FC<VideoFullscreenProps> = ({
  isFullscreen,
  onToggle,
}) => {
  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={onToggle}
      className="text-white hover:text-gray-300 p-1 h-auto"
      title={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
    >
      {isFullscreen ? (
        <Minimize className="h-5 w-5" />
      ) : (
        <Maximize className="h-5 w-5" />
      )}
    </Button>
  );
};