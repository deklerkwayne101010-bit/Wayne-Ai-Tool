import { NextRequest, NextResponse } from 'next/server';
import { PropertyData } from '@/types/editor';

export async function POST(request: NextRequest) {
  try {
    const { propertyData }: { propertyData: PropertyData } = await request.json();

    // Mock AI layout suggestions based on property data
    const suggestions = [
      {
        id: 'luxury-modern',
        name: 'Luxury Modern',
        description: 'Clean, modern layout perfect for high-end properties',
        layers: [
          {
            id: 'hero-text',
            type: 'text' as const,
            x: 50,
            y: 100,
            width: 400,
            height: 60,
            content: 'LUXURY LIVING',
            fontSize: 48,
            fontFamily: 'Arial',
            fontWeight: 'bold',
            color: '#1a1a1a'
          },
          {
            id: 'price-text',
            type: 'text' as const,
            x: 50,
            y: 180,
            width: 300,
            height: 40,
            content: `R ${propertyData.price}`,
            fontSize: 32,
            fontFamily: 'Arial',
            fontWeight: 'bold',
            color: '#2563eb'
          }
        ],
        score: 0.95,
        tags: ['luxury', 'modern', 'clean']
      },
      {
        id: 'family-friendly',
        name: 'Family Friendly',
        description: 'Warm, inviting layout for family homes',
        layers: [
          {
            id: 'family-text',
            type: 'text' as const,
            x: 50,
            y: 100,
            width: 400,
            height: 60,
            content: 'PERFECT FAMILY HOME',
            fontSize: 36,
            fontFamily: 'Arial',
            fontWeight: 'bold',
            color: '#059669'
          },
          {
            id: 'bedrooms-text',
            type: 'text' as const,
            x: 50,
            y: 180,
            width: 300,
            height: 30,
            content: `${propertyData.bedrooms} Bedrooms • ${propertyData.bathrooms} Bathrooms`,
            fontSize: 18,
            fontFamily: 'Arial',
            color: '#6b7280'
          }
        ],
        score: 0.88,
        tags: ['family', 'warm', 'inviting']
      }
    ];

    return NextResponse.json({ suggestions });
  } catch (error) {
    console.error('Error generating layout suggestions:', error);
    return NextResponse.json(
      { error: 'Failed to generate layout suggestions' },
      { status: 500 }
    );
  }
}