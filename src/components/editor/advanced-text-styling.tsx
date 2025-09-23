"use client";

import { useState } from "react";
import { Layer } from "@/types/editor";
import {
  AlignVerticalJustifyCenter,
  Move,
  Settings2,
  RotateCcw,
  Copy,
  Plus
} from "lucide-react";

interface AdvancedTextStylingProps {
  selectedObject: Layer | null;
  onObjectUpdate: (object: Layer) => void;
}

export function AdvancedTextStyling({ selectedObject, onObjectUpdate }: AdvancedTextStylingProps) {
  const [activeTab, setActiveTab] = useState<'spacing' | 'baseline' | 'transform' | 'effects'>('spacing');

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
        lineHeight: 1.2,
        letterSpacing: 0,
        wordSpacing: 0,
        textIndent: 0,
        baselineShift: 0,
        textStretch: 100,
        textTransform: 'none',
        textOrientation: 'mixed',
        writingMode: 'horizontal-tb',
        textCombineUpright: 'none',
        textEmphasis: {
          style: 'none',
          color: 'currentColor',
          position: 'over'
        }
      });
    }
  };

  const duplicateCurrentSettings = () => {
    if (!selectedObject) return;

    // Create a new layer with current advanced text settings
    const newLayer: Layer = {
      ...selectedObject,
      id: Date.now().toString(),
      x: (selectedObject.x || 0) + 20,
      y: (selectedObject.y || 0) + 20,
      content: `${selectedObject.content} (Copy)`,
      lineHeight: selectedObject.lineHeight,
      letterSpacing: selectedObject.letterSpacing,
      wordSpacing: selectedObject.wordSpacing,
      textIndent: selectedObject.textIndent,
      baselineShift: selectedObject.baselineShift,
      textStretch: selectedObject.textStretch,
      textTransform: selectedObject.textTransform,
      textOrientation: selectedObject.textOrientation,
      writingMode: selectedObject.writingMode,
      textCombineUpright: selectedObject.textCombineUpright,
      textEmphasis: selectedObject.textEmphasis
    };

    // This would typically be handled by a parent component that manages layers
    console.log('Duplicating text with advanced settings:', newLayer);
  };

  if (!selectedObject || selectedObject.type !== 'text') {
    return (
      <div className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
          <Settings2 className="w-5 h-5" />
          Advanced Text Styling
        </h3>
        <div className="text-center text-gray-500 py-8">
          <Settings2 className="w-12 h-12 mx-auto mb-4 opacity-50" />
          <p>Select a text object to edit advanced styling</p>
        </div>
      </div>
    );
  }

  const tabs = [
    { id: 'spacing', label: 'Spacing', icon: AlignVerticalJustifyCenter },
    { id: 'baseline', label: 'Baseline', icon: Move },
    { id: 'transform', label: 'Transform', icon: RotateCcw },
    { id: 'effects', label: 'Effects', icon: Settings2 }
  ];

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
          <Settings2 className="w-5 h-5" />
          Advanced Text Styling
        </h3>
        <div className="flex gap-2">
          <button
            onClick={duplicateCurrentSettings}
            className="px-3 py-1 bg-blue-100 text-blue-600 rounded text-sm hover:bg-blue-200 transition-colors flex items-center gap-1"
            title="Duplicate with current settings"
          >
            <Copy className="w-3 h-3" />
            Duplicate
          </button>
          <button
            onClick={resetToDefaults}
            className="px-3 py-1 bg-gray-100 text-gray-600 rounded text-sm hover:bg-gray-200 transition-colors flex items-center gap-1"
            title="Reset to defaults"
          >
            <RotateCcw className="w-3 h-3" />
            Reset
          </button>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="flex gap-1 p-1 bg-gray-100 rounded-lg">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`flex-1 px-3 py-2 text-sm rounded-md transition-colors flex items-center justify-center gap-2 ${
              activeTab === tab.id
                ? 'bg-white text-blue-600 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <tab.icon className="w-4 h-4" />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="min-h-[400px]">
        {activeTab === 'spacing' && (
          <div className="space-y-6">
            <h4 className="text-sm font-medium text-gray-700">Text Spacing</h4>

            {/* Line Height */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">Line Height</label>
              <div className="flex items-center gap-2">
                <input
                  type="range"
                  min="0.5"
                  max="3"
                  step="0.1"
                  value={selectedObject.lineHeight || 1.2}
                  onChange={(e) => handlePropertyChange('lineHeight', parseFloat(e.target.value))}
                  className="flex-1"
                />
                <input
                  type="number"
                  min="0.5"
                  max="3"
                  step="0.1"
                  value={selectedObject.lineHeight || 1.2}
                  onChange={(e) => handlePropertyChange('lineHeight', parseFloat(e.target.value))}
                  className="w-20 px-2 py-1 border border-gray-300 rounded text-sm"
                />
              </div>
              <div className="text-xs text-gray-500">Controls vertical spacing between lines</div>
            </div>

            {/* Letter Spacing */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">Letter Spacing (Tracking)</label>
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
              <div className="text-xs text-gray-500">Adjusts space between individual characters</div>
            </div>

            {/* Word Spacing */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">Word Spacing</label>
              <div className="flex items-center gap-2">
                <input
                  type="range"
                  min="-5"
                  max="20"
                  value={selectedObject.wordSpacing || 0}
                  onChange={(e) => handlePropertyChange('wordSpacing', parseInt(e.target.value))}
                  className="flex-1"
                />
                <input
                  type="number"
                  min="-5"
                  max="20"
                  value={selectedObject.wordSpacing || 0}
                  onChange={(e) => handlePropertyChange('wordSpacing', parseInt(e.target.value))}
                  className="w-20 px-2 py-1 border border-gray-300 rounded text-sm"
                />
                <span className="text-sm text-gray-500">px</span>
              </div>
              <div className="text-xs text-gray-500">Controls spacing between words</div>
            </div>

            {/* Text Indent */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">Text Indent</label>
              <div className="flex items-center gap-2">
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={selectedObject.textIndent || 0}
                  onChange={(e) => handlePropertyChange('textIndent', parseInt(e.target.value))}
                  className="flex-1"
                />
                <input
                  type="number"
                  min="0"
                  max="100"
                  value={selectedObject.textIndent || 0}
                  onChange={(e) => handlePropertyChange('textIndent', parseInt(e.target.value))}
                  className="w-20 px-2 py-1 border border-gray-300 rounded text-sm"
                />
                <span className="text-sm text-gray-500">px</span>
              </div>
              <div className="text-xs text-gray-500">Indentation for the first line</div>
            </div>
          </div>
        )}

        {activeTab === 'baseline' && (
          <div className="space-y-6">
            <h4 className="text-sm font-medium text-gray-700">Baseline & Position</h4>

            {/* Baseline Shift */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">Baseline Shift</label>
              <div className="flex items-center gap-2">
                <input
                  type="range"
                  min="-20"
                  max="20"
                  value={selectedObject.baselineShift || 0}
                  onChange={(e) => handlePropertyChange('baselineShift', parseInt(e.target.value))}
                  className="flex-1"
                />
                <input
                  type="number"
                  min="-20"
                  max="20"
                  value={selectedObject.baselineShift || 0}
                  onChange={(e) => handlePropertyChange('baselineShift', parseInt(e.target.value))}
                  className="w-20 px-2 py-1 border border-gray-300 rounded text-sm"
                />
                <span className="text-sm text-gray-500">px</span>
              </div>
              <div className="text-xs text-gray-500">Shifts text above or below baseline</div>
            </div>

            {/* Text Stretch */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">Text Stretch</label>
              <div className="flex items-center gap-2">
                <input
                  type="range"
                  min="50"
                  max="200"
                  value={selectedObject.textStretch || 100}
                  onChange={(e) => handlePropertyChange('textStretch', parseInt(e.target.value))}
                  className="flex-1"
                />
                <input
                  type="number"
                  min="50"
                  max="200"
                  value={selectedObject.textStretch || 100}
                  onChange={(e) => handlePropertyChange('textStretch', parseInt(e.target.value))}
                  className="w-20 px-2 py-1 border border-gray-300 rounded text-sm"
                />
                <span className="text-sm text-gray-500">%</span>
              </div>
              <div className="text-xs text-gray-500">Horizontally stretches or compresses text</div>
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

        {activeTab === 'transform' && (
          <div className="space-y-6">
            <h4 className="text-sm font-medium text-gray-700">Text Transformation</h4>

            {/* Text Transform */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">Case Transform</label>
              <div className="flex gap-2">
                {[
                  { label: 'None', value: 'none' },
                  { label: 'UPPERCASE', value: 'uppercase' },
                  { label: 'lowercase', value: 'lowercase' },
                  { label: 'Capitalize', value: 'capitalize' }
                ].map((transform) => (
                  <button
                    key={transform.value}
                    onClick={() => handlePropertyChange('textTransform', transform.value)}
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

            {/* Text Orientation */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">Text Orientation</label>
              <select
                value={selectedObject.textOrientation || 'mixed'}
                onChange={(e) => handlePropertyChange('textOrientation', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
              >
                <option value="mixed">Mixed (default)</option>
                <option value="upright">Upright</option>
                <option value="sideways">Sideways</option>
              </select>
            </div>

            {/* Writing Mode */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">Writing Mode</label>
              <select
                value={selectedObject.writingMode || 'horizontal-tb'}
                onChange={(e) => handlePropertyChange('writingMode', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
              >
                <option value="horizontal-tb">Horizontal (left to right)</option>
                <option value="vertical-rl">Vertical (right to left)</option>
                <option value="vertical-lr">Vertical (left to right)</option>
              </select>
            </div>

            {/* Text Combine Upright */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">Text Combine</label>
              <select
                value={selectedObject.textCombineUpright || 'none'}
                onChange={(e) => handlePropertyChange('textCombineUpright', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
              >
                <option value="none">None</option>
                <option value="all">Combine all</option>
                <option value="digits">Combine digits (2-4)</option>
                <option value="digits-2">Combine 2 digits</option>
                <option value="digits-3">Combine 3 digits</option>
                <option value="digits-4">Combine 4 digits</option>
              </select>
            </div>
          </div>
        )}

        {activeTab === 'effects' && (
          <div className="space-y-6">
            <h4 className="text-sm font-medium text-gray-700">Text Effects</h4>

            {/* Text Emphasis */}
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Text Emphasis Style</label>
                <select
                  value={selectedObject.textEmphasis?.style || 'none'}
                  onChange={(e) => handlePropertyChange('textEmphasis', {
                    ...selectedObject.textEmphasis,
                    style: e.target.value
                  })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
                >
                  <option value="none">None</option>
                  <option value="filled">Filled</option>
                  <option value="open">Open</option>
                  <option value="accent">Accent</option>
                  <option value="dot">Dot</option>
                  <option value="circle">Circle</option>
                  <option value="double-circle">Double Circle</option>
                  <option value="triangle">Triangle</option>
                  <option value="sesame">Sesame</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Emphasis Color</label>
                <div className="flex items-center gap-2">
                  <input
                    type="color"
                    value={selectedObject.textEmphasis?.color || '#000000'}
                    onChange={(e) => handlePropertyChange('textEmphasis', {
                      ...selectedObject.textEmphasis,
                      color: e.target.value
                    })}
                    className="w-10 h-10 border border-gray-300 rounded cursor-pointer"
                  />
                  <input
                    type="text"
                    value={selectedObject.textEmphasis?.color || '#000000'}
                    onChange={(e) => handlePropertyChange('textEmphasis', {
                      ...selectedObject.textEmphasis,
                      color: e.target.value
                    })}
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-md text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Emphasis Position</label>
                <div className="flex gap-2">
                  {[
                    { label: 'Over', value: 'over' },
                    { label: 'Under', value: 'under' }
                  ].map((position) => (
                    <button
                      key={position.value}
                      onClick={() => handlePropertyChange('textEmphasis', {
                        ...selectedObject.textEmphasis,
                        position: position.value
                      })}
                      className={`px-3 py-1 text-xs rounded border transition-colors ${
                        selectedObject.textEmphasis?.position === position.value
                          ? 'bg-blue-100 border-blue-300 text-blue-700'
                          : 'bg-white border-gray-300 text-gray-600 hover:bg-gray-50'
                      }`}
                    >
                      {position.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Preview */}
      <div className="mt-6 p-4 border border-gray-200 rounded-lg bg-gray-50">
        <h4 className="text-sm font-medium text-gray-700 mb-2">Preview</h4>
        <div className="text-center">
          <div
            className="inline-block px-4 py-2 bg-white border border-gray-300 rounded"
            style={{
              fontFamily: selectedObject.fontFamily || 'Arial',
              fontSize: `${selectedObject.fontSize || 16}px`,
              fontWeight: selectedObject.fontWeight || '400',
              color: selectedObject.color || '#000000',
              lineHeight: selectedObject.lineHeight || 1.2,
              letterSpacing: `${selectedObject.letterSpacing || 0}px`,
              wordSpacing: `${selectedObject.wordSpacing || 0}px`,
              textIndent: `${selectedObject.textIndent || 0}px`,
              baselineShift: `${selectedObject.baselineShift || 0}px`,
              textTransform: selectedObject.textTransform || 'none',
              textOrientation: selectedObject.textOrientation || 'mixed',
              writingMode: selectedObject.writingMode || 'horizontal-tb',
              textCombineUpright: selectedObject.textCombineUpright || 'none',
              textEmphasisStyle: selectedObject.textEmphasis?.style || 'none',
              textEmphasisColor: selectedObject.textEmphasis?.color || 'currentColor',
              textEmphasisPosition: selectedObject.textEmphasis?.position || 'over'
            }}
          >
            {selectedObject.content || 'Advanced Text Styling'}
          </div>
        </div>
      </div>
    </div>
  );
}