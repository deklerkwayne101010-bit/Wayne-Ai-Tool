import {
  SAMPLE_TEMPLATES,
  TEMPLATE_CATEGORIES,
  CANVAS_SIZES,
  getTemplateById,
  getTemplatesByCategory,
  searchTemplates,
  getFeaturedTemplates,
  getTemplatesByAuthor,
  createEmptyTemplate,
  duplicateTemplate
} from '../templates';
import { Template, TemplateCategory, CanvasSize } from '@/types/editor';

describe('Template Utilities', () => {
  describe('getTemplateById', () => {
    it('should return the correct template by id', () => {
      const template = getTemplateById('modern-residential-1');
      expect(template).toBeDefined();
      expect(template?.id).toBe('modern-residential-1');
      expect(template?.name).toBe('Modern Residential Showcase');
    });

    it('should return undefined for non-existent template', () => {
      const template = getTemplateById('non-existent-id');
      expect(template).toBeUndefined();
    });
  });

  describe('getTemplatesByCategory', () => {
    it('should return templates for residential category', () => {
      const templates = getTemplatesByCategory('residential');
      expect(templates).toHaveLength(1);
      expect(templates[0].category.id).toBe('residential');
    });

    it('should return templates for commercial category', () => {
      const templates = getTemplatesByCategory('commercial');
      expect(templates).toHaveLength(1);
      expect(templates[0].category.id).toBe('commercial');
    });

    it('should return empty array for category with no templates', () => {
      const templates = getTemplatesByCategory('non-existent-category');
      expect(templates).toHaveLength(0);
    });
  });

  describe('searchTemplates', () => {
    it('should find templates by name', () => {
      const templates = searchTemplates('Modern');
      expect(templates.length).toBeGreaterThan(0);
      expect(templates[0].name.toLowerCase()).toContain('modern');
    });

    it('should find templates by description', () => {
      const templates = searchTemplates('clean');
      expect(templates.length).toBeGreaterThan(0);
      expect(templates.some(t => t.description.toLowerCase().includes('clean'))).toBe(true);
    });

    it('should find templates by tags', () => {
      const templates = searchTemplates('luxury');
      expect(templates.length).toBeGreaterThan(0);
      expect(templates.some(t => t.tags.includes('luxury'))).toBe(true);
    });

    it('should return empty array for no matches', () => {
      const templates = searchTemplates('nonexistentterm');
      expect(templates).toHaveLength(0);
    });

    it('should be case insensitive', () => {
      const templates = searchTemplates('MODERN');
      expect(templates.length).toBeGreaterThan(0);
    });
  });

  describe('getFeaturedTemplates', () => {
    it('should return premium templates or templates with high downloads', () => {
      const templates = getFeaturedTemplates();
      expect(templates.length).toBeGreaterThan(0);

      // Should include premium templates
      const hasPremium = templates.some(t => t.isPremium);
      expect(hasPremium).toBe(true);
    });
  });

  describe('getTemplatesByAuthor', () => {
    it('should return templates by system author', () => {
      const templates = getTemplatesByAuthor('system');
      expect(templates.length).toBeGreaterThan(0);
      expect(templates.every(t => t.authorId === 'system')).toBe(true);
    });

    it('should return empty array for non-existent author', () => {
      const templates = getTemplatesByAuthor('non-existent-author');
      expect(templates).toHaveLength(0);
    });
  });

  describe('createEmptyTemplate', () => {
    const canvasSize: CanvasSize = CANVAS_SIZES[0];
    const authorId = 'test-user';
    const authorName = 'Test User';

    it('should create a template with correct basic properties', () => {
      const template = createEmptyTemplate('Test Template', canvasSize, authorId, authorName);

      expect(template.id).toMatch(/^template-\d+$/);
      expect(template.name).toBe('Test Template');
      expect(template.description).toBe('');
      expect(template.canvasSize).toBe(canvasSize);
      expect(template.authorId).toBe(authorId);
      expect(template.authorName).toBe(authorName);
      expect(template.layers).toHaveLength(0);
      expect(template.isPublic).toBe(false);
      expect(template.isPremium).toBe(false);
      expect(template.downloads).toBe(0);
      expect(template.rating).toBe(0);
      expect(template.totalRatings).toBe(0);
      expect(template.version).toBe('1.0.0');
    });

    it('should create template with default property data', () => {
      const template = createEmptyTemplate('Test', canvasSize, authorId, authorName);

      expect(template.propertyData).toEqual({
        price: '',
        address: '',
        bedrooms: '',
        bathrooms: '',
        garages: '',
        features: '',
        agentName: '',
        agentPhone: '',
        agentEmail: '',
        description: ''
      });
    });

    it('should create template with default metadata', () => {
      const template = createEmptyTemplate('Test', canvasSize, authorId, authorName);

      expect(template.metadata).toEqual({
        difficulty: 'beginner',
        customizationLevel: 'low',
        aiGenerated: false
      });
    });
  });

  describe('duplicateTemplate', () => {
    const originalTemplate = SAMPLE_TEMPLATES[0];
    const newAuthorId = 'new-user';
    const newAuthorName = 'New User';

    it('should create a duplicate with new id and author info', () => {
      const duplicate = duplicateTemplate(originalTemplate, newAuthorId, newAuthorName);

      expect(duplicate.id).not.toBe(originalTemplate.id);
      expect(duplicate.id).toMatch(/^template-\d+$/);
      expect(duplicate.name).toBe(`${originalTemplate.name} (Copy)`);
      expect(duplicate.authorId).toBe(newAuthorId);
      expect(duplicate.authorName).toBe(newAuthorName);
      expect(duplicate.isPublic).toBe(false);
      expect(duplicate.downloads).toBe(0);
      expect(duplicate.rating).toBe(0);
      expect(duplicate.totalRatings).toBe(0);
    });

    it('should duplicate layers with new ids', () => {
      const duplicate = duplicateTemplate(originalTemplate, newAuthorId, newAuthorName);

      expect(duplicate.layers).toHaveLength(originalTemplate.layers.length);
      duplicate.layers.forEach((layer, index) => {
        expect(layer.id).not.toBe(originalTemplate.layers[index].id);
        expect(layer.id).toMatch(/-copy-\d+$/);
        expect(layer.content).toBe(originalTemplate.layers[index].content);
      });
    });

    it('should preserve all other template properties', () => {
      const duplicate = duplicateTemplate(originalTemplate, newAuthorId, newAuthorName);

      expect(duplicate.description).toBe(originalTemplate.description);
      expect(duplicate.category).toBe(originalTemplate.category);
      expect(duplicate.tags).toEqual(originalTemplate.tags);
      expect(duplicate.canvasSize).toBe(originalTemplate.canvasSize);
      expect(duplicate.propertyData).toEqual(originalTemplate.propertyData);
      expect(duplicate.metadata).toEqual(originalTemplate.metadata);
    });
  });

  describe('SAMPLE_TEMPLATES', () => {
    it('should have valid template structure', () => {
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

    it('should have layers with required properties', () => {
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

    it('should have valid property data structure', () => {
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

  describe('TEMPLATE_CATEGORIES', () => {
    it('should have all required categories', () => {
      expect(TEMPLATE_CATEGORIES).toHaveLength(4);
      const categoryIds = TEMPLATE_CATEGORIES.map(c => c.id);
      expect(categoryIds).toContain('residential');
      expect(categoryIds).toContain('commercial');
      expect(categoryIds).toContain('luxury');
      expect(categoryIds).toContain('social');
    });

    it('should have valid category structure', () => {
      TEMPLATE_CATEGORIES.forEach(category => {
        expect(category.id).toBeDefined();
        expect(category.name).toBeDefined();
        expect(category.description).toBeDefined();
        expect(category.icon).toBeDefined();
        expect(category.color).toBeDefined();
      });
    });
  });

  describe('CANVAS_SIZES', () => {
    it('should have predefined canvas sizes', () => {
      expect(CANVAS_SIZES).toHaveLength(4);
    });

    it('should have valid canvas size structure', () => {
      CANVAS_SIZES.forEach(size => {
        expect(size.width).toBeGreaterThan(0);
        expect(size.height).toBeGreaterThan(0);
        expect(size.name).toBeDefined();
        expect(size.aspectRatio).toBeGreaterThan(0);
      });
    });

    it('should have valid aspect ratios', () => {
      CANVAS_SIZES.forEach(size => {
        expect(size.aspectRatio).toBeGreaterThan(0);
        expect(size.aspectRatio).toBeLessThan(2); // Reasonable range for common formats
      });
    });
  });
});