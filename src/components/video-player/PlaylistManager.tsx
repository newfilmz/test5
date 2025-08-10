'use client';

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Plus, Play, Trash2, Edit, List } from 'lucide-react';
import { db } from '@/lib/db';

interface Playlist {
  id: string;
  name: string;
  description?: string;
  isPublic: boolean;
  videos: PlaylistVideo[];
  createdAt: Date;
  updatedAt: Date;
}

interface PlaylistVideo {
  id: string;
  videoId: string;
  title: string;
  poster?: string;
  order: number;
}

interface PlaylistManagerProps {
  videoId: string;
  onPlayVideo: (videoId: string) => void;
}

export const PlaylistManager: React.FC<PlaylistManagerProps> = ({
  videoId,
  onPlayVideo,
}) => {
  const [playlists, setPlaylists] = useState<Playlist[]>([]);
  const [loading, setLoading] = useState(false);
  const [showCreateDialog, setShowCreateDialog] = useState(false);
  const [newPlaylistName, setNewPlaylistName] = useState('');
  const [newPlaylistDescription, setNewPlaylistDescription] = useState('');
  const [newPlaylistVisibility, setNewPlaylistVisibility] = useState<'private' | 'public'>('private');

  // Mock data for demonstration - in a real app, this would come from an API
  useEffect(() => {
    // Simulate loading playlists
    const mockPlaylists: Playlist[] = [
      {
        id: '1',
        name: 'My Favorites',
        description: 'My favorite videos',
        isPublic: false,
        videos: [
          { id: '1', videoId: 'big-buck-bunny', title: 'Big Buck Bunny', poster: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/BigBuckBunny.jpg', order: 0 },
          { id: '2', videoId: 'elephant-dream', title: 'Elephant Dream', poster: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/ElephantsDream.jpg', order: 1 },
        ],
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: '2',
        name: 'Animation Collection',
        description: 'Animated short films',
        isPublic: true,
        videos: [
          { id: '3', videoId: 'for-bigger-blazes', title: 'For Bigger Blazes', poster: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/ForBiggerBlazes.jpg', order: 0 },
        ],
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ];
    setPlaylists(mockPlaylists);
  }, []);

  const createPlaylist = async () => {
    if (!newPlaylistName.trim()) return;

    setLoading(true);
    try {
      // In a real app, this would be an API call
      const newPlaylist: Playlist = {
        id: Date.now().toString(),
        name: newPlaylistName,
        description: newPlaylistDescription,
        isPublic: newPlaylistVisibility === 'public',
        videos: [],
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      setPlaylists([...playlists, newPlaylist]);
      setNewPlaylistName('');
      setNewPlaylistDescription('');
      setNewPlaylistVisibility('private');
      setShowCreateDialog(false);
    } catch (error) {
      console.error('Failed to create playlist:', error);
    } finally {
      setLoading(false);
    }
  };

  const addToPlaylist = async (playlistId: string) => {
    setLoading(true);
    try {
      // In a real app, this would be an API call
      setPlaylists(playlists.map(playlist => {
        if (playlist.id === playlistId) {
          // Check if video is already in playlist
          const videoExists = playlist.videos.some(v => v.videoId === videoId);
          if (!videoExists) {
            return {
              ...playlist,
              videos: [
                ...playlist.videos,
                {
                  id: Date.now().toString(),
                  videoId,
                  title: 'Current Video',
                  order: playlist.videos.length,
                }
              ],
              updatedAt: new Date(),
            };
          }
        }
        return playlist;
      }));
    } catch (error) {
      console.error('Failed to add to playlist:', error);
    } finally {
      setLoading(false);
    }
  };

  const removeFromPlaylist = async (playlistId: string, videoId: string) => {
    setLoading(true);
    try {
      // In a real app, this would be an API call
      setPlaylists(playlists.map(playlist => {
        if (playlist.id === playlistId) {
          return {
            ...playlist,
            videos: playlist.videos.filter(v => v.videoId !== videoId),
            updatedAt: new Date(),
          };
        }
        return playlist;
      }));
    } catch (error) {
      console.error('Failed to remove from playlist:', error);
    } finally {
      setLoading(false);
    }
  };

  const deletePlaylist = async (playlistId: string) => {
    setLoading(true);
    try {
      // In a real app, this would be an API call
      setPlaylists(playlists.filter(p => p.id !== playlistId));
    } catch (error) {
      console.error('Failed to delete playlist:', error);
    } finally {
      setLoading(false);
    }
  };

  const isVideoInPlaylist = (playlist: Playlist) => {
    return playlist.videos.some(v => v.videoId === videoId);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <List className="h-5 w-5" />
          Playlists
        </CardTitle>
        <CardDescription>
          Manage your video playlists
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Create Playlist Dialog */}
        <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
          <DialogTrigger asChild>
            <Button className="w-full">
              <Plus className="h-4 w-4 mr-2" />
              Create Playlist
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Create New Playlist</DialogTitle>
              <DialogDescription>
                Create a new playlist to organize your videos
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium">Name</label>
                <Input
                  value={newPlaylistName}
                  onChange={(e) => setNewPlaylistName(e.target.value)}
                  placeholder="Enter playlist name"
                />
              </div>
              <div>
                <label className="text-sm font-medium">Description (Optional)</label>
                <Input
                  value={newPlaylistDescription}
                  onChange={(e) => setNewPlaylistDescription(e.target.value)}
                  placeholder="Enter playlist description"
                />
              </div>
              <div>
                <label className="text-sm font-medium">Visibility</label>
                <Select value={newPlaylistVisibility} onValueChange={(value: 'private' | 'public') => setNewPlaylistVisibility(value)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="private">Private</SelectItem>
                    <SelectItem value="public">Public</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex gap-2">
                <Button onClick={createPlaylist} disabled={loading || !newPlaylistName.trim()}>
                  {loading ? 'Creating...' : 'Create'}
                </Button>
                <Button variant="outline" onClick={() => setShowCreateDialog(false)}>
                  Cancel
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>

        {/* Playlist List */}
        <div className="space-y-3">
          {playlists.map((playlist) => (
            <div key={playlist.id} className="border rounded-lg p-3 space-y-2">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h4 className="font-medium">{playlist.name}</h4>
                  {playlist.description && (
                    <p className="text-sm text-gray-600">{playlist.description}</p>
                  )}
                  <div className="flex items-center gap-2 mt-1">
                    <Badge variant={playlist.isPublic ? 'default' : 'secondary'}>
                      {playlist.isPublic ? 'Public' : 'Private'}
                    </Badge>
                    <span className="text-xs text-gray-500">
                      {playlist.videos.length} videos
                    </span>
                  </div>
                </div>
                <div className="flex gap-1">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => addToPlaylist(playlist.id)}
                    disabled={loading || isVideoInPlaylist(playlist)}
                    title={isVideoInPlaylist(playlist) ? 'Already in playlist' : 'Add to playlist'}
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => deletePlaylist(playlist.id)}
                    disabled={loading}
                    title="Delete playlist"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              {/* Playlist Videos */}
              {playlist.videos.length > 0 && (
                <div className="space-y-2">
                  {playlist.videos.map((video) => (
                    <div key={video.id} className="flex items-center gap-2 p-2 bg-gray-50 rounded">
                      {video.poster && (
                        <img
                          src={video.poster}
                          alt={video.title}
                          className="w-12 h-8 object-cover rounded"
                        />
                      )}
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium truncate">{video.title}</p>
                      </div>
                      <div className="flex gap-1">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => onPlayVideo(video.videoId)}
                          title="Play video"
                        >
                          <Play className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => removeFromPlaylist(playlist.id, video.videoId)}
                          disabled={loading}
                          title="Remove from playlist"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        {playlists.length === 0 && (
          <div className="text-center py-8 text-gray-500">
            <List className="h-12 w-12 mx-auto mb-2 opacity-50" />
            <p>No playlists yet</p>
            <p className="text-sm">Create your first playlist to get started</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
};