import { NextRequest, NextResponse } from 'next/server';
import ZAI from 'z-ai-web-dev-sdk';
import { db } from '@/lib/db';

export async function POST(request: NextRequest) {
  try {
    const { videoId, videoUrl, title, description } = await request.json();

    if (!videoId || !videoUrl) {
      return NextResponse.json(
        { error: 'Video ID and URL are required' },
        { status: 400 }
      );
    }

    // Initialize ZAI SDK
    const zai = await ZAI.create();

    // Analyze video content using AI
    const analysisPrompt = `
      Analyze the following video information and provide detailed metadata:
      
      Title: ${title || 'Unknown'}
      Description: ${description || 'No description available'}
      URL: ${videoUrl}
      
      Please provide a comprehensive analysis including:
      1. A brief summary of what this video might be about based on the title and description
      2. Relevant tags (comma-separated)
      3. Categories (comma-separated)
      4. Sentiment analysis (positive, negative, or neutral)
      5. Content complexity (simple, medium, or complex)
      6. Main topics covered (comma-separated)
      7. Key keywords (comma-separated)
      8. Estimated content quality (low, medium, high)
      9. Possible language of the content
      10. Whether this content likely has subtitles or captions
      
      Format your response as a JSON object with the following structure:
      {
        "summary": "brief summary",
        "tags": ["tag1", "tag2", "tag3"],
        "categories": ["category1", "category2"],
        "sentiment": "positive/negative/neutral",
        "complexity": "simple/medium/complex",
        "topics": ["topic1", "topic2"],
        "keywords": ["keyword1", "keyword2"],
        "quality": "low/medium/high",
        "language": "detected language",
        "hasSubtitles": true/false,
        "hasCaptions": true/false
      }
    `;

    const completion = await zai.chat.completions.create({
      messages: [
        {
          role: 'system',
          content: 'You are an expert video content analyst. Provide detailed, accurate analysis of video content based on metadata.',
        },
        {
          role: 'user',
          content: analysisPrompt,
        },
      ],
      temperature: 0.3,
      max_tokens: 1000,
    });

    let analysisResult;
    try {
      const content = completion.choices[0]?.message?.content;
      if (content) {
        // Clean the response to ensure it's valid JSON
        const cleanContent = content.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
        analysisResult = JSON.parse(cleanContent);
      } else {
        throw new Error('No content received from AI analysis');
      }
    } catch (parseError) {
      console.error('Failed to parse AI response:', parseError);
      // Fallback analysis
      analysisResult = {
        summary: 'Video analysis unavailable',
        tags: ['video', 'content'],
        categories: ['general'],
        sentiment: 'neutral',
        complexity: 'medium',
        topics: ['general content'],
        keywords: ['video', 'media'],
        quality: 'medium',
        language: 'unknown',
        hasSubtitles: false,
        hasCaptions: false,
      };
    }

    // Save analysis to database
    try {
      await db.videoMetadata.upsert({
        where: { videoId },
        update: {
          summary: analysisResult.summary,
          tags: JSON.stringify(analysisResult.tags || []),
          categories: JSON.stringify(analysisResult.categories || []),
          sentiment: analysisResult.sentiment,
          complexity: analysisResult.complexity,
          topics: JSON.stringify(analysisResult.topics || []),
          keywords: JSON.stringify(analysisResult.keywords || []),
          quality: analysisResult.quality,
          language: analysisResult.language,
          hasSubtitles: analysisResult.hasSubtitles,
          hasCaptions: analysisResult.hasCaptions,
        },
        create: {
          videoId,
          summary: analysisResult.summary,
          tags: JSON.stringify(analysisResult.tags || []),
          categories: JSON.stringify(analysisResult.categories || []),
          sentiment: analysisResult.sentiment,
          complexity: analysisResult.complexity,
          topics: JSON.stringify(analysisResult.topics || []),
          keywords: JSON.stringify(analysisResult.keywords || []),
          quality: analysisResult.quality,
          language: analysisResult.language,
          hasSubtitles: analysisResult.hasSubtitles,
          hasCaptions: analysisResult.hasCaptions,
        },
      });
    } catch (dbError) {
      console.error('Failed to save analysis to database:', dbError);
      // Continue even if database save fails
    }

    return NextResponse.json({
      success: true,
      analysis: analysisResult,
      videoId,
    });
  } catch (error) {
    console.error('Video analysis error:', error);
    return NextResponse.json(
      { error: 'Failed to analyze video' },
      { status: 500 }
    );
  }
}