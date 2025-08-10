'use client';

import React, { useRef, useEffect, useCallback, useState } from 'react';
import { MediaPlayer, MediaProvider, Poster, type MediaPlayerInstance } from '@vidstack/react';
import { useVideoPlayerStore } from '@/stores/videoPlayerStore';
import { VideoControls } from './VideoControls';
import { VideoTimeline } from './VideoTimeline';
import { VideoVolume } from './VideoVolume';
import { EnhancedVideoSettings } from './EnhancedVideoSettings';
import { EnhancedVideoSubtitles } from './EnhancedVideoSubtitles';
import { SubtitleDisplay } from './SubtitleDisplay';
import { VideoPlaybackControls } from './VideoPlaybackControls';
import { VideoFullscreen } from './VideoFullscreen';
import { VideoPiP } from './VideoPiP';
import { VideoSpeed } from './VideoSpeed';
import { VideoPlayerErrorBoundary } from './VideoPlayerErrorBoundary';
import { CenterSeekControls } from './CenterSeekControls';
import { VideoPlayerProps } from '@/types/videoPlayer';

export const VideoPlayerContainer: React.FC<VideoPlayerProps> = ({
  src,
  poster,
  title = 'Video Player',
  className = '',
}) => {
  const player = useRef<MediaPlayerInstance>(null);
  const store = useVideoPlayerStore();
  
  const hideControlsTimeout = useRef<NodeJS.Timeout | null>(null);

  // Reset hide controls timer
  const resetHideControlsTimer = useCallback(() => {
    store.setShowControls(true);
    if (hideControlsTimeout.current) {
      clearTimeout(hideControlsTimeout.current);
    }
    hideControlsTimeout.current = setTimeout(() => {
      if (store.isPlaying && !store.showSettingsMenu && !store.showSubtitleMenu && !store.showSpeedMenu) {
        store.setShowControls(false);
      }
    }, 3000);
  }, [store.isPlaying, store.showSettingsMenu, store.showSubtitleMenu, store.showSpeedMenu]);

  // Handle user activity
  const handleUserActivity = useCallback(() => {
    resetHideControlsTimer();
  }, [resetHideControlsTimer]);

  // Apply high contrast mode
  useEffect(() => {
    const playerContainer = document.querySelector('.video-player-container');
    if (playerContainer) {
      if (store.highContrast && store.highContrastIntensity > 0) {
        playerContainer.style.filter = `contrast(${100 + store.highContrastIntensity * 100}%)`;
      } else {
        playerContainer.style.filter = '';
      }
    }
  }, [store.highContrast, store.highContrastIntensity]);

  // Apply reduced motion
  useEffect(() => {
    const playerContainer = document.querySelector('.video-player-container');
    if (playerContainer) {
      if (store.reducedMotion) {
        playerContainer.classList.add('reduced-motion-mode');
      } else {
        playerContainer.classList.remove('reduced-motion-mode');
      }
    }
  }, [store.reducedMotion]);

  // Setup event listeners for user activity
  useEffect(() => {
    const handleMouseMove = () => handleUserActivity();
    const handleKeyDown = () => handleUserActivity();
    const handleClick = () => handleUserActivity();

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('click', handleClick);

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('click', handleClick);
    };
  }, [handleUserActivity]);

  // Setup keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!store.keyboardShortcuts) return;
      
      // Prevent default behavior for our handled keys
      const handledKeys = ['Space', 'KeyK', 'KeyF', 'KeyM', 'ArrowLeft', 'ArrowRight', 'KeyJ', 'KeyL', 'Digit0'];
      if (handledKeys.includes(e.code)) {
        e.preventDefault();
      }

      const handleTogglePlay = async () => {
        if (!player.current) return;
        
        try {
          store.setPlaybackError(null);
          
          if (store.isEnded) {
            player.current.currentTime = 0;
            await player.current.play();
          } else if (store.isPlaying) {
            player.current.pause();
          } else {
            await player.current.play();
          }
        } catch (error) {
          console.warn('Playback failed:', error);
          store.setPlaybackError(error instanceof Error ? error.message : 'Playback failed');
        }
      };

      const handleToggleMute = () => {
        if (!player.current) return;
        player.current.muted = !player.current.muted;
      };

      const handleToggleFullscreen = () => {
        if (!player.current) return;
        if (document.fullscreenElement) {
          document.exitFullscreen();
        } else {
          player.current.requestFullscreen();
        }
      };

      const handleSeekVideo = (seconds: number) => {
        if (!player.current) return;
        player.current.currentTime = Math.max(0, Math.min(store.duration, player.current.currentTime + seconds));
      };

      const handleChangePlaybackRate = (rate: number) => {
        if (!player.current) return;
        player.current.playbackRate = rate;
        store.setPlaybackRate(rate);
      };

      switch (e.code) {
        case 'Space':
        case 'KeyK':
          handleTogglePlay();
          break;
        case 'KeyF':
          handleToggleFullscreen();
          break;
        case 'KeyM':
          handleToggleMute();
          break;
        case 'ArrowLeft':
          if (e.shiftKey) {
            handleSeekVideo(-10);
          } else {
            handleSeekVideo(-5);
          }
          break;
        case 'ArrowRight':
          if (e.shiftKey) {
            handleSeekVideo(10);
          } else {
            handleSeekVideo(5);
          }
          break;
        case 'KeyJ':
          handleSeekVideo(-10);
          break;
        case 'KeyL':
          handleSeekVideo(10);
          break;
        case 'Digit0':
          handleChangePlaybackRate(1);
          break;
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [store.keyboardShortcuts, store.skipInterval, store.isEnded, store.isPlaying, store.duration]);

  // Setup media event listeners
  useEffect(() => {
    const playerInstance = player.current;
    if (!playerInstance) return;

    const handlePlay = () => {
      store.setPlaying(true);
      store.setEnded(false);
      resetHideControlsTimer();
    };

    const handlePause = () => {
      store.setPlaying(false);
      store.setShowControls(true);
      if (hideControlsTimeout.current) {
        clearTimeout(hideControlsTimeout.current);
      }
    };

    const handleEnded = () => {
      store.setEnded(true);
      store.setPlaying(false);
      store.setShowControls(true);
      if (hideControlsTimeout.current) {
        clearTimeout(hideControlsTimeout.current);
      }
    };

    const handleTimeUpdate = () => {
      store.setCurrentTime(playerInstance.currentTime);
    };

    const handleDurationChange = () => {
      store.setDuration(playerInstance.duration);
    };

    const handleLoadedMetadata = () => {
      store.setDuration(playerInstance.duration);
    };

    const handleVolumeChange = () => {
      store.setVolume(playerInstance.volume);
      store.setMuted(playerInstance.muted);
    };

    const handleLoadStart = () => {
      store.setLoading(true);
      store.setMediaReady(false);
      store.setPlaybackError(null);
    };

    const handleCanPlay = () => {
      store.setLoading(false);
      store.setMediaReady(true);
      store.setPlaybackError(null);
    };

    const handleLoadedData = () => {
      store.setMediaReady(true);
      store.setPlaybackError(null);
    };

    const handleError = (event: any) => {
      store.setLoading(false);
      store.setMediaReady(false);
      const error = event.detail || event.error || 'Unknown playback error';
      store.setPlaybackError(error.message || 'Media failed to load');
      console.error('Media error:', error);
    };

    const handleWaiting = () => {
      store.setLoading(true);
    };

    const handleCanPlayThrough = () => {
      store.setLoading(false);
      store.setMediaReady(true);
    };

    const handleFullscreenChange = () => {
      const isNowFullscreen = document.fullscreenElement !== null;
      store.setFullscreen(isNowFullscreen);
      
      if (isNowFullscreen) {
        store.setShowFullscreenHint(true);
        setTimeout(() => {
          store.setShowFullscreenHint(false);
        }, 3000);
      } else {
        store.setShowFullscreenHint(false);
      }
    };

    const handlePiPChange = () => {
      store.setPiP(document.pictureInPictureElement !== null);
    };

    // Add event listeners
    playerInstance.addEventListener('play', handlePlay);
    playerInstance.addEventListener('pause', handlePause);
    playerInstance.addEventListener('ended', handleEnded);
    playerInstance.addEventListener('time-update', handleTimeUpdate);
    playerInstance.addEventListener('duration-change', handleDurationChange);
    playerInstance.addEventListener('loadedmetadata', handleLoadedMetadata);
    playerInstance.addEventListener('volume-change', handleVolumeChange);
    playerInstance.addEventListener('load-start', handleLoadStart);
    playerInstance.addEventListener('can-play', handleCanPlay);
    playerInstance.addEventListener('loadeddata', handleLoadedData);
    playerInstance.addEventListener('error', handleError);
    playerInstance.addEventListener('waiting', handleWaiting);
    playerInstance.addEventListener('canplaythrough', handleCanPlayThrough);
    playerInstance.addEventListener('fullscreen-change', handleFullscreenChange);
    playerInstance.addEventListener('picture-in-picture-change', handlePiPChange);

    return () => {
      playerInstance.removeEventListener('play', handlePlay);
      playerInstance.removeEventListener('pause', handlePause);
      playerInstance.removeEventListener('ended', handleEnded);
      playerInstance.removeEventListener('time-update', handleTimeUpdate);
      playerInstance.removeEventListener('duration-change', handleDurationChange);
      playerInstance.removeEventListener('loadedmetadata', handleLoadedMetadata);
      playerInstance.removeEventListener('volume-change', handleVolumeChange);
      playerInstance.removeEventListener('load-start', handleLoadStart);
      playerInstance.removeEventListener('can-play', handleCanPlay);
      playerInstance.removeEventListener('loadeddata', handleLoadedData);
      playerInstance.removeEventListener('error', handleError);
      playerInstance.removeEventListener('waiting', handleWaiting);
      playerInstance.removeEventListener('canplaythrough', handleCanPlayThrough);
      playerInstance.removeEventListener('fullscreen-change', handleFullscreenChange);
      playerInstance.removeEventListener('picture-in-picture-change', handlePiPChange);
      
      if (hideControlsTimeout.current) {
        clearTimeout(hideControlsTimeout.current);
      }
    };
  }, [resetHideControlsTimer, store]);

  // Playback control functions
  const togglePlay = async () => {
    if (!player.current) return;
    
    try {
      store.setPlaybackError(null);
      
      if (store.isEnded) {
        player.current.currentTime = 0;
        await player.current.play();
      } else if (store.isPlaying) {
        player.current.pause();
      } else {
        await player.current.play();
      }
    } catch (error) {
      console.warn('Playback failed:', error);
      store.setPlaybackError(error instanceof Error ? error.message : 'Playback failed');
    }
  };

  const toggleMute = () => {
    if (!player.current) return;
    player.current.muted = !player.current.muted;
  };

  const toggleFullscreen = () => {
    if (!player.current) return;
    if (document.fullscreenElement) {
      document.exitFullscreen();
    } else {
      player.current.requestFullscreen();
    }
  };

  const togglePiP = () => {
    if (!player.current) return;
    if (document.pictureInPictureElement) {
      document.exitPictureInPicture();
    } else {
      player.current.requestPictureInPicture();
    }
  };

  const seekVideo = (seconds: number) => {
    if (!player.current) return;
    player.current.currentTime = Math.max(0, Math.min(store.duration, player.current.currentTime + seconds));
  };

  const changePlaybackRate = (rate: number) => {
    if (!player.current) return;
    player.current.playbackRate = rate;
    store.setPlaybackRate(rate);
  };

  const changeVolume = (volume: number) => {
    if (!player.current) return;
    player.current.volume = Math.max(0, Math.min(1, volume));
    store.setVolume(volume);
  };

  const formatTime = useCallback((seconds: number): string => {
    if (isNaN(seconds)) return '0:00';
    
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const remainingSeconds = Math.floor(seconds % 60);
    
    if (hours > 0) {
      return `${hours}:${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
    }
    
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  }, []);

  const resetPlayerSettings = () => {
    store.reset();
  };

  return (
    <VideoPlayerErrorBoundary
      onRetry={togglePlay}
      onResetSettings={resetPlayerSettings}
      videoTitle={title}
    >
      <div className={`video-player-container relative w-full aspect-video bg-black rounded-lg overflow-hidden ${className}`}>
        <MediaPlayer
          ref={player}
          src={src}
          autoplay={store.autoplay}
          loop={store.loop}
          muted={store.isMuted}
          volume={store.volume}
          playbackRate={store.playbackRate}
          className="w-full h-full"
        >
          <MediaProvider>
            {poster && <Poster src={poster} alt={title} className="w-full h-full object-cover" />}
          </MediaProvider>
        </MediaPlayer>

        {/* Subtitle display */}
        <SubtitleDisplay 
          text="Welcome to the enhanced video player! This is a sample subtitle demonstrating the customization options."
          isVisible={store.isPlaying}
        />

      {/* Loading overlay */}
      {store.isLoading && (
        <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white"></div>
        </div>
      )}

      {/* Error overlay */}
      {store.playbackError && (
        <div className="absolute inset-0 bg-black bg-opacity-80 flex items-center justify-center">
          <div className="text-white text-center p-4">
            <p className="text-lg font-semibold mb-2">Playback Error</p>
            <p className="text-sm mb-4">{store.playbackError}</p>
            <button
              onClick={togglePlay}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors"
            >
              Retry
            </button>
          </div>
        </div>
      )}

      {/* Controls overlay */}
      {store.showControls && (
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300">
          {/* Center controls with play/pause and seeking */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="flex flex-col items-center space-y-4">
              {/* Seeking controls */}
              <CenterSeekControls
                onSeekBackward={() => seekVideo(-10)}
                onSeekForward={() => seekVideo(10)}
                onSeekBackwardLarge={() => seekVideo(-30)}
                onSeekForwardLarge={() => seekVideo(30)}
                isVisible={store.showControls}
              />
              
              {/* Play/Pause button */}
              <button
                onClick={togglePlay}
                className="bg-black bg-opacity-50 hover:bg-opacity-70 rounded-full p-4 transition-all duration-200 transform hover:scale-110"
              >
                {store.isPlaying ? (
                  <svg className="w-12 h-12 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zM7 8a1 1 0 012 0v4a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v4a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                  </svg>
                ) : (
                  <svg className="w-12 h-12 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                  </svg>
                )}
              </button>
            </div>
          </div>

          {/* Bottom controls */}
          <div className="absolute bottom-0 left-0 right-0 p-4">
            <VideoTimeline
              currentTime={store.currentTime}
              duration={store.duration}
              onSeek={seekVideo}
              showTooltip={store.showTimeTooltip}
              tooltipTime={store.tooltipTime}
              tooltipPosition={store.tooltipPosition}
              onTooltipChange={(time, position) => {
                store.setTooltipTime(time);
                store.setTooltipPosition(position);
              }}
            />
            
            <div className="flex items-center justify-between mt-2">
              <div className="flex items-center space-x-4">
                <VideoPlaybackControls
                  isPlaying={store.isPlaying}
                  isEnded={store.isEnded}
                  onPlay={togglePlay}
                  onPause={() => player.current?.pause()}
                  onSeekForward={() => seekVideo(store.skipInterval)}
                  onSeekBackward={() => seekVideo(-store.skipInterval)}
                />
                
                <VideoVolume
                  volume={store.volume}
                  isMuted={store.isMuted}
                  onVolumeChange={changeVolume}
                  onMute={toggleMute}
                  showTooltip={store.showVolumeTooltip}
                />
                
                <div className="text-white text-sm">
                  <span>{formatTime(store.currentTime)}</span>
                  <span className="mx-1">/</span>
                  <span>{formatTime(store.duration)}</span>
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                <VideoSpeed
                  playbackRate={store.playbackRate}
                  onSpeedChange={changePlaybackRate}
                  showMenu={store.showSpeedMenu}
                  onToggleMenu={store.setShowSpeedMenu}
                />
                
                <EnhancedVideoSubtitles />
                
                <EnhancedVideoSettings />
                
                <VideoPiP isPiP={store.isPiP} onToggle={togglePiP} />
                <VideoFullscreen isFullscreen={store.isFullscreen} onToggle={toggleFullscreen} />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Fullscreen hint */}
      {store.showFullscreenHint && (
        <div className="absolute top-4 right-4 bg-black bg-opacity-75 text-white px-3 py-1 rounded-lg text-sm">
          Press ESC to exit fullscreen
        </div>
      )}
      </div>
    </VideoPlayerErrorBoundary>
  );
};

// Helper function to format time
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