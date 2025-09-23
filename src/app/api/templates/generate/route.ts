import { NextRequest, NextResponse } from 'next/server';
import { query, getCurrentUserId } from '@/lib/neon';
import { TemplateGenerationRequest, Template } from '@/types/editor';
import { SAMPLE_TEMPLATES, TEMPLATE_CATEGORIES } from '@/lib/templates';

export async function POST(request: NextRequest) {
  try {
    const userId = await getCurrentUserId(request);
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body: TemplateGenerationRequest = await request.json();
    const { category, propertyType, targetAudience, style, canvasSize, includeElements, propertyData } = body;

    // Validate required fields
    if (!category || !style || !canvasSize || !propertyData) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Simulate AI generation process
    // In production, this would call an AI service
    await new Promise(resolve => setTimeout(resolve, 3000));

    // Create a generated template based on the request
    const categoryData = TEMPLATE_CATEGORIES.find(cat => cat.id === category) || TEMPLATE_CATEGORIES[0];

    const generatedTemplate: Template = {
      id: `ai-generated-${Date.now()}`,
      name: `AI Generated - ${style} ${categoryData.name} Template`,
      description: `AI-generated template optimized for ${style} style and ${targetAudience || 'general'} audience`,
      category: categoryData,
      tags: [style, category, targetAudience || 'general', 'ai-generated'],
      canvasSize,
      isPublic: false,
      isPremium: false,
      authorId: userId,
      authorName: 'AI Assistant',
      downloads: 0,
      rating: 0,
      totalRatings: 0,
      version: '1.0.0',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      metadata: {
        aiGenerated: true,
        targetAudience: targetAudience ? [targetAudience] : [],
        propertyTypes: propertyType ? [propertyType] : [],
        difficulty: 'beginner',
        customizationLevel: 'medium'
      },
      propertyData: {
        price: propertyData.price || '',
        address: propertyData.address || '',
        bedrooms: propertyData.bedrooms || '',
        bathrooms: propertyData.bathrooms || '',
        garages: propertyData.garages || '',
        features: propertyData.features || '',
        agentName: propertyData.agentName || '',
        agentPhone: propertyData.agentPhone || '',
        agentEmail: propertyData.agentEmail || '',
        description: propertyData.description || ''
      },
      layers: generateAILayers(style, canvasSize, includeElements || [], propertyData)
    };

    // Save to database (simulated for now)
    // In production, this would insert into the templates table

    return NextResponse.json({
      template: generatedTemplate,
      estimatedCredits: 10,
      generationTime: 3000
    });
  } catch (error) {
    console.error('Error generating template:', error);
    return NextResponse.json(
      { error: 'Failed to generate template' },
      { status: 500 }
    );
  }
}

function generateAILayers(
  style: string,
  canvasSize: any,
  includeElements: string[],
  propertyData: any
): any[] {
  const layers = [];
  const centerX = canvasSize.width / 2;
  const centerY = canvasSize.height / 2;

  // Background based on style
  let bgFill = '#ffffff';
  if (style === 'modern') bgFill = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
  else if (style === 'warm') bgFill = 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)';
  else if (style === 'cool') bgFill = 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)';
  else if (style === 'elegant') bgFill = 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)';

  layers.push({
    id: 'ai-bg',
    type: 'shape',
    x: 0,
    y: 0,
    width: canvasSize.width,
    height: canvasSize.height,
    shape: 'rectangle',
    fill: bgFill,
    visible: true,
    locked: true
  });

  // Title
  if (includeElements.includes('text')) {
    layers.push({
      id: 'ai-title',
      type: 'text',
      x: centerX - 200,
      y: 80,
      width: 400,
      height: 60,
      content: propertyData.price ? `$${propertyData.price}` : 'Beautiful Property',
      fontSize: style === 'bold' ? 48 : 36,
      fontFamily: style === 'elegant' ? 'serif' : 'Arial Black',
      fontWeight: 'bold',
      color: '#ffffff',
      visible: true,
      locked: false
    });
  }

  // Property details
  if (includeElements.includes('text') && propertyData.address) {
    layers.push({
      id: 'ai-address',
      type: 'text',
      x: centerX - 250,
      y: 160,
      width: 500,
      height: 40,
      content: propertyData.address,
      fontSize: 24,
      fontFamily: 'Arial',
      color: '#ffffff',
      opacity: 0.9,
      visible: true,
      locked: false
    });
  }

  // Property image placeholder
  if (includeElements.includes('image')) {
    layers.push({
      id: 'ai-property-image',
      type: 'image',
      x: centerX - 150,
      y: centerY - 100,
      width: 300,
      height: 200,
      visible: true,
      locked: false
    });
  }

  // Agent info
  if (includeElements.includes('text') && propertyData.agentName) {
    layers.push({
      id: 'ai-agent-info',
      type: 'text',
      x: centerX - 150,
      y: canvasSize.height - 100,
      width: 300,
      height: 60,
      content: `${propertyData.agentName}\n${propertyData.agentPhone || ''}`,
      fontSize: 16,
      fontFamily: 'Arial',
      color: '#ffffff',
      visible: true,
      locked: false
    });
  }

  // Shapes for decoration
  if (includeElements.includes('shapes') && style === 'modern') {
    layers.push({
      id: 'ai-decoration-1',
      type: 'shape',
      x: 50,
      y: 50,
      width: 100,
      height: 100,
      shape: 'circle',
      fill: 'rgba(255, 255, 255, 0.2)',
      visible: true,
      locked: false
    });
  }

  return layers;
}