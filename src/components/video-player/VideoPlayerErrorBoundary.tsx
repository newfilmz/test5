'use client';

import React, { Component, ErrorInfo, ReactNode } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { AlertTriangle, RefreshCw, Play, Settings } from 'lucide-react';

interface Props {
  children: ReactNode;
  onRetry?: () => void;
  onResetSettings?: () => void;
  videoTitle?: string;
}

interface State {
  hasError: boolean;
  error: Error | null;
  errorType: 'load' | 'playback' | 'network' | 'unknown';
}

export class VideoPlayerErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
      errorType: 'unknown',
    };
  }

  static getDerivedStateFromError(error: Error): State {
    // Determine error type based on error message
    let errorType: 'load' | 'playback' | 'network' | 'unknown' = 'unknown';
    
    const errorMessage = error.message.toLowerCase();
    
    if (errorMessage.includes('load') || errorMessage.includes('404') || errorMessage.includes('not found')) {
      errorType = 'load';
    } else if (errorMessage.includes('play') || errorMessage.includes('decode') || errorMessage.includes('corrupt')) {
      errorType = 'playback';
    } else if (errorMessage.includes('network') || errorMessage.includes('connection') || errorMessage.includes('timeout')) {
      errorType = 'network';
    }

    return {
      hasError: true,
      error,
      errorType,
    };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('VideoPlayerErrorBoundary caught an error:', error, errorInfo);
  }

  handleRetry = () => {
    this.setState({
      hasError: false,
      error: null,
      errorType: 'unknown',
    });
    
    if (this.props.onRetry) {
      this.props.onRetry();
    }
  };

  handleResetSettings = () => {
    this.setState({
      hasError: false,
      error: null,
      errorType: 'unknown',
    });
    
    if (this.props.onResetSettings) {
      this.props.onResetSettings();
    }
  };

  getErrorMessage = () => {
    switch (this.state.errorType) {
      case 'load':
        return {
          title: 'Unable to Load Video',
          description: 'The video could not be loaded. This might be due to an invalid URL or server issues.',
          suggestions: [
            'Check your internet connection',
            'Verify the video URL is correct',
            'Try refreshing the page'
          ]
        };
      case 'playback':
        return {
          title: 'Playback Error',
          description: 'The video failed to play. This could be due to a corrupted file or unsupported format.',
          suggestions: [
            'Try a different browser',
            'Clear your browser cache',
            'Reset player settings'
          ]
        };
      case 'network':
        return {
          title: 'Network Error',
          description: 'Unable to connect to the video server. Please check your internet connection.',
          suggestions: [
            'Check your internet connection',
            'Try refreshing the page',
            'Contact your network administrator'
          ]
        };
      default:
        return {
          title: 'Unexpected Error',
          description: 'An unexpected error occurred while trying to play the video.',
          suggestions: [
            'Try refreshing the page',
            'Reset player settings',
            'Try again later'
          ]
        };
    }
  };

  render() {
    if (this.state.hasError) {
      const errorInfo = this.getErrorMessage();
      const { videoTitle } = this.props;

      return (
        <div className="w-full aspect-video bg-black rounded-lg flex items-center justify-center p-4">
          <Card className="w-full max-w-md bg-black border-gray-700 text-white">
            <CardHeader className="text-center">
              <div className="mx-auto w-12 h-12 bg-red-900 rounded-full flex items-center justify-center mb-4">
                <AlertTriangle className="h-6 w-6 text-red-400" />
              </div>
              <CardTitle className="text-xl text-white">{errorInfo.title}</CardTitle>
              <CardDescription className="text-gray-300">
                {videoTitle && `Video: "${videoTitle}"`}
                <br />
                {errorInfo.description}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Suggestions */}
              <div>
                <h4 className="font-medium text-sm mb-2 text-gray-300">What you can try:</h4>
                <ul className="text-sm text-gray-400 space-y-1">
                  {errorInfo.suggestions.map((suggestion, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <span className="text-gray-500">•</span>
                      {suggestion}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Error Details (in development mode) */}
              {process.env.NODE_ENV === 'development' && this.state.error && (
                <div className="bg-gray-900 p-3 rounded-lg">
                  <h4 className="font-medium text-sm mb-2 text-gray-300">Technical Details:</h4>
                  <p className="text-xs text-red-400 font-mono mb-2">
                    {this.state.error.message}
                  </p>
                  <p className="text-xs text-gray-500">
                    Error Type: {this.state.errorType}
                  </p>
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex flex-col gap-2">
                <Button onClick={this.handleRetry} className="w-full bg-blue-600 hover:bg-blue-700">
                  <Play className="h-4 w-4 mr-2" />
                  Try Again
                </Button>
                <Button onClick={this.handleResetSettings} variant="outline" className="w-full border-gray-600 text-white hover:bg-gray-800">
                  <Settings className="h-4 w-4 mr-2" />
                  Reset Settings
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      );
    }

    return this.props.children;
  }
}

// Hook for handling video-specific errors
export function useVideoErrorHandler() {
  const [error, setError] = React.useState<{
    type: 'load' | 'playback' | 'network' | 'unknown';
    message: string;
    recoverable: boolean;
  } | null>(null);

  const handleError = React.useCallback((
    type: 'load' | 'playback' | 'network' | 'unknown',
    message: string,
    recoverable: boolean = true
  ) => {
    setError({ type, message, recoverable });
  }, []);

  const clearError = React.useCallback(() => {
    setError(null);
  }, []);

  const retry = React.useCallback(() => {
    if (error?.recoverable) {
      setError(null);
      return true;
    }
    return false;
  }, [error]);

  return {
    error,
    handleError,
    clearError,
    retry,
  };
}