import { GET, POST } from '../route';
import { SAMPLE_TEMPLATES } from '@/lib/templates';

// Mock the database functions
jest.mock('@/lib/neon', () => ({
  query: jest.fn(),
  getCurrentUserId: jest.fn()
}));

const mockQuery = require('@/lib/neon').query;
const mockGetCurrentUserId = require('@/lib/neon').getCurrentUserId;

// Mock NextRequest
const mockNextRequest = (url: string, options?: { method?: string; body?: any; headers?: Record<string, string> }) => ({
  url,
  method: options?.method || 'GET',
  json: jest.fn().mockResolvedValue(options?.body || {}),
  headers: new Map(Object.entries(options?.headers || {}))
});

describe('/api/templates', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('GET /api/templates', () => {
    it('should return all templates when no filters applied', async () => {
      const request = mockNextRequest('http://localhost:3000/api/templates');
      mockGetCurrentUserId.mockResolvedValue('user-123');

      const response = await GET(request);
      const data = await response.json();

      expect(response.status).toBe(200);
      expect(data.templates).toHaveLength(SAMPLE_TEMPLATES.length);
      expect(data.total).toBe(SAMPLE_TEMPLATES.length);
      expect(data.filters).toEqual({
        category: undefined,
        searchTerm: undefined,
        isPremium: undefined,
        sortBy: 'popular'
      });
    });

    it('should filter templates by category', async () => {
      const request = new NextRequest('http://localhost:3000/api/templates?category=residential');
      mockGetCurrentUserId.mockResolvedValue('user-123');

      const response = await GET(request);
      const data = await response.json();

      expect(response.status).toBe(200);
      expect(data.templates.every((t: any) => t.category.id === 'residential')).toBe(true);
      expect(data.filters.category).toBe('residential');
    });

    it('should filter templates by search term', async () => {
      const request = new NextRequest('http://localhost:3000/api/templates?search=modern');
      mockGetCurrentUserId.mockResolvedValue('user-123');

      const response = await GET(request);
      const data = await response.json();

      expect(response.status).toBe(200);
      expect(data.templates.length).toBeGreaterThan(0);
      expect(data.filters.searchTerm).toBe('modern');
    });

    it('should filter templates by premium status', async () => {
      const request = new NextRequest('http://localhost:3000/api/templates?isPremium=true');
      mockGetCurrentUserId.mockResolvedValue('user-123');

      const response = await GET(request);
      const data = await response.json();

      expect(response.status).toBe(200);
      expect(data.templates.every((t: any) => t.isPremium === true)).toBe(true);
      expect(data.filters.isPremium).toBe(true);
    });

    it('should sort templates by rating', async () => {
      const request = new NextRequest('http://localhost:3000/api/templates?sortBy=rating');
      mockGetCurrentUserId.mockResolvedValue('user-123');

      const response = await GET(request);
      const data = await response.json();

      expect(response.status).toBe(200);
      // Check that templates are sorted by rating in descending order
      for (let i = 1; i < data.templates.length; i++) {
        expect(data.templates[i - 1].rating).toBeGreaterThanOrEqual(data.templates[i].rating);
      }
      expect(data.filters.sortBy).toBe('rating');
    });

    it('should sort templates by newest', async () => {
      const request = new NextRequest('http://localhost:3000/api/templates?sortBy=newest');
      mockGetCurrentUserId.mockResolvedValue('user-123');

      const response = await GET(request);
      const data = await response.json();

      expect(response.status).toBe(200);
      // Check that templates are sorted by creation date in descending order
      for (let i = 1; i < data.templates.length; i++) {
        expect(new Date(data.templates[i - 1].createdAt).getTime()).toBeGreaterThanOrEqual(
          new Date(data.templates[i].createdAt).getTime()
        );
      }
    });

    it('should handle multiple filters simultaneously', async () => {
      const request = new NextRequest('http://localhost:3000/api/templates?category=luxury&search=estate&sortBy=rating');
      mockGetCurrentUserId.mockResolvedValue('user-123');

      const response = await GET(request);
      const data = await response.json();

      expect(response.status).toBe(200);
      expect(data.filters.category).toBe('luxury');
      expect(data.filters.searchTerm).toBe('estate');
      expect(data.filters.sortBy).toBe('rating');
    });

    it('should handle case insensitive search', async () => {
      const request = new NextRequest('http://localhost:3000/api/templates?search=LUXURY');
      mockGetCurrentUserId.mockResolvedValue('user-123');

      const response = await GET(request);
      const data = await response.json();

      expect(response.status).toBe(200);
      expect(data.templates.length).toBeGreaterThan(0);
    });

    it('should return empty array for no matches', async () => {
      const request = new NextRequest('http://localhost:3000/api/templates?search=nonexistentterm');
      mockGetCurrentUserId.mockResolvedValue('user-123');

      const response = await GET(request);
      const data = await response.json();

      expect(response.status).toBe(200);
      expect(data.templates).toHaveLength(0);
      expect(data.total).toBe(0);
    });

    it('should handle database errors gracefully', async () => {
      const request = new NextRequest('http://localhost:3000/api/templates');
      mockGetCurrentUserId.mockRejectedValue(new Error('Database connection failed'));

      const response = await GET(request);
      const data = await response.json();

      expect(response.status).toBe(500);
      expect(data.error).toBe('Failed to fetch templates');
    });
  });

  describe('POST /api/templates', () => {
    const validTemplateData = {
      name: 'Test Template',
      description: 'A test template',
      categoryId: 'residential',
      canvasSize: {
        width: 1080,
        height: 1080,
        name: 'Instagram Post',
        aspectRatio: 1.0
      },
      layers: [
        {
          id: 'test-layer',
          type: 'text' as const,
          x: 0,
          y: 0,
          width: 100,
          height: 50,
          content: 'Test content'
        }
      ],
      propertyData: {
        price: '$100,000',
        address: '123 Test St',
        bedrooms: '3',
        bathrooms: '2',
        garages: '1',
        features: 'Test features',
        agentName: 'Test Agent',
        agentPhone: '123-456-7890',
        agentEmail: 'test@example.com',
        description: 'Test description'
      },
      tags: ['test', 'template'],
      isPublic: true,
      isPremium: false
    };

    it('should create a new template successfully', async () => {
      const request = new NextRequest('http://localhost:3000/api/templates', {
        method: 'POST',
        body: JSON.stringify(validTemplateData),
        headers: { 'content-type': 'application/json' }
      });

      mockGetCurrentUserId.mockResolvedValue('user-123');
      mockQuery
        .mockResolvedValueOnce({ rows: [{ id: 'residential', name: 'Residential', description: '', icon: 'home', color: '#10b981' }] })
        .mockResolvedValueOnce({
          rows: [{
            id: 'template-123',
            name: 'Test Template',
            description: 'A test template',
            category_id: 'residential',
            canvas_size_id: null,
            author_id: 'user-123',
            author_name: 'Test User',
            thumbnail_url: null,
            preview_url: null,
            layers: JSON.stringify(validTemplateData.layers),
            property_data: JSON.stringify(validTemplateData.propertyData),
            metadata: JSON.stringify({}),
            tags: ['test', 'template'],
            is_public: true,
            is_premium: false,
            version: '1.0.0',
            downloads: 0,
            rating: 0,
            total_ratings: 0,
            created_at: '2024-01-01T00:00:00Z',
            updated_at: '2024-01-01T00:00:00Z'
          }]
        });

      const response = await POST(request);
      const data = await response.json();

      expect(response.status).toBe(201);
      expect(data.id).toBe('template-123');
      expect(data.name).toBe('Test Template');
      expect(data.isPublic).toBe(true);
      expect(data.isPremium).toBe(false);
      expect(data.layers).toEqual(validTemplateData.layers);
      expect(data.propertyData).toEqual(validTemplateData.propertyData);
    });

    it('should return 401 when user is not authenticated', async () => {
      const request = new NextRequest('http://localhost:3000/api/templates', {
        method: 'POST',
        body: JSON.stringify(validTemplateData),
        headers: { 'content-type': 'application/json' }
      });

      mockGetCurrentUserId.mockResolvedValue(null);

      const response = await POST(request);
      const data = await response.json();

      expect(response.status).toBe(401);
      expect(data.error).toBe('Unauthorized');
    });

    it('should return 400 for missing required fields', async () => {
      const invalidData = { ...validTemplateData };
      const { name, ...dataWithoutName } = invalidData;

      const request = new NextRequest('http://localhost:3000/api/templates', {
        method: 'POST',
        body: JSON.stringify(dataWithoutName),
        headers: { 'content-type': 'application/json' }
      });

      mockGetCurrentUserId.mockResolvedValue('user-123');

      const response = await POST(request);
      const data = await response.json();

      expect(response.status).toBe(400);
      expect(data.error).toBe('Missing required fields');
    });

    it('should return 400 for invalid category', async () => {
      const invalidData = { ...validTemplateData, categoryId: 'invalid-category' };

      const request = new NextRequest('http://localhost:3000/api/templates', {
        method: 'POST',
        body: JSON.stringify(invalidData),
        headers: { 'content-type': 'application/json' }
      });

      mockGetCurrentUserId.mockResolvedValue('user-123');
      mockQuery.mockResolvedValueOnce({ rows: [] });

      const response = await POST(request);
      const data = await response.json();

      expect(response.status).toBe(400);
      expect(data.error).toBe('Invalid category');
    });

    it('should handle database errors during creation', async () => {
      const request = new NextRequest('http://localhost:3000/api/templates', {
        method: 'POST',
        body: JSON.stringify(validTemplateData),
        headers: { 'content-type': 'application/json' }
      });

      mockGetCurrentUserId.mockResolvedValue('user-123');
      mockQuery.mockRejectedValue(new Error('Database error'));

      const response = await POST(request);
      const data = await response.json();

      expect(response.status).toBe(500);
      expect(data.error).toBe('Failed to create template');
    });

    it('should handle invalid JSON in request body', async () => {
      const request = new NextRequest('http://localhost:3000/api/templates', {
        method: 'POST',
        body: 'invalid json',
        headers: { 'content-type': 'application/json' }
      });

      mockGetCurrentUserId.mockResolvedValue('user-123');

      const response = await POST(request);
      const data = await response.json();

      expect(response.status).toBe(500);
      expect(data.error).toBe('Failed to create template');
    });
  });
});