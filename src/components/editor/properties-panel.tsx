"use client";

import { useState } from "react";
import {
  Type,
  Palette,
  Move,
  RotateCw,
  Eye,
  EyeOff
} from "lucide-react";
import { PropertiesPanelProps, Layer } from "@/types/editor";

export function PropertiesPanel({ selectedObject, onObjectUpdate }: PropertiesPanelProps) {
  const [fontSize, setFontSize] = useState(16);
  const [fontFamily, setFontFamily] = useState('Arial');
  const [textColor, setTextColor] = useState('#000000');
  const [backgroundColor, setBackgroundColor] = useState('#ffffff');
  const [opacity, setOpacity] = useState(100);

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

  return (
    <div className="p-6 space-y-6">
      <h3 className="text-lg font-semibold text-gray-900">Properties</h3>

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

      {/* Text Properties */}
      {selectedObject.type === 'text' && (
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Text Content
            </label>
            <textarea
              value={selectedObject.content || ''}
              onChange={(e) => handlePropertyChange('content', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
              rows={3}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Font Family
            </label>
            <select
              value={selectedObject.fontFamily || 'Arial'}
              onChange={(e) => handlePropertyChange('fontFamily', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
            >
              <option value="Arial">Arial</option>
              <option value="Helvetica">Helvetica</option>
              <option value="Times New Roman">Times New Roman</option>
              <option value="Georgia">Georgia</option>
              <option value="Verdana">Verdana</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Font Size
            </label>
            <input
              type="number"
              value={selectedObject.fontSize || 16}
              onChange={(e) => handlePropertyChange('fontSize', parseInt(e.target.value))}
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
              min="8"
              max="72"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Text Color
            </label>
            <div className="flex items-center gap-2">
              <input
                type="color"
                value={selectedObject.color || '#000000'}
                onChange={(e) => handlePropertyChange('color', e.target.value)}
                className="w-10 h-10 border border-gray-300 rounded cursor-pointer"
              />
              <input
                type="text"
                value={selectedObject.color || '#000000'}
                onChange={(e) => handlePropertyChange('color', e.target.value)}
                className="flex-1 px-3 py-2 border border-gray-300 rounded-md text-sm"
              />
            </div>
          </div>
        </div>
      )}

      {/* Shape Properties */}
      {(selectedObject.type === 'shape') && (
        <div className="space-y-4">
          {/* Image Fill Properties */}
          {selectedObject.imageFill && (
            <div className="space-y-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <h4 className="text-sm font-medium text-blue-900">Image Fill</h4>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Aspect Ratio
                </label>
                <select
                  value={selectedObject.imageFill.aspectRatio}
                  onChange={(e) => handlePropertyChange('imageFill', {
                    ...selectedObject.imageFill,
                    aspectRatio: e.target.value as 'fit' | 'fill' | 'stretch' | 'original'
                  })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
                >
                  <option value="fit">Fit (maintain aspect ratio)</option>
                  <option value="fill">Fill (cover entire shape)</option>
                  <option value="stretch">Stretch (ignore aspect ratio)</option>
                  <option value="original">Original (no scaling)</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-gray-500 mb-1">Position X</label>
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.01"
                    value={selectedObject.imageFill!.position.x}
                    onChange={(e) => handlePropertyChange('imageFill', {
                      ...selectedObject.imageFill!,
                      position: {
                        ...selectedObject.imageFill!.position,
                        x: parseFloat(e.target.value)
                      }
                    })}
                    className="w-full"
                  />
                  <div className="text-xs text-gray-500 mt-1">
                    {(selectedObject.imageFill!.position.x * 100).toFixed(0)}%
                  </div>
                </div>
                <div>
                  <label className="block text-xs text-gray-500 mb-1">Position Y</label>
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.01"
                    value={selectedObject.imageFill!.position.y}
                    onChange={(e) => handlePropertyChange('imageFill', {
                      ...selectedObject.imageFill!,
                      position: {
                        ...selectedObject.imageFill!.position,
                        y: parseFloat(e.target.value)
                      }
                    })}
                    className="w-full"
                  />
                  <div className="text-xs text-gray-500 mt-1">
                    {(selectedObject.imageFill!.position.y * 100).toFixed(0)}%
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-gray-500 mb-1">Offset X</label>
                  <input
                    type="number"
                    value={selectedObject.imageFill!.offset.x}
                    onChange={(e) => handlePropertyChange('imageFill', {
                      ...selectedObject.imageFill!,
                      offset: {
                        ...selectedObject.imageFill!.offset,
                        x: parseInt(e.target.value)
                      }
                    })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs text-gray-500 mb-1">Offset Y</label>
                  <input
                    type="number"
                    value={selectedObject.imageFill!.offset.y}
                    onChange={(e) => handlePropertyChange('imageFill', {
                      ...selectedObject.imageFill!,
                      offset: {
                        ...selectedObject.imageFill!.offset,
                        y: parseInt(e.target.value)
                      }
                    })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs text-gray-500 mb-1">Scale</label>
                <input
                  type="range"
                  min="0.1"
                  max="3"
                  step="0.1"
                  value={selectedObject.imageFill!.scale}
                  onChange={(e) => handlePropertyChange('imageFill', {
                    ...selectedObject.imageFill!,
                    scale: parseFloat(e.target.value)
                  })}
                  className="w-full"
                />
                <div className="text-xs text-gray-500 mt-1">
                  {(selectedObject.imageFill!.scale * 100).toFixed(0)}%
                </div>
              </div>

              <button
                onClick={() => handlePropertyChange('imageFill', undefined)}
                className="w-full px-3 py-2 bg-red-100 text-red-700 rounded-md text-sm hover:bg-red-200 transition-colors"
              >
                Remove Image Fill
              </button>
            </div>
          )}

          {/* Regular Fill Properties (only show if no image fill) */}
          {!selectedObject.imageFill && (
            <>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Fill Color
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="color"
                    value={selectedObject.fill || '#e5e7eb'}
                    onChange={(e) => handlePropertyChange('fill', e.target.value)}
                    className="w-10 h-10 border border-gray-300 rounded cursor-pointer"
                  />
                  <input
                    type="text"
                    value={selectedObject.fill || '#e5e7eb'}
                    onChange={(e) => handlePropertyChange('fill', e.target.value)}
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-md text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Stroke Color
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="color"
                    value={selectedObject.stroke || '#000000'}
                    onChange={(e) => handlePropertyChange('stroke', e.target.value)}
                    className="w-10 h-10 border border-gray-300 rounded cursor-pointer"
                  />
                  <input
                    type="text"
                    value={selectedObject.stroke || '#000000'}
                    onChange={(e) => handlePropertyChange('stroke', e.target.value)}
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-md text-sm"
                  />
                </div>
              </div>

              {selectedObject.shape === 'rectangle' && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Border Radius
                  </label>
                  <input
                    type="number"
                    value={selectedObject.borderRadius || 0}
                    onChange={(e) => handlePropertyChange('borderRadius', parseInt(e.target.value))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
                    min="0"
                    max="50"
                  />
                </div>
              )}
            </>
          )}
        </div>
      )}

      {/* Icon Properties */}
      {selectedObject.type === 'icon' && (
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Icon
            </label>
            <div className="text-2xl mb-2">{selectedObject.icon}</div>
            <input
              type="text"
              value={selectedObject.icon || ''}
              onChange={(e) => handlePropertyChange('icon', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
              placeholder="Enter emoji or icon"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Icon Color
            </label>
            <div className="flex items-center gap-2">
              <input
                type="color"
                value={selectedObject.color || '#000000'}
                onChange={(e) => handlePropertyChange('color', e.target.value)}
                className="w-10 h-10 border border-gray-300 rounded cursor-pointer"
              />
              <input
                type="text"
                value={selectedObject.color || '#000000'}
                onChange={(e) => handlePropertyChange('color', e.target.value)}
                className="flex-1 px-3 py-2 border border-gray-300 rounded-md text-sm"
              />
            </div>
          </div>
        </div>
      )}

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
  );
}