import { MediaPlayerInstance, MediaProviderAdapter } from '@vidstack/react';

export interface VideoPlayerProps {
  src: string;
  poster?: string;
  title?: string;
  className?: string;
}

export interface VideoControlsProps {
  player: React.RefObject<MediaPlayerInstance>;
  onPlay: () => void;
  onPause: () => void;
  onSeek: (time: number) => void;
  onVolumeChange: (volume: number) => void;
  onMute: () => void;
  onFullscreen: () => void;
  onPiP: () => void;
  onSpeedChange: (speed: number) => void;
}

export interface VideoTimelineProps {
  currentTime: number;
  duration: number;
  onSeek: (time: number) => void;
  showTooltip: boolean;
  tooltipTime: number;
  tooltipPosition: number;
  onTooltipChange: (time: number, position: number) => void;
}

export interface VideoVolumeProps {
  volume: number;
  isMuted: boolean;
  onVolumeChange: (volume: number) => void;
  onMute: () => void;
  showTooltip: boolean;
}

export interface VideoSettingsProps {
  playbackRate: number;
  onPlaybackRateChange: (rate: number) => void;
  subtitlesEnabled: boolean;
  onSubtitlesToggle: (enabled: boolean) => void;
  subtitleSettings: SubtitleSettings;
  onSubtitleSettingsChange: (settings: SubtitleSettings) => void;
  autoplay: boolean;
  onAutoplayChange: (autoplay: boolean) => void;
  loop: boolean;
  onLoopChange: (loop: boolean) => void;
}

export interface SubtitleSettings {
  language: string;
  size: string;
  color: string;
  background: string;
  fontSize: number;
  backgroundOpacity: number;
  position: number;
  timing: number;
  fontFamily: string;
  textOpacity: number;
  edgeStyle: string;
}

export interface VideoPlaybackControlsProps {
  isPlaying: boolean;
  isEnded: boolean;
  onPlay: () => void;
  onPause: () => void;
  onSeekForward: () => void;
  onSeekBackward: () => void;
}

export interface VideoFullscreenProps {
  isFullscreen: boolean;
  onToggle: () => void;
}

export interface VideoPiPProps {
  isPiP: boolean;
  onToggle: () => void;
}

export interface VideoSpeedProps {
  playbackRate: number;
  onSpeedChange: (speed: number) => void;
  showMenu: boolean;
  onToggleMenu: (show: boolean) => void;
}

export interface VideoSubtitlesProps {
  enabled: boolean;
  language: string;
  settings: SubtitleSettings;
  onToggle: (enabled: boolean) => void;
  onLanguageChange: (language: string) => void;
  onSettingsChange: (settings: SubtitleSettings) => void;
  showMenu: boolean;
  onToggleMenu: (show: boolean) => void;
}

export interface KeyboardShortcut {
  key: string;
  description: string;
  action: () => void;
}

export interface VideoMetadata {
  title?: string;
  duration?: number;
  width?: number;
  height?: number;
  format?: string;
  size?: number;
  bitrate?: number;
  framerate?: number;
  hasAudio?: boolean;
  hasVideo?: boolean;
  createdAt?: Date;
}

export interface PlaylistItem {
  id: string;
  title: string;
  src: string;
  poster?: string;
  duration?: number;
  order: number;
}

export interface VideoAnalytics {
  playCount: number;
  pauseCount: number;
  seekCount: number;
  totalTimeWatched: number;
  averageWatchTime: number;
  completionRate: number;
  lastWatched: Date;
}

export interface AccessibilitySettings {
  highContrast: boolean;
  highContrastIntensity: number;
  reducedMotion: boolean;
  focusIndicator: boolean;
  keyboardShortcuts: boolean;
}

export interface PlaybackSettings {
  autoplay: boolean;
  loop: boolean;
  skipIntro: boolean;
  annotations: boolean;
  skipInterval: number;
  volumeBoost: number;
  normalizeAudio: boolean;
  monoAudio: boolean;
}

export interface VideoError {
  code: string;
  message: string;
  details?: any;
  recoverable: boolean;
}