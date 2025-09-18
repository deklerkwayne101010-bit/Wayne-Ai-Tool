"use client";

import { useState, useEffect } from "react";
import {
  Bold,
  Italic,
  Underline,
  AlignLeft,
  AlignCenter,
  AlignRight,
  Palette,
  Type,
  Hash,
  Sparkles
} from "lucide-react";
import { Layer, AdvancedTextFormattingProps } from "@/types/editor";

export function AdvancedTextFormatting({
  selectedObject,
  onObjectUpdate,
  propertyData
}: AdvancedTextFormattingProps) {
  const [fontSize, setFontSize] = useState(24);
  const [fontFamily, setFontFamily] = useState('Arial');
  const [fontWeight, setFontWeight] = useState('normal');
  const [fontStyle, setFontStyle] = useState('normal');
  const [textDecoration, setTextDecoration] = useState('none');
  const [textAlign, setTextAlign] = useState<'left' | 'center' | 'right'>('left');
  const [color, setColor] = useState('#000000');
  const [letterSpacing, setLetterSpacing] = useState(0);
  const [lineHeight, setLineHeight] = useState(1.2);
  const [textTransform, setTextTransform] = useState<'none' | 'uppercase' | 'lowercase' | 'capitalize'>('none');

  // Update local state when selected object changes
  useEffect(() => {
    if (selectedObject && selectedObject.type === 'text') {
      setFontSize(selectedObject.fontSize || 24);
      setFontFamily(selectedObject.fontFamily || 'Arial');
      setFontWeight(selectedObject.fontWeight || 'normal');
      setColor(selectedObject.color || '#000000');
      setTextAlign('left'); // Default alignment
      setLetterSpacing(0);
      setLineHeight(1.2);
      setTextTransform('none');
    }
  }, [selectedObject]);

  const updateTextProperty = (property: string, value: any) => {
    if (!selectedObject) return;

    const updatedObject: Layer = {
      ...selectedObject,
      [property]: value
    };

    onObjectUpdate(updatedObject);
  };

  const applyFormatting = (formatType: string, value: any) => {
    switch (formatType) {
      case 'bold':
        const newWeight = fontWeight === 'bold' ? 'normal' : 'bold';
        setFontWeight(newWeight);
        updateTextProperty('fontWeight', newWeight);
        break;
      case 'italic':
        const newStyle = fontStyle === 'italic' ? 'normal' : 'italic';
        setFontStyle(newStyle);
        updateTextProperty('fontStyle', newStyle);
        break;
      case 'underline':
        const newDecoration = textDecoration === 'underline' ? 'none' : 'underline';
        setTextDecoration(newDecoration);
        updateTextProperty('textDecoration', newDecoration);
        break;
      case 'align':
        setTextAlign(value);
        updateTextProperty('textAlign', value);
        break;
      case 'transform':
        setTextTransform(value);
        updateTextProperty('textTransform', value);
        break;
    }
  };

  const insertPropertyData = (dataType: string) => {
    if (!selectedObject || !propertyData) return;

    let insertText = '';
    switch (dataType) {
      case 'price':
        insertText = `R ${propertyData.price}`;
        break;
      case 'address':
        insertText = propertyData.address;
        break;
      case 'bedrooms':
        insertText = `${propertyData.bedrooms} Bedrooms`;
        break;
      case 'bathrooms':
        insertText = `${propertyData.bathrooms} Bathrooms`;
        break;
      case 'agent':
        insertText = propertyData.agentName;
        break;
      case 'phone':
        insertText = propertyData.agentPhone;
        break;
    }

    if (insertText) {
      const currentContent = selectedObject.content || '';
      const newContent = currentContent + (currentContent ? ' ' : '') + insertText;
      updateTextProperty('content', newContent);
    }
  };

  const fontFamilies = [
    'Arial', 'Helvetica', 'Times New Roman', 'Georgia', 'Verdana',
    'Tahoma', 'Trebuchet MS', 'Impact', 'Comic Sans MS', 'Courier New'
  ];

  const fontSizes = [8, 10, 12, 14, 16, 18, 20, 24, 28, 32, 36, 48, 60, 72];

  if (!selectedObject || selectedObject.type !== 'text') {
    return (
      <div className="p-6 text-center text-gray-500">
        <Type className="w-12 h-12 mx-auto mb-4 opacity-50" />
        <p>Select a text element to edit formatting</p>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      {/* Font Family & Size */}
      <div className="space-y-4">
        <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wide">Typography</h3>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-2">Font Family</label>
            <select
              value={fontFamily}
              onChange={(e) => {
                setFontFamily(e.target.value);
                updateTextProperty('fontFamily', e.target.value);
              }}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none text-sm"
            >
              {fontFamilies.map((font) => (
                <option key={font} value={font} style={{ fontFamily: font }}>
                  {font}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-700 mb-2">Font Size</label>
            <select
              value={fontSize}
              onChange={(e) => {
                const size = parseInt(e.target.value);
                setFontSize(size);
                updateTextProperty('fontSize', size);
              }}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none text-sm"
            >
              {fontSizes.map((size) => (
                <option key={size} value={size}>{size}px</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Text Formatting */}
      <div className="space-y-4">
        <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wide">Formatting</h3>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => applyFormatting('bold', null)}
            className={`p-2 rounded-lg border transition-colors ${
              fontWeight === 'bold'
                ? 'bg-purple-100 border-purple-300 text-purple-700'
                : 'border-gray-300 hover:bg-gray-50'
            }`}
            title="Bold"
          >
            <Bold className="w-4 h-4" />
          </button>

          <button
            onClick={() => applyFormatting('italic', null)}
            className={`p-2 rounded-lg border transition-colors ${
              fontStyle === 'italic'
                ? 'bg-purple-100 border-purple-300 text-purple-700'
                : 'border-gray-300 hover:bg-gray-50'
            }`}
            title="Italic"
          >
            <Italic className="w-4 h-4" />
          </button>

          <button
            onClick={() => applyFormatting('underline', null)}
            className={`p-2 rounded-lg border transition-colors ${
              textDecoration === 'underline'
                ? 'bg-purple-100 border-purple-300 text-purple-700'
                : 'border-gray-300 hover:bg-gray-50'
            }`}
            title="Underline"
          >
            <Underline className="w-4 h-4" />
          </button>

          <div className="w-px h-8 bg-gray-300 mx-1" />

          <button
            onClick={() => applyFormatting('align', 'left')}
            className={`p-2 rounded-lg border transition-colors ${
              textAlign === 'left'
                ? 'bg-purple-100 border-purple-300 text-purple-700'
                : 'border-gray-300 hover:bg-gray-50'
            }`}
            title="Align Left"
          >
            <AlignLeft className="w-4 h-4" />
          </button>

          <button
            onClick={() => applyFormatting('align', 'center')}
            className={`p-2 rounded-lg border transition-colors ${
              textAlign === 'center'
                ? 'bg-purple-100 border-purple-300 text-purple-700'
                : 'border-gray-300 hover:bg-gray-50'
            }`}
            title="Align Center"
          >
            <AlignCenter className="w-4 h-4" />
          </button>

          <button
            onClick={() => applyFormatting('align', 'right')}
            className={`p-2 rounded-lg border transition-colors ${
              textAlign === 'right'
                ? 'bg-purple-100 border-purple-300 text-purple-700'
                : 'border-gray-300 hover:bg-gray-50'
            }`}
            title="Align Right"
          >
            <AlignRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Text Transform */}
      <div className="space-y-4">
        <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wide">Case</h3>

        <div className="flex gap-2">
          {[
            { value: 'none', label: 'Aa' },
            { value: 'uppercase', label: 'AA' },
            { value: 'lowercase', label: 'aa' },
            { value: 'capitalize', label: 'Aa' }
          ].map((option) => (
            <button
              key={option.value}
              onClick={() => applyFormatting('transform', option.value)}
              className={`px-3 py-2 rounded-lg border text-sm transition-colors ${
                textTransform === option.value
                  ? 'bg-purple-100 border-purple-300 text-purple-700'
                  : 'border-gray-300 hover:bg-gray-50'
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      {/* Color Picker */}
      <div className="space-y-4">
        <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wide">Color</h3>

        <div className="flex items-center gap-3">
          <input
            type="color"
            value={color}
            onChange={(e) => {
              setColor(e.target.value);
              updateTextProperty('color', e.target.value);
            }}
            className="w-12 h-10 border border-gray-300 rounded cursor-pointer"
          />
          <input
            type="text"
            value={color}
            onChange={(e) => {
              setColor(e.target.value);
              updateTextProperty('color', e.target.value);
            }}
            className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none text-sm font-mono"
            placeholder="#000000"
          />
        </div>
      </div>

      {/* Spacing Controls */}
      <div className="space-y-4">
        <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wide">Spacing</h3>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-2">
              Letter Spacing: {letterSpacing}px
            </label>
            <input
              type="range"
              min="-5"
              max="10"
              value={letterSpacing}
              onChange={(e) => {
                const value = parseInt(e.target.value);
                setLetterSpacing(value);
                updateTextProperty('letterSpacing', value);
              }}
              className="w-full"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-700 mb-2">
              Line Height: {lineHeight.toFixed(1)}
            </label>
            <input
              type="range"
              min="0.8"
              max="2.0"
              step="0.1"
              value={lineHeight}
              onChange={(e) => {
                const value = parseFloat(e.target.value);
                setLineHeight(value);
                updateTextProperty('lineHeight', value);
              }}
              className="w-full"
            />
          </div>
        </div>
      </div>

      {/* Smart Insert */}
      <div className="space-y-4">
        <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wide flex items-center gap-2">
          <Sparkles className="w-4 h-4" />
          Smart Insert
        </h3>

        <div className="grid grid-cols-2 gap-2">
          {[
            { key: 'price', label: 'Price', icon: '💰' },
            { key: 'address', label: 'Address', icon: '📍' },
            { key: 'bedrooms', label: 'Bedrooms', icon: '🛏️' },
            { key: 'bathrooms', label: 'Bathrooms', icon: '🛁' },
            { key: 'agent', label: 'Agent', icon: '👤' },
            { key: 'phone', label: 'Phone', icon: '📞' }
          ].map((item) => (
            <button
              key={item.key}
              onClick={() => insertPropertyData(item.key)}
              className="p-3 border border-gray-300 rounded-lg hover:bg-purple-50 hover:border-purple-300 transition-colors text-left"
            >
              <div className="flex items-center gap-2">
                <span className="text-lg">{item.icon}</span>
                <span className="text-sm font-medium">{item.label}</span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}