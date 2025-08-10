'use client';

import React from 'react';
import { PictureInPicture } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useVideoPlayerStore } from '@/stores/videoPlayer';

interface PiPButtonProps {
  className?: string;
}

export function PiPButton({ className = '' }: PiPButtonProps) {
  const { isPiP, togglePiP } = useVideoPlayerStore();

  return (
    <Button
      variant="ghost"
      size="icon"
      className={`text-white hover:bg-white/20 ${className}`}
      onClick={togglePiP}
      aria-label={isPiP ? 'Exit picture-in-picture' : 'Enter picture-in-picture'}
    >
      <PictureInPicture size={20} />
    </Button>
  );
}