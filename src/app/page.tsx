'use client';

import { useState } from 'react';
import { VideoPlayer } from '@/components/video-player/VideoPlayer';
import { VideoAnalysis } from '@/components/video-player/VideoAnalysis';
import { VideoMetadata } from '@/components/video-player/VideoMetadata';
import { VideoBrowser } from '@/components/video-player/VideoBrowser';
import { PlaylistManager } from '@/components/video-player/PlaylistManager';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

export default function Home() {
  const [currentVideo, setCurrentVideo] = useState<{
    id: string;
    src: string;
    poster?: string;
    title: string;
  }>({
    id: 'big-buck-bunny',
    src: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    poster: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/BigBuckBunny.jpg',
    title: 'Big Buck Bunny',
  });

  const handleVideoSelect = (video: any) => {
    setCurrentVideo({
      id: video.id,
      src: video.src,
      poster: video.poster,
      title: video.title,
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-4">
            Enhanced Video Player
          </h1>
          <p className="text-lg text-muted-foreground">
            Built with Next.js, Vidstack, and shadcn/ui
          </p>
        </div>

        <div className="max-w-4xl mx-auto mb-8">
          <VideoPlayer
            src={currentVideo.src}
            poster={currentVideo.poster}
            title={currentVideo.title}
            className="w-full aspect-video"
          />
        </div>

        {/* AI Analysis Section */}
        <div className="max-w-4xl mx-auto mb-8">
          <VideoAnalysis
            videoId={currentVideo.id}
            videoUrl={currentVideo.src}
            title={currentVideo.title}
            description="A large and lovable rabbit deals with three tiny rodents. The animated short film was made by the Blender Institute."
          />
        </div>

        {/* Video Metadata Section */}
        <div className="max-w-4xl mx-auto mb-8">
          <VideoMetadata
            videoId={currentVideo.id}
            videoUrl={currentVideo.src}
            title={currentVideo.title}
            description="A large and lovable rabbit deals with three tiny rodents. The animated short film was made by the Blender Institute."
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <Tabs defaultValue="browser" className="w-full">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="browser">Video Library</TabsTrigger>
                <TabsTrigger value="controls">Controls Info</TabsTrigger>
              </TabsList>
              
              <TabsContent value="browser" className="mt-6">
                <VideoBrowser
                  onVideoSelect={handleVideoSelect}
                  currentVideoId={currentVideo.id}
                />
              </TabsContent>
              
              <TabsContent value="controls" className="mt-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>Player Controls</CardTitle>
                      <CardDescription>
                        Intuitive controls for the best viewing experience
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2 text-sm">
                        <li>• Play/Pause with center button</li>
                        <li>• Volume control with mute toggle</li>
                        <li>• Timeline scrubbing with preview</li>
                        <li>• Fullscreen support</li>
                        <li>• Picture-in-Picture mode</li>
                        <li>• Playback speed control</li>
                        <li>• Auto-hiding controls</li>
                      </ul>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Keyboard Shortcuts</CardTitle>
                      <CardDescription>
                        Navigate videos efficiently with keyboard
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2 text-sm">
                        <li>• <kbd className="bg-muted px-1 rounded text-xs">Space</kbd> - Play/Pause</li>
                        <li>• <kbd className="bg-muted px-1 rounded text-xs">F</kbd> - Fullscreen</li>
                        <li>• <kbd className="bg-muted px-1 rounded text-xs">M</kbd> - Mute/Unmute</li>
                        <li>• <kbd className="bg-muted px-1 rounded text-xs">←/→</kbd> - Seek ±5s</li>
                        <li>• <kbd className="bg-muted px-1 rounded text-xs">J/L</kbd> - Seek ±10s</li>
                        <li>• <kbd className="bg-muted px-1 rounded text-xs">0</kbd> - Reset speed</li>
                      </ul>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>
            </Tabs>
          </div>
          
          <div>
            <PlaylistManager
              videoId={currentVideo.id}
              onPlayVideo={(videoId) => {
                // This would typically fetch the video details and play it
                console.log('Play video:', videoId);
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}