'use client';

import React from 'react';
import { PlayButton } from './PlayButton';
import { VolumeControl } from './VolumeControl';
import { TimeDisplay } from './TimeDisplay';
import { Timeline } from './Timeline';
import { PlaybackSpeedControl } from './PlaybackSpeedControl';
import { FullscreenButton } from './FullscreenButton';
import { PiPButton } from './PiPButton';

interface ControlBarProps {
  className?: string;
}

export function ControlBar({ className = '' }: ControlBarProps) {
  return (
    <div className={`absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4 ${className}`}>
      <div className="flex flex-col gap-3">
        {/* Timeline */}
        <Timeline />
        
        {/* Controls */}
        <div className="flex items-center justify-between">
          {/* Left controls */}
          <div className="flex items-center gap-3">
            <PlayButton size="sm" />
            <VolumeControl />
            <TimeDisplay />
          </div>
          
          {/* Right controls */}
          <div className="flex items-center gap-2">
            <PlaybackSpeedControl />
            <PiPButton />
            <FullscreenButton />
          </div>
        </div>
      </div>
    </div>
  );
}