import { NextRequest, NextResponse } from 'next/server';
import { query, getCurrentUserId } from '@/lib/neon';
import { SAMPLE_TEMPLATES } from '@/lib/templates';
import { Template, TemplateSearchFilters } from '@/types/editor';

// GET /api/templates - List templates with filtering
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = await getCurrentUserId(request);

    // For now, return sample templates
    // In production, this would query the database
    let templates = [...SAMPLE_TEMPLATES];

    // Apply filters
    const category = searchParams.get('category');
    if (category && category !== 'all') {
      templates = templates.filter(t => t.category.id === category);
    }

    const searchTerm = searchParams.get('search');
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      templates = templates.filter(t =>
        t.name.toLowerCase().includes(term) ||
        t.description.toLowerCase().includes(term) ||
        t.tags.some(tag => tag.toLowerCase().includes(term))
      );
    }

    const isPremium = searchParams.get('isPremium');
    if (isPremium !== null) {
      templates = templates.filter(t => t.isPremium === (isPremium === 'true'));
    }

    const sortBy = searchParams.get('sortBy') || 'popular';
    templates.sort((a, b) => {
      switch (sortBy) {
        case 'popular':
          return b.downloads - a.downloads;
        case 'rating':
          return b.rating - a.rating;
        case 'newest':
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        default:
          return 0;
      }
    });

    return NextResponse.json({
      templates,
      total: templates.length,
      filters: {
        category,
        searchTerm,
        isPremium: isPremium ? isPremium === 'true' : undefined,
        sortBy
      }
    });
  } catch (error) {
    console.error('Error fetching templates:', error);
    return NextResponse.json(
      { error: 'Failed to fetch templates' },
      { status: 500 }
    );
  }
}

// POST /api/templates - Create new template
export async function POST(request: NextRequest) {
  try {
    const userId = await getCurrentUserId(request);
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const {
      name,
      description,
      categoryId,
      canvasSize,
      layers,
      propertyData,
      tags,
      isPublic,
      isPremium
    } = body;

    // Validate required fields
    if (!name || !layers || !canvasSize) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Get category info
    const categoryResult = await query(
      'SELECT * FROM template_categories WHERE id = $1',
      [categoryId]
    );

    if (categoryResult.rows.length === 0) {
      return NextResponse.json(
        { error: 'Invalid category' },
        { status: 400 }
      );
    }

    const category = categoryResult.rows[0];

    // Create template
    const templateResult = await query(`
      INSERT INTO templates (
        name, description, category_id, canvas_size_id, author_id, author_name,
        thumbnail_url, preview_url, layers, property_data, metadata, tags,
        is_public, is_premium, version, downloads, rating, total_ratings
      )
      SELECT
        $1, $2, $3,
        (SELECT id FROM canvas_sizes WHERE name = $4 LIMIT 1),
        $5, (SELECT name FROM users WHERE id = $5),
        $6, $7, $8::jsonb, $9::jsonb, $10::jsonb, $11::text[],
        $12, $13, $14, $15, $16, $17
      RETURNING *
    `, [
      name,
      description,
      categoryId,
      canvasSize.name,
      userId,
      null, // thumbnail_url
      null, // preview_url
      JSON.stringify(layers),
      JSON.stringify(propertyData || {}),
      JSON.stringify({}),
      tags || [],
      isPublic || false,
      isPremium || false,
      '1.0.0',
      0,
      0,
      0
    ]);

    const template = templateResult.rows[0];

    // Transform database result to Template type
    const fullTemplate: Template = {
      id: template.id,
      name: template.name,
      description: template.description,
      category: {
        id: category.id,
        name: category.name,
        description: category.description,
        icon: category.icon,
        color: category.color
      },
      tags: template.tags || [],
      thumbnail: template.thumbnail_url,
      preview: template.preview_url,
      canvasSize,
      isPublic: template.is_public,
      isPremium: template.is_premium,
      authorId: template.author_id,
      authorName: template.author_name,
      downloads: template.downloads,
      rating: parseFloat(template.rating),
      totalRatings: template.total_ratings,
      version: template.version,
      createdAt: template.created_at,
      updatedAt: template.updated_at,
      metadata: template.metadata || {},
      propertyData: propertyData || {},
      layers
    };

    return NextResponse.json(fullTemplate, { status: 201 });
  } catch (error) {
    console.error('Error creating template:', error);
    return NextResponse.json(
      { error: 'Failed to create template' },
      { status: 500 }
    );
  }
}