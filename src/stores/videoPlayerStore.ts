import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';

export interface VideoPlayerState {
  // Playback state
  isPlaying: boolean;
  isEnded: boolean;
  isLoading: boolean;
  currentTime: number;
  duration: number;
  volume: number;
  isMuted: boolean;
  playbackRate: number;
  
  // UI state
  isFullscreen: boolean;
  showControls: boolean;
  isPiP: boolean;
  showSettingsMenu: boolean;
  showSpeedMenu: boolean;
  showSubtitleMenu: boolean;
  activeSubmenu: string | null;
  showTimeTooltip: boolean;
  tooltipTime: number;
  tooltipPosition: number;
  showCenterTimeline: boolean;
  centerTimelinePosition: number;
  centerTimelineTime: number;
  showVolumeTooltip: boolean;
  showFullscreenHint: boolean;
  
  // Subtitle settings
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
  
  // Playback settings
  autoplay: boolean;
  loop: boolean;
  skipIntro: boolean;
  annotations: boolean;
  skipInterval: number;
  volumeBoost: number;
  normalizeAudio: boolean;
  monoAudio: boolean;
  
  // Accessibility
  highContrast: boolean;
  highContrastIntensity: number;
  reducedMotion: boolean;
  focusIndicator: boolean;
  keyboardShortcuts: boolean;
  
  // Media state
  isMediaReady: boolean;
  playbackError: string | null;
  
  // Actions
  setPlaying: (playing: boolean) => void;
  setEnded: (ended: boolean) => void;
  setLoading: (loading: boolean) => void;
  setCurrentTime: (time: number) => void;
  setDuration: (duration: number) => void;
  setVolume: (volume: number) => void;
  setMuted: (muted: boolean) => void;
  setPlaybackRate: (rate: number) => void;
  setFullscreen: (fullscreen: boolean) => void;
  setShowControls: (show: boolean) => void;
  setPiP: (pip: boolean) => void;
  setShowSettingsMenu: (show: boolean) => void;
  setShowSpeedMenu: (show: boolean) => void;
  setShowSubtitleMenu: (show: boolean) => void;
  setActiveSubmenu: (submenu: string | null) => void;
  setShowTimeTooltip: (show: boolean) => void;
  setTooltipTime: (time: number) => void;
  setTooltipPosition: (position: number) => void;
  setShowCenterTimeline: (show: boolean) => void;
  setCenterTimelinePosition: (position: number) => void;
  setCenterTimelineTime: (time: number) => void;
  setShowVolumeTooltip: (show: boolean) => void;
  setShowFullscreenHint: (show: boolean) => void;
  setSubtitlesEnabled: (enabled: boolean) => void;
  setSubtitleLanguage: (language: string) => void;
  setSubtitleSize: (size: string) => void;
  setSubtitleColor: (color: string) => void;
  setSubtitleBackground: (background: string) => void;
  setSubtitleFontSize: (size: number) => void;
  setSubtitleBackgroundOpacity: (opacity: number) => void;
  setSubtitlePosition: (position: number) => void;
  setSubtitleTiming: (timing: number) => void;
  setSubtitleFontFamily: (family: string) => void;
  setSubtitleTextOpacity: (opacity: number) => void;
  setSubtitleEdgeStyle: (style: string) => void;
  setAutoplay: (autoplay: boolean) => void;
  setLoop: (loop: boolean) => void;
  setSkipIntro: (skip: boolean) => void;
  setAnnotations: (enabled: boolean) => void;
  setSkipInterval: (interval: number) => void;
  setVolumeBoost: (boost: number) => void;
  setNormalizeAudio: (normalize: boolean) => void;
  setMonoAudio: (mono: boolean) => void;
  setHighContrast: (enabled: boolean) => void;
  setHighContrastIntensity: (intensity: number) => void;
  setReducedMotion: (reduced: boolean) => void;
  setFocusIndicator: (enabled: boolean) => void;
  setKeyboardShortcuts: (enabled: boolean) => void;
  setMediaReady: (ready: boolean) => void;
  setPlaybackError: (error: string | null) => void;
  reset: () => void;
}

const initialState = {
  // Playback state
  isPlaying: false,
  isEnded: false,
  isLoading: false,
  currentTime: 0,
  duration: 0,
  volume: 0.5,
  isMuted: false,
  playbackRate: 1,
  
  // UI state
  isFullscreen: false,
  showControls: true,
  isPiP: false,
  showSettingsMenu: false,
  showSpeedMenu: false,
  showSubtitleMenu: false,
  activeSubmenu: null,
  showTimeTooltip: false,
  tooltipTime: 0,
  tooltipPosition: 0,
  showCenterTimeline: false,
  centerTimelinePosition: 0,
  centerTimelineTime: 0,
  showVolumeTooltip: false,
  showFullscreenHint: false,
  
  // Subtitle settings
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
  
  // Playback settings
  autoplay: false,
  loop: false,
  skipIntro: true,
  annotations: true,
  skipInterval: 10,
  volumeBoost: 1.0,
  normalizeAudio: false,
  monoAudio: false,
  
  // Accessibility
  highContrast: false,
  highContrastIntensity: 0.5,
  reducedMotion: false,
  focusIndicator: true,
  keyboardShortcuts: true,
  
  // Media state
  isMediaReady: false,
  playbackError: null,
};

export const useVideoPlayerStore = create<VideoPlayerState>()(
  devtools(
    persist(
      (set, get) => ({
        ...initialState,
        
        // Playback actions
        setPlaying: (playing) => set({ isPlaying: playing }),
        setEnded: (ended) => set({ isEnded: ended }),
        setLoading: (loading) => set({ isLoading: loading }),
        setCurrentTime: (time) => set({ currentTime: time }),
        setDuration: (duration) => set({ duration }),
        setVolume: (volume) => set({ volume }),
        setMuted: (muted) => set({ isMuted: muted }),
        setPlaybackRate: (rate) => set({ playbackRate: rate }),
        
        // UI actions
        setFullscreen: (fullscreen) => set({ isFullscreen: fullscreen }),
        setShowControls: (show) => set({ showControls: show }),
        setPiP: (pip) => set({ isPiP: pip }),
        setShowSettingsMenu: (show) => set({ showSettingsMenu: show }),
        setShowSpeedMenu: (show) => set({ showSpeedMenu: show }),
        setShowSubtitleMenu: (show) => set({ showSubtitleMenu: show }),
        setActiveSubmenu: (submenu) => set({ activeSubmenu: submenu }),
        setShowTimeTooltip: (show) => set({ showTimeTooltip: show }),
        setTooltipTime: (time) => set({ tooltipTime: time }),
        setTooltipPosition: (position) => set({ tooltipPosition: position }),
        setShowCenterTimeline: (show) => set({ showCenterTimeline: show }),
        setCenterTimelinePosition: (position) => set({ centerTimelinePosition: position }),
        setCenterTimelineTime: (time) => set({ centerTimelineTime: time }),
        setShowVolumeTooltip: (show) => set({ showVolumeTooltip: show }),
        setShowFullscreenHint: (show) => set({ showFullscreenHint: show }),
        
        // Subtitle actions
        setSubtitlesEnabled: (enabled) => set({ subtitlesEnabled: enabled }),
        setSubtitleLanguage: (language) => set({ subtitleLanguage: language }),
        setSubtitleSize: (size) => set({ subtitleSize: size }),
        setSubtitleColor: (color) => set({ subtitleColor: color }),
        setSubtitleBackground: (background) => set({ subtitleBackground: background }),
        setSubtitleFontSize: (size) => set({ subtitleFontSize: size }),
        setSubtitleBackgroundOpacity: (opacity) => set({ subtitleBackgroundOpacity: opacity }),
        setSubtitlePosition: (position) => set({ subtitlePosition: position }),
        setSubtitleTiming: (timing) => set({ subtitleTiming: timing }),
        setSubtitleFontFamily: (family) => set({ subtitleFontFamily: family }),
        setSubtitleTextOpacity: (opacity) => set({ subtitleTextOpacity: opacity }),
        setSubtitleEdgeStyle: (style) => set({ subtitleEdgeStyle: style }),
        
        // Playback settings actions
        setAutoplay: (autoplay) => set({ autoplay }),
        setLoop: (loop) => set({ loop }),
        setSkipIntro: (skip) => set({ skipIntro: skip }),
        setAnnotations: (enabled) => set({ annotations: enabled }),
        setSkipInterval: (interval) => set({ skipInterval: interval }),
        setVolumeBoost: (boost) => set({ volumeBoost: boost }),
        setNormalizeAudio: (normalize) => set({ normalizeAudio: normalize }),
        setMonoAudio: (mono) => set({ monoAudio: mono }),
        
        // Accessibility actions
        setHighContrast: (enabled) => set({ highContrast: enabled }),
        setHighContrastIntensity: (intensity) => set({ highContrastIntensity: intensity }),
        setReducedMotion: (reduced) => set({ reducedMotion: reduced }),
        setFocusIndicator: (enabled) => set({ focusIndicator: enabled }),
        setKeyboardShortcuts: (enabled) => set({ keyboardShortcuts: enabled }),
        
        // Media state actions
        setMediaReady: (ready) => set({ isMediaReady: ready }),
        setPlaybackError: (error) => set({ playbackError: error }),
        
        // Reset action
        reset: () => set(initialState),
      }),
      {
        name: 'video-player-storage',
        partialize: (state) => ({
          // Persist user preferences
          volume: state.volume,
          isMuted: state.isMuted,
          playbackRate: state.playbackRate,
          subtitlesEnabled: state.subtitlesEnabled,
          subtitleLanguage: state.subtitleLanguage,
          subtitleSize: state.subtitleSize,
          subtitleColor: state.subtitleColor,
          subtitleBackground: state.subtitleBackground,
          subtitleFontSize: state.subtitleFontSize,
          subtitleBackgroundOpacity: state.subtitleBackgroundOpacity,
          subtitlePosition: state.subtitlePosition,
          subtitleTiming: state.subtitleTiming,
          subtitleFontFamily: state.subtitleFontFamily,
          subtitleTextOpacity: state.subtitleTextOpacity,
          subtitleEdgeStyle: state.subtitleEdgeStyle,
          autoplay: state.autoplay,
          loop: state.loop,
          skipIntro: state.skipIntro,
          annotations: state.annotations,
          skipInterval: state.skipInterval,
          volumeBoost: state.volumeBoost,
          normalizeAudio: state.normalizeAudio,
          monoAudio: state.monoAudio,
          highContrast: state.highContrast,
          highContrastIntensity: state.highContrastIntensity,
          reducedMotion: state.reducedMotion,
          focusIndicator: state.focusIndicator,
          keyboardShortcuts: state.keyboardShortcuts,
        }),
      }
    ),
    {
      name: 'video-player-store',
    }
  )
);