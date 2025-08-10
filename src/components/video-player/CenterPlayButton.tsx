'use client';

import React from 'react';
import { PlayButton } from './PlayButton';

interface CenterPlayButtonProps {
  className?: string;
}

export function CenterPlayButton({ className = '' }: CenterPlayButtonProps) {
  return (
    <div className={`absolute inset-0 flex items-center justify-center ${className}`}>
      <PlayButton size="lg" />
    </div>
  );
}