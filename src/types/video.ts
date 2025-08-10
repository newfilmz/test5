export interface VideoPlayerProps {
  src: string;
  poster?: string;
  title?: string;
  className?: string;
}

export interface VideoPlayerState {
  isPlaying: boolean;
  isEnded: boolean;
  isLoading: boolean;
  currentTime: number;
  duration: number;
  volume: number;
  isMuted: boolean;
  isFullscreen: boolean;
  showControls: boolean;
  playbackRate: number;
  isPiP: boolean;
  isMediaReady: boolean;
  playbackError: string | null;
}

export interface VideoPlayerSettings {
  autoplay: boolean;
  loop: boolean;
  skipIntro: boolean;
  annotations: boolean;
  subtitlesEnabled: boolean;
  subtitleLanguage: string;
  subtitleSize: string;
  subtitleColor: string;
  subtitleBackground: string;
  subtitleFontSize: number;
  subtitleBackgroundOpacity: number;
  subtitlePosition: number;
  subtitleTiming: number;
  subtitleFontFamily: string;
  subtitleTextOpacity: number;
  subtitleEdgeStyle: string;
  highContrast: boolean;
  highContrastIntensity: number;
  reducedMotion: boolean;
  focusIndicator: boolean;
  keyboardShortcuts: boolean;
  skipInterval: number;
  volumeBoost: number;
  normalizeAudio: boolean;
  monoAudio: boolean;
}

export interface VideoPlayerUIState {
  showSpeedMenu: boolean;
  showTimeTooltip: boolean;
  tooltipTime: number;
  tooltipPosition: number;
  showSettingsMenu: boolean;
  showSubtitleMenu: boolean;
  activeSubmenu: string | null;
  showCenterTimeline: boolean;
  centerTimelinePosition: number;
  centerTimelineTime: number;
  showVolumeTooltip: boolean;
  showFullscreenHint: boolean;
}

export interface VideoMetadata {
  title: string;
  duration: number;
  width: number;
  height: number;
  format: string;
  size: number;
  bitrate: number;
  fps: number;
  hasAudio: boolean;
  hasVideo: boolean;
  thumbnailUrl?: string;
}

export interface PlaylistItem {
  id: string;
  title: string;
  src: string;
  poster?: string;
  duration?: number;
  order: number;
}

export interface UserPreferences {
  defaultVolume: number;
  defaultPlaybackRate: number;
  defaultSubtitleLanguage: string;
  theme: 'light' | 'dark' | 'auto';
  autoplay: boolean;
  loop: boolean;
  highContrast: boolean;
  reducedMotion: boolean;
  keyboardShortcuts: boolean;
}