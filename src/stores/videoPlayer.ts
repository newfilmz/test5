import { create } from 'zustand';
import { VideoPlayerState, VideoPlayerSettings, VideoPlayerUIState, UserPreferences } from '@/types/video';

interface VideoPlayerStore extends VideoPlayerState, VideoPlayerSettings, VideoPlayerUIState {
  // State setters
  setState: (state: Partial<VideoPlayerState>) => void;
  setSettings: (settings: Partial<VideoPlayerSettings>) => void;
  setUIState: (uiState: Partial<VideoPlayerUIState>) => void;
  
  // Actions
  togglePlay: () => void;
  toggleMute: () => void;
  toggleFullscreen: () => void;
  togglePiP: () => void;
  seekVideo: (seconds: number) => void;
  changePlaybackRate: (rate: number) => void;
  setVolume: (volume: number) => void;
  reset: () => void;
  
  // User preferences
  userPreferences: UserPreferences;
  setUserPreferences: (preferences: Partial<UserPreferences>) => void;
  
  // Playlist
  currentPlaylist: string | null;
  currentPlaylistIndex: number;
  setCurrentPlaylist: (playlistId: string | null, index?: number) => void;
  playNextInPlaylist: () => void;
  playPreviousInPlaylist: () => void;
}

const initialState: VideoPlayerState = {
  isPlaying: false,
  isEnded: false,
  isLoading: false,
  currentTime: 0,
  duration: 0,
  volume: 0.5,
  isMuted: false,
  isFullscreen: false,
  showControls: true,
  playbackRate: 1,
  isPiP: false,
  isMediaReady: false,
  playbackError: null,
};

const initialSettings: VideoPlayerSettings = {
  autoplay: false,
  loop: false,
  skipIntro: true,
  annotations: true,
  subtitlesEnabled: false,
  subtitleLanguage: 'English',
  subtitleSize: 'Medium',
  subtitleColor: 'White',
  subtitleBackground: 'Black',
  subtitleFontSize: 6.5,
  subtitleBackgroundOpacity: 70,
  subtitlePosition: 54,
  subtitleTiming: 2.5,
  subtitleFontFamily: 'sans-serif',
  subtitleTextOpacity: 100,
  subtitleEdgeStyle: 'none',
  highContrast: false,
  highContrastIntensity: 0.5,
  reducedMotion: false,
  focusIndicator: true,
  keyboardShortcuts: true,
  skipInterval: 10,
  volumeBoost: 1.0,
  normalizeAudio: false,
  monoAudio: false,
};

const initialUIState: VideoPlayerUIState = {
  showSpeedMenu: false,
  showTimeTooltip: false,
  tooltipTime: 0,
  tooltipPosition: 0,
  showSettingsMenu: false,
  showSubtitleMenu: false,
  activeSubmenu: null,
  showCenterTimeline: false,
  centerTimelinePosition: 0,
  centerTimelineTime: 0,
  showVolumeTooltip: false,
  showFullscreenHint: false,
};

const defaultUserPreferences: UserPreferences = {
  defaultVolume: 0.5,
  defaultPlaybackRate: 1,
  defaultSubtitleLanguage: 'English',
  theme: 'auto',
  autoplay: false,
  loop: false,
  highContrast: false,
  reducedMotion: false,
  keyboardShortcuts: true,
};

export const useVideoPlayerStore = create<VideoPlayerStore>((set, get) => ({
  // Initial state
  ...initialState,
  ...initialSettings,
  ...initialUIState,
  
  // User preferences
  userPreferences: defaultUserPreferences,
  
  // Playlist state
  currentPlaylist: null,
  currentPlaylistIndex: 0,
  
  // State setters
  setState: (state) => set((prev) => ({ ...prev, ...state })),
  setSettings: (settings) => set((prev) => ({ ...prev, ...settings })),
  setUIState: (uiState) => set((prev) => ({ ...prev, ...uiState })),
  
  // Actions
  togglePlay: () => set((prev) => ({ isPlaying: !prev.isPlaying })),
  toggleMute: () => set((prev) => ({ isMuted: !prev.isMuted })),
  toggleFullscreen: () => set((prev) => ({ isFullscreen: !prev.isFullscreen })),
  togglePiP: () => set((prev) => ({ isPiP: !prev.isPiP })),
  
  seekVideo: (seconds) => set((prev) => ({
    currentTime: Math.max(0, Math.min(prev.duration, prev.currentTime + seconds))
  })),
  
  changePlaybackRate: (rate) => set({ playbackRate: rate }),
  
  setVolume: (volume) => set({ volume: Math.max(0, Math.min(1, volume)) }),
  
  reset: () => set({
    ...initialState,
    ...initialSettings,
    ...initialUIState,
    userPreferences: get().userPreferences,
    currentPlaylist: get().currentPlaylist,
    currentPlaylistIndex: get().currentPlaylistIndex,
  }),
  
  // User preferences
  setUserPreferences: (preferences) => set((prev) => ({
    userPreferences: { ...prev.userPreferences, ...preferences }
  })),
  
  // Playlist
  setCurrentPlaylist: (playlistId, index = 0) => set({
    currentPlaylist: playlistId,
    currentPlaylistIndex: index,
  }),
  
  playNextInPlaylist: () => set((prev) => ({
    currentPlaylistIndex: prev.currentPlaylistIndex + 1,
  })),
  
  playPreviousInPlaylist: () => set((prev) => ({
    currentPlaylistIndex: Math.max(0, prev.currentPlaylistIndex - 1),
  })),
}));