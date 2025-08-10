'use client';

import React, { useRef, useEffect } from 'react';
import { useVideoPlayerStore } from '@/stores/videoPlayer';

interface TimelineProps {
  className?: string;
}

export function Timeline({ className = '' }: TimelineProps) {
  const {
    currentTime,
    duration,
    showTimeTooltip,
    tooltipTime,
    tooltipPosition,
    setUIState,
    setState,
  } = useVideoPlayerStore();
  
  const timelineRef = useRef<HTMLInputElement>(null);

  const handleTimeChange = (value: number[]) => {
    setState({ currentTime: value[0] });
  };

  const handleTimelineMouseMove = (e: React.MouseEvent<HTMLInputElement>) => {
    if (!timelineRef.current) return;
    
    const rect = timelineRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const percentage = x / rect.width;
    const time = percentage * duration;
    
    setUIState({
      showTimeTooltip: true,
      tooltipTime: time,
      tooltipPosition: x,
    });
  };

  const handleTimelineMouseLeave = () => {
    setUIState({ showTimeTooltip: false });
  };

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
    <div className={`relative ${className}`}>
      <input
        ref={timelineRef}
        type="range"
        min={0}
        max={duration || 100}
        value={currentTime}
        onChange={(e) => handleTimeChange([parseFloat(e.target.value)])}
        onMouseMove={handleTimelineMouseMove}
        onMouseLeave={handleTimelineMouseLeave}
        className="w-full h-2 bg-gray-600 rounded-lg appearance-none cursor-pointer timeline-slider"
        style={{
          background: `linear-gradient(to right, #ff5500 0%, #ff5500 ${(currentTime / (duration || 1)) * 100}%, #4b5563 ${(currentTime / (duration || 1)) * 100}%, #4b5563 100%)`,
        }}
      />
      
      {showTimeTooltip && (
        <div
          className="absolute bottom-full mb-2 px-2 py-1 bg-black text-white text-xs rounded whitespace-nowrap pointer-events-none"
          style={{
            left: `${tooltipPosition}px`,
            transform: 'translateX(-50%)',
          }}
        >
          {formatTime(tooltipTime)}
        </div>
      )}
    </div>
  );
}