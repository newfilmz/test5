'use client';

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { LoadingGrid } from '@/components/ui/loading-states';
import { Search, Play, Clock, Eye, Star } from 'lucide-react';

interface Video {
  id: string;
  title: string;
  description?: string;
  src: string;
  poster?: string;
  duration?: number;
  views?: number;
  rating?: number;
  tags?: string[];
  category?: string;
  createdAt?: Date;
}

interface VideoBrowserProps {
  onVideoSelect: (video: Video) => void;
  currentVideoId?: string;
}

export const VideoBrowser: React.FC<VideoBrowserProps> = ({
  onVideoSelect,
  currentVideoId,
}) => {
  const [videos, setVideos] = useState<Video[]>([]);
  const [filteredVideos, setFilteredVideos] = useState<Video[]>([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('recent');

  // Mock video data
  const mockVideos: Video[] = [
    {
      id: 'big-buck-bunny',
      title: 'Big Buck Bunny',
      description: 'A large and lovable rabbit deals with three tiny rodents. The animated short film was made by the Blender Institute.',
      src: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
      poster: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/BigBuckBunny.jpg',
      duration: 596,
      views: 2500000,
      rating: 4.8,
      tags: ['animation', 'blender', 'short film', 'comedy'],
      category: 'Animation',
      createdAt: new Date('2024-01-15'),
    },
    {
      id: 'elephant-dream',
      title: 'Elephant Dream',
      description: 'The first Blender Open Movie from 2006. An experimental film in science fiction style.',
      src: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
      poster: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/ElephantsDream.jpg',
      duration: 653,
      views: 1800000,
      rating: 4.2,
      tags: ['animation', 'blender', 'sci-fi', 'experimental'],
      category: 'Animation',
      createdAt: new Date('2024-01-10'),
    },
    {
      id: 'for-bigger-blazes',
      title: 'For Bigger Blazes',
      description: 'A Google Search commercial about a firefighter who saves the day with Google Search.',
      src: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
      poster: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/ForBiggerBlazes.jpg',
      duration: 15,
      views: 5000000,
      rating: 4.5,
      tags: ['commercial', 'google', 'firefighter', 'search'],
      category: 'Commercial',
      createdAt: new Date('2024-01-20'),
    },
    {
      id: 'for-bigger-escapes',
      title: 'For Bigger Escapes',
      description: 'A Google Search commercial about a traveler who uses Google Search to plan his escape.',
      src: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
      poster: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/ForBiggerEscapes.jpg',
      duration: 15,
      views: 3200000,
      rating: 4.3,
      tags: ['commercial', 'google', 'travel', 'search'],
      category: 'Commercial',
      createdAt: new Date('2024-01-18'),
    },
    {
      id: 'sintel',
      title: 'Sintel',
      description: 'A young woman named Sintel searches for her dragon, Scales.',
      src: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4',
      poster: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/Sintel.jpg',
      duration: 888,
      views: 1200000,
      rating: 4.6,
      tags: ['animation', 'blender', 'fantasy', 'adventure'],
      category: 'Animation',
      createdAt: new Date('2024-01-12'),
    },
    {
      id: 'subaru-outback',
      title: 'Subaru Outback On Street And Dirt',
      description: 'Subaru Outback commercial showing the vehicle on both street and dirt roads.',
      src: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackOnStreetAndDirt.mp4',
      poster: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/SubaruOutbackOnStreetAndDirt.jpg',
      duration: 30,
      views: 800000,
      rating: 4.1,
      tags: ['commercial', 'subaru', 'car', 'automotive'],
      category: 'Commercial',
      createdAt: new Date('2024-01-22'),
    },
  ];

  useEffect(() => {
    // Simulate loading videos
    setLoading(true);
    setTimeout(() => {
      setVideos(mockVideos);
      setFilteredVideos(mockVideos);
      setLoading(false);
    }, 500);
  }, []);

  useEffect(() => {
    // Filter and sort videos
    let filtered = videos;

    // Apply search filter
    if (searchTerm) {
      filtered = filtered.filter(video =>
        video.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        video.description?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        video.tags?.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }

    // Apply category filter
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(video => video.category === selectedCategory);
    }

    // Apply sorting
    filtered = [...filtered].sort((a, b) => {
      switch (sortBy) {
        case 'recent':
          return new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime();
        case 'views':
          return (b.views || 0) - (a.views || 0);
        case 'rating':
          return (b.rating || 0) - (a.rating || 0);
        case 'duration':
          return (b.duration || 0) - (a.duration || 0);
        default:
          return 0;
      }
    });

    setFilteredVideos(filtered);
  }, [videos, searchTerm, selectedCategory, sortBy]);

  const formatDuration = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  const formatViews = (views: number) => {
    if (views >= 1000000) {
      return `${(views / 1000000).toFixed(1)}M`;
    } else if (views >= 1000) {
      return `${(views / 1000).toFixed(1)}K`;
    }
    return views.toString();
  };

  const categories = ['all', ...new Set(videos.map(v => v.category).filter(Boolean))];

  return (
    <Card>
      <CardHeader>
        <CardTitle>Video Library</CardTitle>
        <CardDescription>
          Browse and play videos from our collection
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Search and Filters */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input
              placeholder="Search videos..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <Select value={selectedCategory} onValueChange={setSelectedCategory}>
            <SelectTrigger className="w-full sm:w-[180px]">
              <SelectValue placeholder="Category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              {categories.filter(cat => cat !== 'all').map(category => (
                <SelectItem key={category} value={category}>{category}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger className="w-full sm:w-[160px]">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="recent">Most Recent</SelectItem>
              <SelectItem value="views">Most Viewed</SelectItem>
              <SelectItem value="rating">Highest Rated</SelectItem>
              <SelectItem value="duration">Longest</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Video Grid */}
        {loading ? (
          <LoadingGrid items={4} />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {filteredVideos.map((video) => (
              <div
                key={video.id}
                className={`border rounded-lg overflow-hidden transition-all duration-200 hover:shadow-md cursor-pointer ${
                  currentVideoId === video.id ? 'ring-2 ring-blue-500' : ''
                }`}
                onClick={() => onVideoSelect(video)}
              >
                {/* Video Thumbnail */}
                <div className="relative aspect-video bg-gray-100">
                  {video.poster && (
                    <img
                      src={video.poster}
                      alt={video.title}
                      className="w-full h-full object-cover"
                    />
                  )}
                  <div className="absolute inset-0 bg-black bg-opacity-0 hover:bg-opacity-20 transition-all duration-200 flex items-center justify-center">
                    <Play className="h-12 w-12 text-white opacity-0 hover:opacity-100 transition-opacity duration-200" />
                  </div>
                  
                  {/* Duration Badge */}
                  {video.duration && (
                    <div className="absolute bottom-2 right-2 bg-black bg-opacity-75 text-white text-xs px-2 py-1 rounded">
                      {formatDuration(video.duration)}
                    </div>
                  )}
                  
                  {/* Current Video Indicator */}
                  {currentVideoId === video.id && (
                    <div className="absolute top-2 left-2 bg-blue-500 text-white text-xs px-2 py-1 rounded">
                      Now Playing
                    </div>
                  )}
                </div>

                {/* Video Info */}
                <div className="p-3 space-y-2">
                  <h3 className="font-medium text-sm line-clamp-2">{video.title}</h3>
                  
                  {video.description && (
                    <p className="text-xs text-gray-600 line-clamp-2">{video.description}</p>
                  )}

                  {/* Stats */}
                  <div className="flex items-center justify-between text-xs text-gray-500">
                    <div className="flex items-center gap-2">
                      {video.views && (
                        <div className="flex items-center gap-1">
                          <Eye className="h-3 w-3" />
                          <span>{formatViews(video.views)}</span>
                        </div>
                      )}
                      {video.rating && (
                        <div className="flex items-center gap-1">
                          <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                          <span>{video.rating}</span>
                        </div>
                      )}
                    </div>
                    {video.duration && (
                      <div className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        <span>{formatDuration(video.duration)}</span>
                      </div>
                    )}
                  </div>

                  {/* Tags */}
                  {video.tags && video.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1">
                      {video.tags.slice(0, 3).map((tag, index) => (
                        <Badge key={index} variant="secondary" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                      {video.tags.length > 3 && (
                        <Badge variant="outline" className="text-xs">
                          +{video.tags.length - 3}
                        </Badge>
                      )}
                    </div>
                  )}

                  {/* Category */}
                  {video.category && (
                    <Badge variant="outline" className="text-xs">
                      {video.category}
                    </Badge>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {filteredVideos.length === 0 && !loading && (
          <div className="text-center py-8 text-gray-500">
            <Search className="h-12 w-12 mx-auto mb-2 opacity-50" />
            <p>No videos found</p>
            <p className="text-sm">Try adjusting your search or filters</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
};