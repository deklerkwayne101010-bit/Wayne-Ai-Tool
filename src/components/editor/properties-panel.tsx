"use client";

import { useState } from "react";
import {
  Type,
  Palette,
  Move,
  RotateCw,
  Eye,
  EyeOff,
  Settings,
  Sparkles,
  AlignLeft,
  Eye as EyeIcon,
  Anchor,
  Pentagon
} from "lucide-react";
import { PropertiesPanelProps, Layer } from "@/types/editor";
import { TypographyPanel } from "./typography-panel";
import { TextEffectsPanel } from "./text-effects-panel";
import { AdvancedTextStyling } from "./advanced-text-styling";
import { TextAlignmentPanel } from "./text-alignment-panel";
import { FontPreview } from "./font-preview";
import { CurveTools } from "./curve-tools";
import { CustomShapesPanel } from "./custom-shapes-panel";

export function PropertiesPanel({ selectedObject, onObjectUpdate }: PropertiesPanelProps) {
  const [activeTab, setActiveTab] = useState<'basic' | 'typography' | 'effects' | 'styling' | 'alignment' | 'preview' | 'curves' | 'shapes'>('basic');

  const handlePropertyChange = (property: string, value: any) => {
    if (selectedObject) {
      onObjectUpdate({
        ...selectedObject,
        [property]: value
      });
    }
  };

  if (!selectedObject) {
    return (
      <div className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Properties</h3>
        <div className="text-center text-gray-500 py-8">
          <Move className="w-12 h-12 mx-auto mb-4 opacity-50" />
          <p>Select an object to edit its properties</p>
        </div>
      </div>
    );
  }

  const tabs = [
    { id: 'basic', label: 'Basic', icon: Settings },
    ...(selectedObject.type === 'text' ? [
      { id: 'typography', label: 'Typography', icon: Type },
      { id: 'effects', label: 'Effects', icon: Sparkles },
      { id: 'styling', label: 'Styling', icon: Settings },
      { id: 'alignment', label: 'Alignment', icon: AlignLeft },
      { id: 'preview', label: 'Preview', icon: EyeIcon }
    ] : []),
    ...(selectedObject.curvePath ? [
      { id: 'curves', label: 'Curves', icon: Anchor }
    ] : []),
    ...(selectedObject.type === 'shape' ? [
      { id: 'shapes', label: 'Shapes', icon: Pentagon }
    ] : [])
  ];

  return (
    <div className="h-full flex flex-col">
      {/* Tab Navigation */}
      <div className="flex-shrink-0 border-b border-gray-200">
        <div className="flex gap-1 p-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex-1 px-3 py-2 text-sm rounded-md transition-colors flex items-center justify-center gap-2 ${
                activeTab === tab.id
                  ? 'bg-blue-100 text-blue-600'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
              }`}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Tab Content */}
      <div className="flex-1 overflow-y-auto">
        {activeTab === 'basic' && (
          <div className="p-6 space-y-6">
            <h3 className="text-lg font-semibold text-gray-900">Basic Properties</h3>

            {/* Object Type */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Object Type
              </label>
              <div className="text-sm text-gray-600 capitalize">
                {selectedObject.type}
              </div>
            </div>

            {/* Position */}
            <div className="space-y-3">
              <label className="block text-sm font-medium text-gray-700">Position</label>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-gray-500 mb-1">X</label>
                  <input
                    type="number"
                    value={selectedObject.x || 0}
                    onChange={(e) => handlePropertyChange('x', parseInt(e.target.value))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs text-gray-500 mb-1">Y</label>
                  <input
                    type="number"
                    value={selectedObject.y || 0}
                    onChange={(e) => handlePropertyChange('y', parseInt(e.target.value))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
                  />
                </div>
              </div>
            </div>

            {/* Size */}
            <div className="space-y-3">
              <label className="block text-sm font-medium text-gray-700">Size</label>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-gray-500 mb-1">Width</label>
                  <input
                    type="number"
                    value={selectedObject.width || 100}
                    onChange={(e) => handlePropertyChange('width', parseInt(e.target.value))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs text-gray-500 mb-1">Height</label>
                  <input
                    type="number"
                    value={selectedObject.height || 100}
                    onChange={(e) => handlePropertyChange('height', parseInt(e.target.value))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
                  />
                </div>
              </div>
            </div>

            {/* Opacity */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Opacity
              </label>
              <input
                type="range"
                min="0"
                max="100"
                value={selectedObject.opacity || 100}
                onChange={(e) => handlePropertyChange('opacity', parseInt(e.target.value))}
                className="w-full"
              />
              <div className="text-xs text-gray-500 mt-1">
                {selectedObject.opacity || 100}%
              </div>
            </div>

            {/* Rotation */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Rotation
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  value={selectedObject.rotation || 0}
                  onChange={(e) => handlePropertyChange('rotation', parseInt(e.target.value))}
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-md text-sm"
                  min="0"
                  max="360"
                />
                <RotateCw className="w-4 h-4 text-gray-500" />
              </div>
            </div>

            {/* Visibility */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Visibility
              </label>
              <button
                onClick={() => handlePropertyChange('visible', !(selectedObject.visible !== false))}
                className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm ${
                  selectedObject.visible !== false
                    ? 'bg-green-100 text-green-700'
                    : 'bg-gray-100 text-gray-600'
                }`}
              >
                {selectedObject.visible !== false ? (
                  <Eye className="w-4 h-4" />
                ) : (
                  <EyeOff className="w-4 h-4" />
                )}
                {selectedObject.visible !== false ? 'Visible' : 'Hidden'}
              </button>
            </div>
          </div>
        )}

        {activeTab === 'typography' && (
          <TypographyPanel
            selectedObject={selectedObject}
            onObjectUpdate={onObjectUpdate}
          />
        )}

        {activeTab === 'effects' && (
          <TextEffectsPanel
            selectedObject={selectedObject}
            onObjectUpdate={onObjectUpdate}
          />
        )}

        {activeTab === 'styling' && (
          <AdvancedTextStyling
            selectedObject={selectedObject}
            onObjectUpdate={onObjectUpdate}
          />
        )}

        {activeTab === 'alignment' && (
          <TextAlignmentPanel
            selectedObject={selectedObject}
            onObjectUpdate={onObjectUpdate}
          />
        )}

        {activeTab === 'preview' && (
          <FontPreview
            selectedObject={selectedObject}
            onObjectUpdate={onObjectUpdate}
          />
        )}

        {activeTab === 'curves' && (
          <CurveTools
            selectedObject={selectedObject}
            onObjectUpdate={onObjectUpdate}
          />
        )}

        {activeTab === 'shapes' && (
          <CustomShapesPanel
            selectedObject={selectedObject}
            onObjectUpdate={onObjectUpdate}
          />
        )}
      </div>
    </div>
  );
}