'use client';

import React from 'react';
import { Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { useVideoPlayerStore } from '@/stores/videoPlayer';

const playbackRates = [0.5, 0.75, 1, 1.25, 1.5, 2];

interface PlaybackSpeedControlProps {
  className?: string;
}

export function PlaybackSpeedControl({ className = '' }: PlaybackSpeedControlProps) {
  const { playbackRate, changePlaybackRate, setUIState } = useVideoPlayerStore();

  const handleSpeedChange = (rate: number) => {
    changePlaybackRate(rate);
    setUIState({ showSpeedMenu: false });
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className={`text-white hover:bg-white/20 ${className}`}
          aria-label="Playback speed"
        >
          <Zap size={20} />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="bg-black/90 backdrop-blur-sm border-white/20">
        {playbackRates.map((rate) => (
          <DropdownMenuItem
            key={rate}
            onClick={() => handleSpeedChange(rate)}
            className={`text-white hover:bg-white/20 focus:bg-white/20 ${
              playbackRate === rate ? 'bg-white/10' : ''
            }`}
          >
            {rate}x
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}