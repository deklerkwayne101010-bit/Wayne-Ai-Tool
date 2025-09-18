import { NextRequest, NextResponse } from 'next/server';
import { PropertyData } from '@/types/editor';

export async function POST(request: NextRequest) {
  try {
    const { propertyData, style }: { propertyData: PropertyData; style?: string } = await request.json();

    // Mock AI-generated color palettes based on property type and style
    const palettes = [
      {
        id: 'modern-blue',
        name: 'Modern Blue',
        colors: ['#1e40af', '#3b82f6', '#60a5fa', '#93c5fd', '#f8fafc'],
        primary: '#1e40af',
        secondary: '#3b82f6',
        accent: '#60a5fa',
        neutral: '#f8fafc',
        tags: ['modern', 'professional', 'trustworthy']
      },
      {
        id: 'warm-earth',
        name: 'Warm Earth Tones',
        colors: ['#92400e', '#d97706', '#f59e0b', '#fed7aa', '#fef3c7'],
        primary: '#92400e',
        secondary: '#d97706',
        accent: '#f59e0b',
        neutral: '#fef3c7',
        tags: ['warm', 'natural', 'inviting']
      },
      {
        id: 'luxury-gold',
        name: 'Luxury Gold',
        colors: ['#1c1917', '#a16207', '#eab308', '#facc15', '#fefce8'],
        primary: '#1c1917',
        secondary: '#a16207',
        accent: '#eab308',
        neutral: '#fefce8',
        tags: ['luxury', 'elegant', 'premium']
      },
      {
        id: 'fresh-green',
        name: 'Fresh Green',
        colors: ['#166534', '#16a34a', '#4ade80', '#bbf7d0', '#f0fdf4'],
        primary: '#166534',
        secondary: '#16a34a',
        accent: '#4ade80',
        neutral: '#f0fdf4',
        tags: ['fresh', 'natural', 'modern']
      },
      {
        id: 'elegant-gray',
        name: 'Elegant Gray',
        colors: ['#111827', '#374151', '#6b7280', '#d1d5db', '#f9fafb'],
        primary: '#111827',
        secondary: '#374151',
        accent: '#6b7280',
        neutral: '#f9fafb',
        tags: ['elegant', 'sophisticated', 'timeless']
      }
    ];

    // Filter by style if specified
    const filteredPalettes = style
      ? palettes.filter(p => p.tags.includes(style))
      : palettes;

    return NextResponse.json({ palettes: filteredPalettes });
  } catch (error) {
    console.error('Error generating color palettes:', error);
    return NextResponse.json(
      { error: 'Failed to generate color palettes' },
      { status: 500 }
    );
  }
}