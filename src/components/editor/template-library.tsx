"use client";

import { useState, useEffect } from "react";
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
  Plus,
  Search,
  Filter,
  Grid,
  List,
  Heart,
  Share2,
  MoreVertical,
  Crown,
  Sparkles
} from "lucide-react";
import { Template, TemplateCategory, TemplateSearchFilters } from "@/types/editor";
import { SAMPLE_TEMPLATES, TEMPLATE_CATEGORIES, searchTemplates, getTemplatesByCategory } from "@/lib/templates";

interface TemplateLibraryProps {
  onTemplateSelect?: (template: Template) => void;
  onTemplateApply?: (template: Template) => void;
  onTemplateCreate?: () => void;
  filters?: TemplateSearchFilters;
  showUserTemplates?: boolean;
  showMarketplace?: boolean;
}

const categoryIcons = {
  'residential': Home,
  'commercial': Building,
  'industrial': Building2,
  'land': MapPin,
  'luxury': Crown,
  'social': Share2,
  'print': FileText
};

export function TemplateLibrary({
  onTemplateSelect,
  onTemplateApply,
  onTemplateCreate,
  filters,
  showUserTemplates = false,
  showMarketplace = true
}: TemplateLibraryProps) {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState<'popular' | 'rating' | 'newest'>('popular');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [favorites, setFavorites] = useState<Set<string>>(new Set());
  const [loading, setLoading] = useState(false);

  // Use sample templates for now - in production this would come from API
  const [templates, setTemplates] = useState<Template[]>(SAMPLE_TEMPLATES);

  const filteredTemplates = templates
    .filter(template => {
      const matchesCategory = activeCategory === 'all' || template.category.id === activeCategory;
      const matchesSearch = !searchTerm ||
        template.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        template.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        template.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
      const matchesFilters = !filters ||
        (!filters.isPremium || template.isPremium === filters.isPremium) &&
        (!filters.minRating || template.rating >= filters.minRating);

      return matchesCategory && matchesSearch && matchesFilters;
    })
    .sort((a, b) => {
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

  const categories = [
    { id: 'all', name: 'All Templates', icon: FileText },
    ...TEMPLATE_CATEGORIES.map(cat => ({
      id: cat.id,
      name: cat.name,
      icon: categoryIcons[cat.id as keyof typeof categoryIcons] || FileText
    }))
  ];

  return (
    <div className="h-full flex flex-col bg-white">
      {/* Header */}
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-lg font-semibold text-gray-900">Template Library</h3>
          <div className="flex items-center gap-2">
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
            {onTemplateCreate && (
              <button
                onClick={onTemplateCreate}
                className="bg-teal-600 hover:bg-teal-700 text-white px-3 py-2 rounded-lg text-sm font-medium flex items-center gap-2"
              >
                <Plus className="w-4 h-4" />
                Create
              </button>
            )}
          </div>
        </div>

        {/* Search */}
        <div className="relative mb-3">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <input
            type="text"
            placeholder="Search templates..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none"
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

        {/* Filters and Sort */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-gray-400" />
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
          <div className="text-sm text-gray-500">
            {filteredTemplates.length} template{filteredTemplates.length !== 1 ? 's' : ''}
          </div>
        </div>
      </div>

      {/* Template Grid/List */}
      <div className="flex-1 overflow-y-auto p-4">
        {loading ? (
          <div className="flex items-center justify-center py-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-teal-600"></div>
          </div>
        ) : filteredTemplates.length === 0 ? (
          <div className="text-center text-gray-500 py-8">
            <FileText className="w-12 h-12 mx-auto mb-4 opacity-50" />
            <p>No templates found</p>
            <p className="text-sm">Try adjusting your search or category filter</p>
          </div>
        ) : (
          <div className={viewMode === 'grid'
            ? "grid grid-cols-1 md:grid-cols-2 gap-4"
            : "space-y-3"
          }>
            {filteredTemplates.map((template) => (
              <div
                key={template.id}
                className={`bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-all cursor-pointer ${
                  viewMode === 'list' ? 'flex' : ''
                }`}
                onClick={() => handleTemplateClick(template)}
              >
                {/* Template Preview */}
                <div className={`bg-gray-100 relative overflow-hidden ${
                  viewMode === 'grid' ? 'aspect-video' : 'w-32 h-24 flex-shrink-0'
                }`}>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <Home className={`mx-auto mb-1 text-gray-400 ${
                        viewMode === 'grid' ? 'w-12 h-12' : 'w-8 h-8'
                      }`} />
                      <p className={`text-gray-500 ${
                        viewMode === 'grid' ? 'text-sm' : 'text-xs'
                      }`}>Preview</p>
                    </div>
                  </div>

                  {/* Badges */}
                  <div className="absolute top-2 left-2 flex gap-1">
                    {template.isPremium && (
                      <div className="bg-yellow-500 text-white text-xs px-2 py-1 rounded-full font-medium flex items-center gap-1">
                        <Crown className="w-3 h-3" />
                        Premium
                      </div>
                    )}
                  </div>

                  {/* Favorite Button */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleFavorite(template.id);
                    }}
                    className="absolute top-2 right-2 p-1 bg-white bg-opacity-80 rounded-full hover:bg-opacity-100 transition-all"
                  >
                    <Heart className={`w-4 h-4 ${favorites.has(template.id) ? 'text-red-500 fill-current' : 'text-gray-400'}`} />
                  </button>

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
                        Use
                      </button>
                      <button className="bg-white hover:bg-gray-100 text-gray-700 px-3 py-2 rounded-lg text-sm font-medium flex items-center gap-2">
                        <Eye className="w-4 h-4" />
                        Preview
                      </button>
                    </div>
                  </div>
                </div>

                {/* Template Info */}
                <div className={`p-4 ${viewMode === 'list' ? 'flex-1' : ''}`}>
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1 min-w-0">
                      <h4 className={`font-semibold text-gray-900 line-clamp-1 ${
                        viewMode === 'grid' ? 'text-sm' : 'text-base'
                      }`}>
                        {template.name}
                      </h4>
                      <p className="text-xs text-gray-500">by {template.authorName}</p>
                    </div>
                    <div className="flex items-center gap-1 text-yellow-500 ml-2">
                      <Star className="w-4 h-4 fill-current" />
                      <span className="text-sm text-gray-600">{template.rating}</span>
                    </div>
                  </div>

                  <p className={`text-gray-600 mb-3 line-clamp-2 ${
                    viewMode === 'grid' ? 'text-sm' : 'text-sm'
                  }`}>
                    {template.description}
                  </p>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
                        {template.category.name}
                      </span>
                      <div className="flex items-center gap-1 text-xs text-gray-500">
                        <Download className="w-3 h-3" />
                        {template.downloads}
                      </div>
                    </div>

                    <div className="flex gap-1">
                      {template.tags.slice(0, viewMode === 'grid' ? 2 : 3).map((tag) => (
                        <span
                          key={tag}
                          className="text-xs bg-teal-100 text-teal-700 px-2 py-1 rounded"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {viewMode === 'list' && (
                    <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-100">
                      <div className="flex items-center gap-4 text-xs text-gray-500">
                        <span>{template.canvasSize.name}</span>
                        <span>{template.layers.length} layers</span>
                        <span>v{template.version}</span>
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            // Share functionality would go here
                          }}
                          className="p-1 hover:bg-gray-100 rounded"
                        >
                          <Share2 className="w-4 h-4 text-gray-400" />
                        </button>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            // More options menu would go here
                          }}
                          className="p-1 hover:bg-gray-100 rounded"
                        >
                          <MoreVertical className="w-4 h-4 text-gray-400" />
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-gray-200">
        <div className="flex items-center justify-between text-xs text-gray-500">
          <span>{filteredTemplates.length} template{filteredTemplates.length !== 1 ? 's' : ''} available</span>
          {showMarketplace && (
            <span>Marketplace • Free & Premium templates</span>
          )}
        </div>
      </div>
    </div>
  );
}