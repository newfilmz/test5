'use client';

import React, { useEffect, useRef } from 'react';
import { useVideoPlayerStore } from '@/stores/videoPlayerStore';

interface SubtitleDisplayProps {
  text?: string;
  isVisible?: boolean;
}

export const SubtitleDisplay: React.FC<SubtitleDisplayProps> = ({ 
  text = 'Sample subtitle text for demonstration', 
  isVisible = true 
}) => {
  const store = useVideoPlayerStore();
  const containerRef = useRef<HTMLDivElement>(null);

  // Apply subtitle settings as CSS custom properties
  useEffect(() => {
    if (containerRef.current) {
      const container = containerRef.current;
      
      // Calculate background opacity
      const backgroundOpacity = store.subtitleBackgroundOpacity / 100;
      const textOpacity = store.subtitleTextOpacity / 100;
      
      // Set CSS custom properties
      container.style.setProperty('--subtitle-position', `${store.subtitlePosition}%`);
      container.style.setProperty('--subtitle-font-size', `${store.subtitleFontSize}em`);
      container.style.setProperty('--subtitle-font-family', store.subtitleFontFamily);
      container.style.setProperty('--subtitle-color', store.subtitleColor);
      container.style.setProperty('--subtitle-text-opacity', textOpacity.toString());
      
      // Handle background
      if (store.subtitleBackground === 'None') {
        container.style.setProperty('--subtitle-background', 'transparent');
      } else if (store.subtitleBackground === 'Transparent') {
        container.style.setProperty('--subtitle-background', 'transparent');
      } else if (store.subtitleBackground === 'Semi-transparent Black') {
        container.style.setProperty('--subtitle-background', `rgba(0, 0, 0, ${backgroundOpacity * 0.5})`);
      } else if (store.subtitleBackground === 'Semi-transparent White') {
        container.style.setProperty('--subtitle-background', `rgba(255, 255, 255, ${backgroundOpacity * 0.5})`);
      } else {
        // Handle regular colors
        const backgroundColors: Record<string, string> = {
          'Black': `rgba(0, 0, 0, ${backgroundOpacity})`,
          'White': `rgba(255, 255, 255, ${backgroundOpacity})`,
          'Gray': `rgba(128, 128, 128, ${backgroundOpacity})`,
        };
        container.style.setProperty('--subtitle-background', backgroundColors[store.subtitleBackground] || `rgba(0, 0, 0, ${backgroundOpacity})`);
      }
      
      // Set edge style class
      const textElement = container.querySelector('.subtitle-text');
      if (textElement) {
        // Remove all edge style classes
        textElement.classList.remove('edge-none', 'edge-raised', 'edge-depressed', 'edge-uniform', 'edge-dropshadow', 'edge-outline');
        // Add the current edge style class
        textElement.classList.add(`edge-${store.subtitleEdgeStyle}`);
      }
    }
  }, [
    store.subtitlePosition,
    store.subtitleFontSize,
    store.subtitleFontFamily,
    store.subtitleColor,
    store.subtitleBackground,
    store.subtitleBackgroundOpacity,
    store.subtitleTextOpacity,
    store.subtitleEdgeStyle,
  ]);

  // Apply high contrast and reduced motion classes
  useEffect(() => {
    if (containerRef.current) {
      if (store.highContrast) {
        containerRef.current.classList.add('high-contrast-mode');
      } else {
        containerRef.current.classList.remove('high-contrast-mode');
      }
      
      if (store.reducedMotion) {
        containerRef.current.classList.add('reduced-motion-mode');
      } else {
        containerRef.current.classList.remove('reduced-motion-mode');
      }
    }
  }, [store.highContrast, store.reducedMotion]);

  if (!store.subtitlesEnabled || !isVisible) {
    return null;
  }

  return (
    <div 
      ref={containerRef}
      className="video-subtitles"
      style={{
        // Set timing for subtitle display
        animationDuration: `${store.subtitleTiming}s`,
      }}
    >
      <div className="subtitle-text">
        {text}
      </div>
    </div>
  );
};