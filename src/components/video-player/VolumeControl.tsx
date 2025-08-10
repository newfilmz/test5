'use client';

import React, { useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { useVideoPlayerStore } from '@/stores/videoPlayer';

interface VolumeControlProps {
  className?: string;
}

export function VolumeControl({ className = '' }: VolumeControlProps) {
  const { volume, isMuted, setVolume, toggleMute, setUIState } = useVideoPlayerStore();
  const [showSlider, setShowSlider] = useState(false);

  const handleVolumeChange = (value: number[]) => {
    const newVolume = value[0];
    setVolume(newVolume);
    if (newVolume === 0) {
      // Don't automatically unmute when volume is set to 0
    } else if (isMuted && newVolume > 0) {
      // Unmute when volume is increased from 0 while muted
      // This will be handled by the parent component
    }
  };

  const handleToggleMute = () => {
    toggleMute();
  };

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <Button
        variant="ghost"
        size="icon"
        className="text-white hover:bg-white/20"
        onClick={handleToggleMute}
        onMouseEnter={() => setUIState({ showVolumeTooltip: true })}
        onMouseLeave={() => setUIState({ showVolumeTooltip: false })}
        aria-label={isMuted ? 'Unmute' : 'Mute'}
      >
        {isMuted || volume === 0 ? (
          <VolumeX size={20} />
        ) : (
          <Volume2 size={20} />
        )}
      </Button>
      
      <div
        className="relative"
        onMouseEnter={() => setShowSlider(true)}
        onMouseLeave={() => setShowSlider(false)}
      >
        <Slider
          value={[isMuted ? 0 : volume]}
          onValueChange={handleVolumeChange}
          max={1}
          min={0}
          step={0.1}
          className={`w-20 transition-opacity duration-200 ${
            showSlider ? 'opacity-100' : 'opacity-0'
          }`}
        />
      </div>
    </div>
  );
}