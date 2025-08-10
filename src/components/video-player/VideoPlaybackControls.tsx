'use client';

import React from 'react';
import { VideoPlaybackControlsProps } from '@/types/videoPlayer';
import { Button } from '@/components/ui/button';
import { Play, Pause, SkipForward, SkipBack } from 'lucide-react';

export const VideoPlaybackControls: React.FC<VideoPlaybackControlsProps> = ({
  isPlaying,
  isEnded,
  onPlay,
  onPause,
  onSeekForward,
  onSeekBackward,
}) => {
  return (
    <div className="flex items-center space-x-2">
      <Button
        variant="ghost"
        size="sm"
        onClick={onSeekBackward}
        className="text-white hover:text-gray-300 p-1 h-auto"
        title="Seek backward"
      >
        <SkipBack className="h-5 w-5" />
      </Button>
      
      <Button
        variant="ghost"
        size="sm"
        onClick={isPlaying ? onPause : onPlay}
        className="text-white hover:text-gray-300 p-1 h-auto"
        title={isPlaying ? 'Pause' : 'Play'}
      >
        {isPlaying ? (
          <Pause className="h-6 w-6" />
        ) : (
          <Play className="h-6 w-6" />
        )}
      </Button>
      
      <Button
        variant="ghost"
        size="sm"
        onClick={onSeekForward}
        className="text-white hover:text-gray-300 p-1 h-auto"
        title="Seek forward"
      >
        <SkipForward className="h-5 w-5" />
      </Button>
    </div>
  );
};