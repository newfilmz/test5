'use client';

import React from 'react';
import { useVideoPlayerStore } from '@/stores/videoPlayer';

interface TimeDisplayProps {
  className?: string;
}

export function TimeDisplay({ className = '' }: TimeDisplayProps) {
  const { currentTime, duration } = useVideoPlayerStore();

  const formatTime = (time: number) => {
    if (isNaN(time)) return '0:00';
    
    const hours = Math.floor(time / 3600);
    const minutes = Math.floor((time % 3600) / 60);
    const seconds = Math.floor(time % 60);
    
    if (hours > 0) {
      return `${hours}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    }
    
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  return (
    <div className={`text-white text-sm font-mono ${className}`}>
      {formatTime(currentTime)} / {formatTime(duration)}
    </div>
  );
}