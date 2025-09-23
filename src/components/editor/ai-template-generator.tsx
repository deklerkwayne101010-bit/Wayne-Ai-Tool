"use client";

import { useState } from "react";
import {
  Sparkles,
  Wand2,
  Image as ImageIcon,
  Type,
  Palette,
  Layout,
  Zap,
  Loader2,
  CheckCircle,
  AlertCircle
} from "lucide-react";
import { AITemplateGeneratorProps, TemplateGenerationOptions, Template } from "@/types/editor";

export function AITemplateGenerator({
  propertyData,
  onTemplateGenerated,
  onSuggestionApplied
}: AITemplateGeneratorProps) {
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationStep, setGenerationStep] = useState<string>('');
  const [generatedTemplate, setGeneratedTemplate] = useState<Template | null>(null);
  const [error, setError] = useState<string>('');

  const [options, setOptions] = useState<TemplateGenerationOptions>({
    style: 'modern',
    colorScheme: 'neutral',
    layout: 'single-column',
    elements: ['text', 'image', 'shapes'],
    targetPlatform: 'web'
  });

  const styleOptions = [
    { value: 'modern', label: 'Modern', description: 'Clean, contemporary design' },
    { value: 'classic', label: 'Classic', description: 'Traditional, timeless style' },
    { value: 'minimal', label: 'Minimal', description: 'Simple, uncluttered design' },
    { value: 'bold', label: 'Bold', description: 'Strong, impactful visuals' },
    { value: 'elegant', label: 'Elegant', description: 'Sophisticated, refined look' }
  ];

  const colorSchemes = [
    { value: 'warm', label: 'Warm', colors: ['#f59e0b', '#d97706', '#92400e'] },
    { value: 'cool', label: 'Cool', colors: ['#3b82f6', '#1d4ed8', '#1e40af'] },
    { value: 'neutral', label: 'Neutral', colors: ['#6b7280', '#4b5563', '#374151'] },
    { value: 'vibrant', label: 'Vibrant', colors: ['#ec4899', '#8b5cf6', '#06b6d4'] }
  ];

  const layoutOptions = [
    { value: 'single-column', label: 'Single Column', icon: '⬌' },
    { value: 'multi-column', label: 'Multi Column', icon: '⬍' },
    { value: 'grid', label: 'Grid Layout', icon: '⊞' },
    { value: 'hero', label: 'Hero Layout', icon: '▬' }
  ];

  const elementOptions = [
    { value: 'text', label: 'Text Elements', icon: Type },
    { value: 'image', label: 'Images', icon: ImageIcon },
    { value: 'shapes', label: 'Shapes', icon: Layout },
    { value: 'icons', label: 'Icons', icon: Zap }
  ];

  const generateTemplate = async () => {
    setIsGenerating(true);
    setError('');
    setGenerationStep('Analyzing property data...');

    try {
      // Simulate AI generation process
      setGenerationStep('Designing layout...');
      await new Promise(resolve => setTimeout(resolve, 1000));

      setGenerationStep('Generating content...');
      await new Promise(resolve => setTimeout(resolve, 1000));

      setGenerationStep('Applying styling...');
      await new Promise(resolve => setTimeout(resolve, 1000));

      setGenerationStep('Finalizing template...');
      await new Promise(resolve => setTimeout(resolve, 1000));

      // Create a mock generated template
      const mockTemplate: Template = {
        id: `ai-generated-${Date.now()}`,
        name: `AI Generated - ${propertyData.address || 'Property Template'}`,
        description: `AI-generated template optimized for ${options.style} style with ${options.colorScheme} colors`,
        category: { id: 'residential', name: 'Residential', description: '', icon: 'home', color: '#10b981' },
        tags: ['ai-generated', options.style, options.colorScheme, options.layout],
        canvasSize: { width: 1080, height: 1080, name: 'Instagram Post', aspectRatio: 1.0 },
        isPublic: false,
        isPremium: false,
        authorId: 'ai-system',
        authorName: 'AI Assistant',
        downloads: 0,
        rating: 0,
        totalRatings: 0,
        version: '1.0.0',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        metadata: {
          aiGenerated: true,
          targetAudience: ['homebuyers'],
          propertyTypes: ['residential'],
          difficulty: 'beginner',
          customizationLevel: 'medium'
        },
        propertyData,
        layers: [
          // Background
          {
            id: 'ai-bg',
            type: 'shape',
            x: 0,
            y: 0,
            width: 1080,
            height: 1080,
            shape: 'rectangle',
            fill: options.colorScheme === 'warm' ? 'linear-gradient(135deg, #fef3c7 0%, #f59e0b 100%)' :
                  options.colorScheme === 'cool' ? 'linear-gradient(135deg, #dbeafe 0%, #3b82f6 100%)' :
                  options.colorScheme === 'vibrant' ? 'linear-gradient(135deg, #fce7f3 0%, #ec4899 100%)' :
                  'linear-gradient(135deg, #f9fafb 0%, #6b7280 100%)',
            visible: true,
            locked: true
          },
          // Property image placeholder
          {
            id: 'ai-property-image',
            type: 'image',
            x: 60,
            y: 200,
            width: 600,
            height: 400,
            visible: true,
            locked: false
          },
          // AI-generated title
          {
            id: 'ai-title',
            type: 'text',
            x: 60,
            y: 120,
            width: 600,
            height: 60,
            content: propertyData.price ? `$${propertyData.price}` : 'Beautiful Property',
            fontSize: 48,
            fontFamily: 'Arial Black',
            fontWeight: 'bold',
            color: '#1f2937',
            visible: true,
            locked: false
          },
          // AI-generated subtitle
          {
            id: 'ai-subtitle',
            type: 'text',
            x: 60,
            y: 650,
            width: 600,
            height: 40,
            content: propertyData.address || 'Prime Location',
            fontSize: 24,
            fontFamily: 'Arial',
            color: '#4b5563',
            visible: true,
            locked: false
          }
        ]
      };

      setGeneratedTemplate(mockTemplate);
      setGenerationStep('Template generated successfully!');
      onTemplateGenerated(mockTemplate);

    } catch (err) {
      setError('Failed to generate template. Please try again.');
      console.error('Template generation error:', err);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="h-full flex flex-col bg-white">
      {/* Header */}
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-purple-100 rounded-lg">
            <Sparkles className="w-5 h-5 text-purple-600" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900">AI Template Generator</h3>
            <p className="text-sm text-gray-600">Create custom templates powered by AI</p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4">
        {error && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-red-600" />
            <span className="text-sm text-red-700">{error}</span>
          </div>
        )}

        {/* Property Data Summary */}
        <div className="mb-6 p-4 bg-gray-50 rounded-lg">
          <h4 className="text-sm font-medium text-gray-900 mb-2">Property Data</h4>
          <div className="grid grid-cols-2 gap-2 text-sm">
            <div><span className="text-gray-600">Price:</span> {propertyData.price || 'Not set'}</div>
            <div><span className="text-gray-600">Address:</span> {propertyData.address || 'Not set'}</div>
            <div><span className="text-gray-600">Bedrooms:</span> {propertyData.bedrooms || 'Not set'}</div>
            <div><span className="text-gray-600">Bathrooms:</span> {propertyData.bathrooms || 'Not set'}</div>
          </div>
        </div>

        {/* Style Selection */}
        <div className="mb-6">
          <h4 className="text-sm font-medium text-gray-900 mb-3 flex items-center gap-2">
            <Palette className="w-4 h-4" />
            Design Style
          </h4>
          <div className="grid grid-cols-2 gap-2">
            {styleOptions.map((style) => (
              <button
                key={style.value}
                onClick={() => setOptions(prev => ({ ...prev, style: style.value as any }))}
                className={`p-3 border rounded-lg text-left transition-colors ${
                  options.style === style.value
                    ? 'border-purple-500 bg-purple-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="font-medium text-sm">{style.label}</div>
                <div className="text-xs text-gray-600">{style.description}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Color Scheme */}
        <div className="mb-6">
          <h4 className="text-sm font-medium text-gray-900 mb-3 flex items-center gap-2">
            <Palette className="w-4 h-4" />
            Color Scheme
          </h4>
          <div className="grid grid-cols-2 gap-2">
            {colorSchemes.map((scheme) => (
              <button
                key={scheme.value}
                onClick={() => setOptions(prev => ({ ...prev, colorScheme: scheme.value as any }))}
                className={`p-3 border rounded-lg text-left transition-colors ${
                  options.colorScheme === scheme.value
                    ? 'border-purple-500 bg-purple-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="font-medium text-sm">{scheme.label}</div>
                <div className="flex gap-1 mt-1">
                  {scheme.colors.map((color, index) => (
                    <div
                      key={index}
                      className="w-4 h-4 rounded-full border border-gray-300"
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Layout Selection */}
        <div className="mb-6">
          <h4 className="text-sm font-medium text-gray-900 mb-3 flex items-center gap-2">
            <Layout className="w-4 h-4" />
            Layout Style
          </h4>
          <div className="grid grid-cols-2 gap-2">
            {layoutOptions.map((layout) => (
              <button
                key={layout.value}
                onClick={() => setOptions(prev => ({ ...prev, layout: layout.value as any }))}
                className={`p-3 border rounded-lg text-left transition-colors ${
                  options.layout === layout.value
                    ? 'border-purple-500 bg-purple-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="flex items-center gap-2">
                  <span className="text-lg">{layout.icon}</span>
                  <div>
                    <div className="font-medium text-sm">{layout.label}</div>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Elements Selection */}
        <div className="mb-6">
          <h4 className="text-sm font-medium text-gray-900 mb-3 flex items-center gap-2">
            <Zap className="w-4 h-4" />
            Include Elements
          </h4>
          <div className="grid grid-cols-2 gap-2">
            {elementOptions.map((element) => {
              const IconComponent = element.icon;
              const isSelected = options.elements.includes(element.value);
              return (
                <button
                  key={element.value}
                  onClick={() => setOptions(prev => ({
                    ...prev,
                    elements: isSelected
                      ? prev.elements.filter(e => e !== element.value)
                      : [...prev.elements, element.value]
                  }))}
                  className={`p-3 border rounded-lg text-left transition-colors ${
                    isSelected
                      ? 'border-purple-500 bg-purple-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <IconComponent className="w-4 h-4" />
                    <div className="font-medium text-sm">{element.label}</div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Generation Status */}
        {isGenerating && (
          <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <div className="flex items-center gap-3">
              <Loader2 className="w-5 h-5 text-blue-600 animate-spin" />
              <div>
                <div className="font-medium text-blue-900">Generating Template</div>
                <div className="text-sm text-blue-700">{generationStep}</div>
              </div>
            </div>
          </div>
        )}

        {/* Generated Template Preview */}
        {generatedTemplate && !isGenerating && (
          <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg">
            <div className="flex items-center gap-3">
              <CheckCircle className="w-5 h-5 text-green-600" />
              <div>
                <div className="font-medium text-green-900">Template Generated!</div>
                <div className="text-sm text-green-700">
                  "{generatedTemplate.name}" is ready to use
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-gray-200">
        <button
          onClick={generateTemplate}
          disabled={isGenerating}
          className="w-full bg-purple-600 hover:bg-purple-700 disabled:bg-purple-400 text-white px-4 py-3 rounded-lg font-medium flex items-center justify-center gap-2 transition-colors"
        >
          {isGenerating ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Generating...
            </>
          ) : (
            <>
              <Wand2 className="w-5 h-5" />
              Generate Template
            </>
          )}
        </button>
      </div>
    </div>
  );
}