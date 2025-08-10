'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Play, 
  Pause, 
  SkipBack, 
  SkipForward, 
  Volume2, 
  VolumeX, 
  Maximize, 
  Minimize,
  PictureInPicture,
  Settings,
  Captions,
  Zap,
  MoreHorizontal,
  X
} from 'lucide-react';

interface MobileControlsProps {
  isPlaying: boolean;
  isMuted: boolean;
  volume: number;
  currentTime: number;
  duration: number;
  playbackRate: number;
  isFullscreen: boolean;
  isPiP: boolean;
  onPlay: () => void;
  onPause: () => void;
  onSeek: (time: number) => void;
  onVolumeChange: (volume: number) => void;
  onMute: () => void;
  onFullscreen: () => void;
  onPiP: () => void;
  onSpeedChange: (speed: number) => void;
  showSettings: () => void;
  showSubtitles: () => void;
}

export const MobileControls: React.FC<MobileControlsProps> = ({
  isPlaying,
  isMuted,
  volume,
  currentTime,
  duration,
  playbackRate,
  isFullscreen,
  isPiP,
  onPlay,
  onPause,
  onSeek,
  onVolumeChange,
  onMute,
  onFullscreen,
  onPiP,
  onSpeedChange,
  showSettings,
  showSubtitles,
}) => {
  const [showVolumeSlider, setShowVolumeSlider] = useState(false);
  const [showMoreOptions, setShowMoreOptions] = useState(false);
  const volumeTimeout = useRef<NodeJS.Timeout | null>(null);

  // Auto-hide volume slider
  useEffect(() => {
    if (showVolumeSlider) {
      if (volumeTimeout.current) {
        clearTimeout(volumeTimeout.current);
      }
      volumeTimeout.current = setTimeout(() => {
        setShowVolumeSlider(false);
      }, 3000);
    }

    return () => {
      if (volumeTimeout.current) {
        clearTimeout(volumeTimeout.current);
      }
    };
  }, [showVolumeSlider]);

  const formatTime = (seconds: number): string => {
    if (isNaN(seconds)) return '0:00';
    
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const remainingSeconds = Math.floor(seconds % 60);
    
    if (hours > 0) {
      return `${hours}:${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
    }
    
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  const handleTimelineChange = (value: number[]) => {
    onSeek(value[0]);
  };

  const handleVolumeChange = (value: number[]) => {
    onVolumeChange(value[0]);
  };

  const handleVolumePress = () => {
    setShowVolumeSlider(!showVolumeSlider);
  };

  const playbackRates = [0.5, 0.75, 1, 1.25, 1.5, 2];

  return (
    <div className="mobile-controls">
      {/* Main Controls */}
      <div className="flex items-center justify-between p-4 bg-black bg-opacity-90">
        {/* Left Controls */}
        <div className="flex items-center space-x-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={isPlaying ? onPause : onPlay}
            className="text-white hover:text-gray-300 p-2 h-auto"
          >
            {isPlaying ? (
              <Pause className="h-6 w-6" />
            ) : (
              <Play className="h-6 w-6" />
            )}
          </Button>
          
          <div className="flex items-center space-x-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onSeek(-10)}
              className="text-white hover:text-gray-300 p-2 h-auto"
            >
              <SkipBack className="h-5 w-5" />
            </Button>
            
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onSeek(10)}
              className="text-white hover:text-gray-300 p-2 h-auto"
            >
              <SkipForward className="h-5 w-5" />
            </Button>
          </div>
        </div>

        {/* Right Controls */}
        <div className="flex items-center space-x-2">
          {/* Volume Control */}
          <div className="relative">
            <Button
              variant="ghost"
              size="sm"
              onClick={handleVolumePress}
              className="text-white hover:text-gray-300 p-2 h-auto"
            >
              {isMuted || volume === 0 ? (
                <VolumeX className="h-5 w-5" />
              ) : (
                <Volume2 className="h-5 w-5" />
              )}
            </Button>
            
            {showVolumeSlider && (
              <Card className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 w-32 bg-black border-gray-700">
                <CardContent className="p-3">
                  <Slider
                    value={[isMuted ? 0 : volume]}
                    onValueChange={handleVolumeChange}
                    max={1}
                    min={0}
                    step={0.1}
                    className="w-full"
                  />
                  <div className="text-xs text-white text-center mt-1">
                    {Math.round((isMuted ? 0 : volume) * 100)}%
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          {/* More Options */}
          <div className="relative">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowMoreOptions(!showMoreOptions)}
              className="text-white hover:text-gray-300 p-2 h-auto"
            >
              <MoreHorizontal className="h-5 w-5" />
            </Button>
            
            {showMoreOptions && (
              <Card className="absolute bottom-full right-0 mb-2 w-48 bg-black border-gray-700">
                <CardContent className="p-2">
                  <div className="grid grid-cols-2 gap-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => {
                        onSpeedChange(1);
                        setShowMoreOptions(false);
                      }}
                      className="text-white hover:text-gray-300 text-xs"
                    >
                      <Zap className="h-4 w-4 mr-1" />
                      1x
                    </Button>
                    
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={showSettings}
                      className="text-white hover:text-gray-300 text-xs"
                    >
                      <Settings className="h-4 w-4 mr-1" />
                      Settings
                    </Button>
                    
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={showSubtitles}
                      className="text-white hover:text-gray-300 text-xs"
                    >
                      <Captions className="h-4 w-4 mr-1" />
                      Subtitles
                    </Button>
                    
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={onPiP}
                      className="text-white hover:text-gray-300 text-xs"
                    >
                      <PictureInPicture className="h-4 w-4 mr-1" />
                      PiP
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Fullscreen */}
          <Button
            variant="ghost"
            size="sm"
            onClick={onFullscreen}
            className="text-white hover:text-gray-300 p-2 h-auto"
          >
            {isFullscreen ? (
              <Minimize className="h-5 w-5" />
            ) : (
              <Maximize className="h-5 w-5" />
            )}
          </Button>
        </div>
      </div>

      {/* Timeline */}
      <div className="px-4 pb-2 bg-black bg-opacity-90">
        <div className="flex items-center space-x-2 mb-2">
          <span className="text-white text-xs min-w-[40px]">
            {formatTime(currentTime)}
          </span>
          <div className="flex-1">
            <Slider
              value={[currentTime]}
              onValueChange={handleTimelineChange}
              max={duration || 100}
              min={0}
              step={1}
              className="w-full"
            />
          </div>
          <span className="text-white text-xs min-w-[40px] text-right">
            {formatTime(duration)}
          </span>
        </div>
        
        {/* Speed Indicator */}
        {playbackRate !== 1 && (
          <div className="flex justify-center">
            <Badge variant="secondary" className="text-xs">
              {playbackRate}x
            </Badge>
          </div>
        )}
      </div>

      {/* Quick Access Speed Controls */}
      <div className="px-4 pb-2 bg-black bg-opacity-90">
        <div className="flex justify-center space-x-2">
          {playbackRates.map((rate) => (
            <Button
              key={rate}
              variant={playbackRate === rate ? 'default' : 'ghost'}
              size="sm"
              onClick={() => onSpeedChange(rate)}
              className={`text-xs ${playbackRate === rate ? 'bg-blue-600' : 'text-white hover:text-gray-300'}`}
            >
              {rate}x
            </Button>
          ))}
        </div>
      </div>
    </div>
  );
};