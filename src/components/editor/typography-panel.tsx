"use client";

import { useState, useEffect } from "react";
import { Layer } from "@/types/editor";
import {
  Type,
  Bold,
  Italic,
  Underline,
  AlignLeft,
  AlignCenter,
  AlignRight,
  AlignJustify,
  ChevronDown,
  Palette,
  Settings
} from "lucide-react";

interface TypographyPanelProps {
  selectedObject: Layer | null;
  onObjectUpdate: (object: Layer) => void;
}

export function TypographyPanel({ selectedObject, onObjectUpdate }: TypographyPanelProps) {
  const [fontPreview, setFontPreview] = useState('AaBbCc');
  const [showFontDropdown, setShowFontDropdown] = useState(false);
  const [showAdvanced, setShowAdvanced] = useState(false);

  // Available fonts
  const fonts = [
    'Arial', 'Helvetica', 'Times New Roman', 'Georgia', 'Verdana', 'Courier New',
    'Impact', 'Comic Sans MS', 'Trebuchet MS', 'Palatino', 'Garamond', 'Bookman',
    'Avant Garde', 'Arial Black', 'Helvetica Neue', 'Tahoma', 'Geneva', 'Futura',
    'Optima', 'Baskerville', 'Didot', 'Bodoni', 'Copperplate', 'Papyrus', 'Brush Script MT'
  ];

  const fontWeights = [
    { label: 'Thin', value: '100' },
    { label: 'Light', value: '300' },
    { label: 'Regular', value: '400' },
    { label: 'Medium', value: '500' },
    { label: 'Semi Bold', value: '600' },
    { label: 'Bold', value: '700' },
    { label: 'Extra Bold', value: '800' },
    { label: 'Black', value: '900' }
  ];

  const handlePropertyChange = (property: string, value: any) => {
    if (selectedObject) {
      onObjectUpdate({
        ...selectedObject,
        [property]: value
      });
    }
  };

  const handleFontChange = (fontFamily: string) => {
    handlePropertyChange('fontFamily', fontFamily);
    setShowFontDropdown(false);
  };

  const handleTextAlign = (alignment: 'left' | 'center' | 'right' | 'justify') => {
    handlePropertyChange('textAlign', alignment);
  };

  const handleTextTransform = (transform: 'none' | 'uppercase' | 'lowercase' | 'capitalize') => {
    handlePropertyChange('textTransform', transform);
  };

  const handleTextDecoration = (decoration: 'none' | 'underline' | 'overline' | 'line-through') => {
    handlePropertyChange('textDecoration', decoration);
  };

  if (!selectedObject || selectedObject.type !== 'text') {
    return (
      <div className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
          <Type className="w-5 h-5" />
          Typography
        </h3>
        <div className="text-center text-gray-500 py-8">
          <Type className="w-12 h-12 mx-auto mb-4 opacity-50" />
          <p>Select a text object to edit typography</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
          <Type className="w-5 h-5" />
          Typography
        </h3>
        <button
          onClick={() => setShowAdvanced(!showAdvanced)}
          className={`p-2 rounded-lg transition-colors ${showAdvanced ? 'bg-blue-100 text-blue-600' : 'hover:bg-gray-100 text-gray-600'}`}
          title="Toggle Advanced Options"
        >
          <Settings className="w-4 h-4" />
        </button>
      </div>

      {/* Font Family */}
      <div className="space-y-2">
        <label className="block text-sm font-medium text-gray-700">Font Family</label>
        <div className="relative">
          <button
            onClick={() => setShowFontDropdown(!showFontDropdown)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md text-left bg-white flex items-center justify-between hover:border-gray-400 transition-colors"
          >
            <span className="truncate" style={{ fontFamily: selectedObject.fontFamily || 'Arial' }}>
              {selectedObject.fontFamily || 'Arial'}
            </span>
            <ChevronDown className="w-4 h-4 text-gray-500" />
          </button>

          {showFontDropdown && (
            <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-300 rounded-md shadow-lg z-50 max-h-60 overflow-y-auto">
              {fonts.map((font) => (
                <button
                  key={font}
                  onClick={() => handleFontChange(font)}
                  className="w-full px-3 py-2 text-left hover:bg-gray-100 transition-colors"
                  style={{ fontFamily: font }}
                >
                  {font}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Font Size */}
      <div className="space-y-2">
        <label className="block text-sm font-medium text-gray-700">Font Size</label>
        <div className="flex items-center gap-2">
          <input
            type="range"
            min="8"
            max="120"
            value={selectedObject.fontSize || 16}
            onChange={(e) => handlePropertyChange('fontSize', parseInt(e.target.value))}
            className="flex-1"
          />
          <input
            type="number"
            min="8"
            max="120"
            value={selectedObject.fontSize || 16}
            onChange={(e) => handlePropertyChange('fontSize', parseInt(e.target.value))}
            className="w-20 px-2 py-1 border border-gray-300 rounded text-sm"
          />
          <span className="text-sm text-gray-500">px</span>
        </div>
      </div>

      {/* Font Weight */}
      <div className="space-y-2">
        <label className="block text-sm font-medium text-gray-700">Font Weight</label>
        <div className="grid grid-cols-4 gap-2">
          {fontWeights.map((weight) => (
            <button
              key={weight.value}
              onClick={() => handlePropertyChange('fontWeight', weight.value)}
              className={`px-3 py-2 text-xs rounded border transition-colors ${
                selectedObject.fontWeight === weight.value
                  ? 'bg-blue-100 border-blue-300 text-blue-700'
                  : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50'
              }`}
              style={{ fontWeight: weight.value }}
            >
              {weight.label}
            </button>
          ))}
        </div>
      </div>

      {/* Text Color */}
      <div className="space-y-2">
        <label className="block text-sm font-medium text-gray-700">Text Color</label>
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
            placeholder="#000000"
          />
        </div>
      </div>

      {/* Text Alignment */}
      <div className="space-y-2">
        <label className="block text-sm font-medium text-gray-700">Text Alignment</label>
        <div className="flex gap-2">
          <button
            onClick={() => handleTextAlign('left')}
            className={`p-2 rounded border transition-colors ${
              selectedObject.textAlign === 'left'
                ? 'bg-blue-100 border-blue-300 text-blue-600'
                : 'bg-white border-gray-300 text-gray-600 hover:bg-gray-50'
            }`}
            title="Align Left"
          >
            <AlignLeft className="w-4 h-4" />
          </button>
          <button
            onClick={() => handleTextAlign('center')}
            className={`p-2 rounded border transition-colors ${
              selectedObject.textAlign === 'center'
                ? 'bg-blue-100 border-blue-300 text-blue-600'
                : 'bg-white border-gray-300 text-gray-600 hover:bg-gray-50'
            }`}
            title="Align Center"
          >
            <AlignCenter className="w-4 h-4" />
          </button>
          <button
            onClick={() => handleTextAlign('right')}
            className={`p-2 rounded border transition-colors ${
              selectedObject.textAlign === 'right'
                ? 'bg-blue-100 border-blue-300 text-blue-600'
                : 'bg-white border-gray-300 text-gray-600 hover:bg-gray-50'
            }`}
            title="Align Right"
          >
            <AlignRight className="w-4 h-4" />
          </button>
          <button
            onClick={() => handleTextAlign('justify')}
            className={`p-2 rounded border transition-colors ${
              selectedObject.textAlign === 'justify'
                ? 'bg-blue-100 border-blue-300 text-blue-600'
                : 'bg-white border-gray-300 text-gray-600 hover:bg-gray-50'
            }`}
            title="Justify"
          >
            <AlignJustify className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Text Transform */}
      <div className="space-y-2">
        <label className="block text-sm font-medium text-gray-700">Text Transform</label>
        <div className="flex gap-2">
          {[
            { label: 'None', value: 'none' },
            { label: 'UPPERCASE', value: 'uppercase' },
            { label: 'lowercase', value: 'lowercase' },
            { label: 'Capitalize', value: 'capitalize' }
          ].map((transform) => (
            <button
              key={transform.value}
              onClick={() => handleTextTransform(transform.value as any)}
              className={`px-3 py-1 text-xs rounded border transition-colors ${
                selectedObject.textTransform === transform.value
                  ? 'bg-blue-100 border-blue-300 text-blue-700'
                  : 'bg-white border-gray-300 text-gray-600 hover:bg-gray-50'
              }`}
            >
              {transform.label}
            </button>
          ))}
        </div>
      </div>

      {/* Text Decoration */}
      <div className="space-y-2">
        <label className="block text-sm font-medium text-gray-700">Text Decoration</label>
        <div className="flex gap-2">
          {[
            { label: 'None', value: 'none', icon: null },
            { label: 'Underline', value: 'underline', icon: Underline },
            { label: 'Overline', value: 'overline', icon: null },
            { label: 'Line Through', value: 'line-through', icon: null }
          ].map((decoration) => (
            <button
              key={decoration.value}
              onClick={() => handleTextDecoration(decoration.value as any)}
              className={`px-3 py-1 text-xs rounded border transition-colors flex items-center gap-1 ${
                selectedObject.textDecoration === decoration.value
                  ? 'bg-blue-100 border-blue-300 text-blue-700'
                  : 'bg-white border-gray-300 text-gray-600 hover:bg-gray-50'
              }`}
            >
              {decoration.icon && <decoration.icon className="w-3 h-3" />}
              {decoration.label}
            </button>
          ))}
        </div>
      </div>

      {/* Advanced Typography Options */}
      {showAdvanced && (
        <div className="space-y-4 pt-4 border-t border-gray-200">
          <h4 className="text-sm font-medium text-gray-700">Advanced Typography</h4>

          {/* Line Height */}
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">Line Height</label>
            <div className="flex items-center gap-2">
              <input
                type="range"
                min="0.8"
                max="3"
                step="0.1"
                value={selectedObject.lineHeight || 1.2}
                onChange={(e) => handlePropertyChange('lineHeight', parseFloat(e.target.value))}
                className="flex-1"
              />
              <input
                type="number"
                min="0.8"
                max="3"
                step="0.1"
                value={selectedObject.lineHeight || 1.2}
                onChange={(e) => handlePropertyChange('lineHeight', parseFloat(e.target.value))}
                className="w-20 px-2 py-1 border border-gray-300 rounded text-sm"
              />
            </div>
          </div>

          {/* Letter Spacing */}
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">Letter Spacing</label>
            <div className="flex items-center gap-2">
              <input
                type="range"
                min="-5"
                max="10"
                value={selectedObject.letterSpacing || 0}
                onChange={(e) => handlePropertyChange('letterSpacing', parseInt(e.target.value))}
                className="flex-1"
              />
              <input
                type="number"
                min="-5"
                max="10"
                value={selectedObject.letterSpacing || 0}
                onChange={(e) => handlePropertyChange('letterSpacing', parseInt(e.target.value))}
                className="w-20 px-2 py-1 border border-gray-300 rounded text-sm"
              />
              <span className="text-sm text-gray-500">px</span>
            </div>
          </div>

          {/* Vertical Alignment */}
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">Vertical Alignment</label>
            <div className="flex gap-2">
              {[
                { label: 'Top', value: 'top' },
                { label: 'Middle', value: 'middle' },
                { label: 'Bottom', value: 'bottom' }
              ].map((align) => (
                <button
                  key={align.value}
                  onClick={() => handlePropertyChange('verticalAlign', align.value)}
                  className={`px-3 py-1 text-xs rounded border transition-colors ${
                    selectedObject.verticalAlign === align.value
                      ? 'bg-blue-100 border-blue-300 text-blue-700'
                      : 'bg-white border-gray-300 text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  {align.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Font Preview */}
      <div className="space-y-2">
        <label className="block text-sm font-medium text-gray-700">Preview</label>
        <div
          className="p-4 border border-gray-200 rounded-lg bg-gray-50 text-center"
          style={{
            fontFamily: selectedObject.fontFamily || 'Arial',
            fontSize: `${Math.min(selectedObject.fontSize || 16, 24)}px`,
            fontWeight: selectedObject.fontWeight || '400',
            color: selectedObject.color || '#000000',
            lineHeight: selectedObject.lineHeight || 1.2,
            letterSpacing: `${selectedObject.letterSpacing || 0}px`,
            textAlign: selectedObject.textAlign || 'left',
            textTransform: selectedObject.textTransform || 'none',
            textDecoration: selectedObject.textDecoration || 'none'
          }}
        >
          {selectedObject.content || 'Sample Text'}
        </div>
      </div>
    </div>
  );
}