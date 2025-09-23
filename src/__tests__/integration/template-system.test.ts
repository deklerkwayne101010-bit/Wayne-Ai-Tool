import { NextRequest } from 'next/server';
import { GET, POST } from '@/app/api/templates/route';
import { POST as generateTemplate } from '@/app/api/templates/generate/route';
import { SAMPLE_TEMPLATES, getTemplateById, createEmptyTemplate } from '@/lib/templates';
import { Template, CanvasSize } from '@/types/editor';

// Mock the database functions
jest.mock('@/lib/neon', () => ({
  query: jest.fn(),
  getCurrentUserId: jest.fn()
}));

const mockQuery = require('@/lib/neon').query;
const mockGetCurrentUserId = require('@/lib/neon').getCurrentUserId;

describe('Template System Integration', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('Template Loading Flow', () => {
    it('should load templates from API and find specific template', async () => {
      mockGetCurrentUserId.mockResolvedValue('user-123');

      const request = new NextRequest('http://localhost:3000/api/templates');
      const response = await GET(request);
      const data = await response.json();

      expect(response.status).toBe(200);
      expect(data.templates).toHaveLength(SAMPLE_TEMPLATES.length);

      // Test finding a specific template
      const template = getTemplateById('modern-residential-1');
      expect(template).toBeDefined();
      expect(template?.id).toBe('modern-residential-1');
    });

    it('should handle template search and filtering integration', async () => {
      mockGetCurrentUserId.mockResolvedValue('user-123');

      // Test search functionality
      const searchRequest = new NextRequest('http://localhost:3000/api/templates?search=modern');
      const searchResponse = await GET(searchRequest);
      const searchData = await searchResponse.json();

      expect(searchResponse.status).toBe(200);
      expect(searchData.templates.length).toBeGreaterThan(0);
      expect(searchData.filters.searchTerm).toBe('modern');
    });

    it('should handle category filtering integration', async () => {
      mockGetCurrentUserId.mockResolvedValue('user-123');

      const categoryRequest = new NextRequest('http://localhost:3000/api/templates?category=residential');
      const categoryResponse = await GET(categoryRequest);
      const categoryData = await categoryResponse.json();

      expect(categoryResponse.status).toBe(200);
      expect(categoryData.templates.every((t: any) => t.category.id === 'residential')).toBe(true);
    });
  });

  describe('Template Creation and Saving Flow', () => {
    const canvasSize: CanvasSize = {
      width: 1080,
      height: 1080,
      name: 'Instagram Post',
      aspectRatio: 1.0
    };

    const validTemplateData = {
      name: 'Integration Test Template',
      description: 'Template created during integration testing',
      categoryId: 'residential',
      canvasSize,
      layers: [
        {
          id: 'test-layer-1',
          type: 'text' as const,
          x: 50,
          y: 50,
          width: 200,
          height: 40,
          content: 'Test Property',
          fontSize: 24,
          fontFamily: 'Arial',
          color: '#000000'
        },
        {
          id: 'test-layer-2',
          type: 'shape' as const,
          x: 50,
          y: 100,
          width: 300,
          height: 200,
          shape: 'rectangle',
          fill: '#f0f0f0'
        }
      ],
      propertyData: {
        price: '$500,000',
        address: '123 Integration Test St',
        bedrooms: '4',
        bathrooms: '3',
        garages: '2',
        features: 'Modern design, large backyard',
        agentName: 'Integration Tester',
        agentPhone: '(555) 123-4567',
        agentEmail: 'integration@test.com',
        description: 'Beautiful integration test property'
      },
      tags: ['integration', 'test', 'automation'],
      isPublic: false,
      isPremium: false
    };

    it('should create template and verify it can be retrieved', async () => {
      mockGetCurrentUserId.mockResolvedValue('user-123');

      // Mock database responses for template creation
      mockQuery
        .mockResolvedValueOnce({ rows: [{ id: 'residential', name: 'Residential', description: '', icon: 'home', color: '#10b981' }] })
        .mockResolvedValueOnce({
          rows: [{
            id: 'integration-template-123',
            name: 'Integration Test Template',
            description: 'Template created during integration testing',
            category_id: 'residential',
            canvas_size_id: null,
            author_id: 'user-123',
            author_name: 'Test User',
            thumbnail_url: null,
            preview_url: null,
            layers: JSON.stringify(validTemplateData.layers),
            property_data: JSON.stringify(validTemplateData.propertyData),
            metadata: JSON.stringify({}),
            tags: ['integration', 'test', 'automation'],
            is_public: false,
            is_premium: false,
            version: '1.0.0',
            downloads: 0,
            rating: 0,
            total_ratings: 0,
            created_at: '2024-01-01T00:00:00Z',
            updated_at: '2024-01-01T00:00:00Z'
          }]
        });

      // Create template
      const createRequest = new NextRequest('http://localhost:3000/api/templates', {
        method: 'POST',
        body: JSON.stringify(validTemplateData),
        headers: { 'content-type': 'application/json' }
      });

      const createResponse = await POST(createRequest);
      const createData = await createResponse.json();

      expect(createResponse.status).toBe(201);
      expect(createData.id).toBe('integration-template-123');
      expect(createData.name).toBe('Integration Test Template');
      expect(createData.layers).toEqual(validTemplateData.layers);
      expect(createData.propertyData).toEqual(validTemplateData.propertyData);
    });

    it('should handle template creation with empty layers', async () => {
      const emptyTemplateData = {
        ...validTemplateData,
        layers: [],
        name: 'Empty Template'
      };

      mockGetCurrentUserId.mockResolvedValue('user-123');
      mockQuery
        .mockResolvedValueOnce({ rows: [{ id: 'residential', name: 'Residential', description: '', icon: 'home', color: '#10b981' }] })
        .mockResolvedValueOnce({
          rows: [{
            id: 'empty-template-123',
            name: 'Empty Template',
            layers: JSON.stringify([]),
            property_data: JSON.stringify(emptyTemplateData.propertyData),
            // ... other fields
            created_at: '2024-01-01T00:00:00Z',
            updated_at: '2024-01-01T00:00:00Z'
          }]
        });

      const createRequest = new NextRequest('http://localhost:3000/api/templates', {
        method: 'POST',
        body: JSON.stringify(emptyTemplateData),
        headers: { 'content-type': 'application/json' }
      });

      const createResponse = await POST(createRequest);
      const createData = await createResponse.json();

      expect(createResponse.status).toBe(201);
      expect(createData.layers).toEqual([]);
    });
  });

  describe('AI Template Generation Flow', () => {
    const generationRequest = {
      category: 'residential',
      propertyType: 'single-family',
      targetAudience: 'homebuyers',
      style: 'modern',
      canvasSize: {
        width: 1080,
        height: 1080,
        name: 'Instagram Post',
        aspectRatio: 1.0
      },
      includeElements: ['text', 'image', 'shapes'],
      propertyData: {
        price: '$450,000',
        address: '123 Generated Property St',
        bedrooms: '3',
        bathrooms: '2',
        garages: '1',
        features: 'Modern kitchen, garden',
        agentName: 'AI Generated Agent',
        agentPhone: '(555) 987-6543',
        agentEmail: 'ai@generated.com',
        description: 'AI generated beautiful property'
      }
    };

    it('should generate template and verify structure', async () => {
      mockGetCurrentUserId.mockResolvedValue('user-123');

      const request = new NextRequest('http://localhost:3000/api/templates/generate', {
        method: 'POST',
        body: JSON.stringify(generationRequest),
        headers: { 'content-type': 'application/json' }
      });

      const response = await POST(request);
      const data = await response.json();

      expect(response.status).toBe(200);
      expect(data.template).toBeDefined();
      expect(data.template.id).toMatch(/^ai-generated-\d+$/);
      expect(data.template.layers).toBeInstanceOf(Array);
      expect(data.template.layers.length).toBeGreaterThan(0);
      expect(data.estimatedCredits).toBe(10);
      expect(data.generationTime).toBe(3000);
    });

    it('should generate templates with different styles', async () => {
      const styles = ['modern', 'warm', 'cool', 'elegant'];

      for (const style of styles) {
        const styleRequest = { ...generationRequest, style };
        const request = new NextRequest('http://localhost:3000/api/templates/generate', {
          method: 'POST',
          body: JSON.stringify(styleRequest),
          headers: { 'content-type': 'application/json' }
        });

        mockGetCurrentUserId.mockResolvedValue('user-123');

        const response = await POST(request);
        const data = await response.json();

        expect(response.status).toBe(200);
        expect(data.template.layers.length).toBeGreaterThan(0);

        // Verify background layer has appropriate styling
        const bgLayer = data.template.layers.find((layer: any) => layer.id === 'ai-bg');
        expect(bgLayer).toBeDefined();
        expect(bgLayer.fill).toBeDefined();
      }
    });

    it('should populate property data correctly in generated templates', async () => {
      mockGetCurrentUserId.mockResolvedValue('user-123');

      const request = new NextRequest('http://localhost:3000/api/templates/generate', {
        method: 'POST',
        body: JSON.stringify(generationRequest),
        headers: { 'content-type': 'application/json' }
      });

      const response = await POST(request);
      const data = await response.json();

      expect(data.template.propertyData.price).toBe(generationRequest.propertyData.price);
      expect(data.template.propertyData.address).toBe(generationRequest.propertyData.address);
      expect(data.template.propertyData.agentName).toBe(generationRequest.propertyData.agentName);
    });
  });

  describe('Template Utility Integration', () => {
    it('should create empty template and verify structure', () => {
      const canvasSize: CanvasSize = {
        width: 1200,
        height: 630,
        name: 'Facebook Post',
        aspectRatio: 1.9048
      };

      const template = createEmptyTemplate('Empty Integration Test', canvasSize, 'user-123', 'Test User');

      expect(template.id).toMatch(/^template-\d+$/);
      expect(template.name).toBe('Empty Integration Test');
      expect(template.layers).toHaveLength(0);
      expect(template.canvasSize).toBe(canvasSize);
      expect(template.authorId).toBe('user-123');
      expect(template.authorName).toBe('Test User');
      expect(template.isPublic).toBe(false);
      expect(template.isPremium).toBe(false);
    });

    it('should handle template search integration', () => {
      const templates = SAMPLE_TEMPLATES;

      // Test search functionality
      const searchTerm = 'modern';
      const searchResults = templates.filter(t =>
        t.name.toLowerCase().includes(searchTerm) ||
        t.description.toLowerCase().includes(searchTerm) ||
        t.tags.some(tag => tag.toLowerCase().includes(searchTerm))
      );

      expect(searchResults.length).toBeGreaterThan(0);
      expect(searchResults[0].name.toLowerCase()).toContain('modern');
    });

    it('should handle category filtering integration', () => {
      const categoryId = 'residential';
      const categoryResults = SAMPLE_TEMPLATES.filter(t => t.category.id === categoryId);

      expect(categoryResults.length).toBeGreaterThan(0);
      expect(categoryResults.every(t => t.category.id === categoryId)).toBe(true);
    });
  });

  describe('Error Handling Integration', () => {
    it('should handle API errors gracefully', async () => {
      mockGetCurrentUserId.mockRejectedValue(new Error('Authentication failed'));

      const request = new NextRequest('http://localhost:3000/api/templates');
      const response = await GET(request);
      const data = await response.json();

      expect(response.status).toBe(500);
      expect(data.error).toBe('Failed to fetch templates');
    });

    it('should handle generation API errors', async () => {
      mockGetCurrentUserId.mockRejectedValue(new Error('Generation failed'));

      const request = new NextRequest('http://localhost:3000/api/templates/generate', {
        method: 'POST',
        body: JSON.stringify({}),
        headers: { 'content-type': 'application/json' }
      });

      const response = await POST(request);
      const data = await response.json();

      expect(response.status).toBe(500);
      expect(data.error).toBe('Failed to generate template');
    });

    it('should handle invalid JSON in API requests', async () => {
      mockGetCurrentUserId.mockResolvedValue('user-123');

      const request = new NextRequest('http://localhost:3000/api/templates', {
        method: 'POST',
        body: 'invalid json',
        headers: { 'content-type': 'application/json' }
      });

      const response = await POST(request);
      const data = await response.json();

      expect(response.status).toBe(500);
      expect(data.error).toBe('Failed to create template');
    });
  });

  describe('Template Data Consistency', () => {
    it('should ensure all templates have required properties', () => {
      SAMPLE_TEMPLATES.forEach(template => {
        expect(template.id).toBeDefined();
        expect(template.name).toBeDefined();
        expect(template.description).toBeDefined();
        expect(template.category).toBeDefined();
        expect(template.tags).toBeInstanceOf(Array);
        expect(template.layers).toBeInstanceOf(Array);
        expect(template.canvasSize).toBeDefined();
        expect(template.propertyData).toBeDefined();
        expect(template.authorId).toBeDefined();
        expect(template.authorName).toBeDefined();
        expect(typeof template.downloads).toBe('number');
        expect(typeof template.rating).toBe('number');
        expect(typeof template.totalRatings).toBe('number');
        expect(template.version).toBeDefined();
        expect(template.createdAt).toBeDefined();
        expect(template.updatedAt).toBeDefined();
        expect(template.metadata).toBeDefined();
      });
    });

    it('should ensure template layers have required properties', () => {
      SAMPLE_TEMPLATES.forEach(template => {
        template.layers.forEach(layer => {
          expect(layer.id).toBeDefined();
          expect(layer.type).toBeDefined();
          expect(typeof layer.x).toBe('number');
          expect(typeof layer.y).toBe('number');
          expect(typeof layer.width).toBe('number');
          expect(typeof layer.height).toBe('number');
        });
      });
    });

    it('should ensure property data has all required fields', () => {
      SAMPLE_TEMPLATES.forEach(template => {
        const data = template.propertyData;
        expect(data).toHaveProperty('price');
        expect(data).toHaveProperty('address');
        expect(data).toHaveProperty('bedrooms');
        expect(data).toHaveProperty('bathrooms');
        expect(data).toHaveProperty('garages');
        expect(data).toHaveProperty('features');
        expect(data).toHaveProperty('agentName');
        expect(data).toHaveProperty('agentPhone');
        expect(data).toHaveProperty('agentEmail');
        expect(data).toHaveProperty('description');
      });
    });
  });
});