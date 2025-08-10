'use client';

import React, { useRef, useEffect } from 'react';
import { VideoSpeedProps } from '@/types/videoPlayer';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Zap } from 'lucide-react';

export const VideoSpeed: React.FC<VideoSpeedProps> = ({
  playbackRate,
  onSpeedChange,
  showMenu,
  onToggleMenu,
}) => {
  const menuRef = useRef<HTMLDivElement>(null);

  const playbackRates = [0.25, 0.5, 0.75, 1, 1.25, 1.5, 1.75, 2];

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        onToggleMenu(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [onToggleMenu]);

  const handleSpeedChange = (rate: number) => {
    onSpeedChange(rate);
    onToggleMenu(false);
  };

  return (
    <div className="relative" ref={menuRef}>
      <Button
        variant="ghost"
        size="sm"
        onClick={() => onToggleMenu(!showMenu)}
        className="text-white hover:text-gray-300 p-1 h-auto"
        title="Playback speed"
      >
        <Zap className="h-5 w-5" />
      </Button>
      
      {showMenu && (
        <Card className="absolute bottom-full right-0 mb-2 w-32 bg-black border-gray-700 text-white z-50">
          <CardContent className="p-2">
            <div className="grid grid-cols-2 gap-1">
              {playbackRates.map((rate) => (
                <Button
                  key={rate}
                  variant={playbackRate === rate ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => handleSpeedChange(rate)}
                  className={`text-xs ${playbackRate === rate ? 'bg-blue-600 hover:bg-blue-700' : 'hover:bg-gray-800'}`}
                >
                  {rate}x
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};