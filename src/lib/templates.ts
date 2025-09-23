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
    id: 'ultra-modern',
    name: 'Ultra Modern',
    description: 'Cutting-edge contemporary designs with bold aesthetics',
    icon: 'zap',
    color: '#8b5cf6'
  },
  {
    id: 'contemporary-minimalist',
    name: 'Contemporary Minimalist',
    description: 'Sophisticated minimal designs with clean lines',
    icon: 'square',
    color: '#06b6d4'
  },
  {
    id: 'traditional-classic',
    name: 'Traditional Classic',
    description: 'Timeless designs with elegant traditional styling',
    icon: 'shield',
    color: '#dc2626'
  },
  {
    id: 'investment',
    name: 'Investment',
    description: 'Templates designed for property investment portfolios',
    icon: 'trending-up',
    color: '#059669'
  },
  {
    id: 'rental',
    name: 'Rental',
    description: 'Templates optimized for rental property marketing',
    icon: 'key',
    color: '#7c3aed'
  },
  {
    id: 'new-development',
    name: 'New Development',
    description: 'Showcase templates for new construction projects',
    icon: 'construction',
    color: '#ea580c'
  },
  {
    id: 'auction',
    name: 'Auction',
    description: 'High-impact templates for auction properties',
    icon: 'gavel',
    color: '#dc2626'
  },
  {
    id: 'social',
    name: 'Social Media',
    description: 'Templates optimized for social platforms',
    icon: 'share',
    color: '#ec4899'
  },
  {
    id: 'minimalist',
    name: 'Minimalist',
    description: 'Clean, simple designs with focus on essential information',
    icon: 'minus',
    color: '#6b7280'
  },
  {
    id: 'budget-friendly',
    name: 'Budget Friendly',
    description: 'Cost-effective templates for quick marketing needs',
    icon: 'dollar-sign',
    color: '#10b981'
  },
  {
    id: 'south-african',
    name: 'South African',
    description: 'Templates designed for the South African property market',
    icon: 'map-pin',
    color: '#f59e0b'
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
  },
  // Minimalist Templates
  {
    id: 'minimalist-clean-1',
    name: 'Clean Minimalist',
    description: 'Ultra-clean design focusing on essential property information with plenty of white space.',
    category: TEMPLATE_CATEGORIES[4], // minimalist
    tags: ['minimalist', 'clean', 'simple', 'modern', 'essential'],
    thumbnail: '/templates/minimalist-clean-1.jpg',
    preview: '/templates/minimalist-clean-1-preview.jpg',
    canvasSize: CANVAS_SIZES[0],
    isPublic: true,
    isPremium: false,
    authorId: 'system',
    authorName: 'Wayne AI',
    downloads: 890,
    rating: 4.6,
    totalRatings: 67,
    version: '1.0.0',
    createdAt: '2024-01-30T10:00:00Z',
    updatedAt: '2024-01-30T10:00:00Z',
    metadata: {
      targetAudience: ['professionals', 'young-adults', 'minimalists'],
      propertyTypes: ['apartment', 'condo', 'townhouse'],
      difficulty: 'beginner',
      customizationLevel: 'low',
      aiGenerated: false
    },
    propertyData: {
      price: '$380,000',
      address: '789 Minimalist Ave, Clean City',
      bedrooms: '2',
      bathrooms: '2',
      garages: '1',
      features: 'Open floor plan, natural light, modern appliances',
      agentName: 'Alex Chen',
      agentPhone: '(555) 234-5678',
      agentEmail: 'alex@minimalistrealty.com',
      description: 'Beautiful minimalist apartment in prime location',
      propertyType: 'Modern Apartment'
    },
    layers: [
      // Background
      {
        id: 'minimal-bg',
        type: 'shape',
        x: 0,
        y: 0,
        width: 1080,
        height: 1080,
        shape: 'rectangle',
        fill: '#ffffff',
        visible: true,
        locked: true
      },
      // Property image (large, centered)
      {
        id: 'minimal-property-image',
        type: 'image',
        x: 40,
        y: 40,
        width: 1000,
        height: 600,
        visible: true,
        locked: false
      },
      // Price (large, bottom left)
      {
        id: 'minimal-price',
        type: 'text',
        x: 40,
        y: 680,
        width: 400,
        height: 80,
        content: '{price}',
        fontSize: 64,
        fontFamily: 'Arial',
        fontWeight: '300',
        color: '#000000',
        visible: true,
        locked: false
      },
      // Address (small, below price)
      {
        id: 'minimal-address',
        type: 'text',
        x: 40,
        y: 780,
        width: 600,
        height: 40,
        content: '{address}',
        fontSize: 18,
        fontFamily: 'Arial',
        fontWeight: 'normal',
        color: '#666666',
        visible: true,
        locked: false
      },
      // Features (minimal icons + text)
      {
        id: 'minimal-features',
        type: 'text',
        x: 40,
        y: 840,
        width: 600,
        height: 60,
        content: '{bedrooms} beds • {bathrooms} baths • {garages} parking',
        fontSize: 16,
        fontFamily: 'Arial',
        fontWeight: 'normal',
        color: '#999999',
        visible: true,
        locked: false
      },
      // Agent info (bottom right, minimal)
      {
        id: 'minimal-agent',
        type: 'text',
        x: 640,
        y: 920,
        width: 400,
        height: 30,
        content: '{agent_name} • {agent_phone}',
        fontSize: 14,
        fontFamily: 'Arial',
        fontWeight: 'normal',
        color: '#666666',
        visible: true,
        locked: false
      }
    ]
  },
  {
    id: 'minimalist-modern-2',
    name: 'Modern Minimalist Grid',
    description: 'Grid-based layout with clean lines and modern typography for contemporary properties.',
    category: TEMPLATE_CATEGORIES[4], // minimalist
    tags: ['minimalist', 'grid', 'modern', 'contemporary', 'clean'],
    thumbnail: '/templates/minimalist-modern-2.jpg',
    preview: '/templates/minimalist-modern-2-preview.jpg',
    canvasSize: CANVAS_SIZES[2], // A4
    isPublic: true,
    isPremium: false,
    authorId: 'system',
    authorName: 'Wayne AI',
    downloads: 654,
    rating: 4.7,
    totalRatings: 43,
    version: '1.0.0',
    createdAt: '2024-02-01T10:00:00Z',
    updatedAt: '2024-02-01T10:00:00Z',
    metadata: {
      targetAudience: ['young-professionals', 'designers', 'modern-families'],
      propertyTypes: ['modern-home', 'apartment', 'loft'],
      difficulty: 'beginner',
      customizationLevel: 'low',
      aiGenerated: false
    },
    propertyData: {
      price: '$520,000',
      address: '321 Grid Street, Modern District',
      bedrooms: '3',
      bathrooms: '2',
      garages: '2',
      features: 'Grid layout, clean lines, modern design',
      agentName: 'Jordan Smith',
      agentPhone: '(555) 345-6789',
      agentEmail: 'jordan@modernrealty.com',
      description: 'Contemporary home with grid-based architecture',
      propertyType: 'Modern Home'
    },
    layers: [
      // Background
      {
        id: 'grid-bg',
        type: 'shape',
        x: 0,
        y: 0,
        width: 595,
        height: 842,
        shape: 'rectangle',
        fill: '#fafafa',
        visible: true,
        locked: true
      },
      // Grid lines (subtle)
      {
        id: 'grid-line-1',
        type: 'shape',
        x: 0,
        y: 200,
        width: 595,
        height: 1,
        shape: 'rectangle',
        fill: '#e5e5e5',
        visible: true,
        locked: true
      },
      {
        id: 'grid-line-2',
        type: 'shape',
        x: 0,
        y: 400,
        width: 595,
        height: 1,
        shape: 'rectangle',
        fill: '#e5e5e5',
        visible: true,
        locked: true
      },
      // Property image (top section)
      {
        id: 'grid-property-image',
        type: 'image',
        x: 20,
        y: 20,
        width: 555,
        height: 180,
        visible: true,
        locked: false
      },
      // Title (clean, large)
      {
        id: 'grid-title',
        type: 'text',
        x: 20,
        y: 220,
        width: 555,
        height: 60,
        content: 'Modern Living',
        fontSize: 48,
        fontFamily: 'Arial',
        fontWeight: '300',
        color: '#000000',
        visible: true,
        locked: false
      },
      // Price (prominent)
      {
        id: 'grid-price',
        type: 'text',
        x: 20,
        y: 300,
        width: 300,
        height: 50,
        content: '{price}',
        fontSize: 36,
        fontFamily: 'Arial',
        fontWeight: 'bold',
        color: '#000000',
        visible: true,
        locked: false
      },
      // Address (left column)
      {
        id: 'grid-address',
        type: 'text',
        x: 20,
        y: 370,
        width: 270,
        height: 30,
        content: '{address}',
        fontSize: 14,
        fontFamily: 'Arial',
        fontWeight: 'normal',
        color: '#666666',
        visible: true,
        locked: false
      },
      // Features (left column)
      {
        id: 'grid-features',
        type: 'text',
        x: 20,
        y: 420,
        width: 270,
        height: 80,
        content: '{bedrooms} Bedrooms\n{bathrooms} Bathrooms\n{garages} Parking\n{features}',
        fontSize: 12,
        fontFamily: 'Arial',
        fontWeight: 'normal',
        color: '#999999',
        visible: true,
        locked: false
      },
      // Description (right column)
      {
        id: 'grid-description',
        type: 'text',
        x: 310,
        y: 370,
        width: 265,
        height: 130,
        content: '{description}',
        fontSize: 12,
        fontFamily: 'Arial',
        fontWeight: 'normal',
        color: '#666666',
        visible: true,
        locked: false
      },
      // Agent info (bottom)
      {
        id: 'grid-agent',
        type: 'text',
        x: 20,
        y: 780,
        width: 555,
        height: 40,
        content: 'Contact: {agent_name} | {agent_phone} | {agent_email}',
        fontSize: 12,
        fontFamily: 'Arial',
        fontWeight: 'normal',
        color: '#666666',
        visible: true,
        locked: false
      }
    ]
  },
  // Budget-Friendly Templates
  {
    id: 'budget-simple-1',
    name: 'Simple & Effective',
    description: 'Straightforward template that gets the job done without fancy design elements.',
    category: TEMPLATE_CATEGORIES[5], // budget-friendly
    tags: ['budget', 'simple', 'effective', 'quick', 'basic'],
    thumbnail: '/templates/budget-simple-1.jpg',
    preview: '/templates/budget-simple-1-preview.jpg',
    canvasSize: CANVAS_SIZES[0],
    isPublic: true,
    isPremium: false,
    authorId: 'system',
    authorName: 'Wayne AI',
    downloads: 2100,
    rating: 4.4,
    totalRatings: 156,
    version: '1.0.0',
    createdAt: '2024-02-05T10:00:00Z',
    updatedAt: '2024-02-05T10:00:00Z',
    metadata: {
      targetAudience: ['first-time-buyers', 'budget-conscious', 'quick-sellers'],
      propertyTypes: ['starter-home', 'fixer-upper', 'rental'],
      difficulty: 'beginner',
      customizationLevel: 'low',
      aiGenerated: false
    },
    propertyData: {
      price: '$250,000',
      address: '456 Budget Street, Affordable City',
      bedrooms: '3',
      bathrooms: '1',
      garages: '1',
      features: 'Great starter home, good neighborhood, needs some TLC',
      agentName: 'Mike Johnson',
      agentPhone: '(555) 456-7890',
      agentEmail: 'mike@budgetrealty.com',
      description: 'Perfect starter home for first-time buyers',
      propertyType: 'Starter Home'
    },
    layers: [
      // Background
      {
        id: 'budget-bg',
        type: 'shape',
        x: 0,
        y: 0,
        width: 1080,
        height: 1080,
        shape: 'rectangle',
        fill: '#ffffff',
        visible: true,
        locked: true
      },
      // Header bar
      {
        id: 'budget-header',
        type: 'shape',
        x: 0,
        y: 0,
        width: 1080,
        height: 80,
        shape: 'rectangle',
        fill: '#f8f9fa',
        visible: true,
        locked: true
      },
      // Title
      {
        id: 'budget-title',
        type: 'text',
        x: 40,
        y: 25,
        width: 600,
        height: 30,
        content: 'FOR SALE',
        fontSize: 24,
        fontFamily: 'Arial',
        fontWeight: 'bold',
        color: '#000000',
        visible: true,
        locked: false
      },
      // Property image
      {
        id: 'budget-property-image',
        type: 'image',
        x: 40,
        y: 100,
        width: 500,
        height: 300,
        visible: true,
        locked: false
      },
      // Price (big and bold)
      {
        id: 'budget-price',
        type: 'text',
        x: 40,
        y: 420,
        width: 400,
        height: 60,
        content: '{price}',
        fontSize: 48,
        fontFamily: 'Arial',
        fontWeight: 'bold',
        color: '#dc3545',
        visible: true,
        locked: false
      },
      // Address
      {
        id: 'budget-address',
        type: 'text',
        x: 40,
        y: 500,
        width: 500,
        height: 40,
        content: '{address}',
        fontSize: 18,
        fontFamily: 'Arial',
        fontWeight: 'bold',
        color: '#000000',
        visible: true,
        locked: false
      },
      // Basic info
      {
        id: 'budget-info',
        type: 'text',
        x: 40,
        y: 550,
        width: 500,
        height: 60,
        content: '{bedrooms} BR • {bathrooms} BA • {garages} Garage',
        fontSize: 16,
        fontFamily: 'Arial',
        fontWeight: 'normal',
        color: '#666666',
        visible: true,
        locked: false
      },
      // Description
      {
        id: 'budget-description',
        type: 'text',
        x: 40,
        y: 620,
        width: 500,
        height: 80,
        content: '{description}',
        fontSize: 14,
        fontFamily: 'Arial',
        fontWeight: 'normal',
        color: '#333333',
        visible: true,
        locked: false
      },
      // Features
      {
        id: 'budget-features',
        type: 'text',
        x: 40,
        y: 720,
        width: 500,
        height: 60,
        content: 'Features: {features}',
        fontSize: 14,
        fontFamily: 'Arial',
        fontWeight: 'normal',
        color: '#666666',
        visible: true,
        locked: false
      },
      // Agent info box
      {
        id: 'budget-agent-box',
        type: 'shape',
        x: 580,
        y: 100,
        width: 460,
        height: 200,
        shape: 'rectangle',
        fill: '#f8f9fa',
        borderRadius: 8,
        visible: true,
        locked: false
      },
      // Agent title
      {
        id: 'budget-agent-title',
        type: 'text',
        x: 600,
        y: 120,
        width: 420,
        height: 25,
        content: 'Contact Agent',
        fontSize: 18,
        fontFamily: 'Arial',
        fontWeight: 'bold',
        color: '#000000',
        visible: true,
        locked: false
      },
      // Agent name
      {
        id: 'budget-agent-name',
        type: 'text',
        x: 600,
        y: 150,
        width: 420,
        height: 20,
        content: '{agent_name}',
        fontSize: 16,
        fontFamily: 'Arial',
        fontWeight: 'normal',
        color: '#333333',
        visible: true,
        locked: false
      },
      // Agent contact
      {
        id: 'budget-agent-contact',
        type: 'text',
        x: 600,
        y: 180,
        width: 420,
        height: 20,
        content: '{agent_phone}',
        fontSize: 14,
        fontFamily: 'Arial',
        fontWeight: 'normal',
        color: '#666666',
        visible: true,
        locked: false
      },
      // Agent email
      {
        id: 'budget-agent-email',
        type: 'text',
        x: 600,
        y: 200,
        width: 420,
        height: 20,
        content: '{agent_email}',
        fontSize: 14,
        fontFamily: 'Arial',
        fontWeight: 'normal',
        color: '#666666',
        visible: true,
        locked: false
      },
      // Call button
      {
        id: 'budget-cta',
        type: 'shape',
        x: 600,
        y: 240,
        width: 200,
        height: 40,
        shape: 'rectangle',
        fill: '#28a745',
        borderRadius: 5,
        visible: true,
        locked: false
      },
      // CTA text
      {
        id: 'budget-cta-text',
        type: 'text',
        x: 600,
        y: 240,
        width: 200,
        height: 40,
        content: 'Call Now!',
        fontSize: 16,
        fontFamily: 'Arial',
        fontWeight: 'bold',
        color: '#ffffff',
        visible: true,
        locked: false
      }
    ]
  },
  // South African Market Templates
  {
    id: 'sa-suburban-1',
    name: 'SA Suburban Classic',
    description: 'Traditional South African suburban design with familiar layout and local appeal.',
    category: TEMPLATE_CATEGORIES[6], // south-african
    tags: ['south-african', 'suburban', 'traditional', 'local', 'classic'],
    thumbnail: '/templates/sa-suburban-1.jpg',
    preview: '/templates/sa-suburban-1-preview.jpg',
    canvasSize: CANVAS_SIZES[2], // A4
    isPublic: true,
    isPremium: false,
    authorId: 'system',
    authorName: 'Wayne AI',
    downloads: 780,
    rating: 4.8,
    totalRatings: 89,
    version: '1.0.0',
    createdAt: '2024-02-10T10:00:00Z',
    updatedAt: '2024-02-10T10:00:00Z',
    metadata: {
      targetAudience: ['south-african-families', 'local-buyers', 'suburban-residents'],
      propertyTypes: ['suburban-home', 'family-house', 'townhouse'],
      regions: ['south-africa'],
      difficulty: 'beginner',
      customizationLevel: 'medium',
      aiGenerated: false
    },
    propertyData: {
      price: 'R 2,850,000',
      address: '15 Protea Street, Johannesburg North',
      bedrooms: '4',
      bathrooms: '3',
      garages: '2',
      features: 'Swimming pool, garden, security system, 3 living areas',
      agentName: 'Thabo Mthembu',
      agentPhone: '082 456 7890',
      agentEmail: 'thabo@localrealty.co.za',
      description: 'Spacious family home in quiet suburban neighborhood',
      propertyType: 'Family Home'
    },
    layers: [
      // Background
      {
        id: 'sa-bg',
        type: 'shape',
        x: 0,
        y: 0,
        width: 595,
        height: 842,
        shape: 'rectangle',
        fill: '#ffffff',
        visible: true,
        locked: true
      },
      // Header with SA flag colors
      {
        id: 'sa-header',
        type: 'shape',
        x: 0,
        y: 0,
        width: 595,
        height: 60,
        shape: 'rectangle',
        fill: 'linear-gradient(90deg, #007749 0%, #007749 16.67%, #FFB81C 16.67%, #FFB81C 33.33%, #FFFFFF 33.33%, #FFFFFF 50%, #DE3831 50%, #DE3831 66.67%, #002395 66.67%, #002395 83.33%, #000000 83.33%)',
        visible: true,
        locked: true
      },
      // Title
      {
        id: 'sa-title',
        type: 'text',
        x: 20,
        y: 75,
        width: 555,
        height: 40,
        content: 'TE KOOP / FOR SALE',
        fontSize: 28,
        fontFamily: 'Arial',
        fontWeight: 'bold',
        color: '#000000',
        visible: true,
        locked: false
      },
      // Property image
      {
        id: 'sa-property-image',
        type: 'image',
        x: 20,
        y: 130,
        width: 555,
        height: 300,
        visible: true,
        locked: false
      },
      // Price (prominent, in Rand)
      {
        id: 'sa-price',
        type: 'text',
        x: 20,
        y: 450,
        width: 300,
        height: 50,
        content: '{price}',
        fontSize: 36,
        fontFamily: 'Arial',
        fontWeight: 'bold',
        color: '#007749',
        visible: true,
        locked: false
      },
      // Address
      {
        id: 'sa-address',
        type: 'text',
        x: 20,
        y: 520,
        width: 400,
        height: 30,
        content: '{address}',
        fontSize: 16,
        fontFamily: 'Arial',
        fontWeight: 'bold',
        color: '#000000',
        visible: true,
        locked: false
      },
      // Property details
      {
        id: 'sa-details',
        type: 'text',
        x: 20,
        y: 560,
        width: 400,
        height: 60,
        content: '{bedrooms} Slaapkamers • {bathrooms} Badkamers • {garages} Motorhuis\n{features}',
        fontSize: 14,
        fontFamily: 'Arial',
        fontWeight: 'normal',
        color: '#333333',
        visible: true,
        locked: false
      },
      // Description
      {
        id: 'sa-description',
        type: 'text',
        x: 20,
        y: 640,
        width: 400,
        height: 80,
        content: '{description}',
        fontSize: 12,
        fontFamily: 'Arial',
        fontWeight: 'normal',
        color: '#666666',
        visible: true,
        locked: false
      },
      // Agent info box
      {
        id: 'sa-agent-box',
        type: 'shape',
        x: 20,
        y: 740,
        width: 555,
        height: 80,
        shape: 'rectangle',
        fill: '#f8f9fa',
        borderRadius: 8,
        visible: true,
        locked: false
      },
      // Agent title
      {
        id: 'sa-agent-title',
        type: 'text',
        x: 40,
        y: 755,
        width: 200,
        height: 20,
        content: 'Eiendomsagent / Property Agent',
        fontSize: 14,
        fontFamily: 'Arial',
        fontWeight: 'bold',
        color: '#000000',
        visible: true,
        locked: false
      },
      // Agent name
      {
        id: 'sa-agent-name',
        type: 'text',
        x: 40,
        y: 775,
        width: 200,
        height: 20,
        content: '{agent_name}',
        fontSize: 16,
        fontFamily: 'Arial',
        fontWeight: 'bold',
        color: '#007749',
        visible: true,
        locked: false
      },
      // Agent contact
      {
        id: 'sa-agent-contact',
        type: 'text',
        x: 40,
        y: 795,
        width: 300,
        height: 20,
        content: 'Tel: {agent_phone} | Email: {agent_email}',
        fontSize: 12,
        fontFamily: 'Arial',
        fontWeight: 'normal',
        color: '#666666',
        visible: true,
        locked: false
      },
      // Local features highlight
      {
        id: 'sa-local-box',
        type: 'shape',
        x: 430,
        y: 130,
        width: 145,
        height: 200,
        shape: 'rectangle',
        fill: '#e8f5e8',
        borderRadius: 8,
        visible: true,
        locked: false
      },
      // Local features title
      {
        id: 'sa-local-title',
        type: 'text',
        x: 450,
        y: 145,
        width: 105,
        height: 20,
        content: 'Local Area',
        fontSize: 12,
        fontFamily: 'Arial',
        fontWeight: 'bold',
        color: '#007749',
        visible: true,
        locked: false
      },
      // Local features
      {
        id: 'sa-local-features',
        type: 'text',
        x: 450,
        y: 170,
        width: 105,
        height: 140,
        content: '• Nearby schools\n• Shopping centers\n• Security estate\n• Easy highway access',
        fontSize: 10,
        fontFamily: 'Arial',
        fontWeight: 'normal',
        color: '#333333',
        visible: true,
        locked: false
      }
    ]
  },
  {
    id: 'sa-coastal-1',
    name: 'SA Coastal Living',
    description: 'Template designed for coastal properties with beach-inspired colors and relaxed layout.',
    category: TEMPLATE_CATEGORIES[6], // south-african
    tags: ['south-african', 'coastal', 'beach', 'relaxed', 'vacation'],
    thumbnail: '/templates/sa-coastal-1.jpg',
    preview: '/templates/sa-coastal-1-preview.jpg',
    canvasSize: CANVAS_SIZES[1], // Facebook
    isPublic: true,
    isPremium: false,
    authorId: 'system',
    authorName: 'Wayne AI',
    downloads: 567,
    rating: 4.9,
    totalRatings: 45,
    version: '1.0.0',
    createdAt: '2024-02-15T10:00:00Z',
    updatedAt: '2024-02-15T10:00:00Z',
    metadata: {
      targetAudience: ['coastal-buyers', 'holiday-home-seekers', 'investors'],
      propertyTypes: ['beach-house', 'coastal-apartment', 'vacation-home'],
      regions: ['south-africa', 'western-cape', 'kwazulu-natal'],
      difficulty: 'intermediate',
      customizationLevel: 'medium',
      aiGenerated: false
    },
    propertyData: {
      price: 'R 4,200,000',
      address: '7 Ocean Drive, Cape Town',
      bedrooms: '3',
      bathrooms: '2',
      garages: '1',
      features: 'Sea views, beach access, modern kitchen, balcony',
      agentName: 'Sarah Botha',
      agentPhone: '083 567 8901',
      agentEmail: 'sarah@coastalrealty.co.za',
      description: 'Stunning beachfront apartment with panoramic ocean views',
      propertyType: 'Beachfront Apartment'
    },
    layers: [
      // Ocean gradient background
      {
        id: 'coastal-bg',
        type: 'shape',
        x: 0,
        y: 0,
        width: 1200,
        height: 630,
        shape: 'rectangle',
        fill: 'linear-gradient(135deg, #4a90e2 0%, #7bb3f0 50%, #b8e6b8 100%)',
        visible: true,
        locked: true
      },
      // Beach wave overlay
      {
        id: 'wave-overlay',
        type: 'shape',
        x: 0,
        y: 400,
        width: 1200,
        height: 230,
        shape: 'rectangle',
        fill: 'linear-gradient(180deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.3) 100%)',
        visible: true,
        locked: true
      },
      // Property image (main feature)
      {
        id: 'coastal-property-image',
        type: 'image',
        x: 50,
        y: 50,
        width: 600,
        height: 350,
        visible: true,
        locked: false
      },
      // Beach icon
      {
        id: 'beach-icon',
        type: 'text',
        x: 700,
        y: 80,
        width: 100,
        height: 100,
        content: '🏖️',
        fontSize: 80,
        fontFamily: 'Arial',
        color: '#ffffff',
        visible: true,
        locked: false
      },
      // Title
      {
        id: 'coastal-title',
        type: 'text',
        x: 700,
        y: 180,
        width: 450,
        height: 40,
        content: 'COASTAL LIVING',
        fontSize: 32,
        fontFamily: 'Arial',
        fontWeight: 'bold',
        color: '#ffffff',
        visible: true,
        locked: false
      },
      // Price
      {
        id: 'coastal-price',
        type: 'text',
        x: 700,
        y: 230,
        width: 300,
        height: 50,
        content: '{price}',
        fontSize: 36,
        fontFamily: 'Arial',
        fontWeight: 'bold',
        color: '#ffffff',
        visible: true,
        locked: false
      },
      // Address
      {
        id: 'coastal-address',
        type: 'text',
        x: 700,
        y: 300,
        width: 450,
        height: 30,
        content: '{address}',
        fontSize: 18,
        fontFamily: 'Arial',
        fontWeight: 'normal',
        color: '#ffffff',
        visible: true,
        locked: false
      },
      // Features
      {
        id: 'coastal-features',
        type: 'text',
        x: 700,
        y: 340,
        width: 450,
        height: 60,
        content: '🌊 Sea Views • 🏠 {bedrooms} Beds • 🛁 {bathrooms} Baths • 🏊‍♂️ Beach Access',
        fontSize: 16,
        fontFamily: 'Arial',
        fontWeight: 'normal',
        color: '#ffffff',
        visible: true,
        locked: false
      },
      // Description
      {
        id: 'coastal-description',
        type: 'text',
        x: 700,
        y: 420,
        width: 450,
        height: 80,
        content: '{description}',
        fontSize: 14,
        fontFamily: 'Arial',
        fontWeight: 'normal',
        color: '#ffffff',
        opacity: 0.9,
        visible: true,
        locked: false
      },
      // Agent card
      {
        id: 'coastal-agent-card',
        type: 'shape',
        x: 700,
        y: 520,
        width: 450,
        height: 80,
        shape: 'rectangle',
        fill: 'rgba(255, 255, 255, 0.95)',
        borderRadius: 12,
        visible: true,
        locked: false
      },
      // Agent name
      {
        id: 'coastal-agent-name',
        type: 'text',
        x: 720,
        y: 535,
        width: 300,
        height: 25,
        content: '{agent_name}',
        fontSize: 18,
        fontFamily: 'Arial',
        fontWeight: 'bold',
        color: '#333333',
        visible: true,
        locked: false
      },
      // Agent contact
      {
        id: 'coastal-agent-contact',
        type: 'text',
        x: 720,
        y: 560,
        width: 300,
        height: 20,
        content: '📞 {agent_phone} • 📧 {agent_email}',
        fontSize: 14,
        fontFamily: 'Arial',
        fontWeight: 'normal',
        color: '#666666',
        visible: true,
        locked: false
      },
      // Call to action
      {
        id: 'coastal-cta',
        type: 'shape',
        x: 950,
        y: 535,
        width: 180,
        height: 40,
        shape: 'rectangle',
        fill: '#007749',
        borderRadius: 20,
        visible: true,
        locked: false
      },
      // CTA text
      {
        id: 'coastal-cta-text',
        type: 'text',
        x: 950,
        y: 535,
        width: 180,
        height: 40,
        content: 'View Property',
        fontSize: 16,
        fontFamily: 'Arial',
        fontWeight: 'bold',
        color: '#ffffff',
        visible: true,
        locked: false
      }
    ]
  },
  // Ultra-Modern Luxury Templates
  {
    id: 'ultra-modern-luxury-1',
    name: 'Ultra-Modern Architectural Masterpiece',
    description: 'Bold, contemporary design featuring sharp lines, metallic accents, and sophisticated typography for high-end architectural properties.',
    category: TEMPLATE_CATEGORIES[3], // ultra-modern
    tags: ['ultra-modern', 'architectural', 'metallic', 'bold', 'contemporary', 'luxury'],
    thumbnail: '/templates/ultra-modern-luxury-1.jpg',
    preview: '/templates/ultra-modern-luxury-1-preview.jpg',
    canvasSize: CANVAS_SIZES[0], // Instagram
    isPublic: true,
    isPremium: true,
    authorId: 'system',
    authorName: 'Wayne AI',
    downloads: 567,
    rating: 4.9,
    totalRatings: 34,
    version: '1.0.0',
    createdAt: '2024-02-20T10:00:00Z',
    updatedAt: '2024-02-20T10:00:00Z',
    metadata: {
      targetAudience: ['luxury-buyers', 'architects', 'design-enthusiasts'],
      propertyTypes: ['modern-mansion', 'architectural-home', 'contemporary-estate'],
      difficulty: 'advanced',
      customizationLevel: 'high',
      aiGenerated: false,
      designStyle: 'bold',
      colorScheme: 'neutral',
      layoutType: 'hero',
      responsiveDesign: true,
      mobileOptimized: true,
      socialMediaOptimized: true,
      printOptimized: false,
      animationSupport: true,
      interactiveElements: true,
      compatibility: {
        platforms: ['instagram', 'facebook', 'twitter', 'linkedin'],
        software: ['photoshop', 'canva', 'illustrator'],
        browsers: ['chrome', 'firefox', 'safari', 'edge']
      },
      performance: {
        loadTime: 'fast',
        fileSize: 'medium',
        complexity: 'high'
      },
      seoOptimized: true,
      accessibilityCompliant: true,
      brandGuidelines: ['luxury-branding', 'modern-design', 'architectural-focus'],
      industryStandards: ['real-estate-marketing', 'luxury-property-presentation'],
      lastValidated: '2024-02-20T10:00:00Z',
      validationScore: 95,
      templateVersion: '2.1.0',
      changelog: ['Enhanced metallic effects', 'Improved typography', 'Added responsive design'],
      dependencies: ['premium-fonts', 'metallic-gradients'],
      recommendedAddons: ['luxury-icons', 'premium-stock-photos'],
      supportLevel: 'premium',
      licenseType: 'commercial',
      usageRestrictions: ['personal-use-only'],
      tags: ['ultra-modern', 'luxury', 'metallic', 'architectural', 'premium'],
      keywords: ['modern architecture', 'luxury real estate', 'contemporary design', 'metallic accents'],
      description: 'Professional template for showcasing ultra-modern architectural properties with sophisticated design elements',
      features: ['Metallic gradient effects', 'Advanced typography', 'Responsive design', 'Interactive elements'],
      benefits: ['Professional appearance', 'High conversion rate', 'Modern aesthetic', 'Easy customization'],
      useCases: ['Luxury property marketing', 'Architectural showcases', 'High-end real estate presentations'],
      similarTemplates: ['luxury-estate-1', 'contemporary-minimalist-1'],
      relatedCategories: ['luxury', 'contemporary-minimalist'],
      rating: {
        overall: 4.9,
        design: 4.9,
        usability: 4.8,
        performance: 4.7,
        accessibility: 4.6
      },
      reviews: {
        count: 34,
        average: 4.9,
        distribution: { 5: 28, 4: 5, 3: 1, 2: 0, 1: 0 }
      },
      analytics: {
        views: 1250,
        downloads: 567,
        conversions: 89,
        bounceRate: 0.15
      },
      pricing: {
        basePrice: 49.99,
        currency: 'USD',
        discount: 0,
        validUntil: '2024-12-31T23:59:59Z'
      }
    },
    propertyData: {
      price: '$8,900,000',
      address: '15 Modernist Avenue, Architectural District',
      bedrooms: '5',
      bathrooms: '6',
      garages: '4',
      features: 'Floor-to-ceiling windows, smart home system, infinity pool, wine cellar, home theater, gym',
      agentName: 'Elena Rodriguez',
      agentPhone: '(555) 987-6543',
      agentEmail: 'elena@modernluxury.com',
      description: 'Architectural masterpiece with breathtaking city views and cutting-edge design',
      propertyType: 'Ultra-Modern Estate'
    },
    layers: [
      // Dramatic dark background with metallic gradient
      {
        id: 'ultra-modern-bg',
        type: 'shape',
        x: 0,
        y: 0,
        width: 1080,
        height: 1080,
        shape: 'rectangle',
        fill: 'linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 25%, #3a3a3a 50%, #2d2d2d 75%, #1a1a1a 100%)',
        visible: true,
        locked: true
      },
      // Metallic accent lines
      {
        id: 'metallic-line-1',
        type: 'shape',
        x: 0,
        y: 200,
        width: 1080,
        height: 3,
        shape: 'rectangle',
        fill: 'linear-gradient(90deg, #c0c0c0 0%, #e0e0e0 50%, #c0c0c0 100%)',
        visible: true,
        locked: true
      },
      {
        id: 'metallic-line-2',
        type: 'shape',
        x: 0,
        y: 880,
        width: 1080,
        height: 3,
        shape: 'rectangle',
        fill: 'linear-gradient(90deg, #c0c0c0 0%, #e0e0e0 50%, #c0c0c0 100%)',
        visible: true,
        locked: true
      },
      // Main property image with dramatic overlay
      {
        id: 'ultra-modern-property-image',
        type: 'image',
        x: 40,
        y: 40,
        width: 1000,
        height: 600,
        visible: true,
        locked: false,
        placeholderIcon: '🏠'
      },
      // Ultra-modern title with metallic effect
      {
        id: 'ultra-modern-title',
        type: 'text',
        x: 40,
        y: 680,
        width: 600,
        height: 80,
        content: 'ARCHITECTURAL',
        fontSize: 48,
        fontFamily: 'Arial Black',
        fontWeight: '900',
        color: '#ffffff',
        visible: true,
        locked: false,
        textShadow: {
          color: 'rgba(192,192,192,0.8)',
          blur: 8,
          offsetX: 2,
          offsetY: 2
        }
      },
      {
        id: 'ultra-modern-subtitle',
        type: 'text',
        x: 40,
        y: 760,
        width: 600,
        height: 50,
        content: 'MASTERPIECE',
        fontSize: 36,
        fontFamily: 'Arial Black',
        fontWeight: '900',
        color: '#c0c0c0',
        visible: true,
        locked: false,
        textShadow: {
          color: 'rgba(255,255,255,0.5)',
          blur: 4,
          offsetX: 1,
          offsetY: 1
        }
      },
      // Price with luxury styling
      {
        id: 'ultra-modern-price',
        type: 'text',
        x: 40,
        y: 820,
        width: 400,
        height: 60,
        content: '{price}',
        fontSize: 42,
        fontFamily: 'Arial Black',
        fontWeight: 'bold',
        color: '#ffd700',
        visible: true,
        locked: false,
        textShadow: {
          color: 'rgba(0,0,0,0.8)',
          blur: 6,
          offsetX: 3,
          offsetY: 3
        }
      },
      // Property details with modern styling
      {
        id: 'ultra-modern-details',
        type: 'text',
        x: 40,
        y: 900,
        width: 500,
        height: 40,
        content: '{bedrooms} BED • {bathrooms} BATH • {garages} CAR • ULTRA-MODERN',
        fontSize: 16,
        fontFamily: 'Arial',
        fontWeight: 'bold',
        color: '#ffffff',
        visible: true,
        locked: false,
        letterSpacing: 2
      },
      // Agent card with metallic styling
      {
        id: 'ultra-modern-agent-card',
        type: 'shape',
        x: 600,
        y: 680,
        width: 440,
        height: 260,
        shape: 'rectangle',
        fill: 'rgba(0,0,0,0.9)',
        borderRadius: 0,
        stroke: '#c0c0c0',
        strokeWidth: 2,
        visible: true,
        locked: false
      },
      // Agent name with premium styling
      {
        id: 'ultra-modern-agent-name',
        type: 'text',
        x: 620,
        y: 700,
        width: 400,
        height: 40,
        content: '{agent_name}',
        fontSize: 28,
        fontFamily: 'Arial Black',
        fontWeight: 'bold',
        color: '#ffd700',
        visible: true,
        locked: false
      },
      // Agent title
      {
        id: 'ultra-modern-agent-title',
        type: 'text',
        x: 620,
        y: 740,
        width: 400,
        height: 25,
        content: 'LUXURY PROPERTY SPECIALIST',
        fontSize: 14,
        fontFamily: 'Arial',
        fontWeight: 'bold',
        color: '#c0c0c0',
        visible: true,
        locked: false,
        letterSpacing: 1
      },
      // Agent contact
      {
        id: 'ultra-modern-agent-contact',
        type: 'text',
        x: 620,
        y: 780,
        width: 400,
        height: 20,
        content: '📞 {agent_phone} • ✉️ {agent_email}',
        fontSize: 14,
        fontFamily: 'Arial',
        fontWeight: 'normal',
        color: '#ffffff',
        visible: true,
        locked: false
      },
      // Features highlight with modern icons
      {
        id: 'ultra-modern-features',
        type: 'text',
        x: 620,
        y: 820,
        width: 400,
        height: 100,
        content: '🏠 Floor-to-Ceiling Windows\n🏊‍♂️ Infinity Pool\n🍷 Wine Cellar\n🎬 Home Theater\n💪 Private Gym\n🔮 Smart Home System',
        fontSize: 12,
        fontFamily: 'Arial',
        fontWeight: 'normal',
        color: '#ffffff',
        visible: true,
        locked: false
      }
    ]
  },
  // Contemporary Minimalist Template
  {
    id: 'contemporary-minimalist-1',
    name: 'Contemporary Minimalist Showcase',
    description: 'Sophisticated minimalist design with clean lines, subtle shadows, and elegant typography for modern properties.',
    category: TEMPLATE_CATEGORIES[4], // contemporary-minimalist
    tags: ['contemporary', 'minimalist', 'clean', 'elegant', 'modern', 'sophisticated'],
    thumbnail: '/templates/contemporary-minimalist-1.jpg',
    preview: '/templates/contemporary-minimalist-1-preview.jpg',
    canvasSize: CANVAS_SIZES[2], // A4
    isPublic: true,
    isPremium: true,
    authorId: 'system',
    authorName: 'Wayne AI',
    downloads: 723,
    rating: 4.8,
    totalRatings: 56,
    version: '1.0.0',
    createdAt: '2024-02-22T10:00:00Z',
    updatedAt: '2024-02-22T10:00:00Z',
    metadata: {
      targetAudience: ['young-professionals', 'design-enthusiasts', 'minimalists'],
      propertyTypes: ['modern-apartment', 'contemporary-house', 'minimalist-home'],
      difficulty: 'intermediate',
      customizationLevel: 'medium',
      aiGenerated: false
    },
    propertyData: {
      price: '$1,250,000',
      address: '42 Minimalist Drive, Contemporary Quarter',
      bedrooms: '3',
      bathrooms: '2',
      garages: '2',
      features: 'Clean lines, natural light, open spaces, premium finishes',
      agentName: 'Marcus Chen',
      agentPhone: '(555) 456-7890',
      agentEmail: 'marcus@contemporaryrealty.com',
      description: 'Stunning contemporary home with sophisticated minimalist design',
      propertyType: 'Contemporary Minimalist Home'
    },
    layers: [
      // Clean white background
      {
        id: 'contemporary-bg',
        type: 'shape',
        x: 0,
        y: 0,
        width: 595,
        height: 842,
        shape: 'rectangle',
        fill: '#ffffff',
        visible: true,
        locked: true
      },
      // Subtle grid overlay
      {
        id: 'contemporary-grid',
        type: 'shape',
        x: 0,
        y: 0,
        width: 595,
        height: 842,
        shape: 'rectangle',
        fill: 'rgba(0,0,0,0.02)',
        visible: true,
        locked: true
      },
      // Main property image with subtle shadow
      {
        id: 'contemporary-property-image',
        type: 'image',
        x: 30,
        y: 30,
        width: 535,
        height: 320,
        visible: true,
        locked: false,
        shadow: {
          color: 'rgba(0,0,0,0.1)',
          blur: 20,
          offsetX: 0,
          offsetY: 10
        },
        placeholderIcon: '🏠'
      },
      // Modern typography - main title
      {
        id: 'contemporary-title',
        type: 'text',
        x: 30,
        y: 380,
        width: 535,
        height: 60,
        content: 'CONTEMPORARY',
        fontSize: 48,
        fontFamily: 'Arial',
        fontWeight: '300',
        color: '#1a1a1a',
        visible: true,
        locked: false,
        letterSpacing: 4
      },
      {
        id: 'contemporary-subtitle',
        type: 'text',
        x: 30,
        y: 440,
        width: 535,
        height: 40,
        content: 'MINIMALIST LIVING',
        fontSize: 24,
        fontFamily: 'Arial',
        fontWeight: 'light',
        color: '#666666',
        visible: true,
        locked: false,
        letterSpacing: 2
      },
      // Price with elegant styling
      {
        id: 'contemporary-price',
        type: 'text',
        x: 30,
        y: 500,
        width: 300,
        height: 50,
        content: '{price}',
        fontSize: 36,
        fontFamily: 'Arial',
        fontWeight: 'bold',
        color: '#1a1a1a',
        visible: true,
        locked: false
      },
      // Property details in clean layout
      {
        id: 'contemporary-details',
        type: 'text',
        x: 30,
        y: 570,
        width: 535,
        height: 30,
        content: '{address}',
        fontSize: 16,
        fontFamily: 'Arial',
        fontWeight: 'normal',
        color: '#1a1a1a',
        visible: true,
        locked: false
      },
      // Specifications with clean icons
      {
        id: 'contemporary-specs',
        type: 'text',
        x: 30,
        y: 620,
        width: 535,
        height: 60,
        content: '🏠 {bedrooms} Bedrooms    🛁 {bathrooms} Bathrooms    🏗️ {garages} Parking    📐 Contemporary Minimalist',
        fontSize: 14,
        fontFamily: 'Arial',
        fontWeight: 'normal',
        color: '#666666',
        visible: true,
        locked: false
      },
      // Features in elegant list
      {
        id: 'contemporary-features',
        type: 'text',
        x: 30,
        y: 700,
        width: 535,
        height: 80,
        content: '• Clean architectural lines\n• Abundant natural light\n• Open floor plan\n• Premium minimalist finishes\n• Contemporary landscaping',
        fontSize: 12,
        fontFamily: 'Arial',
        fontWeight: 'normal',
        color: '#888888',
        visible: true,
        locked: false
      },
      // Agent section with clean design
      {
        id: 'contemporary-agent-section',
        type: 'shape',
        x: 30,
        y: 800,
        width: 535,
        height: 25,
        shape: 'rectangle',
        fill: '#1a1a1a',
        visible: true,
        locked: false
      },
      {
        id: 'contemporary-agent-text',
        type: 'text',
        x: 30,
        y: 800,
        width: 535,
        height: 25,
        content: '{agent_name} • {agent_phone} • {agent_email}',
        fontSize: 12,
        fontFamily: 'Arial',
        fontWeight: 'normal',
        color: '#ffffff',
        visible: true,
        locked: false,
        letterSpacing: 1
      }
    ]
  },
  // Traditional Classic Template
  {
    id: 'traditional-classic-1',
    name: 'Traditional Classic Estate',
    description: 'Elegant traditional design with ornate details, classic typography, and timeless styling for heritage properties.',
    category: TEMPLATE_CATEGORIES[5], // traditional-classic
    tags: ['traditional', 'classic', 'elegant', 'heritage', 'timeless', 'ornate'],
    thumbnail: '/templates/traditional-classic-1.jpg',
    preview: '/templates/traditional-classic-1-preview.jpg',
    canvasSize: CANVAS_SIZES[1], // Facebook
    isPublic: true,
    isPremium: true,
    authorId: 'system',
    authorName: 'Wayne AI',
    downloads: 445,
    rating: 4.9,
    totalRatings: 28,
    version: '1.0.0',
    createdAt: '2024-02-25T10:00:00Z',
    updatedAt: '2024-02-25T10:00:00Z',
    metadata: {
      targetAudience: ['traditional-buyers', 'heritage-enthusiasts', 'established-families'],
      propertyTypes: ['heritage-home', 'classic-estate', 'traditional-mansion'],
      difficulty: 'intermediate',
      customizationLevel: 'high',
      aiGenerated: false
    },
    propertyData: {
      price: '$3,200,000',
      address: '189 Heritage Lane, Classic Estates',
      bedrooms: '6',
      bathrooms: '4',
      garages: '3',
      features: 'Original hardwood floors, crown molding, formal gardens, library, wine cellar',
      agentName: 'Victoria Sterling',
      agentPhone: '(555) 234-5678',
      agentEmail: 'victoria@classicheritage.com',
      description: 'Magnificent heritage estate with timeless elegance and classic charm',
      propertyType: 'Classic Heritage Estate'
    },
    layers: [
      // Rich, warm background
      {
        id: 'traditional-bg',
        type: 'shape',
        x: 0,
        y: 0,
        width: 1200,
        height: 630,
        shape: 'rectangle',
        fill: 'linear-gradient(135deg, #8b4513 0%, #daa520 25%, #cd853f 50%, #daa520 75%, #8b4513 100%)',
        visible: true,
        locked: true
      },
      // Ornate border frame
      {
        id: 'traditional-border',
        type: 'shape',
        x: 20,
        y: 20,
        width: 1160,
        height: 590,
        shape: 'rectangle',
        fill: 'none',
        stroke: '#daa520',
        strokeWidth: 8,
        borderRadius: 20,
        visible: true,
        locked: true
      },
      // Main property image with classic frame
      {
        id: 'traditional-property-image',
        type: 'image',
        x: 40,
        y: 40,
        width: 800,
        height: 400,
        visible: true,
        locked: false,
        placeholderIcon: '🏛️'
      },
      // Classic title with ornate styling
      {
        id: 'traditional-title',
        type: 'text',
        x: 40,
        y: 480,
        width: 600,
        height: 60,
        content: 'CLASSIC HERITAGE',
        fontSize: 44,
        fontFamily: 'serif',
        fontWeight: 'bold',
        color: '#daa520',
        visible: true,
        locked: false,
        textShadow: {
          color: 'rgba(139,69,19,0.8)',
          blur: 4,
          offsetX: 2,
          offsetY: 2
        }
      },
      {
        id: 'traditional-subtitle',
        type: 'text',
        x: 40,
        y: 540,
        width: 600,
        height: 40,
        content: 'TIMELESS ELEGANCE',
        fontSize: 28,
        fontFamily: 'serif',
        fontWeight: 'normal',
        color: '#8b4513',
        visible: true,
        locked: false
      },
      // Price with classic styling
      {
        id: 'traditional-price',
        type: 'text',
        x: 40,
        y: 580,
        width: 400,
        height: 50,
        content: '{price}',
        fontSize: 36,
        fontFamily: 'serif',
        fontWeight: 'bold',
        color: '#daa520',
        visible: true,
        locked: false,
        textShadow: {
          color: 'rgba(0,0,0,0.5)',
          blur: 3,
          offsetX: 2,
          offsetY: 2
        }
      },
      // Property details with elegant layout
      {
        id: 'traditional-address',
        type: 'text',
        x: 880,
        y: 60,
        width: 280,
        height: 30,
        content: '{address}',
        fontSize: 16,
        fontFamily: 'serif',
        fontWeight: 'bold',
        color: '#8b4513',
        visible: true,
        locked: false
      },
      // Ornate details box
      {
        id: 'traditional-details-box',
        type: 'shape',
        x: 880,
        y: 100,
        width: 280,
        height: 340,
        shape: 'rectangle',
        fill: 'rgba(255,255,255,0.95)',
        borderRadius: 15,
        stroke: '#daa520',
        strokeWidth: 2,
        visible: true,
        locked: false
      },
      // Property specifications
      {
        id: 'traditional-specs-title',
        type: 'text',
        x: 900,
        y: 120,
        width: 240,
        height: 25,
        content: 'Estate Specifications',
        fontSize: 18,
        fontFamily: 'serif',
        fontWeight: 'bold',
        color: '#8b4513',
        visible: true,
        locked: false
      },
      {
        id: 'traditional-specs',
        type: 'text',
        x: 900,
        y: 150,
        width: 240,
        height: 120,
        content: '🏛️ {bedrooms} Bedrooms\n🛁 {bathrooms} Bathrooms\n🏗️ {garages} Car Garage\n📚 Library\n🍷 Wine Cellar\n🌳 Formal Gardens\n📜 Heritage Listed',
        fontSize: 12,
        fontFamily: 'serif',
        fontWeight: 'normal',
        color: '#8b4513',
        visible: true,
        locked: false
      },
      // Features highlight
      {
        id: 'traditional-features',
        type: 'text',
        x: 900,
        y: 280,
        width: 240,
        height: 140,
        content: '• Original hardwood floors\n• Crown molding throughout\n• Formal dining room\n• Master suite with sitting area\n• Classic architectural details\n• Manicured formal gardens',
        fontSize: 10,
        fontFamily: 'serif',
        fontWeight: 'normal',
        color: '#666666',
        visible: true,
        locked: false
      },
      // Agent section with classic styling
      {
        id: 'traditional-agent-card',
        type: 'shape',
        x: 880,
        y: 460,
        width: 280,
        height: 120,
        shape: 'rectangle',
        fill: 'rgba(139,69,19,0.9)',
        borderRadius: 10,
        visible: true,
        locked: false
      },
      {
        id: 'traditional-agent-name',
        type: 'text',
        x: 900,
        y: 480,
        width: 240,
        height: 30,
        content: '{agent_name}',
        fontSize: 20,
        fontFamily: 'serif',
        fontWeight: 'bold',
        color: '#daa520',
        visible: true,
        locked: false
      },
      {
        id: 'traditional-agent-title',
        type: 'text',
        x: 900,
        y: 510,
        width: 240,
        height: 20,
        content: 'Heritage Property Specialist',
        fontSize: 14,
        fontFamily: 'serif',
        fontWeight: 'normal',
        color: '#ffffff',
        visible: true,
        locked: false
      },
      {
        id: 'traditional-agent-contact',
        type: 'text',
        x: 900,
        y: 535,
        width: 240,
        height: 20,
        content: '📞 {agent_phone} • ✉️ {agent_email}',
        fontSize: 12,
        fontFamily: 'serif',
        fontWeight: 'normal',
        color: '#daa520',
        visible: true,
        locked: false
      }
    ]
  },
  // Investment Property Template
  {
    id: 'investment-property-1',
    name: 'Investment Portfolio Showcase',
    description: 'Professional template designed for property investment portfolios with ROI calculations, market analysis, and financial data presentation.',
    category: TEMPLATE_CATEGORIES[6], // investment
    tags: ['investment', 'portfolio', 'roi', 'financial', 'analysis', 'professional'],
    thumbnail: '/templates/investment-property-1.jpg',
    preview: '/templates/investment-property-1-preview.jpg',
    canvasSize: CANVAS_SIZES[2], // A4
    isPublic: true,
    isPremium: true,
    authorId: 'system',
    authorName: 'Wayne AI',
    downloads: 892,
    rating: 4.7,
    totalRatings: 67,
    version: '1.0.0',
    createdAt: '2024-02-28T10:00:00Z',
    updatedAt: '2024-02-28T10:00:00Z',
    metadata: {
      targetAudience: ['investors', 'portfolio-managers', 'financial-advisors'],
      propertyTypes: ['investment-property', 'rental-portfolio', 'commercial-investment'],
      difficulty: 'advanced',
      customizationLevel: 'high',
      aiGenerated: false
    },
    propertyData: {
      price: '$750,000',
      address: '123 Investment Plaza, Financial District',
      bedrooms: '12',
      bathrooms: '8',
      garages: '0',
      features: 'High rental yield, prime location, strong tenant demand, appreciation potential',
      agentName: 'Robert Chen',
      agentPhone: '(555) 345-6789',
      agentEmail: 'robert@investmentrealty.com',
      description: 'Prime investment property with excellent rental income and strong appreciation potential',
      propertyType: 'Investment Property'
    },
    layers: [
      // Professional blue background
      {
        id: 'investment-bg',
        type: 'shape',
        x: 0,
        y: 0,
        width: 595,
        height: 842,
        shape: 'rectangle',
        fill: 'linear-gradient(135deg, #1e40af 0%, #3b82f6 50%, #60a5fa 100%)',
        visible: true,
        locked: true
      },
      // Financial grid overlay
      {
        id: 'investment-grid',
        type: 'shape',
        x: 0,
        y: 0,
        width: 595,
        height: 842,
        shape: 'rectangle',
        fill: 'rgba(255,255,255,0.05)',
        visible: true,
        locked: true
      },
      // Property image with financial overlay
      {
        id: 'investment-property-image',
        type: 'image',
        x: 30,
        y: 30,
        width: 400,
        height: 250,
        visible: true,
        locked: false,
        placeholderIcon: '🏢'
      },
      // Investment title
      {
        id: 'investment-title',
        type: 'text',
        x: 30,
        y: 300,
        width: 400,
        height: 50,
        content: 'INVESTMENT',
        fontSize: 42,
        fontFamily: 'Arial Black',
        fontWeight: 'bold',
        color: '#ffffff',
        visible: true,
        locked: false,
        textShadow: {
          color: 'rgba(0,0,0,0.5)',
          blur: 4,
          offsetX: 2,
          offsetY: 2
        }
      },
      {
        id: 'investment-subtitle',
        type: 'text',
        x: 30,
        y: 350,
        width: 400,
        height: 30,
        content: 'OPPORTUNITY',
        fontSize: 28,
        fontFamily: 'Arial Black',
        fontWeight: 'bold',
        color: '#fbbf24',
        visible: true,
        locked: false
      },
      // Financial data boxes
      {
        id: 'financial-data-box',
        type: 'shape',
        x: 450,
        y: 30,
        width: 115,
        height: 250,
        shape: 'rectangle',
        fill: 'rgba(255,255,255,0.95)',
        borderRadius: 10,
        visible: true,
        locked: false
      },
      // ROI calculations
      {
        id: 'roi-title',
        type: 'text',
        x: 460,
        y: 45,
        width: 95,
        height: 20,
        content: 'ROI Analysis',
        fontSize: 12,
        fontFamily: 'Arial',
        fontWeight: 'bold',
        color: '#1e40af',
        visible: true,
        locked: false
      },
      {
        id: 'roi-data',
        type: 'text',
        x: 460,
        y: 70,
        width: 95,
        height: 120,
        content: '💰 Purchase: $750K\n📈 Annual Rent: $84K\n📊 Gross Yield: 11.2%\n🎯 Net Yield: 8.5%\n📅 5-Yr Appreciation: 25%\n💼 Total ROI: 156%',
        fontSize: 9,
        fontFamily: 'Arial',
        fontWeight: 'normal',
        color: '#1e40af',
        visible: true,
        locked: false
      },
      // Market analysis box
      {
        id: 'market-analysis-box',
        type: 'shape',
        x: 450,
        y: 300,
        width: 115,
        height: 200,
        shape: 'rectangle',
        fill: 'rgba(255,255,255,0.95)',
        borderRadius: 10,
        visible: true,
        locked: false
      },
      {
        id: 'market-title',
        type: 'text',
        x: 460,
        y: 315,
        width: 95,
        height: 20,
        content: 'Market Data',
        fontSize: 12,
        fontFamily: 'Arial',
        fontWeight: 'bold',
        color: '#1e40af',
        visible: true,
        locked: false
      },
      {
        id: 'market-data',
        type: 'text',
        x: 460,
        y: 340,
        width: 95,
        height: 140,
        content: '📊 Area Growth: +15%\n🏠 Rental Demand: High\n💼 Employment: +8%\n🚗 Infrastructure: Excellent\n📈 Market Trend: Strong\n🎯 Investment Grade: A+',
        fontSize: 8,
        fontFamily: 'Arial',
        fontWeight: 'normal',
        color: '#1e40af',
        visible: true,
        locked: false
      },
      // Property details
      {
        id: 'investment-address',
        type: 'text',
        x: 30,
        y: 400,
        width: 400,
        height: 25,
        content: '{address}',
        fontSize: 16,
        fontFamily: 'Arial',
        fontWeight: 'bold',
        color: '#ffffff',
        visible: true,
        locked: false
      },
      {
        id: 'investment-price',
        type: 'text',
        x: 30,
        y: 430,
        width: 300,
        height: 40,
        content: '{price}',
        fontSize: 32,
        fontFamily: 'Arial Black',
        fontWeight: 'bold',
        color: '#fbbf24',
        visible: true,
        locked: false,
        textShadow: {
          color: 'rgba(0,0,0,0.5)',
          blur: 3,
          offsetX: 2,
          offsetY: 2
        }
      },
      // Investment highlights
      {
        id: 'investment-highlights',
        type: 'text',
        x: 30,
        y: 480,
        width: 400,
        height: 100,
        content: '• {bedrooms} Units Total\n• {bathrooms} Bathrooms\n• Prime Financial District\n• Strong Rental History\n• High Appreciation Potential\n• Professional Management',
        fontSize: 12,
        fontFamily: 'Arial',
        fontWeight: 'normal',
        color: '#ffffff',
        visible: true,
        locked: false
      },
      // Agent section
      {
        id: 'investment-agent-card',
        type: 'shape',
        x: 30,
        y: 600,
        width: 535,
        height: 80,
        shape: 'rectangle',
        fill: 'rgba(255,255,255,0.95)',
        borderRadius: 10,
        visible: true,
        locked: false
      },
      {
        id: 'investment-agent-name',
        type: 'text',
        x: 50,
        y: 620,
        width: 300,
        height: 25,
        content: '{agent_name}',
        fontSize: 18,
        fontFamily: 'Arial',
        fontWeight: 'bold',
        color: '#1e40af',
        visible: true,
        locked: false
      },
      {
        id: 'investment-agent-title',
        type: 'text',
        x: 50,
        y: 645,
        width: 300,
        height: 20,
        content: 'Investment Property Specialist',
        fontSize: 14,
        fontFamily: 'Arial',
        fontWeight: 'normal',
        color: '#1e40af',
        visible: true,
        locked: false
      },
      {
        id: 'investment-agent-contact',
        type: 'text',
        x: 50,
        y: 665,
        width: 300,
        height: 20,
        content: '📞 {agent_phone} • ✉️ {agent_email}',
        fontSize: 12,
        fontFamily: 'Arial',
        fontWeight: 'normal',
        color: '#1e40af',
        visible: true,
        locked: false
      }
    ]
  },
  // Rental Property Template
  {
    id: 'rental-property-1',
    name: 'Premium Rental Showcase',
    description: 'Attractive template designed for rental properties with tenant benefits, amenities, and easy application process.',
    category: TEMPLATE_CATEGORIES[7], // rental
    tags: ['rental', 'tenant', 'amenities', 'application', 'lease', 'move-in'],
    thumbnail: '/templates/rental-property-1.jpg',
    preview: '/templates/rental-property-1-preview.jpg',
    canvasSize: CANVAS_SIZES[0], // Instagram
    isPublic: true,
    isPremium: false,
    authorId: 'system',
    authorName: 'Wayne AI',
    downloads: 1234,
    rating: 4.6,
    totalRatings: 89,
    version: '1.0.0',
    createdAt: '2024-03-01T10:00:00Z',
    updatedAt: '2024-03-01T10:00:00Z',
    metadata: {
      targetAudience: ['tenants', 'young-professionals', 'students', 'families'],
      propertyTypes: ['apartment', 'house', 'condo', 'townhouse'],
      difficulty: 'beginner',
      customizationLevel: 'medium',
      aiGenerated: false
    },
    propertyData: {
      price: '$2,800/month',
      address: '456 Rental Avenue, Convenient Location',
      bedrooms: '3',
      bathrooms: '2',
      garages: '1',
      features: 'In-unit laundry, gym access, rooftop terrace, pet-friendly, parking included',
      agentName: 'Sarah Martinez',
      agentPhone: '(555) 567-8901',
      agentEmail: 'sarah@rentalpros.com',
      description: 'Beautiful rental property with modern amenities and convenient location',
      propertyType: 'Premium Rental'
    },
    layers: [
      // Bright, welcoming background
      {
        id: 'rental-bg',
        type: 'shape',
        x: 0,
        y: 0,
        width: 1080,
        height: 1080,
        shape: 'rectangle',
        fill: 'linear-gradient(135deg, #10b981 0%, #34d399 50%, #6ee7b7 100%)',
        visible: true,
        locked: true
      },
      // Property image with inviting frame
      {
        id: 'rental-property-image',
        type: 'image',
        x: 40,
        y: 40,
        width: 600,
        height: 400,
        visible: true,
        locked: false,
        placeholderIcon: '🏠'
      },
      // Rental title
      {
        id: 'rental-title',
        type: 'text',
        x: 40,
        y: 480,
        width: 600,
        height: 60,
        content: 'AVAILABLE NOW',
        fontSize: 48,
        fontFamily: 'Arial Black',
        fontWeight: 'bold',
        color: '#ffffff',
        visible: true,
        locked: false,
        textShadow: {
          color: 'rgba(0,0,0,0.3)',
          blur: 4,
          offsetX: 2,
          offsetY: 2
        }
      },
      {
        id: 'rental-subtitle',
        type: 'text',
        x: 40,
        y: 540,
        width: 600,
        height: 40,
        content: 'PREMIUM RENTAL',
        fontSize: 32,
        fontFamily: 'Arial Black',
        fontWeight: 'bold',
        color: '#ffffff',
        visible: true,
        locked: false
      },
      // Monthly price
      {
        id: 'rental-price',
        type: 'text',
        x: 40,
        y: 600,
        width: 400,
        height: 50,
        content: '{price}',
        fontSize: 36,
        fontFamily: 'Arial Black',
        fontWeight: 'bold',
        color: '#ffffff',
        visible: true,
        locked: false,
        textShadow: {
          color: 'rgba(0,0,0,0.5)',
          blur: 3,
          offsetX: 2,
          offsetY: 2
        }
      },
      // Property details
      {
        id: 'rental-address',
        type: 'text',
        x: 40,
        y: 670,
        width: 600,
        height: 30,
        content: '{address}',
        fontSize: 18,
        fontFamily: 'Arial',
        fontWeight: 'bold',
        color: '#ffffff',
        visible: true,
        locked: false
      },
      // Amenities highlight box
      {
        id: 'rental-amenities-box',
        type: 'shape',
        x: 680,
        y: 40,
        width: 360,
        height: 400,
        shape: 'rectangle',
        fill: 'rgba(255,255,255,0.95)',
        borderRadius: 20,
        visible: true,
        locked: false
      },
      {
        id: 'rental-amenities-title',
        type: 'text',
        x: 700,
        y: 60,
        width: 320,
        height: 30,
        content: '✨ Premium Amenities',
        fontSize: 20,
        fontFamily: 'Arial',
        fontWeight: 'bold',
        color: '#10b981',
        visible: true,
        locked: false
      },
      {
        id: 'rental-amenities',
        type: 'text',
        x: 700,
        y: 100,
        width: 320,
        height: 200,
        content: '🏠 {bedrooms} Bedrooms\n🛁 {bathrooms} Bathrooms\n🅿️ Parking Included\n🏋️‍♀️ Fitness Center\n🏊‍♂️ Pool Access\n🌳 Rooftop Terrace\n🐕 Pet Friendly\n🧺 In-Unit Laundry',
        fontSize: 14,
        fontFamily: 'Arial',
        fontWeight: 'normal',
        color: '#10b981',
        visible: true,
        locked: false
      },
      // Move-in specials
      {
        id: 'rental-specials',
        type: 'shape',
        x: 680,
        y: 460,
        width: 360,
        height: 120,
        shape: 'rectangle',
        fill: '#10b981',
        borderRadius: 15,
        visible: true,
        locked: false
      },
      {
        id: 'rental-specials-title',
        type: 'text',
        x: 700,
        y: 480,
        width: 320,
        height: 25,
        content: '🎉 MOVE-IN SPECIALS',
        fontSize: 16,
        fontFamily: 'Arial',
        fontWeight: 'bold',
        color: '#ffffff',
        visible: true,
        locked: false
      },
      {
        id: 'rental-specials-text',
        type: 'text',
        x: 700,
        y: 510,
        width: 320,
        height: 60,
        content: '• First Month Free\n• Waived Application Fee\n• Free Parking\n• Flexible Lease Terms\n• Move-in Ready!',
        fontSize: 12,
        fontFamily: 'Arial',
        fontWeight: 'normal',
        color: '#ffffff',
        visible: true,
        locked: false
      },
      // Application process
      {
        id: 'rental-application',
        type: 'text',
        x: 40,
        y: 720,
        width: 600,
        height: 80,
        content: '📋 EASY APPLICATION PROCESS\n• Online Application • Credit Check • Background Check • Quick Approval',
        fontSize: 14,
        fontFamily: 'Arial',
        fontWeight: 'bold',
        color: '#ffffff',
        visible: true,
        locked: false
      },
      // Agent contact
      {
        id: 'rental-agent-card',
        type: 'shape',
        x: 40,
        y: 820,
        width: 600,
        height: 80,
        shape: 'rectangle',
        fill: 'rgba(255,255,255,0.95)',
        borderRadius: 15,
        visible: true,
        locked: false
      },
      {
        id: 'rental-agent-name',
        type: 'text',
        x: 60,
        y: 840,
        width: 400,
        height: 25,
        content: '{agent_name}',
        fontSize: 18,
        fontFamily: 'Arial',
        fontWeight: 'bold',
        color: '#10b981',
        visible: true,
        locked: false
      },
      {
        id: 'rental-agent-contact',
        type: 'text',
        x: 60,
        y: 865,
        width: 400,
        height: 20,
        content: '📞 {agent_phone} • ✉️ {agent_email}',
        fontSize: 14,
        fontFamily: 'Arial',
        fontWeight: 'normal',
        color: '#10b981',
        visible: true,
        locked: false
      }
    ]
  },
  // New Development Template
  {
    id: 'new-development-1',
    name: 'New Development Launch',
    description: 'High-impact template for new construction projects with development timeline, floor plans, and exclusive pre-sale opportunities.',
    category: TEMPLATE_CATEGORIES[8], // new-development
    tags: ['new-development', 'construction', 'pre-sale', 'floor-plans', 'timeline', 'launch'],
    thumbnail: '/templates/new-development-1.jpg',
    preview: '/templates/new-development-1-preview.jpg',
    canvasSize: CANVAS_SIZES[1], // Facebook
    isPublic: true,
    isPremium: true,
    authorId: 'system',
    authorName: 'Wayne AI',
    downloads: 567,
    rating: 4.8,
    totalRatings: 34,
    version: '1.0.0',
    createdAt: '2024-03-05T10:00:00Z',
    updatedAt: '2024-03-05T10:00:00Z',
    metadata: {
      targetAudience: ['first-time-buyers', 'investors', 'young-families'],
      propertyTypes: ['new-construction', 'development', 'pre-construction'],
      difficulty: 'advanced',
      customizationLevel: 'high',
      aiGenerated: false
    },
    propertyData: {
      price: 'From $450,000',
      address: 'Modern Living Development, Future District',
      bedrooms: 'Varies',
      bathrooms: 'Varies',
      garages: 'Varies',
      features: 'Smart home technology, energy efficient, modern design, community amenities',
      agentName: 'Jennifer Walsh',
      agentPhone: '(555) 678-9012',
      agentEmail: 'jennifer@newdevsales.com',
      description: 'Exciting new development with modern amenities and prime location',
      propertyType: 'New Development'
    },
    layers: [
      // Modern development background
      {
        id: 'new-dev-bg',
        type: 'shape',
        x: 0,
        y: 0,
        width: 1200,
        height: 630,
        shape: 'rectangle',
        fill: 'linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #334155 100%)',
        visible: true,
        locked: true
      },
      // Construction progress overlay
      {
        id: 'construction-overlay',
        type: 'shape',
        x: 0,
        y: 0,
        width: 1200,
        height: 630,
        shape: 'rectangle',
        fill: 'rgba(59,130,246,0.1)',
        visible: true,
        locked: true
      },
      // Development rendering
      {
        id: 'new-dev-image',
        type: 'image',
        x: 50,
        y: 50,
        width: 700,
        height: 400,
        visible: true,
        locked: false,
        placeholderIcon: '🏗️'
      },
      // Launch title
      {
        id: 'new-dev-title',
        type: 'text',
        x: 50,
        y: 480,
        width: 600,
        height: 60,
        content: 'NEW DEVELOPMENT',
        fontSize: 48,
        fontFamily: 'Arial Black',
        fontWeight: 'bold',
        color: '#3b82f6',
        visible: true,
        locked: false,
        textShadow: {
          color: 'rgba(255,255,255,0.8)',
          blur: 4,
          offsetX: 2,
          offsetY: 2
        }
      },
      {
        id: 'new-dev-subtitle',
        type: 'text',
        x: 50,
        y: 540,
        width: 600,
        height: 40,
        content: 'COMING SOON',
        fontSize: 32,
        fontFamily: 'Arial Black',
        fontWeight: 'bold',
        color: '#60a5fa',
        visible: true,
        locked: false
      },
      // Pricing
      {
        id: 'new-dev-price',
        type: 'text',
        x: 50,
        y: 590,
        width: 400,
        height: 50,
        content: '{price}',
        fontSize: 36,
        fontFamily: 'Arial Black',
        fontWeight: 'bold',
        color: '#10b981',
        visible: true,
        locked: false,
        textShadow: {
          color: 'rgba(0,0,0,0.5)',
          blur: 3,
          offsetX: 2,
          offsetY: 2
        }
      },
      // Development info box
      {
        id: 'dev-info-box',
        type: 'shape',
        x: 800,
        y: 50,
        width: 350,
        height: 400,
        shape: 'rectangle',
        fill: 'rgba(255,255,255,0.95)',
        borderRadius: 20,
        visible: true,
        locked: false
      },
      {
        id: 'dev-info-title',
        type: 'text',
        x: 820,
        y: 70,
        width: 310,
        height: 30,
        content: '📋 Development Details',
        fontSize: 20,
        fontFamily: 'Arial',
        fontWeight: 'bold',
        color: '#1e293b',
        visible: true,
        locked: false
      },
      {
        id: 'dev-info',
        type: 'text',
        x: 820,
        y: 110,
        width: 310,
        height: 200,
        content: '🏠 {bedrooms} Configurations\n🛁 Premium Finishes\n🏗️ Under Construction\n📅 Completion: Q2 2025\n🌟 Pre-Sale Pricing\n💎 Exclusive Incentives\n🏊‍♂️ Community Pool\n🏋️‍♀️ Fitness Center\n🚗 Underground Parking',
        fontSize: 12,
        fontFamily: 'Arial',
        fontWeight: 'normal',
        color: '#1e293b',
        visible: true,
        locked: false
      },
      // Timeline section
      {
        id: 'timeline-box',
        type: 'shape',
        x: 800,
        y: 470,
        width: 350,
        height: 110,
        shape: 'rectangle',
        fill: '#3b82f6',
        borderRadius: 15,
        visible: true,
        locked: false
      },
      {
        id: 'timeline-title',
        type: 'text',
        x: 820,
        y: 490,
        width: 310,
        height: 25,
        content: '⏰ DEVELOPMENT TIMELINE',
        fontSize: 16,
        fontFamily: 'Arial',
        fontWeight: 'bold',
        color: '#ffffff',
        visible: true,
        locked: false
      },
      {
        id: 'timeline-info',
        type: 'text',
        x: 820,
        y: 520,
        width: 310,
        height: 50,
        content: '• Foundation Complete\n• Framing in Progress\n• Pre-Sales Open\n• Completion Q2 2025\n• Move-in Ready!',
        fontSize: 12,
        fontFamily: 'Arial',
        fontWeight: 'normal',
        color: '#ffffff',
        visible: true,
        locked: false
      },
      // Agent contact
      {
        id: 'new-dev-agent-card',
        type: 'shape',
        x: 50,
        y: 650,
        width: 700,
        height: 80,
        shape: 'rectangle',
        fill: 'rgba(255,255,255,0.95)',
        borderRadius: 15,
        visible: true,
        locked: false
      },
      {
        id: 'new-dev-agent-name',
        type: 'text',
        x: 70,
        y: 670,
        width: 400,
        height: 25,
        content: '{agent_name}',
        fontSize: 18,
        fontFamily: 'Arial',
        fontWeight: 'bold',
        color: '#1e293b',
        visible: true,
        locked: false
      },
      {
        id: 'new-dev-agent-title',
        type: 'text',
        x: 70,
        y: 695,
        width: 400,
        height: 20,
        content: 'New Development Specialist',
        fontSize: 14,
        fontFamily: 'Arial',
        fontWeight: 'normal',
        color: '#3b82f6',
        visible: true,
        locked: false
      },
      {
        id: 'new-dev-agent-contact',
        type: 'text',
        x: 70,
        y: 715,
        width: 400,
        height: 20,
        content: '📞 {agent_phone} • ✉️ {agent_email}',
        fontSize: 12,
        fontFamily: 'Arial',
        fontWeight: 'normal',
        color: '#1e293b',
        visible: true,
        locked: false
      }
    ]
  },
  // Auction Property Template
  {
    id: 'auction-property-1',
    name: 'Auction Property Showcase',
    description: 'High-impact template for auction properties with countdown timer, auction details, and bidding information.',
    category: TEMPLATE_CATEGORIES[9], // auction
    tags: ['auction', 'bidding', 'countdown', 'foreclosure', 'investment', 'opportunity'],
    thumbnail: '/templates/auction-property-1.jpg',
    preview: '/templates/auction-property-1-preview.jpg',
    canvasSize: CANVAS_SIZES[0], // Instagram
    isPublic: true,
    isPremium: true,
    authorId: 'system',
    authorName: 'Wayne AI',
    downloads: 445,
    rating: 4.9,
    totalRatings: 23,
    version: '1.0.0',
    createdAt: '2024-03-10T10:00:00Z',
    updatedAt: '2024-03-10T10:00:00Z',
    metadata: {
      targetAudience: ['investors', 'flippers', 'bargain-hunters'],
      propertyTypes: ['foreclosure', 'auction', 'distressed', 'fixer-upper'],
      difficulty: 'intermediate',
      customizationLevel: 'high',
      aiGenerated: false
    },
    propertyData: {
      price: 'Starting Bid: $180,000',
      address: '789 Auction Lane, Opportunity Zone',
      bedrooms: '4',
      bathrooms: '2',
      garages: '2',
      features: 'Great potential, needs renovation, excellent location, strong bones',
      agentName: 'Mike Thompson',
      agentPhone: '(555) 789-0123',
      agentEmail: 'mike@auctionpros.com',
      description: 'Prime auction opportunity with excellent potential for investors and flippers',
      propertyType: 'Auction Property'
    },
    layers: [
      // Urgent red background
      {
        id: 'auction-bg',
        type: 'shape',
        x: 0,
        y: 0,
        width: 1080,
        height: 1080,
        shape: 'rectangle',
        fill: 'linear-gradient(135deg, #dc2626 0%, #ef4444 50%, #f87171 100%)',
        visible: true,
        locked: true
      },
      // Auction urgency overlay
      {
        id: 'auction-overlay',
        type: 'shape',
        x: 0,
        y: 0,
        width: 1080,
        height: 1080,
        shape: 'rectangle',
        fill: 'rgba(0,0,0,0.3)',
        visible: true,
        locked: true
      },
      // Property image with auction frame
      {
        id: 'auction-property-image',
        type: 'image',
        x: 40,
        y: 40,
        width: 600,
        height: 400,
        visible: true,
        locked: false,
        placeholderIcon: '🏠'
      },
      // AUCTION title
      {
        id: 'auction-title',
        type: 'text',
        x: 40,
        y: 480,
        width: 600,
        height: 80,
        content: 'AUCTION',
        fontSize: 64,
        fontFamily: 'Arial Black',
        fontWeight: 'bold',
        color: '#ffffff',
        visible: true,
        locked: false,
        textShadow: {
          color: 'rgba(0,0,0,0.8)',
          blur: 8,
          offsetX: 4,
          offsetY: 4
        }
      },
      {
        id: 'auction-subtitle',
        type: 'text',
        x: 40,
        y: 560,
        width: 600,
        height: 50,
        content: 'OPPORTUNITY',
        fontSize: 42,
        fontFamily: 'Arial Black',
        fontWeight: 'bold',
        color: '#fbbf24',
        visible: true,
        locked: false,
        textShadow: {
          color: 'rgba(0,0,0,0.8)',
          blur: 4,
          offsetX: 2,
          offsetY: 2
        }
      },
      // Starting bid
      {
        id: 'auction-price',
        type: 'text',
        x: 40,
        y: 630,
        width: 400,
        height: 50,
        content: '{price}',
        fontSize: 32,
        fontFamily: 'Arial Black',
        fontWeight: 'bold',
        color: '#ffffff',
        visible: true,
        locked: false,
        textShadow: {
          color: 'rgba(0,0,0,0.8)',
          blur: 4,
          offsetX: 2,
          offsetY: 2
        }
      },
      // Auction details box
      {
        id: 'auction-details-box',
        type: 'shape',
        x: 680,
        y: 40,
        width: 360,
        height: 400,
        shape: 'rectangle',
        fill: 'rgba(255,255,255,0.95)',
        borderRadius: 20,
        stroke: '#dc2626',
        strokeWidth: 3,
        visible: true,
        locked: false
      },
      {
        id: 'auction-details-title',
        type: 'text',
        x: 700,
        y: 60,
        width: 320,
        height: 30,
        content: '⚡ AUCTION DETAILS',
        fontSize: 20,
        fontFamily: 'Arial',
        fontWeight: 'bold',
        color: '#dc2626',
        visible: true,
        locked: false
      },
      {
        id: 'auction-details',
        type: 'text',
        x: 700,
        y: 100,
        width: 320,
        height: 200,
        content: '📅 Date: March 15, 2024\n⏰ Time: 10:00 AM\n📍 Location: County Courthouse\n💰 Starting Bid: $180K\n🏦 Reserve: None\n🔨 Auction Type: Absolute\n📋 Registration: 9:00 AM\n💳 Payment: Cash/Certified\n⚡ Quick Close: 30 Days',
        fontSize: 11,
        fontFamily: 'Arial',
        fontWeight: 'normal',
        color: '#dc2626',
        visible: true,
        locked: false
      },
      // Property info
      {
        id: 'auction-address',
        type: 'text',
        x: 40,
        y: 700,
        width: 600,
        height: 30,
        content: '{address}',
        fontSize: 18,
        fontFamily: 'Arial',
        fontWeight: 'bold',
        color: '#ffffff',
        visible: true,
        locked: false
      },
      {
        id: 'auction-property-details',
        type: 'text',
        x: 40,
        y: 740,
        width: 600,
        height: 40,
        content: '{bedrooms} BED • {bathrooms} BATH • {garages} CAR • EXCELLENT POTENTIAL',
        fontSize: 16,
        fontFamily: 'Arial',
        fontWeight: 'bold',
        color: '#ffffff',
        visible: true,
        locked: false,
        letterSpacing: 1
      },
      // Investment potential
      {
        id: 'auction-potential',
        type: 'text',
        x: 40,
        y: 800,
        width: 600,
        height: 80,
        content: '💰 ARV: $350,000+\n🔧 Rehab: $50,000\n💼 Profit Potential: $120,000\n📈 ROI: 200%+\n🏠 Perfect Flip Property\n⚡ High Demand Area',
        fontSize: 12,
        fontFamily: 'Arial',
        fontWeight: 'bold',
        color: '#fbbf24',
        visible: true,
        locked: false
      },
      // Agent contact
      {
        id: 'auction-agent-card',
        type: 'shape',
        x: 40,
        y: 900,
        width: 600,
        height: 80,
        shape: 'rectangle',
        fill: 'rgba(255,255,255,0.95)',
        borderRadius: 15,
        visible: true,
        locked: false
      },
      {
        id: 'auction-agent-name',
        type: 'text',
        x: 60,
        y: 920,
        width: 400,
        height: 25,
        content: '{agent_name}',
        fontSize: 18,
        fontFamily: 'Arial',
        fontWeight: 'bold',
        color: '#dc2626',
        visible: true,
        locked: false
      },
      {
        id: 'auction-agent-title',
        type: 'text',
        x: 60,
        y: 945,
        width: 400,
        height: 20,
        content: 'Auction Specialist',
        fontSize: 14,
        fontFamily: 'Arial',
        fontWeight: 'normal',
        color: '#dc2626',
        visible: true,
        locked: false
      },
      {
        id: 'auction-agent-contact',
        type: 'text',
        x: 60,
        y: 965,
        width: 400,
        height: 20,
        content: '📞 {agent_phone} • ✉️ {agent_email}',
        fontSize: 12,
        fontFamily: 'Arial',
        fontWeight: 'normal',
        color: '#dc2626',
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