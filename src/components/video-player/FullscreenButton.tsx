'use client';

import React from 'react';
import { Maximize, Minimize } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useVideoPlayerStore } from '@/stores/videoPlayer';

interface FullscreenButtonProps {
  className?: string;
}

export function FullscreenButton({ className = '' }: FullscreenButtonProps) {
  const { isFullscreen, toggleFullscreen } = useVideoPlayerStore();

  return (
    <Button
      variant="ghost"
      size="icon"
      className={`text-white hover:bg-white/20 ${className}`}
      onClick={toggleFullscreen}
      aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
    >
      {isFullscreen ? (
        <Minimize size={20} />
      ) : (
        <Maximize size={20} />
      )}
    </Button>
  );
}