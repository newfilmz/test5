'use client';

import React from 'react';
import { Button } from '@/components/ui/button';
import { SkipBack, SkipForward, Rewind, FastForward } from 'lucide-react';

interface CenterSeekControlsProps {
  onSeekBackward: () => void;
  onSeekForward: () => void;
  onSeekBackwardLarge: () => void;
  onSeekForwardLarge: () => void;
  isVisible: boolean;
}

export const CenterSeekControls: React.FC<CenterSeekControlsProps> = ({
  onSeekBackward,
  onSeekForward,
  onSeekBackwardLarge,
  onSeekForwardLarge,
  isVisible,
}) => {
  if (!isVisible) return null;

  return (
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
      <div className="flex items-center space-x-8 pointer-events-auto">
        {/* Large seek backward (30 seconds) */}
        <Button
          variant="ghost"
          size="lg"
          onClick={onSeekBackwardLarge}
          className="text-white hover:text-gray-300 hover:bg-black hover:bg-opacity-50 p-3 h-auto rounded-full transition-all duration-200 transform hover:scale-110"
          title="Seek backward 30 seconds"
        >
          <Rewind className="h-8 w-8" />
        </Button>
        
        {/* Small seek backward (10 seconds) */}
        <Button
          variant="ghost"
          size="lg"
          onClick={onSeekBackward}
          className="text-white hover:text-gray-300 hover:bg-black hover:bg-opacity-50 p-3 h-auto rounded-full transition-all duration-200 transform hover:scale-110"
          title="Seek backward 10 seconds"
        >
          <SkipBack className="h-6 w-6" />
        </Button>
        
        {/* Small seek forward (10 seconds) */}
        <Button
          variant="ghost"
          size="lg"
          onClick={onSeekForward}
          className="text-white hover:text-gray-300 hover:bg-black hover:bg-opacity-50 p-3 h-auto rounded-full transition-all duration-200 transform hover:scale-110"
          title="Seek forward 10 seconds"
        >
          <SkipForward className="h-6 w-6" />
        </Button>
        
        {/* Large seek forward (30 seconds) */}
        <Button
          variant="ghost"
          size="lg"
          onClick={onSeekForwardLarge}
          className="text-white hover:text-gray-300 hover:bg-black hover:bg-opacity-50 p-3 h-auto rounded-full transition-all duration-200 transform hover:scale-110"
          title="Seek forward 30 seconds"
        >
          <FastForward className="h-8 w-8" />
        </Button>
      </div>
    </div>
  );
};