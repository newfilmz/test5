'use client';

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { LoadingAnalysis, LoadingGrid } from '@/components/ui/loading-states';
import { Brain, TrendingUp, Clock, Users, Star, Target } from 'lucide-react';

interface VideoAnalysisProps {
  videoId: string;
  videoUrl: string;
  title?: string;
  description?: string;
}

interface AnalysisResult {
  summary: string;
  tags: string[];
  categories: string[];
  sentiment: string;
  complexity: string;
  topics: string[];
  keywords: string[];
  quality: string;
  language: string;
  hasSubtitles: boolean;
  hasCaptions: boolean;
}

interface Recommendation {
  title: string;
  reason: string;
  relevanceScore: number;
  targetAudience: string;
  contentType: string;
}

export const VideoAnalysis: React.FC<VideoAnalysisProps> = ({
  videoId,
  videoUrl,
  title,
  description,
}) => {
  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null);
  const [recommendations, setRecommendations] = useState<Recommendation[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showRecommendations, setShowRecommendations] = useState(false);

  const analyzeVideo = async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/video/analyze', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          videoId,
          videoUrl,
          title,
          description,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to analyze video');
      }

      const data = await response.json();
      setAnalysis(data.analysis);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Analysis failed');
    } finally {
      setLoading(false);
    }
  };

  const getRecommendations = async () => {
    if (!analysis) return;

    setLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/video/recommendations', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          videoId,
          currentVideoTags: analysis.tags,
          currentVideoCategories: analysis.categories,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to get recommendations');
      }

      const data = await response.json();
      setRecommendations(data.recommendations);
      setShowRecommendations(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to get recommendations');
    } finally {
      setLoading(false);
    }
  };

  const getSentimentColor = (sentiment: string) => {
    switch (sentiment.toLowerCase()) {
      case 'positive':
        return 'bg-green-100 text-green-800';
      case 'negative':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getComplexityColor = (complexity: string) => {
    switch (complexity.toLowerCase()) {
      case 'simple':
        return 'bg-blue-100 text-blue-800';
      case 'complex':
        return 'bg-purple-100 text-purple-800';
      default:
        return 'bg-yellow-100 text-yellow-800';
    }
  };

  const getQualityColor = (quality: string) => {
    switch (quality.toLowerCase()) {
      case 'high':
        return 'bg-green-100 text-green-800';
      case 'low':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-yellow-100 text-yellow-800';
    }
  };

  return (
    <div className="space-y-6">
      {/* Analysis Section */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Brain className="h-5 w-5" />
            AI Video Analysis
          </CardTitle>
          <CardDescription>
            Get AI-powered insights about this video content
          </CardDescription>
        </CardHeader>
        <CardContent>
          {!analysis ? (
            <div className="space-y-4">
              <Button onClick={analyzeVideo} disabled={loading}>
                {loading ? 'Analyzing...' : 'Analyze Video'}
              </Button>
              {error && (
                <div className="text-red-500 text-sm">{error}</div>
              )}
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex gap-2">
                <Button onClick={analyzeVideo} disabled={loading} variant="outline" size="sm">
                  {loading ? 'Analyzing...' : 'Re-analyze'}
                </Button>
                <Button onClick={getRecommendations} disabled={loading} variant="outline" size="sm">
                  <TrendingUp className="h-4 w-4 mr-1" />
                  Get Recommendations
                </Button>
              </div>

              {/* Summary */}
              <div>
                <h4 className="font-medium mb-2">Summary</h4>
                <p className="text-sm text-gray-600">{analysis.summary}</p>
              </div>

              {/* Metadata */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div>
                  <h4 className="font-medium mb-2">Sentiment</h4>
                  <Badge className={getSentimentColor(analysis.sentiment)}>
                    {analysis.sentiment}
                  </Badge>
                </div>
                <div>
                  <h4 className="font-medium mb-2">Complexity</h4>
                  <Badge className={getComplexityColor(analysis.complexity)}>
                    {analysis.complexity}
                  </Badge>
                </div>
                <div>
                  <h4 className="font-medium mb-2">Quality</h4>
                  <Badge className={getQualityColor(analysis.quality)}>
                    {analysis.quality}
                  </Badge>
                </div>
                <div>
                  <h4 className="font-medium mb-2">Language</h4>
                  <Badge variant="outline">{analysis.language}</Badge>
                </div>
              </div>

              {/* Tags */}
              <div>
                <h4 className="font-medium mb-2">Tags</h4>
                <div className="flex flex-wrap gap-2">
                  {analysis.tags.map((tag, index) => (
                    <Badge key={index} variant="secondary">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Categories */}
              <div>
                <h4 className="font-medium mb-2">Categories</h4>
                <div className="flex flex-wrap gap-2">
                  {analysis.categories.map((category, index) => (
                    <Badge key={index} variant="outline">
                      {category}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Topics */}
              <div>
                <h4 className="font-medium mb-2">Topics</h4>
                <div className="flex flex-wrap gap-2">
                  {analysis.topics.map((topic, index) => (
                    <Badge key={index} variant="secondary">
                      {topic}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Keywords */}
              <div>
                <h4 className="font-medium mb-2">Keywords</h4>
                <div className="flex flex-wrap gap-2">
                  {analysis.keywords.map((keyword, index) => (
                    <Badge key={index} variant="outline">
                      {keyword}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Accessibility */}
              <div>
                <h4 className="font-medium mb-2">Accessibility</h4>
                <div className="flex gap-4">
                  <div className="flex items-center gap-2">
                    <span className="text-sm">Subtitles:</span>
                    <Badge variant={analysis.hasSubtitles ? 'default' : 'secondary'}>
                      {analysis.hasSubtitles ? 'Available' : 'Not Available'}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm">Captions:</span>
                    <Badge variant={analysis.hasCaptions ? 'default' : 'secondary'}>
                      {analysis.hasCaptions ? 'Available' : 'Not Available'}
                    </Badge>
                  </div>
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Recommendations Section */}
      {showRecommendations && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              Recommended Content
            </CardTitle>
            <CardDescription>
              AI-powered recommendations based on this video
            </CardDescription>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="space-y-4">
                <LoadingAnalysis />
              </div>
            ) : (
              <div className="space-y-4">
                {recommendations.map((rec, index) => (
                  <div key={index} className="border rounded-lg p-4 space-y-2">
                    <div className="flex items-start justify-between">
                      <h4 className="font-medium">{rec.title}</h4>
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        <span className="text-sm font-medium">{rec.relevanceScore}/10</span>
                      </div>
                    </div>
                    <p className="text-sm text-gray-600">{rec.reason}</p>
                    <div className="flex flex-wrap gap-2">
                      <Badge variant="outline" className="text-xs">
                        <Users className="h-3 w-3 mr-1" />
                        {rec.targetAudience}
                      </Badge>
                      <Badge variant="outline" className="text-xs">
                        <Target className="h-3 w-3 mr-1" />
                        {rec.contentType}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
};