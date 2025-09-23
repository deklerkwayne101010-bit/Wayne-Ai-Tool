"use client";

import { useState, useEffect } from "react";
import {
  Star,
  Download,
  Heart,
  Share2,
  Crown,
  Sparkles,
  TrendingUp,
  Search,
  Filter,
  Grid,
  List,
  ShoppingCart,
  CreditCard,
  CheckCircle,
  AlertCircle,
  Loader2
} from "lucide-react";
import { MarketplaceTemplate, TemplatePurchase } from "@/types/editor";

interface TemplateMarketplaceProps {
  onTemplatePurchase?: (template: MarketplaceTemplate) => void;
  onTemplateDownload?: (template: MarketplaceTemplate) => void;
  userCredits?: number;
}

const marketplaceTemplates: MarketplaceTemplate[] = [
  {
    id: 'luxury-estate-premium',
    name: 'Luxury Estate Showcase Pro',
    description: 'Premium template for high-end properties with advanced animations and premium styling',
    category: { id: 'luxury', name: 'Luxury', description: '', icon: 'crown', color: '#f59e0b' },
    tags: ['luxury', 'premium', 'animated', 'professional'],
    thumbnail: '/templates/luxury-premium.jpg',
    preview: '/templates/luxury-premium-preview.jpg',
    canvasSize: { width: 1200, height: 630, name: 'Facebook Post', aspectRatio: 1.9048 },
    isPublic: true,
    isPremium: true,
    authorId: 'premium-author',
    authorName: 'Premium Templates Co.',
    downloads: 1250,
    rating: 4.9,
    totalRatings: 89,
    version: '2.1.0',
    createdAt: '2024-01-15T10:00:00Z',
    updatedAt: '2024-01-20T10:00:00Z',
    metadata: {
      targetAudience: ['luxury-agents', 'high-net-worth'],
      propertyTypes: ['estates', 'mansions'],
      difficulty: 'advanced',
      customizationLevel: 'high',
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
    layers: [],
    price: 29.99,
    currency: 'USD',
    license: 'premium',
    featured: true,
    trending: true
  },
  {
    id: 'commercial-suite-pro',
    name: 'Commercial Real Estate Suite',
    description: 'Complete suite of professional templates for commercial properties',
    category: { id: 'commercial', name: 'Commercial', description: '', icon: 'building', color: '#3b82f6' },
    tags: ['commercial', 'suite', 'professional', 'office'],
    thumbnail: '/templates/commercial-suite.jpg',
    preview: '/templates/commercial-suite-preview.jpg',
    canvasSize: { width: 595, height: 842, name: 'A4 Portrait', aspectRatio: 0.7071 },
    isPublic: true,
    isPremium: true,
    authorId: 'commercial-expert',
    authorName: 'Commercial Realty Pro',
    downloads: 890,
    rating: 4.8,
    totalRatings: 67,
    version: '1.5.0',
    createdAt: '2024-01-10T10:00:00Z',
    updatedAt: '2024-01-18T10:00:00Z',
    metadata: {
      targetAudience: ['commercial-agents', 'property-managers'],
      propertyTypes: ['office', 'retail', 'industrial'],
      difficulty: 'intermediate',
      customizationLevel: 'high',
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
    layers: [],
    price: 49.99,
    currency: 'USD',
    license: 'premium',
    featured: true,
    trending: false
  },
  {
    id: 'social-media-bundle',
    name: 'Social Media Marketing Bundle',
    description: 'Complete set of templates optimized for all major social media platforms',
    category: { id: 'social', name: 'Social Media', description: '', icon: 'share', color: '#ec4899' },
    tags: ['social-media', 'bundle', 'marketing', 'multi-platform'],
    thumbnail: '/templates/social-bundle.jpg',
    preview: '/templates/social-bundle-preview.jpg',
    canvasSize: { width: 1080, height: 1080, name: 'Instagram Post', aspectRatio: 1.0 },
    isPublic: true,
    isPremium: true,
    authorId: 'social-expert',
    authorName: 'Social Media Wizards',
    downloads: 2100,
    rating: 4.7,
    totalRatings: 145,
    version: '3.0.0',
    createdAt: '2024-01-05T10:00:00Z',
    updatedAt: '2024-01-22T10:00:00Z',
    metadata: {
      targetAudience: ['agents', 'marketers', 'businesses'],
      propertyTypes: ['all'],
      difficulty: 'beginner',
      customizationLevel: 'medium',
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
    layers: [],
    price: 39.99,
    currency: 'USD',
    license: 'premium',
    featured: false,
    trending: true
  }
];

export function TemplateMarketplace({
  onTemplatePurchase,
  onTemplateDownload,
  userCredits = 100
}: TemplateMarketplaceProps) {
  const [templates, setTemplates] = useState<MarketplaceTemplate[]>(marketplaceTemplates);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState<'popular' | 'rating' | 'price-low' | 'price-high' | 'newest'>('popular');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [favorites, setFavorites] = useState<Set<string>>(new Set());
  const [purchasing, setPurchasing] = useState<string | null>(null);
  const [downloading, setDownloading] = useState<string | null>(null);

  const categories = [
    { id: 'all', name: 'All Templates', count: templates.length },
    { id: 'luxury', name: 'Luxury', count: templates.filter(t => t.category.id === 'luxury').length },
    { id: 'commercial', name: 'Commercial', count: templates.filter(t => t.category.id === 'commercial').length },
    { id: 'social', name: 'Social Media', count: templates.filter(t => t.category.id === 'social').length }
  ];

  const filteredTemplates = templates
    .filter(template => {
      const matchesCategory = selectedCategory === 'all' || template.category.id === selectedCategory;
      const matchesSearch = !searchTerm ||
        template.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        template.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        template.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
      return matchesCategory && matchesSearch;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'popular':
          return b.downloads - a.downloads;
        case 'rating':
          return b.rating - a.rating;
        case 'price-low':
          return (a.price || 0) - (b.price || 0);
        case 'price-high':
          return (b.price || 0) - (a.price || 0);
        case 'newest':
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        default:
          return 0;
      }
    });

  const handlePurchase = async (template: MarketplaceTemplate) => {
    if (!template.price || userCredits < template.price) return;

    setPurchasing(template.id);
    try {
      // Simulate purchase process
      await new Promise(resolve => setTimeout(resolve, 2000));

      // Here you would integrate with payment processor
      onTemplatePurchase?.(template);
      setPurchasing(null);
    } catch (error) {
      console.error('Purchase failed:', error);
      setPurchasing(null);
    }
  };

  const handleDownload = async (template: MarketplaceTemplate) => {
    setDownloading(template.id);
    try {
      // Simulate download process
      await new Promise(resolve => setTimeout(resolve, 1500));

      onTemplateDownload?.(template);
      setDownloading(null);
    } catch (error) {
      console.error('Download failed:', error);
      setDownloading(null);
    }
  };

  const toggleFavorite = (templateId: string) => {
    setFavorites(prev => {
      const newFavorites = new Set(prev);
      if (newFavorites.has(templateId)) {
        newFavorites.delete(templateId);
      } else {
        newFavorites.add(templateId);
      }
      return newFavorites;
    });
  };

  return (
    <div className="h-full flex flex-col bg-white">
      {/* Header */}
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Template Marketplace</h2>
            <p className="text-gray-600">Premium templates crafted by experts</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 bg-green-100 text-green-800 px-3 py-1 rounded-full">
              <CreditCard className="w-4 h-4" />
              <span className="font-medium">{userCredits} Credits</span>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded ${viewMode === 'grid' ? 'bg-gray-100' : 'hover:bg-gray-50'}`}
              >
                <Grid className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 rounded ${viewMode === 'list' ? 'bg-gray-100' : 'hover:bg-gray-50'}`}
              >
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="flex gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Search premium templates..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
            />
          </div>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as any)}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
          >
            <option value="popular">Most Popular</option>
            <option value="rating">Highest Rated</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="newest">Newest</option>
          </select>
        </div>

        {/* Category Tabs */}
        <div className="flex gap-2 mt-4 overflow-x-auto">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                selectedCategory === category.id
                  ? 'bg-blue-100 text-blue-700'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              {category.name}
              <span className="bg-gray-200 text-gray-600 px-2 py-0.5 rounded-full text-xs">
                {category.count}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Template Grid/List */}
      <div className="flex-1 overflow-y-auto p-6">
        {filteredTemplates.length === 0 ? (
          <div className="text-center text-gray-500 py-12">
            <ShoppingCart className="w-16 h-16 mx-auto mb-4 opacity-50" />
            <p className="text-lg font-medium">No templates found</p>
            <p className="text-sm">Try adjusting your search or category filter</p>
          </div>
        ) : (
          <div className={viewMode === 'grid'
            ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            : "space-y-4"
          }>
            {filteredTemplates.map((template) => (
              <div
                key={template.id}
                className={`bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-lg transition-all ${
                  viewMode === 'list' ? 'flex' : ''
                }`}
              >
                {/* Template Preview */}
                <div className={`relative overflow-hidden ${
                  viewMode === 'grid' ? 'aspect-video' : 'w-48 h-32 flex-shrink-0'
                }`}>
                  <div className="absolute inset-0 bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
                    <div className="text-center">
                      <Crown className="w-8 h-8 mx-auto mb-2 text-yellow-500" />
                      <p className="text-sm text-gray-600">Premium Template</p>
                    </div>
                  </div>

                  {/* Badges */}
                  <div className="absolute top-3 left-3 flex gap-2">
                    {template.featured && (
                      <div className="bg-purple-500 text-white text-xs px-2 py-1 rounded-full font-medium flex items-center gap-1">
                        <Sparkles className="w-3 h-3" />
                        Featured
                      </div>
                    )}
                    {template.trending && (
                      <div className="bg-orange-500 text-white text-xs px-2 py-1 rounded-full font-medium flex items-center gap-1">
                        <TrendingUp className="w-3 h-3" />
                        Trending
                      </div>
                    )}
                  </div>

                  {/* Favorite Button */}
                  <button
                    onClick={() => toggleFavorite(template.id)}
                    className="absolute top-3 right-3 p-2 bg-white bg-opacity-90 rounded-full hover:bg-opacity-100 transition-all"
                  >
                    <Heart className={`w-4 h-4 ${favorites.has(template.id) ? 'text-red-500 fill-current' : 'text-gray-400'}`} />
                  </button>

                  {/* Price Badge */}
                  <div className="absolute bottom-3 right-3 bg-black bg-opacity-80 text-white px-3 py-1 rounded-full text-sm font-medium">
                    ${template.price}
                  </div>
                </div>

                {/* Template Info */}
                <div className="p-4 flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-gray-900 line-clamp-1 text-lg">
                        {template.name}
                      </h3>
                      <p className="text-sm text-gray-500">by {template.authorName}</p>
                    </div>
                    <div className="flex items-center gap-1 text-yellow-500 ml-3">
                      <Star className="w-4 h-4 fill-current" />
                      <span className="text-sm font-medium">{template.rating}</span>
                      <span className="text-xs text-gray-500">({template.totalRatings})</span>
                    </div>
                  </div>

                  <p className="text-gray-600 mb-3 line-clamp-2 text-sm">
                    {template.description}
                  </p>

                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
                        {template.category.name}
                      </span>
                      <div className="flex items-center gap-1 text-xs text-gray-500">
                        <Download className="w-3 h-3" />
                        {template.downloads}
                      </div>
                    </div>
                  </div>

                  {/* Tags */}
                  <div className="flex gap-1 mb-4 overflow-x-auto">
                    {template.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded whitespace-nowrap"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-2">
                    {template.price && template.price > 0 ? (
                      <button
                        onClick={() => handlePurchase(template)}
                        disabled={purchasing === template.id || userCredits < template.price}
                        className="flex-1 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white px-4 py-2 rounded-lg font-medium flex items-center justify-center gap-2 transition-colors"
                      >
                        {purchasing === template.id ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin" />
                            Purchasing...
                          </>
                        ) : userCredits < template.price ? (
                          <>
                            <AlertCircle className="w-4 h-4" />
                            Insufficient Credits
                          </>
                        ) : (
                          <>
                            <ShoppingCart className="w-4 h-4" />
                            Buy for ${template.price}
                          </>
                        )}
                      </button>
                    ) : (
                      <button
                        onClick={() => handleDownload(template)}
                        disabled={downloading === template.id}
                        className="flex-1 bg-green-600 hover:bg-green-700 disabled:bg-green-400 text-white px-4 py-2 rounded-lg font-medium flex items-center justify-center gap-2 transition-colors"
                      >
                        {downloading === template.id ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin" />
                            Downloading...
                          </>
                        ) : (
                          <>
                            <Download className="w-4 h-4" />
                            Download Free
                          </>
                        )}
                      </button>
                    )}

                    <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                      <Share2 className="w-4 h-4 text-gray-400" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-gray-200 bg-gray-50">
        <div className="text-center text-sm text-gray-600">
          <p>Premium templates • Expert crafted • Regular updates</p>
          <p className="mt-1">Need more credits? <a href="#" className="text-blue-600 hover:underline">Purchase credits</a></p>
        </div>
      </div>
    </div>
  );
}