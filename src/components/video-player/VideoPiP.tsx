'use client';

import React from 'react';
import { VideoPiPProps } from '@/types/videoPlayer';
import { Button } from '@/components/ui/button';
import { PictureInPicture } from 'lucide-react';

export const VideoPiP: React.FC<VideoPiPProps> = ({
  isPiP,
  onToggle,
}) => {
  // Check if Picture-in-Picture is supported
  const isPiPSupported = typeof document !== 'undefined' && 'pictureInPictureEnabled' in document;

  if (!isPiPSupported) {
    return null;
  }

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={onToggle}
      className="text-white hover:text-gray-300 p-1 h-auto"
      title={isPiP ? 'Exit Picture-in-Picture' : 'Enter Picture-in-Picture'}
    >
      <PictureInPicture className="h-5 w-5" />
    </Button>
  );
};