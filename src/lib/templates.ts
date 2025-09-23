import { Template, Layer, CanvasSize, PropertyData, TemplateCategory } from '@/types/editor';

// Default canvas sizes
export const CANVAS_SIZES: CanvasSize[] = [
  { width: 1080, height: 1080, name: 'Instagram Post', aspectRatio: 1.0 },
  { width: 1200, height: 630, name: 'Facebook Post', aspectRatio: 1.9048 },
  { width: 595, height: 842, name: 'A4 Portrait', aspectRatio: 0.7071 },
  { width: 800, height: 600, name: 'Web Banner', aspectRatio: 1.3333 },
];

// Template categories
export const TEMPLATE_CATEGORIES: TemplateCategory[] = [
  {
    id: 'residential',
    name: 'Residential',
    description: 'Templates for residential property marketing',
    icon: 'home',
    color: '#10b981'
  },
  {
    id: 'commercial',
    name: 'Commercial',
    description: 'Templates for commercial and office properties',
    icon: 'building',
    color: '#3b82f6'
  },
  {
    id: 'luxury',
    name: 'Luxury',
    description: 'Premium templates for high-end properties',
    icon: 'crown',
    color: '#f59e0b'
  },
  {
    id: 'social',
    name: 'Social Media',
    description: 'Templates optimized for social platforms',
    icon: 'share',
    color: '#ec4899'
  }
];

// Sample template data with real layers and elements
export const SAMPLE_TEMPLATES: Template[] = [
  {
    id: 'modern-residential-1',
    name: 'Modern Residential Showcase',
    description: 'A clean, modern template perfect for showcasing residential properties with beautiful typography and layout.',
    category: TEMPLATE_CATEGORIES[0],
    tags: ['modern', 'clean', 'residential', 'house', 'family'],
    thumbnail: '/templates/modern-residential-1.jpg',
    preview: '/templates/modern-residential-1-preview.jpg',
    canvasSize: CANVAS_SIZES[0],
    isPublic: true,
    isPremium: false,
    authorId: 'system',
    authorName: 'Wayne AI',
    downloads: 1250,
    rating: 4.8,
    totalRatings: 89,
    version: '1.0.0',
    createdAt: '2024-01-15T10:00:00Z',
    updatedAt: '2024-01-15T10:00:00Z',
    metadata: {
      targetAudience: ['homebuyers', 'families'],
      propertyTypes: ['single-family', 'townhouse'],
      difficulty: 'beginner',
      customizationLevel: 'medium',
      aiGenerated: false
    },
    propertyData: {
      price: '$450,000',
      address: '123 Maple Street, Springfield',
      bedrooms: '3',
      bathrooms: '2',
      garages: '1',
      features: 'Modern kitchen, hardwood floors, garden',
      agentName: 'Sarah Johnson',
      agentPhone: '(555) 123-4567',
      agentEmail: 'sarah@realestate.com',
      description: 'Beautiful modern home in quiet neighborhood',
      propertyType: 'Single Family Home'
    },
    layers: [
      // Background gradient
      {
        id: 'bg-gradient',
        type: 'shape',
        x: 0,
        y: 0,
        width: 1080,
        height: 1080,
        shape: 'rectangle',
        fill: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        visible: true,
        locked: true
      },
      // Property image placeholder
      {
        id: 'property-image',
        type: 'image',
        x: 40,
        y: 200,
        width: 600,
        height: 400,
        visible: true,
        locked: false
      },
      // Price text
      {
        id: 'price-text',
        type: 'text',
        x: 40,
        y: 120,
        width: 400,
        height: 60,
        content: '{price}',
        fontSize: 48,
        fontFamily: 'Arial Black',
        fontWeight: 'bold',
        color: '#ffffff',
        visible: true,
        locked: false
      },
      // Address text
      {
        id: 'address-text',
        type: 'text',
        x: 40,
        y: 640,
        width: 600,
        height: 40,
        content: '{address}',
        fontSize: 24,
        fontFamily: 'Arial',
        color: '#ffffff',
        visible: true,
        locked: false
      },
      // Features text
      {
        id: 'features-text',
        type: 'text',
        x: 40,
        y: 690,
        width: 600,
        height: 60,
        content: '{bedrooms} beds • {bathrooms} baths • {garages} garage',
        fontSize: 18,
        fontFamily: 'Arial',
        color: '#ffffff',
        opacity: 0.9,
        visible: true,
        locked: false
      },
      // Agent info box
      {
        id: 'agent-box',
        type: 'shape',
        x: 660,
        y: 200,
        width: 380,
        height: 200,
        shape: 'rectangle',
        fill: 'rgba(255, 255, 255, 0.9)',
        borderRadius: 12,
        visible: true,
        locked: false
      },
      // Agent name
      {
        id: 'agent-name',
        type: 'text',
        x: 680,
        y: 220,
        width: 340,
        height: 30,
        content: '{agent_name}',
        fontSize: 20,
        fontFamily: 'Arial',
        fontWeight: 'bold',
        color: '#333333',
        visible: true,
        locked: false
      },
      // Agent contact
      {
        id: 'agent-contact',
        type: 'text',
        x: 680,
        y: 260,
        width: 340,
        height: 20,
        content: '{agent_phone}',
        fontSize: 16,
        fontFamily: 'Arial',
        color: '#666666',
        visible: true,
        locked: false
      },
      // Agent email
      {
        id: 'agent-email',
        type: 'text',
        x: 680,
        y: 285,
        width: 340,
        height: 20,
        content: '{agent_email}',
        fontSize: 16,
        fontFamily: 'Arial',
        color: '#666666',
        visible: true,
        locked: false
      },
      // Call to action
      {
        id: 'cta-button',
        type: 'shape',
        x: 680,
        y: 320,
        width: 200,
        height: 50,
        shape: 'rectangle',
        fill: '#10b981',
        borderRadius: 25,
        visible: true,
        locked: false
      },
      // CTA text
      {
        id: 'cta-text',
        type: 'text',
        x: 680,
        y: 320,
        width: 200,
        height: 50,
        content: 'View Property',
        fontSize: 18,
        fontFamily: 'Arial',
        fontWeight: 'bold',
        color: '#ffffff',
        visible: true,
        locked: false
      }
    ]
  },
  {
    id: 'luxury-estate-1',
    name: 'Luxury Estate Presentation',
    description: 'Elegant template for high-end properties with sophisticated design elements and premium styling.',
    category: TEMPLATE_CATEGORIES[2],
    tags: ['luxury', 'estate', 'premium', 'elegant', 'high-end'],
    thumbnail: '/templates/luxury-estate-1.jpg',
    preview: '/templates/luxury-estate-1-preview.jpg',
    canvasSize: CANVAS_SIZES[1],
    isPublic: true,
    isPremium: true,
    authorId: 'system',
    authorName: 'Wayne AI',
    downloads: 890,
    rating: 4.9,
    totalRatings: 67,
    version: '1.0.0',
    createdAt: '2024-01-20T10:00:00Z',
    updatedAt: '2024-01-20T10:00:00Z',
    metadata: {
      targetAudience: ['high-net-worth', 'investors', 'luxury-buyers'],
      propertyTypes: ['estate', 'mansion', 'luxury-home'],
      difficulty: 'intermediate',
      customizationLevel: 'high',
      aiGenerated: false
    },
    propertyData: {
      price: '$2,500,000',
      address: '456 Oak Manor Drive, Beverly Hills',
      bedrooms: '6',
      bathrooms: '5',
      garages: '3',
      features: 'Pool, tennis court, wine cellar, smart home',
      agentName: 'Michael Chen',
      agentPhone: '(555) 987-6543',
      agentEmail: 'michael@luxuryrealestate.com',
      description: 'Stunning estate with panoramic views and world-class amenities',
      propertyType: 'Luxury Estate'
    },
    layers: [
      // Background image overlay
      {
        id: 'bg-overlay',
        type: 'shape',
        x: 0,
        y: 0,
        width: 1200,
        height: 630,
        shape: 'rectangle',
        fill: 'linear-gradient(45deg, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0.1) 100%)',
        visible: true,
        locked: true
      },
      // Main title
      {
        id: 'main-title',
        type: 'text',
        x: 60,
        y: 80,
        width: 600,
        height: 80,
        content: 'Exceptional Estate',
        fontSize: 56,
        fontFamily: 'serif',
        fontWeight: 'bold',
        color: '#ffffff',
        visible: true,
        locked: false
      },
      // Price
      {
        id: 'luxury-price',
        type: 'text',
        x: 60,
        y: 180,
        width: 400,
        height: 50,
        content: '{price}',
        fontSize: 36,
        fontFamily: 'serif',
        fontWeight: 'bold',
        color: '#ffd700',
        visible: true,
        locked: false
      },
      // Property details
      {
        id: 'property-details',
        type: 'text',
        x: 60,
        y: 250,
        width: 500,
        height: 60,
        content: '{bedrooms} Bedrooms • {bathrooms} Bathrooms • {garages} Car Garage',
        fontSize: 18,
        fontFamily: 'sans-serif',
        color: '#ffffff',
        visible: true,
        locked: false
      },
      // Address
      {
        id: 'luxury-address',
        type: 'text',
        x: 60,
        y: 320,
        width: 500,
        height: 30,
        content: '{address}',
        fontSize: 16,
        fontFamily: 'sans-serif',
        color: '#ffffff',
        opacity: 0.9,
        visible: true,
        locked: false
      },
      // Features highlight
      {
        id: 'features-highlight',
        type: 'shape',
        x: 700,
        y: 80,
        width: 420,
        height: 200,
        shape: 'rectangle',
        fill: 'rgba(255, 255, 255, 0.95)',
        borderRadius: 8,
        visible: true,
        locked: false
      },
      // Features title
      {
        id: 'features-title',
        type: 'text',
        x: 720,
        y: 100,
        width: 380,
        height: 30,
        content: 'Premium Features',
        fontSize: 24,
        fontFamily: 'serif',
        fontWeight: 'bold',
        color: '#333333',
        visible: true,
        locked: false
      },
      // Features list
      {
        id: 'features-list',
        type: 'text',
        x: 720,
        y: 140,
        width: 380,
        height: 120,
        content: '• {features}\n• Ocean Views\n• Private Beach Access\n• Smart Home Technology',
        fontSize: 14,
        fontFamily: 'sans-serif',
        color: '#666666',
        visible: true,
        locked: false
      },
      // Agent card
      {
        id: 'agent-card',
        type: 'shape',
        x: 700,
        y: 320,
        width: 420,
        height: 120,
        shape: 'rectangle',
        fill: 'rgba(0, 0, 0, 0.8)',
        borderRadius: 8,
        visible: true,
        locked: false
      },
      // Agent name
      {
        id: 'luxury-agent-name',
        type: 'text',
        x: 720,
        y: 340,
        width: 380,
        height: 25,
        content: '{agent_name}',
        fontSize: 18,
        fontFamily: 'serif',
        fontWeight: 'bold',
        color: '#ffffff',
        visible: true,
        locked: false
      },
      // Agent contact
      {
        id: 'luxury-agent-contact',
        type: 'text',
        x: 720,
        y: 370,
        width: 380,
        height: 20,
        content: '{agent_phone} • {agent_email}',
        fontSize: 14,
        fontFamily: 'sans-serif',
        color: '#cccccc',
        visible: true,
        locked: false
      },
      // Luxury badge
      {
        id: 'luxury-badge',
        type: 'shape',
        x: 60,
        y: 380,
        width: 150,
        height: 40,
        shape: 'rectangle',
        fill: '#ffd700',
        borderRadius: 20,
        visible: true,
        locked: false
      },
      // Luxury text
      {
        id: 'luxury-text',
        type: 'text',
        x: 60,
        y: 380,
        width: 150,
        height: 40,
        content: '★ LUXURY',
        fontSize: 16,
        fontFamily: 'serif',
        fontWeight: 'bold',
        color: '#000000',
        visible: true,
        locked: false
      }
    ]
  },
  {
    id: 'commercial-office-1',
    name: 'Commercial Office Template',
    description: 'Professional template designed for commercial office spaces and business properties.',
    category: TEMPLATE_CATEGORIES[1],
    tags: ['commercial', 'office', 'business', 'professional'],
    thumbnail: '/templates/commercial-office-1.jpg',
    preview: '/templates/commercial-office-1-preview.jpg',
    canvasSize: CANVAS_SIZES[2],
    isPublic: true,
    isPremium: false,
    authorId: 'system',
    authorName: 'Wayne AI',
    downloads: 432,
    rating: 4.7,
    totalRatings: 45,
    version: '1.0.0',
    createdAt: '2024-01-25T10:00:00Z',
    updatedAt: '2024-01-25T10:00:00Z',
    metadata: {
      targetAudience: ['business-owners', 'investors', 'tenants'],
      propertyTypes: ['office', 'commercial', 'retail'],
      difficulty: 'beginner',
      customizationLevel: 'medium',
      aiGenerated: false
    },
    propertyData: {
      price: '$850,000',
      address: '789 Business Plaza, Downtown',
      bedrooms: 'N/A',
      bathrooms: '4',
      garages: '2',
      features: 'Elevator, parking, conference rooms, reception area',
      agentName: 'David Wilson',
      agentPhone: '(555) 456-7890',
      agentEmail: 'david@commercialrealty.com',
      description: 'Prime commercial office space in the heart of downtown',
      propertyType: 'Commercial Office'
    },
    layers: [
      // Header background
      {
        id: 'header-bg',
        type: 'shape',
        x: 0,
        y: 0,
        width: 595,
        height: 150,
        shape: 'rectangle',
        fill: '#1f2937',
        visible: true,
        locked: true
      },
      // Company logo placeholder
      {
        id: 'logo-placeholder',
        type: 'shape',
        x: 30,
        y: 30,
        width: 80,
        height: 80,
        shape: 'rectangle',
        fill: '#e5e7eb',
        borderRadius: 8,
        visible: true,
        locked: false
      },
      // Company name
      {
        id: 'company-name',
        type: 'text',
        x: 130,
        y: 40,
        width: 300,
        height: 40,
        content: 'Prime Office Space',
        fontSize: 28,
        fontFamily: 'Arial',
        fontWeight: 'bold',
        color: '#ffffff',
        visible: true,
        locked: false
      },
      // Tagline
      {
        id: 'tagline',
        type: 'text',
        x: 130,
        y: 85,
        width: 300,
        height: 25,
        content: 'Professional Workspace Solutions',
        fontSize: 16,
        fontFamily: 'Arial',
        color: '#9ca3af',
        visible: true,
        locked: false
      },
      // Property image
      {
        id: 'office-image',
        type: 'image',
        x: 30,
        y: 170,
        width: 350,
        height: 250,
        visible: true,
        locked: false
      },
      // Property details box
      {
        id: 'details-box',
        type: 'shape',
        x: 400,
        y: 170,
        width: 165,
        height: 250,
        shape: 'rectangle',
        fill: '#f9fafb',
        borderRadius: 8,
        visible: true,
        locked: false
      },
      // Price label
      {
        id: 'price-label',
        type: 'text',
        x: 410,
        y: 185,
        width: 145,
        height: 20,
        content: 'Price',
        fontSize: 12,
        fontFamily: 'Arial',
        fontWeight: 'bold',
        color: '#6b7280',
        visible: true,
        locked: false
      },
      // Price value
      {
        id: 'commercial-price',
        type: 'text',
        x: 410,
        y: 205,
        width: 145,
        height: 30,
        content: '{price}',
        fontSize: 20,
        fontFamily: 'Arial',
        fontWeight: 'bold',
        color: '#1f2937',
        visible: true,
        locked: false
      },
      // Address
      {
        id: 'commercial-address',
        type: 'text',
        x: 410,
        y: 250,
        width: 145,
        height: 40,
        content: '{address}',
        fontSize: 14,
        fontFamily: 'Arial',
        color: '#4b5563',
        visible: true,
        locked: false
      },
      // Specifications
      {
        id: 'specs-title',
        type: 'text',
        x: 410,
        y: 300,
        width: 145,
        height: 20,
        content: 'Specifications',
        fontSize: 12,
        fontFamily: 'Arial',
        fontWeight: 'bold',
        color: '#6b7280',
        visible: true,
        locked: false
      },
      // Specs list
      {
        id: 'specs-list',
        type: 'text',
        x: 410,
        y: 325,
        width: 145,
        height: 80,
        content: '• {bathrooms} Bathrooms\n• Parking: {garages}\n• {features}',
        fontSize: 11,
        fontFamily: 'Arial',
        color: '#4b5563',
        visible: true,
        locked: false
      },
      // Agent section
      {
        id: 'agent-section',
        type: 'shape',
        x: 30,
        y: 450,
        width: 535,
        height: 120,
        shape: 'rectangle',
        fill: '#1f2937',
        borderRadius: 8,
        visible: true,
        locked: false
      },
      // Agent title
      {
        id: 'agent-title',
        type: 'text',
        x: 50,
        y: 470,
        width: 200,
        height: 25,
        content: 'Contact Agent',
        fontSize: 18,
        fontFamily: 'Arial',
        fontWeight: 'bold',
        color: '#ffffff',
        visible: true,
        locked: false
      },
      // Agent name
      {
        id: 'commercial-agent-name',
        type: 'text',
        x: 50,
        y: 500,
        width: 200,
        height: 20,
        content: '{agent_name}',
        fontSize: 16,
        fontFamily: 'Arial',
        color: '#ffffff',
        visible: true,
        locked: false
      },
      // Agent contact
      {
        id: 'commercial-agent-contact',
        type: 'text',
        x: 50,
        y: 525,
        width: 200,
        height: 20,
        content: '{agent_phone}',
        fontSize: 14,
        fontFamily: 'Arial',
        color: '#9ca3af',
        visible: true,
        locked: false
      },
      // Agent email
      {
        id: 'commercial-agent-email',
        type: 'text',
        x: 50,
        y: 545,
        width: 250,
        height: 20,
        content: '{agent_email}',
        fontSize: 14,
        fontFamily: 'Arial',
        color: '#9ca3af',
        visible: true,
        locked: false
      },
      // Call to action button
      {
        id: 'commercial-cta',
        type: 'shape',
        x: 350,
        y: 490,
        width: 180,
        height: 40,
        shape: 'rectangle',
        fill: '#3b82f6',
        borderRadius: 20,
        visible: true,
        locked: false
      },
      // CTA text
      {
        id: 'commercial-cta-text',
        type: 'text',
        x: 350,
        y: 490,
        width: 180,
        height: 40,
        content: 'Schedule Viewing',
        fontSize: 16,
        fontFamily: 'Arial',
        fontWeight: 'bold',
        color: '#ffffff',
        visible: true,
        locked: false
      }
    ]
  }
];

// Helper functions for template management
export function getTemplateById(id: string): Template | undefined {
  return SAMPLE_TEMPLATES.find(template => template.id === id);
}

export function getTemplatesByCategory(categoryId: string): Template[] {
  return SAMPLE_TEMPLATES.filter(template => template.category.id === categoryId);
}

export function searchTemplates(query: string): Template[] {
  const lowercaseQuery = query.toLowerCase();
  return SAMPLE_TEMPLATES.filter(template =>
    template.name.toLowerCase().includes(lowercaseQuery) ||
    template.description.toLowerCase().includes(lowercaseQuery) ||
    template.tags.some(tag => tag.toLowerCase().includes(lowercaseQuery))
  );
}

export function getFeaturedTemplates(): Template[] {
  return SAMPLE_TEMPLATES.filter(template => template.isPremium || template.downloads > 500);
}

export function getTemplatesByAuthor(authorId: string): Template[] {
  return SAMPLE_TEMPLATES.filter(template => template.authorId === authorId);
}

// Template generation helpers
export function createEmptyTemplate(name: string, canvasSize: CanvasSize, authorId: string, authorName: string): Template {
  return {
    id: `template-${Date.now()}`,
    name,
    description: '',
    category: TEMPLATE_CATEGORIES[0],
    tags: [],
    canvasSize,
    isPublic: false,
    isPremium: false,
    authorId,
    authorName,
    downloads: 0,
    rating: 0,
    totalRatings: 0,
    version: '1.0.0',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    metadata: {
      difficulty: 'beginner',
      customizationLevel: 'low',
      aiGenerated: false
    },
    propertyData: {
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
    },
    layers: []
  };
}

export function duplicateTemplate(template: Template, newAuthorId: string, newAuthorName: string): Template {
  return {
    ...template,
    id: `template-${Date.now()}`,
    name: `${template.name} (Copy)`,
    authorId: newAuthorId,
    authorName: newAuthorName,
    isPublic: false,
    downloads: 0,
    rating: 0,
    totalRatings: 0,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    layers: template.layers.map(layer => ({
      ...layer,
      id: `${layer.id}-copy-${Date.now()}`
    }))
  };
}