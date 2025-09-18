"use client";

import { useState, useEffect } from "react";
import { Sparkles, Palette, Layout, FileText, Zap, RefreshCw } from "lucide-react";
import {
  LayoutSuggestion,
  ColorPalette,
  ContentSuggestion,
  TemplateRecommendation,
  AIDesignAssistantProps
} from "@/types/editor";

export function AIDesignAssistant({
  propertyData,
  currentLayers,
  onLayoutSuggestionApply,
  onContentSuggestionApply,
  onColorPaletteApply,
  onTemplateRecommendationApply
}: AIDesignAssistantProps) {
  const [activeTab, setActiveTab] = useState<'layouts' | 'content' | 'colors' | 'templates'>('layouts');
  const [layoutSuggestions, setLayoutSuggestions] = useState<LayoutSuggestion[]>([]);
  const [contentSuggestions, setContentSuggestions] = useState<ContentSuggestion[]>([]);
  const [colorPalettes, setColorPalettes] = useState<ColorPalette[]>([]);
  const [templateRecommendations, setTemplateRecommendations] = useState<TemplateRecommendation[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  // Generate AI suggestions based on property data
  useEffect(() => {
    if (propertyData.price && propertyData.address) {
      generateAISuggestions();
    }
  }, [propertyData]);

  const generateAISuggestions = async () => {
    setIsLoading(true);
    try {
      // Simulate AI API calls - in real implementation, these would call actual AI services
      await Promise.all([
        generateLayoutSuggestions(),
        generateContentSuggestions(),
        generateColorPalettes(),
        generateTemplateRecommendations()
      ]);
    } catch (error) {
      console.error('Error generating AI suggestions:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const generateLayoutSuggestions = async () => {
    // Mock layout suggestions based on property type
    const suggestions: LayoutSuggestion[] = [
      {
        id: 'luxury-modern',
        name: 'Luxury Modern',
        description: 'Clean, modern layout perfect for high-end properties',
        layers: [
          {
            id: 'hero-text',
            type: 'text',
            x: 50,
            y: 100,
            width: 400,
            height: 60,
            content: 'LUXURY LIVING',
            fontSize: 48,
            fontFamily: 'Arial',
            fontWeight: 'bold',
            color: '#1a1a1a'
          },
          {
            id: 'price-text',
            type: 'text',
            x: 50,
            y: 180,
            width: 300,
            height: 40,
            content: `R ${propertyData.price}`,
            fontSize: 32,
            fontFamily: 'Arial',
            fontWeight: 'bold',
            color: '#2563eb'
          }
        ],
        score: 0.95,
        tags: ['luxury', 'modern', 'clean']
      },
      {
        id: 'family-friendly',
        name: 'Family Friendly',
        description: 'Warm, inviting layout for family homes',
        layers: [
          {
            id: 'family-text',
            type: 'text',
            x: 50,
            y: 100,
            width: 400,
            height: 60,
            content: 'PERFECT FAMILY HOME',
            fontSize: 36,
            fontFamily: 'Arial',
            fontWeight: 'bold',
            color: '#059669'
          },
          {
            id: 'bedrooms-text',
            type: 'text',
            x: 50,
            y: 180,
            width: 300,
            height: 30,
            content: `${propertyData.bedrooms} Bedrooms • ${propertyData.bathrooms} Bathrooms`,
            fontSize: 18,
            fontFamily: 'Arial',
            color: '#6b7280'
          }
        ],
        score: 0.88,
        tags: ['family', 'warm', 'inviting']
      }
    ];
    setLayoutSuggestions(suggestions);
  };

  const generateContentSuggestions = async () => {
    const suggestions: ContentSuggestion[] = [
      {
        id: 'luxury-headline',
        type: 'headline',
        content: 'Experience Luxury Living at Its Finest',
        confidence: 0.92,
        tags: ['luxury', 'premium']
      },
      {
        id: 'family-description',
        type: 'description',
        content: `This beautiful ${propertyData.bedrooms}-bedroom property offers the perfect blend of comfort and style for your growing family.`,
        confidence: 0.85,
        tags: ['family', 'comfort']
      },
      {
        id: 'cta-viewing',
        type: 'call-to-action',
        content: 'Schedule Your Private Viewing Today',
        confidence: 0.78,
        tags: ['urgent', 'action']
      }
    ];
    setContentSuggestions(suggestions);
  };

  const generateColorPalettes = async () => {
    const palettes: ColorPalette[] = [
      {
        id: 'modern-blue',
        name: 'Modern Blue',
        colors: ['#1e40af', '#3b82f6', '#60a5fa', '#93c5fd', '#f8fafc'],
        primary: '#1e40af',
        secondary: '#3b82f6',
        accent: '#60a5fa',
        neutral: '#f8fafc',
        tags: ['modern', 'professional', 'trustworthy']
      },
      {
        id: 'warm-earth',
        name: 'Warm Earth Tones',
        colors: ['#92400e', '#d97706', '#f59e0b', '#fed7aa', '#fef3c7'],
        primary: '#92400e',
        secondary: '#d97706',
        accent: '#f59e0b',
        neutral: '#fef3c7',
        tags: ['warm', 'natural', 'inviting']
      },
      {
        id: 'luxury-gold',
        name: 'Luxury Gold',
        colors: ['#1c1917', '#a16207', '#eab308', '#facc15', '#fefce8'],
        primary: '#1c1917',
        secondary: '#a16207',
        accent: '#eab308',
        neutral: '#fefce8',
        tags: ['luxury', 'elegant', 'premium']
      }
    ];
    setColorPalettes(palettes);
  };

  const generateTemplateRecommendations = async () => {
    const recommendations: TemplateRecommendation[] = [
      {
        id: 'property-showcase',
        name: 'Property Showcase',
        description: 'Professional template for property marketing',
        thumbnail: '/templates/property-showcase.jpg',
        category: 'marketing',
        score: 0.94,
        tags: ['professional', 'marketing', 'property'],
        layers: []
      },
      {
        id: 'luxury-listing',
        name: 'Luxury Listing',
        description: 'Elegant template for high-end properties',
        thumbnail: '/templates/luxury-listing.jpg',
        category: 'luxury',
        score: 0.89,
        tags: ['luxury', 'elegant', 'premium'],
        layers: []
      }
    ];
    setTemplateRecommendations(recommendations);
  };

  const tabs = [
    { id: 'layouts', label: 'Layouts', icon: Layout, count: layoutSuggestions.length },
    { id: 'content', label: 'Content', icon: FileText, count: contentSuggestions.length },
    { id: 'colors', label: 'Colors', icon: Palette, count: colorPalettes.length },
    { id: 'templates', label: 'Templates', icon: Sparkles, count: templateRecommendations.length }
  ];

  return (
    <div className="h-full flex flex-col bg-white border-l border-gray-200">
      {/* Header */}
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-purple-500" />
            AI Assistant
          </h3>
          <button
            onClick={generateAISuggestions}
            disabled={isLoading}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors disabled:opacity-50"
          >
            <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-gray-200">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`flex-1 py-3 px-4 text-sm font-medium transition-colors flex items-center justify-center gap-2 ${
              activeTab === tab.id
                ? 'bg-purple-50 text-purple-700 border-b-2 border-purple-500'
                : 'text-gray-600 hover:bg-gray-50'
            }`}
          >
            <tab.icon className="w-4 h-4" />
            {tab.label}
            {tab.count > 0 && (
              <span className="bg-purple-100 text-purple-600 text-xs px-2 py-1 rounded-full">
                {tab.count}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4">
        {isLoading ? (
          <div className="flex items-center justify-center h-32">
            <div className="flex items-center gap-2 text-gray-600">
              <RefreshCw className="w-5 h-5 animate-spin" />
              Generating suggestions...
            </div>
          </div>
        ) : (
          <>
            {/* Layout Suggestions */}
            {activeTab === 'layouts' && (
              <div className="space-y-4">
                {layoutSuggestions.map((suggestion) => (
                  <div key={suggestion.id} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h4 className="font-medium text-gray-900">{suggestion.name}</h4>
                        <p className="text-sm text-gray-600">{suggestion.description}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded">
                          {Math.round(suggestion.score * 100)}% match
                        </span>
                        <button
                          onClick={() => onLayoutSuggestionApply(suggestion)}
                          className="bg-purple-500 hover:bg-purple-600 text-white px-3 py-1 rounded text-sm transition-colors"
                        >
                          Apply
                        </button>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {suggestion.tags.map((tag) => (
                        <span key={tag} className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Content Suggestions */}
            {activeTab === 'content' && (
              <div className="space-y-4">
                {contentSuggestions.map((suggestion) => (
                  <div key={suggestion.id} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded capitalize">
                            {suggestion.type}
                          </span>
                          <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded">
                            {Math.round(suggestion.confidence * 100)}% confidence
                          </span>
                        </div>
                        <p className="text-gray-900 italic">"{suggestion.content}"</p>
                      </div>
                      <button
                        onClick={() => onContentSuggestionApply(suggestion)}
                        className="bg-purple-500 hover:bg-purple-600 text-white px-3 py-1 rounded text-sm transition-colors ml-4"
                      >
                        Use
                      </button>
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {suggestion.tags.map((tag) => (
                        <span key={tag} className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Color Palettes */}
            {activeTab === 'colors' && (
              <div className="space-y-4">
                {colorPalettes.map((palette) => (
                  <div key={palette.id} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="font-medium text-gray-900">{palette.name}</h4>
                      <button
                        onClick={() => onColorPaletteApply(palette)}
                        className="bg-purple-500 hover:bg-purple-600 text-white px-3 py-1 rounded text-sm transition-colors"
                      >
                        Apply
                      </button>
                    </div>
                    <div className="flex gap-2 mb-3">
                      {palette.colors.map((color, index) => (
                        <div
                          key={index}
                          className="w-8 h-8 rounded border-2 border-white shadow-sm"
                          style={{ backgroundColor: color }}
                          title={color}
                        />
                      ))}
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {palette.tags.map((tag) => (
                        <span key={tag} className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Template Recommendations */}
            {activeTab === 'templates' && (
              <div className="space-y-4">
                {templateRecommendations.map((template) => (
                  <div key={template.id} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h4 className="font-medium text-gray-900">{template.name}</h4>
                        <p className="text-sm text-gray-600">{template.description}</p>
                        <p className="text-xs text-purple-600 mt-1 capitalize">{template.category}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded">
                          {Math.round(template.score * 100)}% match
                        </span>
                        <button
                          onClick={() => onTemplateRecommendationApply(template)}
                          className="bg-purple-500 hover:bg-purple-600 text-white px-3 py-1 rounded text-sm transition-colors"
                        >
                          Use
                        </button>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {template.tags.map((tag) => (
                        <span key={tag} className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}