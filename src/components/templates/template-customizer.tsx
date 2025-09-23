"use client";

import React, { useState, useEffect } from 'react';
import { Template, PropertyData } from '@/types/editor';
import { TemplatePreview } from './template-preview';

interface TemplateCustomizerProps {
  template: Template;
  onTemplateUpdate?: (template: Template) => void;
}

export function TemplateCustomizer({ template, onTemplateUpdate }: TemplateCustomizerProps) {
  const [customizedTemplate, setCustomizedTemplate] = useState<Template>(template);
  const [activeTab, setActiveTab] = useState('property');

  // Update template when property data changes
  useEffect(() => {
    setCustomizedTemplate(template);
  }, [template]);

  const updatePropertyData = (field: keyof PropertyData, value: string) => {
    const updatedTemplate = {
      ...customizedTemplate,
      propertyData: {
        ...customizedTemplate.propertyData,
        [field]: value
      }
    };
    setCustomizedTemplate(updatedTemplate);
    onTemplateUpdate?.(updatedTemplate);
  };

  const resetToOriginal = () => {
    setCustomizedTemplate(template);
    onTemplateUpdate?.(template);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-full">
      {/* Preview Panel */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold">Template Preview</h3>
          <button
            onClick={resetToOriginal}
            className="px-3 py-1 text-sm border border-gray-300 rounded hover:bg-gray-50"
          >
            Reset to Original
          </button>
        </div>

        <div className="border rounded-lg overflow-hidden bg-white">
          <TemplatePreview
            template={customizedTemplate}
            width={600}
            height={400}
            className="w-full"
          />
        </div>

        <div className="text-sm text-gray-600">
          <p><strong>Template:</strong> {customizedTemplate.name}</p>
          <p><strong>Category:</strong> {customizedTemplate.category.name}</p>
          <p><strong>Canvas:</strong> {customizedTemplate.canvasSize.width} × {customizedTemplate.canvasSize.height}</p>
        </div>
      </div>

      {/* Customization Panel */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold">Customize Template</h3>

        {/* Tab Navigation */}
        <div className="flex border-b border-gray-200">
          <button
            onClick={() => setActiveTab('property')}
            className={`px-4 py-2 text-sm font-medium border-b-2 ${
              activeTab === 'property'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            Property Info
          </button>
          <button
            onClick={() => setActiveTab('agent')}
            className={`px-4 py-2 text-sm font-medium border-b-2 ${
              activeTab === 'agent'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            Agent Info
          </button>
          <button
            onClick={() => setActiveTab('features')}
            className={`px-4 py-2 text-sm font-medium border-b-2 ${
              activeTab === 'features'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            Features
          </button>
        </div>

        {/* Tab Content */}
        <div className="space-y-4">
          {activeTab === 'property' && (
            <div className="bg-white border border-gray-200 rounded-lg p-4 space-y-4">
              <h4 className="font-medium text-gray-900">Property Information</h4>

              <div>
                <label htmlFor="price" className="block text-sm font-medium text-gray-700 mb-1">
                  Price
                </label>
                <input
                  id="price"
                  type="text"
                  value={customizedTemplate.propertyData.price}
                  onChange={(e) => updatePropertyData('price', e.target.value)}
                  placeholder="Enter property price"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label htmlFor="address" className="block text-sm font-medium text-gray-700 mb-1">
                  Address
                </label>
                <input
                  id="address"
                  type="text"
                  value={customizedTemplate.propertyData.address}
                  onChange={(e) => updatePropertyData('address', e.target.value)}
                  placeholder="Enter property address"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label htmlFor="bedrooms" className="block text-sm font-medium text-gray-700 mb-1">
                    Bedrooms
                  </label>
                  <input
                    id="bedrooms"
                    type="text"
                    value={customizedTemplate.propertyData.bedrooms}
                    onChange={(e) => updatePropertyData('bedrooms', e.target.value)}
                    placeholder="Beds"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label htmlFor="bathrooms" className="block text-sm font-medium text-gray-700 mb-1">
                    Bathrooms
                  </label>
                  <input
                    id="bathrooms"
                    type="text"
                    value={customizedTemplate.propertyData.bathrooms}
                    onChange={(e) => updatePropertyData('bathrooms', e.target.value)}
                    placeholder="Baths"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label htmlFor="garages" className="block text-sm font-medium text-gray-700 mb-1">
                    Garages
                  </label>
                  <input
                    id="garages"
                    type="text"
                    value={customizedTemplate.propertyData.garages}
                    onChange={(e) => updatePropertyData('garages', e.target.value)}
                    placeholder="Garage"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">
                  Description
                </label>
                <textarea
                  id="description"
                  value={customizedTemplate.propertyData.description}
                  onChange={(e) => updatePropertyData('description', e.target.value)}
                  placeholder="Enter property description"
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label htmlFor="features" className="block text-sm font-medium text-gray-700 mb-1">
                  Key Features
                </label>
                <textarea
                  id="features"
                  value={customizedTemplate.propertyData.features}
                  onChange={(e) => updatePropertyData('features', e.target.value)}
                  placeholder="Enter key features (one per line)"
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
          )}

          {activeTab === 'agent' && (
            <div className="bg-white border border-gray-200 rounded-lg p-4 space-y-4">
              <h4 className="font-medium text-gray-900">Agent Information</h4>

              <div>
                <label htmlFor="agentName" className="block text-sm font-medium text-gray-700 mb-1">
                  Agent Name
                </label>
                <input
                  id="agentName"
                  type="text"
                  value={customizedTemplate.propertyData.agentName}
                  onChange={(e) => updatePropertyData('agentName', e.target.value)}
                  placeholder="Enter agent name"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label htmlFor="agentPhone" className="block text-sm font-medium text-gray-700 mb-1">
                  Phone Number
                </label>
                <input
                  id="agentPhone"
                  type="text"
                  value={customizedTemplate.propertyData.agentPhone}
                  onChange={(e) => updatePropertyData('agentPhone', e.target.value)}
                  placeholder="Enter phone number"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label htmlFor="agentEmail" className="block text-sm font-medium text-gray-700 mb-1">
                  Email Address
                </label>
                <input
                  id="agentEmail"
                  type="email"
                  value={customizedTemplate.propertyData.agentEmail}
                  onChange={(e) => updatePropertyData('agentEmail', e.target.value)}
                  placeholder="Enter email address"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
          )}

          {activeTab === 'features' && (
            <div className="bg-white border border-gray-200 rounded-lg p-4 space-y-4">
              <h4 className="font-medium text-gray-900">Additional Features</h4>

              <div>
                <label htmlFor="propertyType" className="block text-sm font-medium text-gray-700 mb-1">
                  Property Type
                </label>
                <input
                  id="propertyType"
                  type="text"
                  value={customizedTemplate.propertyData.propertyType || ''}
                  onChange={(e) => updatePropertyData('propertyType', e.target.value)}
                  placeholder="e.g., Single Family Home, Apartment, etc."
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="text-sm text-gray-600">
                <p><strong>Template Features:</strong></p>
                <ul className="list-disc list-inside mt-2 space-y-1">
                  <li>Real-time preview updates</li>
                  <li>Professional layouts</li>
                  <li>Multiple design categories</li>
                  <li>Responsive design elements</li>
                  <li>Easy customization</li>
                </ul>
              </div>
            </div>
          )}
        </div>

        <div className="flex gap-2">
          <button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md font-medium">
            Save Template
          </button>
          <button className="flex-1 border border-gray-300 hover:bg-gray-50 text-gray-700 px-4 py-2 rounded-md font-medium">
            Export Design
          </button>
        </div>
      </div>
    </div>
  );
}