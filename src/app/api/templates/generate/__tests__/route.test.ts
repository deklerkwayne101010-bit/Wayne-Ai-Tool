import { NextRequest } from 'next/server';
import { POST } from '../route';

// Mock the database and utility functions
jest.mock('@/lib/neon', () => ({
  query: jest.fn(),
  getCurrentUserId: jest.fn()
}));

const mockQuery = require('@/lib/neon').query;
const mockGetCurrentUserId = require('@/lib/neon').getCurrentUserId;

describe('/api/templates/generate', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  describe('POST /api/templates/generate', () => {
    const validGenerationRequest = {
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
      includeElements: ['text', 'image'],
      propertyData: {
        price: '$450,000',
        address: '123 Maple Street, Springfield',
        bedrooms: '3',
        bathrooms: '2',
        garages: '1',
        features: 'Modern kitchen, hardwood floors',
        agentName: 'Sarah Johnson',
        agentPhone: '(555) 123-4567',
        agentEmail: 'sarah@realestate.com',
        description: 'Beautiful modern home'
      }
    };

    it('should generate a template successfully', async () => {
      const request = new NextRequest('http://localhost:3000/api/templates/generate', {
        method: 'POST',
        body: JSON.stringify(validGenerationRequest),
        headers: { 'content-type': 'application/json' }
      });

      mockGetCurrentUserId.mockResolvedValue('user-123');

      const response = await POST(request);
      const data = await response.json();

      expect(response.status).toBe(200);
      expect(data.template).toBeDefined();
      expect(data.template.id).toMatch(/^ai-generated-\d+$/);
      expect(data.template.name).toContain('AI Generated');
      expect(data.template.name).toContain('modern');
      expect(data.template.name).toContain('Residential Template');
      expect(data.template.category.id).toBe('residential');
      expect(data.template.isPublic).toBe(false);
      expect(data.template.authorId).toBe('user-123');
      expect(data.template.authorName).toBe('AI Assistant');
      expect(data.template.layers).toBeInstanceOf(Array);
      expect(data.template.layers.length).toBeGreaterThan(0);
      expect(data.estimatedCredits).toBe(10);
      expect(data.generationTime).toBe(3000);
    });

    it('should return 401 when user is not authenticated', async () => {
      const request = new NextRequest('http://localhost:3000/api/templates/generate', {
        method: 'POST',
        body: JSON.stringify(validGenerationRequest),
        headers: { 'content-type': 'application/json' }
      });

      mockGetCurrentUserId.mockResolvedValue(null);

      const response = await POST(request);
      const data = await response.json();

      expect(response.status).toBe(401);
      expect(data.error).toBe('Unauthorized');
    });

    it('should return 400 for missing required fields', async () => {
      const { category, ...invalidRequest } = validGenerationRequest;

      const request = new NextRequest('http://localhost:3000/api/templates/generate', {
        method: 'POST',
        body: JSON.stringify(invalidRequest),
        headers: { 'content-type': 'application/json' }
      });

      mockGetCurrentUserId.mockResolvedValue('user-123');

      const response = await POST(request);
      const data = await response.json();

      expect(response.status).toBe(400);
      expect(data.error).toBe('Missing required fields');
    });

    it('should return 400 for missing style', async () => {
      const { style, ...invalidRequest } = validGenerationRequest;

      const request = new NextRequest('http://localhost:3000/api/templates/generate', {
        method: 'POST',
        body: JSON.stringify(invalidRequest),
        headers: { 'content-type': 'application/json' }
      });

      mockGetCurrentUserId.mockResolvedValue('user-123');

      const response = await POST(request);
      const data = await response.json();

      expect(response.status).toBe(400);
      expect(data.error).toBe('Missing required fields');
    });

    it('should return 400 for missing canvasSize', async () => {
      const { canvasSize, ...invalidRequest } = validGenerationRequest;

      const request = new NextRequest('http://localhost:3000/api/templates/generate', {
        method: 'POST',
        body: JSON.stringify(invalidRequest),
        headers: { 'content-type': 'application/json' }
      });

      mockGetCurrentUserId.mockResolvedValue('user-123');

      const response = await POST(request);
      const data = await response.json();

      expect(response.status).toBe(400);
      expect(data.error).toBe('Missing required fields');
    });

    it('should return 400 for missing propertyData', async () => {
      const { propertyData, ...invalidRequest } = validGenerationRequest;

      const request = new NextRequest('http://localhost:3000/api/templates/generate', {
        method: 'POST',
        body: JSON.stringify(invalidRequest),
        headers: { 'content-type': 'application/json' }
      });

      mockGetCurrentUserId.mockResolvedValue('user-123');

      const response = await POST(request);
      const data = await response.json();

      expect(response.status).toBe(400);
      expect(data.error).toBe('Missing required fields');
    });

    it('should generate different layers based on style', async () => {
      const styles = ['modern', 'warm', 'cool', 'elegant'];

      for (const style of styles) {
        const requestData = { ...validGenerationRequest, style };
        const request = new NextRequest('http://localhost:3000/api/templates/generate', {
          method: 'POST',
          body: JSON.stringify(requestData),
          headers: { 'content-type': 'application/json' }
        });

        mockGetCurrentUserId.mockResolvedValue('user-123');

        const response = await POST(request);
        const data = await response.json();

        expect(response.status).toBe(200);
        expect(data.template.layers).toBeDefined();
        expect(data.template.layers.length).toBeGreaterThan(0);

        // Check that background layer has appropriate fill based on style
        const bgLayer = data.template.layers.find((layer: any) => layer.id === 'ai-bg');
        expect(bgLayer).toBeDefined();
        expect(bgLayer.fill).toBeDefined();
      }
    });

    it('should include text elements when requested', async () => {
      const requestData = { ...validGenerationRequest, includeElements: ['text'] };
      const request = new NextRequest('http://localhost:3000/api/templates/generate', {
        method: 'POST',
        body: JSON.stringify(requestData),
        headers: { 'content-type': 'application/json' }
      });

      mockGetCurrentUserId.mockResolvedValue('user-123');

      const response = await POST(request);
      const data = await response.json();

      expect(response.status).toBe(200);
      const textLayers = data.template.layers.filter((layer: any) => layer.type === 'text');
      expect(textLayers.length).toBeGreaterThan(0);
    });

    it('should include image elements when requested', async () => {
      const requestData = { ...validGenerationRequest, includeElements: ['image'] };
      const request = new NextRequest('http://localhost:3000/api/templates/generate', {
        method: 'POST',
        body: JSON.stringify(requestData),
        headers: { 'content-type': 'application/json' }
      });

      mockGetCurrentUserId.mockResolvedValue('user-123');

      const response = await POST(request);
      const data = await response.json();

      expect(response.status).toBe(200);
      const imageLayers = data.template.layers.filter((layer: any) => layer.type === 'image');
      expect(imageLayers.length).toBeGreaterThan(0);
    });

    it('should include shape elements when requested', async () => {
      const requestData = {
        ...validGenerationRequest,
        includeElements: ['shapes'],
        style: 'modern'
      };
      const request = new NextRequest('http://localhost:3000/api/templates/generate', {
        method: 'POST',
        body: JSON.stringify(requestData),
        headers: { 'content-type': 'application/json' }
      });

      mockGetCurrentUserId.mockResolvedValue('user-123');

      const response = await POST(request);
      const data = await response.json();

      expect(response.status).toBe(200);
      const shapeLayers = data.template.layers.filter((layer: any) => layer.type === 'shape');
      expect(shapeLayers.length).toBeGreaterThan(1); // Background + decoration
    });

    it('should populate property data correctly', async () => {
      const request = new NextRequest('http://localhost:3000/api/templates/generate', {
        method: 'POST',
        body: JSON.stringify(validGenerationRequest),
        headers: { 'content-type': 'application/json' }
      });

      mockGetCurrentUserId.mockResolvedValue('user-123');

      const response = await POST(request);
      const data = await response.json();

      expect(response.status).toBe(200);
      expect(data.template.propertyData.price).toBe(validGenerationRequest.propertyData.price);
      expect(data.template.propertyData.address).toBe(validGenerationRequest.propertyData.address);
      expect(data.template.propertyData.bedrooms).toBe(validGenerationRequest.propertyData.bedrooms);
      expect(data.template.propertyData.agentName).toBe(validGenerationRequest.propertyData.agentName);
    });

    it('should set correct metadata for AI generated templates', async () => {
      const request = new NextRequest('http://localhost:3000/api/templates/generate', {
        method: 'POST',
        body: JSON.stringify(validGenerationRequest),
        headers: { 'content-type': 'application/json' }
      });

      mockGetCurrentUserId.mockResolvedValue('user-123');

      const response = await POST(request);
      const data = await response.json();

      expect(response.status).toBe(200);
      expect(data.template.metadata.aiGenerated).toBe(true);
      expect(data.template.metadata.targetAudience).toEqual(['homebuyers']);
      expect(data.template.metadata.propertyTypes).toEqual(['single-family']);
      expect(data.template.metadata.difficulty).toBe('beginner');
      expect(data.template.metadata.customizationLevel).toBe('medium');
    });

    it('should handle empty includeElements array', async () => {
      const requestData = { ...validGenerationRequest, includeElements: [] };
      const request = new NextRequest('http://localhost:3000/api/templates/generate', {
        method: 'POST',
        body: JSON.stringify(requestData),
        headers: { 'content-type': 'application/json' }
      });

      mockGetCurrentUserId.mockResolvedValue('user-123');

      const response = await POST(request);
      const data = await response.json();

      expect(response.status).toBe(200);
      // Should still have background layer
      expect(data.template.layers.length).toBeGreaterThan(0);
      const bgLayer = data.template.layers.find((layer: any) => layer.id === 'ai-bg');
      expect(bgLayer).toBeDefined();
    });

    it('should handle optional targetAudience and propertyType', async () => {
      const requestData = {
        ...validGenerationRequest,
        targetAudience: undefined,
        propertyType: undefined
      };
      const request = new NextRequest('http://localhost:3000/api/templates/generate', {
        method: 'POST',
        body: JSON.stringify(requestData),
        headers: { 'content-type': 'application/json' }
      });

      mockGetCurrentUserId.mockResolvedValue('user-123');

      const response = await POST(request);
      const data = await response.json();

      expect(response.status).toBe(200);
      expect(data.template.metadata.targetAudience).toEqual([]);
      expect(data.template.metadata.propertyTypes).toEqual([]);
      expect(data.template.tags).toContain('general');
    });

    it('should handle database errors gracefully', async () => {
      const request = new NextRequest('http://localhost:3000/api/templates/generate', {
        method: 'POST',
        body: JSON.stringify(validGenerationRequest),
        headers: { 'content-type': 'application/json' }
      });

      mockGetCurrentUserId.mockRejectedValue(new Error('Database connection failed'));

      const response = await POST(request);
      const data = await response.json();

      expect(response.status).toBe(500);
      expect(data.error).toBe('Failed to generate template');
    });

    it('should handle invalid JSON in request body', async () => {
      const request = new NextRequest('http://localhost:3000/api/templates/generate', {
        method: 'POST',
        body: 'invalid json',
        headers: { 'content-type': 'application/json' }
      });

      mockGetCurrentUserId.mockResolvedValue('user-123');

      const response = await POST(request);
      const data = await response.json();

      expect(response.status).toBe(500);
      expect(data.error).toBe('Failed to generate template');
    });

    it('should simulate generation delay', async () => {
      const request = new NextRequest('http://localhost:3000/api/templates/generate', {
        method: 'POST',
        body: JSON.stringify(validGenerationRequest),
        headers: { 'content-type': 'application/json' }
      });

      mockGetCurrentUserId.mockResolvedValue('user-123');

      const startTime = Date.now();
      const response = await POST(request);
      const endTime = Date.now();

      expect(response.status).toBe(200);
      // Should take at least 3 seconds (simulated generation time)
      expect(endTime - startTime).toBeGreaterThanOrEqual(3000);
    });
  });
});