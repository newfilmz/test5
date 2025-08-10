'use client';

import React from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useVideoPlayerStore } from '@/stores/videoPlayer';

interface PlayButtonProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export function PlayButton({ className = '', size = 'md' }: PlayButtonProps) {
  const { isPlaying, isEnded, togglePlay } = useVideoPlayerStore();

  const sizeClasses = {
    sm: 'w-8 h-8',
    md: 'w-12 h-12',
    lg: 'w-16 h-16',
  };

  const iconSize = {
    sm: 16,
    md: 24,
    lg: 32,
  };

  return (
    <Button
      variant="ghost"
      size="icon"
      className={`rounded-full bg-black/50 hover:bg-black/70 text-white backdrop-blur-sm transition-all duration-200 ${sizeClasses[size]} ${className}`}
      onClick={togglePlay}
      aria-label={isEnded ? 'Replay' : isPlaying ? 'Pause' : 'Play'}
    >
      {isEnded ? (
        <RotateCcw size={iconSize[size]} />
      ) : isPlaying ? (
        <Pause size={iconSize[size]} />
      ) : (
        <Play size={iconSize[size]} className="ml-1" />
      )}
    </Button>
  );
}