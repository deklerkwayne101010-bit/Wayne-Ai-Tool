"use client";

import React from 'react';
import { TemplatePreview } from '@/components/templates/template-preview';
import { SAMPLE_TEMPLATES } from '@/lib/templates';

export default function TestTemplatesPage() {
  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Template System Test</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SAMPLE_TEMPLATES.map((template) => (
            <div key={template.id} className="bg-white rounded-lg shadow-lg overflow-hidden">
              <div className="p-4">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {template.name}
                </h3>
                <p className="text-sm text-gray-600 mb-4">
                  {template.description}
                </p>
                <div className="mb-4">
                  <span className="inline-block bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">
                    {template.category.name}
                  </span>
                </div>
              </div>

              <div className="border-t border-gray-200">
                <TemplatePreview
                  template={template}
                  width={400}
                  height={300}
                  className="w-full"
                />
              </div>

              <div className="p-4 border-t border-gray-200">
                <div className="text-sm text-gray-600">
                  <p><strong>Canvas Size:</strong> {template.canvasSize.width} × {template.canvasSize.height}</p>
                  <p><strong>Layers:</strong> {template.layers.length}</p>
                  <p><strong>Tags:</strong> {template.tags.join(', ')}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Template Categories</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { id: 'residential', name: 'Residential', count: SAMPLE_TEMPLATES.filter(t => t.category.id === 'residential').length },
              { id: 'commercial', name: 'Commercial', count: SAMPLE_TEMPLATES.filter(t => t.category.id === 'commercial').length },
              { id: 'luxury', name: 'Luxury', count: SAMPLE_TEMPLATES.filter(t => t.category.id === 'luxury').length },
              { id: 'social', name: 'Social Media', count: SAMPLE_TEMPLATES.filter(t => t.category.id === 'social').length },
              { id: 'minimalist', name: 'Minimalist', count: SAMPLE_TEMPLATES.filter(t => t.category.id === 'minimalist').length },
              { id: 'budget-friendly', name: 'Budget Friendly', count: SAMPLE_TEMPLATES.filter(t => t.category.id === 'budget-friendly').length },
              { id: 'south-african', name: 'South African', count: SAMPLE_TEMPLATES.filter(t => t.category.id === 'south-african').length }
            ].map((category) => (
              <div key={category.id} className="bg-white p-4 rounded-lg shadow">
                <h3 className="font-semibold text-gray-900">{category.name}</h3>
                <p className="text-2xl font-bold text-blue-600">{category.count}</p>
                <p className="text-sm text-gray-600">templates</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}