"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { TemplateMarketplace } from "@/components/templates/template-marketplace";
import { TemplatePreview } from "@/components/templates/template-preview";
import { SAMPLE_TEMPLATES } from "@/lib/templates";
import { MarketplaceTemplate } from "@/types/editor";
import {
  Sparkles,
  Layout,
  TrendingUp,
  Star,
  Download,
  ShoppingCart,
  Filter,
  Search,
  Grid,
  List,
  Loader2,
  CheckCircle,
  AlertCircle
} from "lucide-react";
import { cn } from "@/lib/utils";

export default function TemplatesPage() {
  const router = useRouter();
  const [isLoaded, setIsLoaded] = useState(false);
  const [selectedTemplate, setSelectedTemplate] = useState<MarketplaceTemplate | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState<'popular' | 'rating' | 'price-low' | 'price-high' | 'newest'>('popular');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [userCredits] = useState(100); // Mock user credits

  // Template loading states
  const [loadingTemplate, setLoadingTemplate] = useState<string | null>(null);
  const [loadingError, setLoadingError] = useState<string | null>(null);
  const [loadingSuccess, setLoadingSuccess] = useState<string | null>(null);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  const categories = [
    { id: 'all', name: 'All Templates', count: SAMPLE_TEMPLATES.length },
    { id: 'luxury', name: 'Luxury', count: SAMPLE_TEMPLATES.filter(t => t.category.id === 'luxury').length },
    { id: 'commercial', name: 'Commercial', count: SAMPLE_TEMPLATES.filter(t => t.category.id === 'commercial').length },
    { id: 'social', name: 'Social Media', count: SAMPLE_TEMPLATES.filter(t => t.category.id === 'social').length },
    { id: 'minimalist', name: 'Minimalist', count: SAMPLE_TEMPLATES.filter(t => t.category.id === 'minimalist').length },
    { id: 'budget-friendly', name: 'Budget Friendly', count: SAMPLE_TEMPLATES.filter(t => t.category.id === 'budget-friendly').length },
    { id: 'south-african', name: 'South African', count: SAMPLE_TEMPLATES.filter(t => t.category.id === 'south-african').length }
  ];

  const filteredTemplates = SAMPLE_TEMPLATES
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
          return 0; // SAMPLE_TEMPLATES don't have price property
        case 'price-high':
          return 0; // SAMPLE_TEMPLATES don't have price property
        case 'newest':
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        default:
          return 0;
      }
    });

  const handleTemplatePurchase = (template: MarketplaceTemplate) => {
    console.log('Purchasing template:', template.name);
    // Here you would integrate with payment processor
  };

  const handleTemplateDownload = async (template: MarketplaceTemplate) => {
    setLoadingTemplate(template.id);
    setLoadingError(null);
    setLoadingSuccess(null);

    try {
      // Simulate template loading process
      await new Promise(resolve => setTimeout(resolve, 1500));

      // Store template data in sessionStorage for the design editor
      sessionStorage.setItem('selectedTemplate', JSON.stringify(template));

      // Navigate to design editor with the template
      router.push('/design-editor');

      setLoadingSuccess(`Template "${template.name}" loaded successfully! Redirecting to editor...`);

      // Clear success message after 3 seconds
      setTimeout(() => {
        setLoadingSuccess(null);
      }, 3000);

    } catch (error) {
      console.error('Error loading template:', error);
      setLoadingError(`Failed to load template "${template.name}". Please try again.`);
    } finally {
      setLoadingTemplate(null);
    }
  };

  return (
    <div className={`min-h-screen bg-gradient-to-br from-background via-background to-muted/20 transition-opacity duration-500 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}>
      {/* Header */}
      <div className="border-b border-border bg-card/50 backdrop-blur-xl sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-gradient-to-br from-primary to-primary/80 rounded-2xl">
                <Layout className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-foreground">Template Marketplace</h1>
                <p className="text-muted-foreground">Professional templates for real estate marketing</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 bg-success/10 text-success px-4 py-2 rounded-full">
                <ShoppingCart className="w-4 h-4" />
                <span className="font-medium">{userCredits} Credits</span>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 rounded-lg transition-colors ${viewMode === 'grid' ? 'bg-primary text-primary-foreground' : 'hover:bg-accent'}`}
                >
                  <Grid className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2 rounded-lg transition-colors ${viewMode === 'list' ? 'bg-primary text-primary-foreground' : 'hover:bg-accent'}`}
                >
                  <List className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Search and Filters */}
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <input
                type="text"
                placeholder="Search templates..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-background border border-border rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
              />
            </div>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="px-4 py-3 bg-background border border-border rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
            >
              <option value="popular">Most Popular</option>
              <option value="rating">Highest Rated</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="newest">Newest</option>
            </select>
          </div>

          {/* Category Tabs */}
          <div className="flex gap-2 mt-4 overflow-x-auto pb-2">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={cn(
                  'flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all',
                  selectedCategory === category.id
                    ? 'bg-primary text-primary-foreground shadow-lg'
                    : 'bg-muted hover:bg-muted/80 text-muted-foreground hover:text-foreground'
                )}
              >
                {category.name}
                <span className={cn(
                  'px-2 py-0.5 rounded-full text-xs font-medium',
                  selectedCategory === category.id
                    ? 'bg-primary-foreground/20 text-primary-foreground'
                    : 'bg-muted-foreground/20 text-muted-foreground'
                )}>
                  {category.count}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Feedback Notifications */}
      {(loadingError || loadingSuccess) && (
        <div className="max-w-7xl mx-auto px-4 mb-6">
          {loadingError && (
            <div className="bg-destructive/10 border border-destructive/20 text-destructive px-4 py-3 rounded-lg flex items-center gap-3">
              <AlertCircle className="w-5 h-5 flex-shrink-0" />
              <span className="font-medium">{loadingError}</span>
              <button
                onClick={() => setLoadingError(null)}
                className="ml-auto text-destructive/70 hover:text-destructive"
              >
                ✕
              </button>
            </div>
          )}
          {loadingSuccess && (
            <div className="bg-success/10 border border-success/20 text-success px-4 py-3 rounded-lg flex items-center gap-3">
              <CheckCircle className="w-5 h-5 flex-shrink-0" />
              <span className="font-medium">{loadingSuccess}</span>
              <button
                onClick={() => setLoadingSuccess(null)}
                className="ml-auto text-success/70 hover:text-success"
              >
                ✕
              </button>
            </div>
          )}
        </div>
      )}

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        {filteredTemplates.length === 0 ? (
          <div className="text-center py-16">
            <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="w-8 h-8 text-muted-foreground" />
            </div>
            <h3 className="text-xl font-semibold text-foreground mb-2">No templates found</h3>
            <p className="text-muted-foreground">Try adjusting your search or category filter</p>
          </div>
        ) : (
          <div className={cn(
            "grid gap-6",
            viewMode === 'grid'
              ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
              : "grid-cols-1"
          )}>
            {filteredTemplates.map((template) => (
              <div
                key={template.id}
                className={cn(
                  "bg-card border border-border rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group",
                  viewMode === 'list' && "flex"
                )}
              >
                {/* Template Preview */}
                <div className={cn(
                  "relative overflow-hidden",
                  viewMode === 'grid' ? "aspect-video" : "w-48 h-32 flex-shrink-0"
                )}>
                  <TemplatePreview
                    template={template}
                    width={viewMode === 'grid' ? 400 : 192}
                    height={viewMode === 'grid' ? 225 : 128}
                    className="w-full h-full"
                  />

                  {/* Badges */}
                  <div className="absolute top-3 left-3 flex gap-2">
                    <div className="bg-gradient-to-r from-purple-500 to-purple-600 text-white text-xs px-2 py-1 rounded-full font-medium flex items-center gap-1">
                      <Sparkles className="w-3 h-3" />
                      Free
                    </div>
                  </div>

                  {/* Price Badge */}
                  <div className="absolute bottom-3 right-3 bg-success text-success-foreground px-3 py-1 rounded-full text-sm font-medium">
                    Free
                  </div>
                </div>

                {/* Template Info */}
                <div className="p-6 flex-1">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1 min-w-0">
                      <h3 className="font-bold text-foreground line-clamp-1 text-lg mb-1">
                        {template.name}
                      </h3>
                      <p className="text-sm text-muted-foreground">by {template.authorName}</p>
                    </div>
                    <div className="flex items-center gap-1 text-warning ml-3">
                      <Star className="w-4 h-4 fill-current" />
                      <span className="text-sm font-medium">{template.rating}</span>
                      <span className="text-xs text-muted-foreground">({template.totalRatings})</span>
                    </div>
                  </div>

                  <p className="text-muted-foreground mb-4 line-clamp-2 text-sm leading-relaxed">
                    {template.description}
                  </p>

                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full">
                        {template.category.name}
                      </span>
                      <div className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Download className="w-3 h-3" />
                        {template.downloads}
                      </div>
                    </div>
                  </div>

                  {/* Tags */}
                  <div className="flex gap-1 mb-6 overflow-x-auto">
                    {template.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="text-xs bg-secondary text-secondary-foreground px-2 py-1 rounded-full whitespace-nowrap"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleTemplateDownload(template as any)}
                      disabled={loadingTemplate === template.id}
                      className={cn(
                        "flex-1 px-4 py-2 rounded-lg font-medium flex items-center justify-center gap-2 transition-all",
                        loadingTemplate === template.id
                          ? "bg-success/70 text-success-foreground cursor-not-allowed"
                          : "bg-success hover:bg-success/90 text-success-foreground hover:shadow-lg"
                      )}
                    >
                      {loadingTemplate === template.id ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          Loading...
                        </>
                      ) : (
                        <>
                          <Download className="w-4 h-4" />
                          Use Template
                        </>
                      )}
                    </button>

                    <button
                      onClick={() => setSelectedTemplate(template as any)}
                      className="px-4 py-2 border border-border hover:bg-accent rounded-lg transition-colors"
                    >
                      Preview
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Template Preview Modal */}
      {selectedTemplate && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-card rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden">
            <div className="p-6 border-b border-border">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold text-foreground">{selectedTemplate.name}</h2>
                  <p className="text-muted-foreground">by {selectedTemplate.authorName}</p>
                </div>
                <button
                  onClick={() => setSelectedTemplate(null)}
                  className="p-2 hover:bg-accent rounded-lg transition-colors"
                >
                  ✕
                </button>
              </div>
            </div>
            <div className="p-6">
              <div className="aspect-video bg-muted rounded-lg overflow-hidden mb-6">
                <TemplatePreview
                  template={selectedTemplate}
                  width={800}
                  height={450}
                  className="w-full h-full"
                />
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-semibold text-foreground mb-2">Description</h3>
                  <p className="text-muted-foreground mb-4">{selectedTemplate.description}</p>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <span>Rating: {selectedTemplate.rating}/5 ({selectedTemplate.totalRatings} reviews)</span>
                    <span>Downloads: {selectedTemplate.downloads}</span>
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-2">Details</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Category:</span>
                      <span className="font-medium">{selectedTemplate.category.name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Canvas Size:</span>
                      <span className="font-medium">{selectedTemplate.canvasSize.width} × {selectedTemplate.canvasSize.height}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Layers:</span>
                      <span className="font-medium">{selectedTemplate.layers.length}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Tags:</span>
                      <span className="font-medium">{selectedTemplate.tags.join(', ')}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Modal Action Buttons */}
              <div className="flex gap-3 mt-6 pt-6 border-t border-border">
                <button
                  onClick={() => handleTemplateDownload(selectedTemplate)}
                  disabled={loadingTemplate === selectedTemplate.id}
                  className={cn(
                    "flex-1 px-6 py-3 rounded-lg font-medium flex items-center justify-center gap-2 transition-all",
                    loadingTemplate === selectedTemplate.id
                      ? "bg-success/70 text-success-foreground cursor-not-allowed"
                      : "bg-success hover:bg-success/90 text-success-foreground hover:shadow-lg"
                  )}
                >
                  {loadingTemplate === selectedTemplate.id ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Loading Template...
                    </>
                  ) : (
                    <>
                      <Download className="w-5 h-5" />
                      Use This Template
                    </>
                  )}
                </button>

                <button
                  onClick={() => setSelectedTemplate(null)}
                  className="px-6 py-3 border border-border hover:bg-accent rounded-lg transition-colors font-medium"
                >
                  Close Preview
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}