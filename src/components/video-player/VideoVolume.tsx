'use client';

import React, { useRef, useEffect, useCallback, useState } from 'react';
import { VideoVolumeProps } from '@/types/videoPlayer';

export const VideoVolume: React.FC<VideoVolumeProps> = ({
  volume,
  isMuted,
  onVolumeChange,
  onMute,
  showTooltip,
}) => {
  const volumeRef = useRef<HTMLInputElement>(null);
  const isDragging = useRef(false);
  const [isHovered, setIsHovered] = useState(false);
  const [previousVolume, setPreviousVolume] = useState(volume);

  const handleVolumeChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const newVolume = parseFloat(e.target.value);
    if (!isNaN(newVolume) && isFinite(newVolume)) {
      const clampedVolume = Math.max(0, Math.min(1, newVolume));
      onVolumeChange(clampedVolume);
      
      // Unmute if volume is changed while muted
      if (isMuted && clampedVolume > 0) {
        onMute();
      }
    }
  }, [onVolumeChange, isMuted, onMute]);

  const handleVolumeMouseDown = useCallback(() => {
    isDragging.current = true;
  }, []);

  const handleVolumeMouseUp = useCallback(() => {
    isDragging.current = false;
  }, []);

  // Add global mouse event listeners for dragging
  useEffect(() => {
    const handleGlobalMouseUp = () => {
      isDragging.current = false;
    };

    const handleGlobalMouseMove = (e: MouseEvent) => {
      if (isDragging.current && volumeRef.current) {
        const rect = volumeRef.current.getBoundingClientRect();
        const position = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
        onVolumeChange(position);
        
        // Unmute if volume is changed while muted
        if (isMuted && position > 0) {
          onMute();
        }
      }
    };

    document.addEventListener('mouseup', handleGlobalMouseUp);
    document.addEventListener('mousemove', handleGlobalMouseMove);

    return () => {
      document.removeEventListener('mouseup', handleGlobalMouseUp);
      document.removeEventListener('mousemove', handleGlobalMouseMove);
    };
  }, [onVolumeChange, isMuted, onMute]);

  // Store previous volume when muting
  useEffect(() => {
    if (isMuted && volume > 0) {
      setPreviousVolume(volume);
    }
  }, [isMuted, volume]);

  const handleMuteToggle = useCallback(() => {
    if (isMuted) {
      // Unmute and restore previous volume
      onVolumeChange(previousVolume);
      onMute();
    } else {
      // Mute and store current volume
      setPreviousVolume(volume);
      onMute();
    }
  }, [isMuted, volume, previousVolume, onVolumeChange, onMute]);

  const getVolumeIcon = useCallback(() => {
    const displayVolume = isMuted ? 0 : volume;
    
    if (displayVolume === 0) {
      return (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M9.383 3.076A1 1 0 0110 4v12a1 1 0 01-1.707.707L4.586 13H2a1 1 0 01-1-1V8a1 1 0 011-1h2.586l3.707-3.707a1 1 0 011.09-.217zM12.293 7.293a1 1 0 011.414 0L15 8.586l1.293-1.293a1 1 0 111.414 1.414L16.414 10l1.293 1.293a1 1 0 01-1.414 1.414L15 11.414l-1.293 1.293a1 1 0 01-1.414-1.414L13.586 10l-1.293-1.293a1 1 0 010-1.414z" clipRule="evenodd" />
        </svg>
      );
    } else if (displayVolume < 0.33) {
      return (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M9.383 3.076A1 1 0 0110 4v12a1 1 0 01-1.707.707L4.586 13H2a1 1 0 01-1-1V8a1 1 0 011-1h2.586l3.707-3.707a1 1 0 011.09-.217z" clipRule="evenodd" />
        </svg>
      );
    } else if (displayVolume < 0.66) {
      return (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M9.383 3.076A1 1 0 0110 4v12a1 1 0 01-1.707.707L4.586 13H2a1 1 0 01-1-1V8a1 1 0 011-1h2.586l3.707-3.707a1 1 0 011.09-.217zM11.828 5.757a1 1 0 011.415 0A5.983 5.983 0 0116 10a5.984 5.983 0 01-2.757 4.243 1 1 0 01-1.415-1.415A3.984 3.984 0 0014 10a3.983 3.983 0 00-2.172-3.828 1 1 0 010-1.415z" clipRule="evenodd" />
        </svg>
      );
    } else {
      return (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M9.383 3.076A1 1 0 0110 4v12a1 1 0 01-1.707.707L4.586 13H2a1 1 0 01-1-1V8a1 1 0 011-1h2.586l3.707-3.707a1 1 0 011.09-.217zM12.293 7.293a1 1 0 011.414 0L15 8.586l1.293-1.293a1 1 0 111.414 1.414L16.414 10l1.293 1.293a1 1 0 01-1.414 1.414L15 11.414l-1.293 1.293a1 1 0 01-1.414-1.414L13.586 10l-1.293-1.293a1 1 0 010-1.414z" clipRule="evenodd" />
        </svg>
      );
    }
  }, [isMuted, volume]);

  const handleVolumeWheel = useCallback((e: React.WheelEvent) => {
    e.preventDefault();
    const delta = e.deltaY > 0 ? -0.05 : 0.05; // Smaller steps for better control
    const newVolume = Math.max(0, Math.min(1, volume + delta));
    onVolumeChange(newVolume);
    
    // Unmute if volume is changed while muted
    if (isMuted && newVolume > 0) {
      onMute();
    }
  }, [volume, onVolumeChange, isMuted, onMute]);

  const handleVolumeSliderClick = useCallback((e: React.MouseEvent<HTMLInputElement>) => {
    if (!volumeRef.current) return;
    
    const rect = volumeRef.current.getBoundingClientRect();
    const position = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    onVolumeChange(position);
    
    // Unmute if volume is changed while muted
    if (isMuted && position > 0) {
      onMute();
    }
  }, [onVolumeChange, isMuted, onMute]);

  const displayVolume = isMuted ? 0 : volume;

  return (
    <div className="flex items-center space-x-2 group relative">
      <button
        onClick={handleMuteToggle}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="text-white hover:text-gray-300 transition-colors p-1 rounded-full hover:bg-white hover:bg-opacity-10"
        onWheel={handleVolumeWheel}
        title={isMuted ? "Unmute" : "Mute"}
      >
        {getVolumeIcon()}
      </button>
      
      {/* Volume slider container */}
      <div 
        className="flex items-center opacity-0 group-hover:opacity-100 transition-opacity duration-200"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Volume track background */}
        <div className="relative w-24 h-1 bg-gray-600 rounded-full overflow-hidden">
          {/* Volume fill */}
          <div 
            className="absolute h-full bg-blue-500 transition-all duration-150 ease-out"
            style={{ width: `${displayVolume * 100}%` }}
          />
          
          {/* Volume input */}
          <input
            ref={volumeRef}
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={displayVolume}
            onChange={handleVolumeChange}
            onClick={handleVolumeSliderClick}
            onMouseDown={handleVolumeMouseDown}
            onMouseUp={handleVolumeMouseUp}
            onWheel={handleVolumeWheel}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
            style={{
              WebkitAppearance: 'none',
              appearance: 'none',
              background: 'transparent',
              outline: 'none',
            }}
          />
          
          {/* Volume handle */}
          {(isHovered || isDragging.current) && (
            <div 
              className="absolute top-1/2 w-3 h-3 bg-white rounded-full shadow-md transition-all duration-150 z-20"
              style={{ 
                left: `${displayVolume * 100}%`,
                transform: `translate(-50%, -50%) ${isDragging.current ? 'scale(1.2)' : ''}`,
              }}
            />
          )}
        </div>
      </div>
      
      {/* Volume tooltip */}
      {showTooltip && (
        <div className="absolute bottom-full mb-2 left-1/2 transform -translate-x-1/2 bg-black bg-opacity-90 text-white text-xs px-2 py-1 rounded whitespace-nowrap pointer-events-none z-30">
          {Math.round(displayVolume * 100)}%
          <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-black border-opacity-90"></div>
        </div>
      )}
      
      {/* Volume level indicator (simplified) */}
      <div className="flex items-center space-x-0.5 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
        {[0.33, 0.66, 1].map((level) => (
          <div
            key={level}
            className={`w-1 h-2 rounded-sm transition-all duration-150 ${
              displayVolume >= level ? 'bg-white' : 'bg-gray-600'
            }`}
          />
        ))}
      </div>
    </div>
  );
};