'use client';

import React, { useRef, useEffect, useCallback, useState } from 'react';
import { VideoTimelineProps } from '@/types/videoPlayer';

export const VideoTimeline: React.FC<VideoTimelineProps> = ({
  currentTime,
  duration,
  onSeek,
  showTooltip,
  tooltipTime,
  tooltipPosition,
  onTooltipChange,
}) => {
  const timelineRef = useRef<HTMLInputElement>(null);
  const isDragging = useRef(false);
  const [isHovered, setIsHovered] = useState(false);

  const formatTime = useCallback((seconds: number): string => {
    if (isNaN(seconds) || !isFinite(seconds)) return '0:00';
    
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const remainingSeconds = Math.floor(seconds % 60);
    
    if (hours > 0) {
      return `${hours}:${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
    }
    
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  }, []);

  const handleTimelineChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const newTime = parseFloat(e.target.value);
    if (!isNaN(newTime) && isFinite(newTime)) {
      onSeek(Math.max(0, Math.min(duration, newTime)));
    }
  }, [onSeek, duration]);

  const handleTimelineMouseMove = useCallback((e: React.MouseEvent<HTMLInputElement>) => {
    if (!timelineRef.current) return;
    
    const rect = timelineRef.current.getBoundingClientRect();
    const position = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
    const time = (position / 100) * duration;
    
    onTooltipChange(time, position);
  }, [duration, onTooltipChange]);

  const handleTimelineMouseEnter = useCallback(() => {
    setIsHovered(true);
    onTooltipChange(currentTime, (currentTime / duration) * 100);
  }, [currentTime, duration, onTooltipChange]);

  const handleTimelineMouseLeave = useCallback(() => {
    setIsHovered(false);
    onTooltipChange(0, 0);
  }, [onTooltipChange]);

  const handleMouseDown = useCallback(() => {
    isDragging.current = true;
  }, []);

  const handleMouseUp = useCallback(() => {
    isDragging.current = false;
  }, []);

  // Add global mouse event listeners for dragging
  useEffect(() => {
    const handleGlobalMouseUp = () => {
      isDragging.current = false;
    };

    const handleGlobalMouseMove = (e: MouseEvent) => {
      if (isDragging.current && timelineRef.current) {
        const rect = timelineRef.current.getBoundingClientRect();
        const position = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
        const time = (position / 100) * duration;
        
        if (!isNaN(time) && isFinite(time)) {
          onSeek(Math.max(0, Math.min(duration, time)));
          onTooltipChange(time, position);
        }
      }
    };

    document.addEventListener('mouseup', handleGlobalMouseUp);
    document.addEventListener('mousemove', handleGlobalMouseMove);

    return () => {
      document.removeEventListener('mouseup', handleGlobalMouseUp);
      document.removeEventListener('mousemove', handleGlobalMouseMove);
    };
  }, [duration, onSeek, onTooltipChange]);

  // Add touch event support
  useEffect(() => {
    const handleTouchMove = (e: TouchEvent) => {
      if (isDragging.current && timelineRef.current) {
        e.preventDefault();
        const touch = e.touches[0];
        const rect = timelineRef.current.getBoundingClientRect();
        const position = Math.max(0, Math.min(100, ((touch.clientX - rect.left) / rect.width) * 100));
        const time = (position / 100) * duration;
        
        if (!isNaN(time) && isFinite(time)) {
          onSeek(Math.max(0, Math.min(duration, time)));
          onTooltipChange(time, position);
        }
      }
    };

    const handleTouchEnd = () => {
      isDragging.current = false;
    };

    document.addEventListener('touchmove', handleTouchMove, { passive: false });
    document.addEventListener('touchend', handleTouchEnd);

    return () => {
      document.removeEventListener('touchmove', handleTouchMove);
      document.removeEventListener('touchend', handleTouchEnd);
    };
  }, [duration, onSeek, onTooltipChange]);

  const progressPercentage = duration > 0 ? (currentTime / duration) * 100 : 0;
  const shouldShowHandle = isHovered || isDragging.current;

  return (
    <div className="relative group">
      {/* Timeline track */}
      <div className="relative h-2 bg-gray-600 rounded-full overflow-hidden cursor-pointer">
        {/* Background track */}
        <div className="absolute inset-0 bg-gray-700" />
        
        {/* Progress bar */}
        <div 
          className="absolute h-full bg-blue-500 transition-all duration-100 ease-out"
          style={{ width: `${progressPercentage}%` }}
        />
        
        {/* Buffered indicator (would need actual buffered data) */}
        <div 
          className="absolute h-full bg-gray-500 opacity-30"
          style={{ width: `${Math.min(100, progressPercentage + 15)}%` }}
        />
        
        {/* Timeline input */}
        <input
          ref={timelineRef}
          type="range"
          min="0"
          max={duration || 100}
          value={currentTime}
          onChange={handleTimelineChange}
          onMouseMove={handleTimelineMouseMove}
          onMouseEnter={handleTimelineMouseEnter}
          onMouseLeave={handleTimelineMouseLeave}
          onMouseDown={handleMouseDown}
          onMouseUp={handleMouseUp}
          onTouchStart={handleMouseDown}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer timeline-slider z-10"
          style={{
            WebkitAppearance: 'none',
            appearance: 'none',
            background: 'transparent',
            outline: 'none',
          }}
        />
        
        {/* Timeline handle */}
        {shouldShowHandle && (
          <div 
            className="absolute top-1/2 w-4 h-4 bg-white rounded-full shadow-lg transition-all duration-200 hover:scale-110 z-20"
            style={{ 
              left: `${progressPercentage}%`,
              transform: `translate(-50%, -50%) ${isDragging.current ? 'scale(1.3)' : ''}`,
              opacity: shouldShowHandle ? 1 : 0,
            }}
          />
        )}
      </div>
      
      {/* Time tooltip */}
      {showTooltip && tooltipTime > 0 && (
        <div 
          className="absolute bottom-full mb-2 bg-black bg-opacity-90 text-white text-xs px-2 py-1 rounded whitespace-nowrap pointer-events-none z-30"
          style={{ 
            left: `${Math.max(5, Math.min(95, tooltipPosition))}%`,
            transform: 'translateX(-50%)'
          }}
        >
          {formatTime(tooltipTime)}
          <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-black border-opacity-90"></div>
        </div>
      )}
      
      {/* Chapter markers (would need actual chapter data) */}
      <div className="absolute top-1/2 transform -translate-y-1/2 w-full h-1 pointer-events-none">
        {[0.25, 0.5, 0.75].map((position) => (
          <div
            key={position}
            className="absolute w-1 h-1 bg-white bg-opacity-30 rounded-full"
            style={{ left: `${position * 100}%` }}
          />
        ))}
      </div>
    </div>
  );
};