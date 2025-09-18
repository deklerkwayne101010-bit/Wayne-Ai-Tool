import { NextRequest, NextResponse } from 'next/server';
import { PropertyData } from '@/types/editor';

export async function POST(request: NextRequest) {
  try {
    const { propertyData, type }: { propertyData: PropertyData; type?: string } = await request.json();

    // Mock AI content suggestions
    const suggestions = [
      {
        id: 'luxury-headline',
        type: 'headline',
        content: 'Experience Luxury Living at Its Finest',
        confidence: 0.92,
        tags: ['luxury', 'premium']
      },
      {
        id: 'family-description',
        type: 'description',
        content: `This beautiful ${propertyData.bedrooms}-bedroom property offers the perfect blend of comfort and style for your growing family.`,
        confidence: 0.85,
        tags: ['family', 'comfort']
      },
      {
        id: 'modern-cta',
        type: 'call-to-action',
        content: 'Schedule Your Private Viewing Today',
        confidence: 0.78,
        tags: ['urgent', 'action']
      },
      {
        id: 'location-highlight',
        type: 'features',
        content: `Located in the heart of ${propertyData.address?.split(',')[1] || 'the area'}, this property offers convenient access to schools, shopping, and entertainment.`,
        confidence: 0.81,
        tags: ['location', 'convenience']
      }
    ];

    // Filter by type if specified
    const filteredSuggestions = type
      ? suggestions.filter(s => s.type === type)
      : suggestions;

    return NextResponse.json({ suggestions: filteredSuggestions });
  } catch (error) {
    console.error('Error generating content suggestions:', error);
    return NextResponse.json(
      { error: 'Failed to generate content suggestions' },
      { status: 500 }
    );
  }
}