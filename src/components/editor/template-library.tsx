"use client";

import { useState } from "react";
import {
  FileText,
  Home,
  Building,
  Building2,
  MapPin,
  Users,
  Star,
  Eye,
  Download,
  Plus
} from "lucide-react";

interface Template {
  id: string;
  name: string;
  description: string;
  category: string;
  thumbnail: string;
  tags: string[];
  isPremium: boolean;
  downloads: number;
  rating: number;
  layers: any[]; // Template layers data
}

interface TemplateLibraryProps {
  onTemplateSelect?: (template: Template) => void;
  onTemplateApply?: (template: Template) => void;
}

const templates: Template[] = [
  {
    id: 'residential-single',
    name: 'Residential Single Property',
    description: 'Perfect for showcasing single-family homes with all essential details',
    category: 'Residential',
    thumbnail: '/templates/residential-single.jpg',
    tags: ['house', 'single-family', 'residential'],
    isPremium: false,
    downloads: 1250,
    rating: 4.8,
    layers: []
  },
  {
    id: 'luxury-estate',
    name: 'Luxury Estate Showcase',
    description: 'Elegant template for high-end properties and estates',
    category: 'Luxury',
    thumbnail: '/templates/luxury-estate.jpg',
    tags: ['luxury', 'estate', 'premium'],
    isPremium: true,
    downloads: 890,
    rating: 4.9,
    layers: []
  },
  {
    id: 'apartment-complex',
    name: 'Apartment Complex',
    description: 'Ideal for multi-unit residential complexes and buildings',
    category: 'Multi-Unit',
    thumbnail: '/templates/apartment-complex.jpg',
    tags: ['apartment', 'complex', 'multi-unit'],
    isPremium: false,
    downloads: 675,
    rating: 4.6,
    layers: []
  },
  {
    id: 'commercial-office',
    name: 'Commercial Office Space',
    description: 'Professional template for office buildings and commercial spaces',
    category: 'Commercial',
    thumbnail: '/templates/commercial-office.jpg',
    tags: ['office', 'commercial', 'business'],
    isPremium: true,
    downloads: 432,
    rating: 4.7,
    layers: []
  },
  {
    id: 'vacant-land',
    name: 'Vacant Land Development',
    description: 'Template for undeveloped land and development opportunities',
    category: 'Land',
    thumbnail: '/templates/vacant-land.jpg',
    tags: ['land', 'development', 'vacant'],
    isPremium: false,
    downloads: 321,
    rating: 4.4,
    layers: []
  },
  {
    id: 'industrial-warehouse',
    name: 'Industrial Warehouse',
    description: 'Specialized template for industrial properties and warehouses',
    category: 'Industrial',
    thumbnail: '/templates/industrial-warehouse.jpg',
    tags: ['industrial', 'warehouse', 'commercial'],
    isPremium: true,
    downloads: 198,
    rating: 4.5,
    layers: []
  }
];

const categories = [
  { id: 'all', name: 'All Templates', icon: FileText },
  { id: 'residential', name: 'Residential', icon: Home },
  { id: 'commercial', name: 'Commercial', icon: Building },
  { id: 'industrial', name: 'Industrial', icon: Building2 },
  { id: 'land', name: 'Land', icon: MapPin },
  { id: 'luxury', name: 'Luxury', icon: Star }
];

export function TemplateLibrary({ onTemplateSelect, onTemplateApply }: TemplateLibraryProps) {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState<'popular' | 'rating' | 'newest'>('popular');

  const filteredTemplates = templates
    .filter(template => {
      const matchesCategory = activeCategory === 'all' || template.category.toLowerCase() === activeCategory;
      const matchesSearch = template.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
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
        case 'newest':
          return b.id.localeCompare(a.id); // Simple sort by ID for demo
        default:
          return 0;
      }
    });

  const handleTemplateClick = (template: Template) => {
    if (onTemplateSelect) {
      onTemplateSelect(template);
    }
  };

  const handleTemplateApply = (template: Template) => {
    if (onTemplateApply) {
      onTemplateApply(template);
    }
  };

  return (
    <div className="h-full flex flex-col bg-white">
      {/* Header */}
      <div className="p-4 border-b border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-3">Template Library</h3>

        {/* Search */}
        <div className="relative mb-3">
          <input
            type="text"
            placeholder="Search templates..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-4 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none"
          />
        </div>

        {/* Category Tabs */}
        <div className="flex gap-1 overflow-x-auto mb-3">
          {categories.map((category) => {
            const IconComponent = category.icon;
            return (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                  activeCategory === category.id
                    ? 'bg-teal-100 text-teal-700'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                <IconComponent className="w-4 h-4" />
                {category.name}
              </button>
            );
          })}
        </div>

        {/* Sort Options */}
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-600">Sort by:</span>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as any)}
            className="text-sm border border-gray-300 rounded px-2 py-1"
          >
            <option value="popular">Most Popular</option>
            <option value="rating">Highest Rated</option>
            <option value="newest">Newest</option>
          </select>
        </div>
      </div>

      {/* Template Grid */}
      <div className="flex-1 overflow-y-auto p-4">
        {filteredTemplates.length === 0 ? (
          <div className="text-center text-gray-500 py-8">
            <FileText className="w-12 h-12 mx-auto mb-4 opacity-50" />
            <p>No templates found</p>
            <p className="text-sm">Try adjusting your search or category filter</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4">
            {filteredTemplates.map((template) => (
              <div
                key={template.id}
                className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-shadow cursor-pointer"
                onClick={() => handleTemplateClick(template)}
              >
                {/* Template Preview */}
                <div className="aspect-video bg-gray-100 relative overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <Home className="w-12 h-12 mx-auto mb-2 text-gray-400" />
                      <p className="text-sm text-gray-500">Template Preview</p>
                    </div>
                  </div>

                  {/* Premium Badge */}
                  {template.isPremium && (
                    <div className="absolute top-2 right-2 bg-yellow-500 text-white text-xs px-2 py-1 rounded-full font-medium">
                      Premium
                    </div>
                  )}

                  {/* Overlay Actions */}
                  <div className="absolute inset-0 bg-black bg-opacity-0 hover:bg-opacity-20 transition-all flex items-center justify-center opacity-0 hover:opacity-100">
                    <div className="flex gap-2">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleTemplateApply(template);
                        }}
                        className="bg-teal-600 hover:bg-teal-700 text-white px-3 py-2 rounded-lg text-sm font-medium flex items-center gap-2"
                      >
                        <Plus className="w-4 h-4" />
                        Use Template
                      </button>
                      <button className="bg-white hover:bg-gray-100 text-gray-700 px-3 py-2 rounded-lg text-sm font-medium flex items-center gap-2">
                        <Eye className="w-4 h-4" />
                        Preview
                      </button>
                    </div>
                  </div>
                </div>

                {/* Template Info */}
                <div className="p-4">
                  <div className="flex items-start justify-between mb-2">
                    <h4 className="text-sm font-semibold text-gray-900 line-clamp-1">
                      {template.name}
                    </h4>
                    <div className="flex items-center gap-1 text-yellow-500">
                      <Star className="w-4 h-4 fill-current" />
                      <span className="text-sm text-gray-600">{template.rating}</span>
                    </div>
                  </div>

                  <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                    {template.description}
                  </p>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
                        {template.category}
                      </span>
                      <div className="flex items-center gap-1 text-xs text-gray-500">
                        <Download className="w-3 h-3" />
                        {template.downloads}
                      </div>
                    </div>

                    <div className="flex gap-1">
                      {template.tags.slice(0, 2).map((tag) => (
                        <span
                          key={tag}
                          className="text-xs bg-teal-100 text-teal-700 px-2 py-1 rounded"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-gray-200">
        <div className="text-xs text-gray-500 text-center">
          {filteredTemplates.length} template{filteredTemplates.length !== 1 ? 's' : ''} available
        </div>
      </div>
    </div>
  );
}