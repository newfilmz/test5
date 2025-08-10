import { NextRequest, NextResponse } from 'next/server';
import ZAI from 'z-ai-web-dev-sdk';
import { db } from '@/lib/db';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { videoId, title, description } = body;

    if (!videoId || !title) {
      return NextResponse.json(
        { error: 'videoId and title are required' },
        { status: 400 }
      );
    }

    // Initialize ZAI
    const zai = await ZAI.create();

    // Create analysis prompt
    const prompt = `Analyze the following video information and provide metadata:

Title: ${title}
Description: ${description || 'No description provided'}

Please provide the following analysis in JSON format:
1. summary: A brief summary of what this video might be about
2. tags: An array of relevant tags (5-10 tags)
3. categories: An array of suitable categories (2-5 categories)
4. sentiment: The overall sentiment (positive, negative, or neutral)
5. complexity: The content complexity (simple, medium, or complex)
6. topics: An array of main topics covered (3-7 topics)
7. keywords: An array of important keywords (5-10 keywords)
8. language: The primary language of the content
9. quality: Estimated quality based on title and description (low, medium, high)

Please respond with only the JSON object, no additional text.`;

    // Get AI analysis
    const completion = await zai.chat.completions.create({
      messages: [
        {
          role: 'system',
          content: 'You are a video content analysis expert. Provide accurate and helpful metadata analysis for videos.',
        },
        {
          role: 'user',
          content: prompt,
        },
      ],
      temperature: 0.3,
      max_tokens: 1000,
    });

    const analysisText = completion.choices[0]?.message?.content;
    
    if (!analysisText) {
      throw new Error('No analysis received from AI');
    }

    // Parse the JSON response
    let analysis;
    try {
      analysis = JSON.parse(analysisText);
    } catch (parseError) {
      console.error('Failed to parse AI response:', parseError);
      // Fallback analysis
      analysis = {
        summary: 'Video analysis unavailable',
        tags: ['video', 'content'],
        categories: ['general'],
        sentiment: 'neutral',
        complexity: 'medium',
        topics: ['general content'],
        keywords: ['video', 'media'],
        language: 'en',
        quality: 'medium',
      };
    }

    // Save analysis to database
    const metadata = await db.videoMetadata.upsert({
      where: { videoId },
      update: {
        summary: analysis.summary || null,
        tags: analysis.tags ? JSON.stringify(analysis.tags) : null,
        categories: analysis.categories ? JSON.stringify(analysis.categories) : null,
        sentiment: analysis.sentiment || null,
        complexity: analysis.complexity || null,
        topics: analysis.topics ? JSON.stringify(analysis.topics) : null,
        keywords: analysis.keywords ? JSON.stringify(analysis.keywords) : null,
        language: analysis.language || null,
        quality: analysis.quality || null,
      },
      create: {
        videoId,
        summary: analysis.summary || null,
        tags: analysis.tags ? JSON.stringify(analysis.tags) : null,
        categories: analysis.categories ? JSON.stringify(analysis.categories) : null,
        sentiment: analysis.sentiment || null,
        complexity: analysis.complexity || null,
        topics: analysis.topics ? JSON.stringify(analysis.topics) : null,
        keywords: analysis.keywords ? JSON.stringify(analysis.keywords) : null,
        language: analysis.language || null,
        quality: analysis.quality || null,
      },
    });

    return NextResponse.json({
      analysis,
      metadata,
    });
  } catch (error) {
    console.error('Error analyzing video:', error);
    return NextResponse.json(
      { error: 'Failed to analyze video' },
      { status: 500 }
    );
  }
}