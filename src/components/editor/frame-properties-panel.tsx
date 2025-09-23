"use client";

import React, { useState, useEffect } from 'react';
import { FrameDefinition, FrameStyle, FramePanelProps } from '@/types/editor';
import { getFrameById } from '@/lib/frames';

export function FramePropertiesPanel({
  selectedFrame,
  onFrameUpdate,
  onStyleUpdate,
  currentStyle
}: FramePanelProps) {
  const [localStyle, setLocalStyle] = useState<FrameStyle>(currentStyle);
  const [frameDefinition, setFrameDefinition] = useState<FrameDefinition | null>(null);

  useEffect(() => {
    if (selectedFrame) {
      setFrameDefinition(selectedFrame);
    }
  }, [selectedFrame]);

  useEffect(() => {
    setLocalStyle(currentStyle);
  }, [currentStyle]);

  const handleStyleChange = (updates: Partial<FrameStyle>) => {
    const newStyle = { ...localStyle, ...updates };
    setLocalStyle(newStyle);
    onStyleUpdate(newStyle);
  };

  const handleShadowChange = (updates: Partial<FrameStyle['shadow']>) => {
    const newShadow = { ...localStyle.shadow, ...updates };
    handleStyleChange({ shadow: newShadow });
  };

  const resetToDefaults = () => {
    if (frameDefinition) {
      const defaultStyle: FrameStyle = {
        fill: frameDefinition.defaultFill || '#ffffff',
        stroke: frameDefinition.defaultStroke || '#000000',
        strokeWidth: frameDefinition.strokeWidth || 2,
        opacity: 1,
        shadow: undefined
      };
      setLocalStyle(defaultStyle);
      onStyleUpdate(defaultStyle);
    }
  };

  if (!frameDefinition) {
    return (
      <div className="w-full h-full flex items-center justify-center text-gray-500">
        <div className="text-center">
          <svg className="mx-auto h-12 w-12 text-gray-400 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          <p className="text-sm">No frame selected</p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full flex flex-col bg-white">
      {/* Header */}
      <div className="p-4 border-b border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900">Frame Properties</h3>
        <p className="text-sm text-gray-600 mt-1">{frameDefinition.name}</p>
        <div className="flex gap-2 mt-3">
          <button
            onClick={resetToDefaults}
            className="px-3 py-1 text-xs bg-gray-100 text-gray-700 rounded hover:bg-gray-200 transition-colors"
          >
            Reset to Defaults
          </button>
        </div>
      </div>

      {/* Properties Content */}
      <div className="flex-1 overflow-y-auto p-4 space-y-6">
        {/* Basic Properties */}
        <div className="space-y-4">
          <h4 className="text-sm font-medium text-gray-900 border-b border-gray-200 pb-2">
            Basic Properties
          </h4>

          {/* Fill Color */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Fill Color
            </label>
            <div className="flex items-center gap-3">
              <input
                type="color"
                value={localStyle.fill}
                onChange={(e) => handleStyleChange({ fill: e.target.value })}
                className="w-10 h-8 border border-gray-300 rounded cursor-pointer"
              />
              <input
                type="text"
                value={localStyle.fill}
                onChange={(e) => handleStyleChange({ fill: e.target.value })}
                className="flex-1 px-3 py-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="#ffffff"
              />
            </div>
          </div>

          {/* Stroke Color */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Stroke Color
            </label>
            <div className="flex items-center gap-3">
              <input
                type="color"
                value={localStyle.stroke}
                onChange={(e) => handleStyleChange({ stroke: e.target.value })}
                className="w-10 h-8 border border-gray-300 rounded cursor-pointer"
              />
              <input
                type="text"
                value={localStyle.stroke}
                onChange={(e) => handleStyleChange({ stroke: e.target.value })}
                className="flex-1 px-3 py-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="#000000"
              />
            </div>
          </div>

          {/* Stroke Width */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Stroke Width: {localStyle.strokeWidth}px
            </label>
            <input
              type="range"
              min="0"
              max="20"
              step="0.5"
              value={localStyle.strokeWidth}
              onChange={(e) => handleStyleChange({ strokeWidth: parseFloat(e.target.value) })}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
            />
          </div>

          {/* Opacity */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Opacity: {Math.round(localStyle.opacity * 100)}%
            </label>
            <input
              type="range"
              min="0"
              max="1"
              step="0.01"
              value={localStyle.opacity}
              onChange={(e) => handleStyleChange({ opacity: parseFloat(e.target.value) })}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
            />
          </div>
        </div>

        {/* Shadow Properties */}
        <div className="space-y-4">
          <h4 className="text-sm font-medium text-gray-900 border-b border-gray-200 pb-2">
            Shadow Effects
          </h4>

          {/* Enable Shadow */}
          <div className="flex items-center">
            <input
              type="checkbox"
              id="enable-shadow"
              checked={!!localStyle.shadow}
              onChange={(e) => {
                if (e.target.checked) {
                  const newShadow = {
                    color: '#000000',
                    blur: 4,
                    offsetX: 2,
                    offsetY: 2
                  };
                  handleStyleChange({ shadow: newShadow });
                } else {
                  handleStyleChange({ shadow: undefined });
                }
              }}
              className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
            />
            <label htmlFor="enable-shadow" className="ml-2 block text-sm text-gray-700">
              Enable Shadow
            </label>
          </div>

          {localStyle.shadow && (
            <>
              {/* Shadow Color */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Shadow Color
                </label>
                <div className="flex items-center gap-3">
                  <input
                    type="color"
                    value={localStyle.shadow.color}
                    onChange={(e) => handleShadowChange({ color: e.target.value })}
                    className="w-10 h-8 border border-gray-300 rounded cursor-pointer"
                  />
                  <input
                    type="text"
                    value={localStyle.shadow.color}
                    onChange={(e) => handleShadowChange({ color: e.target.value })}
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="#000000"
                  />
                </div>
              </div>

              {/* Shadow Blur */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Shadow Blur: {localStyle.shadow.blur}px
                </label>
                <input
                  type="range"
                  min="0"
                  max="50"
                  step="1"
                  value={localStyle.shadow.blur}
                  onChange={(e) => handleShadowChange({ blur: parseInt(e.target.value) })}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                />
              </div>

              {/* Shadow Offset X */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Shadow Offset X: {localStyle.shadow.offsetX}px
                </label>
                <input
                  type="range"
                  min="-20"
                  max="20"
                  step="1"
                  value={localStyle.shadow.offsetX}
                  onChange={(e) => handleShadowChange({ offsetX: parseInt(e.target.value) })}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                />
              </div>

              {/* Shadow Offset Y */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Shadow Offset Y: {localStyle.shadow.offsetY}px
                </label>
                <input
                  type="range"
                  min="-20"
                  max="20"
                  step="1"
                  value={localStyle.shadow.offsetY}
                  onChange={(e) => handleShadowChange({ offsetY: parseInt(e.target.value) })}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                />
              </div>
            </>
          )}
        </div>

        {/* Frame Information */}
        <div className="space-y-4">
          <h4 className="text-sm font-medium text-gray-900 border-b border-gray-200 pb-2">
            Frame Information
          </h4>

          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600">Category:</span>
              <span className="font-medium capitalize">{frameDefinition.category}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Type:</span>
              <span className="font-medium">{frameDefinition.name}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Default Fill:</span>
              <span className="font-medium">{frameDefinition.defaultFill || 'None'}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Default Stroke:</span>
              <span className="font-medium">{frameDefinition.defaultStroke || 'None'}</span>
            </div>
            {frameDefinition.description && (
              <div className="mt-3">
                <span className="text-gray-600">Description:</span>
                <p className="text-sm text-gray-700 mt-1">{frameDefinition.description}</p>
              </div>
            )}
          </div>
        </div>

        {/* Presets */}
        <div className="space-y-4">
          <h4 className="text-sm font-medium text-gray-900 border-b border-gray-200 pb-2">
            Quick Presets
          </h4>

          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => handleStyleChange({
                fill: '#ffffff',
                stroke: '#000000',
                strokeWidth: 2,
                opacity: 1,
                shadow: undefined
              })}
              className="px-3 py-2 text-xs bg-gray-100 text-gray-700 rounded hover:bg-gray-200 transition-colors"
            >
              Classic
            </button>
            <button
              onClick={() => handleStyleChange({
                fill: '#f8fafc',
                stroke: '#64748b',
                strokeWidth: 1,
                opacity: 0.8,
                shadow: { color: '#64748b', blur: 3, offsetX: 1, offsetY: 1 }
              })}
              className="px-3 py-2 text-xs bg-gray-100 text-gray-700 rounded hover:bg-gray-200 transition-colors"
            >
              Subtle
            </button>
            <button
              onClick={() => handleStyleChange({
                fill: '#fef2f2',
                stroke: '#ef4444',
                strokeWidth: 3,
                opacity: 1,
                shadow: { color: '#ef4444', blur: 5, offsetX: 2, offsetY: 2 }
              })}
              className="px-3 py-2 text-xs bg-gray-100 text-gray-700 rounded hover:bg-gray-200 transition-colors"
            >
              Bold Red
            </button>
            <button
              onClick={() => handleStyleChange({
                fill: '#f0f9ff',
                stroke: '#0ea5e9',
                strokeWidth: 2,
                opacity: 1,
                shadow: { color: '#0ea5e9', blur: 4, offsetX: 0, offsetY: 2 }
              })}
              className="px-3 py-2 text-xs bg-gray-100 text-gray-700 rounded hover:bg-gray-200 transition-colors"
            >
              Blue Glow
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}