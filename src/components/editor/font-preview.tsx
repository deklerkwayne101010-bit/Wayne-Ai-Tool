"use client";

import { useState, useEffect } from "react";
import { Layer } from "@/types/editor";
import {
  Type,
  Download,
  Upload,
  RefreshCw,
  Eye,
  EyeOff,
  Settings,
  Palette
} from "lucide-react";

interface FontPreviewProps {
  selectedObject: Layer | null;
  onObjectUpdate: (object: Layer) => void;
  sampleText?: string;
}

export function FontPreview({ selectedObject, onObjectUpdate, sampleText = "The quick brown fox jumps over the lazy dog" }: FontPreviewProps) {
  const [previewText, setPreviewText] = useState(sampleText);
  const [showPreview, setShowPreview] = useState(true);
  const [fontSize, setFontSize] = useState(24);
  const [showMetrics, setShowMetrics] = useState(false);
  const [customText, setCustomText] = useState(sampleText);

  const handlePropertyChange = (property: string, value: any) => {
    if (selectedObject) {
      onObjectUpdate({
        ...selectedObject,
        [property]: value
      });
    }
  };

  const resetToDefaults = () => {
    if (selectedObject) {
      onObjectUpdate({
        ...selectedObject,
        fontSize: 16,
        fontFamily: 'Arial',
        fontWeight: '400',
        color: '#000000',
        lineHeight: 1.2,
        letterSpacing: 0,
        textAlign: 'left',
        textTransform: 'none'
      });
    }
    setPreviewText(sampleText);
    setFontSize(24);
  };

  const loadCustomFont = async (fontUrl: string, fontName: string) => {
    try {
      const font = new FontFace(fontName, `url(${fontUrl})`);
      await font.load();
      document.fonts.add(font);
      handlePropertyChange('fontFamily', fontName);
    } catch (error) {
      console.error('Failed to load custom font:', error);
    }
  };

  const exportPreview = () => {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size
    canvas.width = 600;
    canvas.height = 300;

    // Set background
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Set text properties
    const currentFontSize = selectedObject?.fontSize || 16;
    const currentFontFamily = selectedObject?.fontFamily || 'Arial';
    const currentFontWeight = selectedObject?.fontWeight || '400';
    const currentColor = selectedObject?.color || '#000000';
    const currentLineHeight = selectedObject?.lineHeight || 1.2;
    const currentLetterSpacing = selectedObject?.letterSpacing || 0;

    ctx.font = `${currentFontWeight} ${currentFontSize}px "${currentFontFamily}", Arial`;
    ctx.fillStyle = currentColor;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    // Add letter spacing if supported
    if (currentLetterSpacing && 'letterSpacing' in ctx) {
      (ctx as any).letterSpacing = `${currentLetterSpacing}px`;
    }

    // Draw text
    const lines = previewText.split('\n');
    const lineHeight = currentFontSize * currentLineHeight;

    lines.forEach((line, index) => {
      const y = canvas.height / 2 - (lines.length - 1) * lineHeight / 2 + index * lineHeight;
      ctx.fillText(line, canvas.width / 2, y);
    });

    // Download canvas as image
    const link = document.createElement('a');
    link.download = 'font-preview.png';
    link.href = canvas.toDataURL();
    link.click();
  };

  const fontMetrics = [
    { label: 'Font Family', value: selectedObject?.fontFamily || 'Arial' },
    { label: 'Font Size', value: `${selectedObject?.fontSize || 16}px` },
    { label: 'Font Weight', value: selectedObject?.fontWeight || '400' },
    { label: 'Line Height', value: selectedObject?.lineHeight || 1.2 },
    { label: 'Letter Spacing', value: `${selectedObject?.letterSpacing || 0}px` },
    { label: 'Text Color', value: selectedObject?.color || '#000000' },
    { label: 'Text Align', value: selectedObject?.textAlign || 'left' },
    { label: 'Text Transform', value: selectedObject?.textTransform || 'none' }
  ];

  if (!selectedObject || selectedObject.type !== 'text') {
    return (
      <div className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
          <Type className="w-5 h-5" />
          Font Preview
        </h3>
        <div className="text-center text-gray-500 py-8">
          <Type className="w-12 h-12 mx-auto mb-4 opacity-50" />
          <p>Select a text object to preview fonts</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
          <Type className="w-5 h-5" />
          Font Preview
        </h3>
        <div className="flex gap-2">
          <button
            onClick={() => setShowPreview(!showPreview)}
            className={`p-2 rounded-lg transition-colors ${showPreview ? 'bg-blue-100 text-blue-600' : 'hover:bg-gray-100 text-gray-600'}`}
            title="Toggle Preview"
          >
            {showPreview ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
          </button>
          <button
            onClick={resetToDefaults}
            className="px-3 py-1 bg-gray-100 text-gray-600 rounded text-sm hover:bg-gray-200 transition-colors flex items-center gap-1"
            title="Reset to defaults"
          >
            <RefreshCw className="w-3 h-3" />
            Reset
          </button>
          <button
            onClick={exportPreview}
            className="px-3 py-1 bg-green-100 text-green-600 rounded text-sm hover:bg-green-200 transition-colors flex items-center gap-1"
            title="Export preview"
          >
            <Download className="w-3 h-3" />
            Export
          </button>
        </div>
      </div>

      {/* Text Input */}
      <div className="space-y-2">
        <label className="block text-sm font-medium text-gray-700">Preview Text</label>
        <textarea
          value={previewText}
          onChange={(e) => setPreviewText(e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm resize-none"
          rows={3}
          placeholder="Enter text to preview..."
        />
        <div className="flex gap-2">
          <button
            onClick={() => setPreviewText(sampleText)}
            className="px-3 py-1 bg-gray-100 text-gray-600 rounded text-xs hover:bg-gray-200 transition-colors"
          >
            Sample Text
          </button>
          <button
            onClick={() => setPreviewText(customText)}
            className="px-3 py-1 bg-blue-100 text-blue-600 rounded text-xs hover:bg-blue-200 transition-colors"
          >
            Use Custom
          </button>
        </div>
      </div>

      {/* Font Size Control */}
      <div className="space-y-2">
        <label className="block text-sm font-medium text-gray-700">Preview Size</label>
        <div className="flex items-center gap-2">
          <input
            type="range"
            min="12"
            max="72"
            value={fontSize}
            onChange={(e) => setFontSize(parseInt(e.target.value))}
            className="flex-1"
          />
          <input
            type="number"
            min="12"
            max="72"
            value={fontSize}
            onChange={(e) => setFontSize(parseInt(e.target.value))}
            className="w-20 px-2 py-1 border border-gray-300 rounded text-sm"
          />
          <span className="text-sm text-gray-500">px</span>
        </div>
      </div>

      {/* Custom Font Upload */}
      <div className="space-y-2">
        <label className="block text-sm font-medium text-gray-700">Custom Font</label>
        <div className="flex gap-2">
          <input
            type="file"
            accept=".ttf,.otf,.woff,.woff2"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) {
                const url = URL.createObjectURL(file);
                const fontName = file.name.split('.')[0];
                loadCustomFont(url, fontName);
              }
            }}
            className="flex-1 px-3 py-2 border border-gray-300 rounded-md text-sm"
          />
          <button
            onClick={() => {
              const input = document.querySelector('input[type="file"]') as HTMLInputElement;
              input?.click();
            }}
            className="px-3 py-2 bg-blue-100 text-blue-600 rounded text-sm hover:bg-blue-200 transition-colors flex items-center gap-1"
          >
            <Upload className="w-3 h-3" />
            Upload
          </button>
        </div>
        <div className="text-xs text-gray-500">Upload TTF, OTF, WOFF, or WOFF2 font files</div>
      </div>

      {/* Font Metrics Toggle */}
      <div className="flex items-center justify-between">
        <label className="text-sm font-medium text-gray-700">Show Font Metrics</label>
        <button
          onClick={() => setShowMetrics(!showMetrics)}
          className={`w-8 h-4 rounded-full transition-colors ${showMetrics ? 'bg-blue-500' : 'bg-gray-300'}`}
        >
          <div className={`w-3 h-3 bg-white rounded-full transition-transform ${showMetrics ? 'translate-x-4' : 'translate-x-0.5'}`} />
        </button>
      </div>

      {/* Font Metrics Panel */}
      {showMetrics && (
        <div className="p-4 bg-gray-50 border border-gray-200 rounded-lg">
          <h4 className="text-sm font-medium text-gray-700 mb-3 flex items-center gap-2">
            <Settings className="w-4 h-4" />
            Font Metrics
          </h4>
          <div className="grid grid-cols-2 gap-3 text-sm">
            {fontMetrics.map((metric, index) => (
              <div key={index} className="flex justify-between">
                <span className="text-gray-600">{metric.label}:</span>
                <span className="font-medium text-gray-900">{metric.value}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Live Preview */}
      {showPreview && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-medium text-gray-700">Live Preview</h4>
            <button
              onClick={() => setShowMetrics(!showMetrics)}
              className="text-xs text-blue-600 hover:text-blue-700"
            >
              {showMetrics ? 'Hide' : 'Show'} Metrics
            </button>
          </div>

          {/* Preview Container */}
          <div className="relative border-2 border-dashed border-gray-300 rounded-lg p-6 bg-white">
            {/* Baseline indicator */}
            <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-red-200 opacity-50" />

            {/* Text preview */}
            <div
              className="text-center leading-relaxed"
              style={{
                fontFamily: selectedObject.fontFamily || 'Arial',
                fontSize: `${fontSize}px`,
                fontWeight: selectedObject.fontWeight || '400',
                color: selectedObject.color || '#000000',
                lineHeight: selectedObject.lineHeight || 1.2,
                letterSpacing: `${selectedObject.letterSpacing || 0}px`,
                textAlign: selectedObject.textAlign || 'left',
                textTransform: selectedObject.textTransform || 'none',
                textShadow: selectedObject.textShadow?.map(shadow =>
                  `${shadow.offsetX}px ${shadow.offsetY}px ${shadow.blur}px ${shadow.color}`
                ).join(', '),
                filter: selectedObject.glow ? `drop-shadow(0 0 ${selectedObject.glow.blur}px ${selectedObject.glow.color})` : undefined,
                WebkitTextStroke: selectedObject.outline ? `${selectedObject.outline.width}px ${selectedObject.outline.color}` : undefined,
                background: selectedObject.gradient ? `linear-gradient(${(selectedObject.gradient.angle || 0) + 90}deg, ${selectedObject.gradient.stops.map(stop => `${stop.color} ${stop.position}%`).join(', ')})` : undefined,
                WebkitBackgroundClip: selectedObject.gradient ? 'text' : undefined,
                WebkitTextFillColor: selectedObject.gradient ? 'transparent' : undefined
              }}
            >
              {previewText || 'Enter text to preview...'}
            </div>

            {/* Character grid overlay */}
            {showMetrics && (
              <div className="absolute inset-0 pointer-events-none">
                <svg className="w-full h-full" style={{ fontSize: `${fontSize}px`, fontFamily: selectedObject.fontFamily || 'Arial' }}>
                  {previewText.split('').map((char, index) => {
                    const x = 50 + (index * fontSize * 0.6);
                    const y = 100;
                    return (
                      <g key={index}>
                        <rect
                          x={x - fontSize * 0.3}
                          y={y - fontSize}
                          width={fontSize * 0.6}
                          height={fontSize}
                          fill="none"
                          stroke="rgba(59, 130, 246, 0.3)"
                          strokeWidth="1"
                        />
                        <text
                          x={x}
                          y={y}
                          fill="rgba(59, 130, 246, 0.5)"
                          fontSize="8"
                          textAnchor="middle"
                        >
                          {index}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>
            )}
          </div>

          {/* Preview controls */}
          <div className="flex gap-2 justify-center">
            <button
              onClick={() => setPreviewText('The quick brown fox jumps over the lazy dog')}
              className="px-3 py-1 bg-gray-100 text-gray-600 rounded text-xs hover:bg-gray-200 transition-colors"
            >
              Pangram
            </button>
            <button
              onClick={() => setPreviewText('ABCDEFGHIJKLMNOPQRSTUVWXYZ')}
              className="px-3 py-1 bg-gray-100 text-gray-600 rounded text-xs hover:bg-gray-200 transition-colors"
            >
              Uppercase
            </button>
            <button
              onClick={() => setPreviewText('abcdefghijklmnopqrstuvwxyz')}
              className="px-3 py-1 bg-gray-100 text-gray-600 rounded text-xs hover:bg-gray-200 transition-colors"
            >
              Lowercase
            </button>
            <button
              onClick={() => setPreviewText('0123456789')}
              className="px-3 py-1 bg-gray-100 text-gray-600 rounded text-xs hover:bg-gray-200 transition-colors"
            >
              Numbers
            </button>
            <button
              onClick={() => setPreviewText('!@#$%^&*()_+-=[]{}|;:,.<>?')}
              className="px-3 py-1 bg-gray-100 text-gray-600 rounded text-xs hover:bg-gray-200 transition-colors"
            >
              Symbols
            </button>
          </div>
        </div>
      )}

      {/* Font Information */}
      <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
        <h4 className="text-sm font-medium text-blue-900 mb-2 flex items-center gap-2">
          <Palette className="w-4 h-4" />
          Font Information
        </h4>
        <div className="text-sm text-blue-800 space-y-1">
          <p><strong>Current Font:</strong> {selectedObject.fontFamily || 'Arial'}</p>
          <p><strong>Size:</strong> {selectedObject.fontSize || 16}px</p>
          <p><strong>Weight:</strong> {selectedObject.fontWeight || '400'}</p>
          <p><strong>Preview Size:</strong> {fontSize}px</p>
          <p><strong>Characters:</strong> {previewText.length}</p>
          <p><strong>Lines:</strong> {previewText.split('\n').length}</p>
        </div>
      </div>
    </div>
  );
}