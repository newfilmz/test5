'use client';

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { LoadingMetadata } from '@/components/ui/loading-states';
import { 
  Film, 
  Clock, 
  Calendar, 
  Eye, 
  Star, 
  HardDrive, 
  Monitor, 
  Volume2, 
  FileText,
  RefreshCw,
  Info
} from 'lucide-react';

interface VideoMetadataProps {
  videoId: string;
  videoUrl: string;
  title?: string;
  description?: string;
}

interface Metadata {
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
  codec?: string;
  audioCodec?: string;
  videoCodec?: string;
  aspectRatio?: string;
  fileSize?: string;
  bitrateStr?: string;
}

export const VideoMetadata: React.FC<VideoMetadataProps> = ({
  videoId,
  videoUrl,
  title,
  description,
}) => {
  const [metadata, setMetadata] = useState<Metadata | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const extractMetadata = async () => {
    setLoading(true);
    setError(null);

    try {
      // Create a video element to extract metadata
      const video = document.createElement('video');
      video.src = videoUrl;
      video.crossOrigin = 'anonymous';

      // Wait for metadata to load
      await new Promise((resolve, reject) => {
        video.addEventListener('loadedmetadata', resolve);
        video.addEventListener('error', reject);
        setTimeout(() => reject(new Error('Metadata load timeout')), 10000);
      });

      // Extract basic metadata
      const extractedMetadata: Metadata = {
        title: title || video.title,
        duration: video.duration,
        width: video.videoWidth,
        height: video.videoHeight,
        hasAudio: true, // Assume true for now
        hasVideo: video.videoWidth > 0 && video.videoHeight > 0,
        createdAt: new Date(),
      };

      // Calculate additional metadata
      if (extractedMetadata.width && extractedMetadata.height) {
        const gcd = (a: number, b: number): number => b === 0 ? a : gcd(b, a % b);
        const divisor = gcd(extractedMetadata.width, extractedMetadata.height);
        extractedMetadata.aspectRatio = `${extractedMetadata.width / divisor}:${extractedMetadata.height / divisor}`;
      }

      // Estimate file size (rough calculation)
      if (extractedMetadata.duration) {
        // Estimate based on duration and assumed bitrate
        const estimatedBitrate = 2000; // 2 Mbps average
        const estimatedSizeBytes = (estimatedBitrate * 1000 * extractedMetadata.duration) / 8;
        extractedMetadata.size = estimatedSizeBytes;
        extractedMetadata.fileSize = formatFileSize(estimatedSizeBytes);
        extractedMetadata.bitrate = estimatedBitrate;
        extractedMetadata.bitrateStr = `${estimatedBitrate} kbps`;
      }

      // Add format information based on URL
      const urlExt = videoUrl.split('.').pop()?.toLowerCase();
      extractedMetadata.format = urlExt || 'unknown';

      setMetadata(extractedMetadata);
    } catch (err) {
      console.error('Metadata extraction error:', err);
      setError(err instanceof Error ? err.message : 'Failed to extract metadata');
      
      // Fallback metadata
      setMetadata({
        title: title || 'Unknown Video',
        format: videoUrl.split('.').pop()?.toLowerCase() || 'unknown',
        hasAudio: true,
        hasVideo: true,
        createdAt: new Date(),
      });
    } finally {
      setLoading(false);
    }
  };

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const formatDuration = (seconds: number): string => {
    if (isNaN(seconds)) return '0:00';
    
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const remainingSeconds = Math.floor(seconds % 60);
    
    if (hours > 0) {
      return `${hours}:${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
    }
    
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  useEffect(() => {
    extractMetadata();
  }, [videoId, videoUrl, title]);

  const getResolutionQuality = (width?: number, height?: number): string => {
    if (!width || !height) return 'Unknown';
    
    const pixels = width * height;
    if (pixels >= 3840 * 2160) return '4K';
    if (pixels >= 2560 * 1440) return '1440p';
    if (pixels >= 1920 * 1080) return '1080p';
    if (pixels >= 1280 * 720) return '720p';
    if (pixels >= 854 * 480) return '480p';
    return 'SD';
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Info className="h-5 w-5" />
          Video Metadata
        </CardTitle>
        <CardDescription>
          Technical information about this video
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {/* Refresh Button */}
          <div className="flex justify-end">
            <Button
              onClick={extractMetadata}
              disabled={loading}
              variant="outline"
              size="sm"
            >
              <RefreshCw className={`h-4 w-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
              Refresh
            </Button>
          </div>

          {loading ? (
            <LoadingMetadata />
          ) : error ? (
            <div className="text-center py-4">
              <p className="text-red-500 mb-2">{error}</p>
              <Button onClick={extractMetadata} variant="outline" size="sm">
                Retry
              </Button>
            </div>
          ) : metadata ? (
            <div className="space-y-4">
              {/* Basic Information */}
              <div>
                <h4 className="font-medium mb-2">Basic Information</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div className="flex items-center gap-2">
                    <Film className="h-4 w-4 text-gray-500" />
                    <span className="text-sm">Title:</span>
                    <span className="text-sm font-medium">{metadata.title || 'Unknown'}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-gray-500" />
                    <span className="text-sm">Created:</span>
                    <span className="text-sm font-medium">
                      {metadata.createdAt?.toLocaleDateString() || 'Unknown'}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <FileText className="h-4 w-4 text-gray-500" />
                    <span className="text-sm">Format:</span>
                    <Badge variant="outline">{metadata.format?.toUpperCase() || 'Unknown'}</Badge>
                  </div>
                  {metadata.aspectRatio && (
                    <div className="flex items-center gap-2">
                      <Monitor className="h-4 w-4 text-gray-500" />
                      <span className="text-sm">Aspect Ratio:</span>
                      <span className="text-sm font-medium">{metadata.aspectRatio}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Video Properties */}
              {metadata.hasVideo && (
                <div>
                  <h4 className="font-medium mb-2">Video Properties</h4>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    <div className="text-center p-3 bg-gray-50 rounded-lg">
                      <Monitor className="h-6 w-6 mx-auto mb-1 text-gray-600" />
                      <div className="text-xs text-gray-500">Resolution</div>
                      <div className="text-sm font-medium">
                        {metadata.width && metadata.height 
                          ? `${metadata.width}×${metadata.height}`
                          : 'Unknown'
                        }
                      </div>
                      {metadata.width && metadata.height && (
                        <Badge variant="secondary" className="text-xs mt-1">
                          {getResolutionQuality(metadata.width, metadata.height)}
                        </Badge>
                      )}
                    </div>
                    
                    {metadata.duration !== undefined && (
                      <div className="text-center p-3 bg-gray-50 rounded-lg">
                        <Clock className="h-6 w-6 mx-auto mb-1 text-gray-600" />
                        <div className="text-xs text-gray-500">Duration</div>
                        <div className="text-sm font-medium">
                          {formatDuration(metadata.duration)}
                        </div>
                      </div>
                    )}
                    
                    {metadata.framerate && (
                      <div className="text-center p-3 bg-gray-50 rounded-lg">
                        <Eye className="h-6 w-6 mx-auto mb-1 text-gray-600" />
                        <div className="text-xs text-gray-500">Frame Rate</div>
                        <div className="text-sm font-medium">
                          {metadata.framerate} fps
                        </div>
                      </div>
                    )}
                    
                    {metadata.bitrate && (
                      <div className="text-center p-3 bg-gray-50 rounded-lg">
                        <HardDrive className="h-6 w-6 mx-auto mb-1 text-gray-600" />
                        <div className="text-xs text-gray-500">Bitrate</div>
                        <div className="text-sm font-medium">
                          {metadata.bitrateStr}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Audio Properties */}
              {metadata.hasAudio && (
                <div>
                  <h4 className="font-medium mb-2">Audio Properties</h4>
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                      <Volume2 className="h-4 w-4 text-gray-500" />
                      <span className="text-sm">Audio:</span>
                      <Badge variant="default">Available</Badge>
                    </div>
                    {metadata.audioCodec && (
                      <div className="flex items-center gap-2">
                        <span className="text-sm">Codec:</span>
                        <Badge variant="outline">{metadata.audioCodec}</Badge>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* File Information */}
              <div>
                <h4 className="font-medium mb-2">File Information</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {metadata.fileSize && (
                    <div className="flex items-center gap-2">
                      <HardDrive className="h-4 w-4 text-gray-500" />
                      <span className="text-sm">File Size:</span>
                      <span className="text-sm font-medium">{metadata.fileSize}</span>
                    </div>
                  )}
                  <div className="flex items-center gap-2">
                    <Star className="h-4 w-4 text-gray-500" />
                    <span className="text-sm">Quality:</span>
                    <Badge variant="outline">
                      {metadata.width && metadata.height 
                        ? getResolutionQuality(metadata.width, metadata.height)
                        : 'Unknown'
                      }
                    </Badge>
                  </div>
                </div>
              </div>

              {/* Description */}
              {description && (
                <div>
                  <h4 className="font-medium mb-2">Description</h4>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {description}
                  </p>
                </div>
              )}
            </div>
          ) : null}
        </div>
      </CardContent>
    </Card>
  );
};