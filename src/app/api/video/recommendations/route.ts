import { NextRequest, NextResponse } from 'next/server';
import ZAI from 'z-ai-web-dev-sdk';
import { db } from '@/lib/db';

export async function POST(request: NextRequest) {
  try {
    const { videoId, userId, currentVideoTags, currentVideoCategories, watchHistory } = await request.json();

    if (!videoId) {
      return NextResponse.json(
        { error: 'Video ID is required' },
        { status: 400 }
      );
    }

    // Initialize ZAI SDK
    const zai = await ZAI.create();

    // Get user's watch history for personalization
    let userPreferences = '';
    if (userId && watchHistory && watchHistory.length > 0) {
      userPreferences = `
        User's recent watch history:
        ${watchHistory.slice(0, 5).map((item: any) => `- ${item.video?.title || 'Unknown video'}`).join('\n')}
        
        User's viewing patterns suggest interest in: ${currentVideoTags?.join(', ') || 'general content'}
      `;
    }

    // Generate recommendations using AI
    const recommendationPrompt = `
      Generate personalized video recommendations based on the following information:
      
      Current Video:
      - ID: ${videoId}
      - Tags: ${currentVideoTags?.join(', ') || 'Not available'}
      - Categories: ${currentVideoCategories?.join(', ') || 'Not available'}
      
      ${userPreferences}
      
      Please provide:
      1. A list of 5 recommended video types/categories that would be similar or complementary
      2. For each recommendation, provide:
         - Title/Category name
         - Reason for recommendation
         - Estimated relevance score (1-10)
         - Target audience
         - Content type (educational, entertainment, documentary, etc.)
      
      Format your response as a JSON object with the following structure:
      {
        "recommendations": [
          {
            "title": "Recommended Video Type 1",
            "reason": "Reason for recommendation",
            "relevanceScore": 8,
            "targetAudience": "General audience",
            "contentType": "educational"
          }
        ]
      }
    `;

    const completion = await zai.chat.completions.create({
      messages: [
        {
          role: 'system',
          content: 'You are an expert content recommendation system. Provide personalized, relevant video recommendations based on user preferences and content analysis.',
        },
        {
          role: 'user',
          content: recommendationPrompt,
        },
      ],
      temperature: 0.4,
      max_tokens: 1200,
    });

    let recommendationsResult;
    try {
      const content = completion.choices[0]?.message?.content;
      if (content) {
        // Clean the response to ensure it's valid JSON
        const cleanContent = content.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
        recommendationsResult = JSON.parse(cleanContent);
      } else {
        throw new Error('No content received from AI recommendations');
      }
    } catch (parseError) {
      console.error('Failed to parse AI recommendations:', parseError);
      // Fallback recommendations
      recommendationsResult = {
        recommendations: [
          {
            title: 'Similar Content',
            reason: 'Based on your current viewing',
            relevanceScore: 7,
            targetAudience: 'General audience',
            contentType: 'general',
          },
        ],
      };
    }

    // Save recommendations to user's preferences or cache (optional)
    // This could be extended to store recommendations in the database

    return NextResponse.json({
      success: true,
      recommendations: recommendationsResult.recommendations,
      videoId,
      userId,
    });
  } catch (error) {
    console.error('Video recommendations error:', error);
    return NextResponse.json(
      { error: 'Failed to generate recommendations' },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const videoId = searchParams.get('videoId');
    const userId = searchParams.get('userId');

    if (!videoId) {
      return NextResponse.json(
        { error: 'Video ID is required' },
        { status: 400 }
      );
    }

    // Get current video metadata from database
    const videoMetadata = await db.videoMetadata.findUnique({
      where: { videoId },
    });

    if (!videoMetadata) {
      return NextResponse.json(
        { error: 'Video metadata not found' },
        { status: 404 }
      );
    }

    // Get user's watch history if userId is provided
    let watchHistory = [];
    if (userId) {
      watchHistory = await db.videoHistory.findMany({
        where: { userId },
        include: {
          video: {
            select: {
              title: true,
              metadata: true,
            },
          },
        },
        orderBy: { lastWatched: 'desc' },
        take: 10,
      });
    }

    // Parse tags and categories from metadata
    const currentVideoTags = videoMetadata.tags ? JSON.parse(videoMetadata.tags) : [];
    const currentVideoCategories = videoMetadata.categories ? JSON.parse(videoMetadata.categories) : [];

    // Generate recommendations using AI
    const response = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL || ''}/api/video/recommendations`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        videoId,
        userId,
        currentVideoTags,
        currentVideoCategories,
        watchHistory,
      }),
    });

    if (!response.ok) {
      throw new Error('Failed to generate recommendations');
    }

    const recommendationsData = await response.json();

    return NextResponse.json({
      success: true,
      recommendations: recommendationsData.recommendations,
      videoMetadata: {
        summary: videoMetadata.summary,
        tags: currentVideoTags,
        categories: currentVideoCategories,
        sentiment: videoMetadata.sentiment,
        complexity: videoMetadata.complexity,
      },
    });
  } catch (error) {
    console.error('Get recommendations error:', error);
    return NextResponse.json(
      { error: 'Failed to get recommendations' },
      { status: 500 }
    );
  }
}