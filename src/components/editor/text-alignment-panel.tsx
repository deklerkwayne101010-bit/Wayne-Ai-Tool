"use client";

import { useState } from "react";
import { Layer } from "@/types/editor";
import {
  AlignLeft,
  AlignCenter,
  AlignRight,
  AlignJustify,
  AlignVerticalJustifyCenter,
  AlignVerticalJustifyStart,
  AlignVerticalJustifyEnd,
  Move,
  RotateCw,
  Grid3X3,
  Ruler,
  Settings
} from "lucide-react";

interface TextAlignmentPanelProps {
  selectedObject: Layer | null;
  onObjectUpdate: (object: Layer) => void;
}

export function TextAlignmentPanel({ selectedObject, onObjectUpdate }: TextAlignmentPanelProps) {
  const [showGrid, setShowGrid] = useState(false);
  const [snapToGrid, setSnapToGrid] = useState(false);
  const [showRulers, setShowRulers] = useState(false);
  const [showGuides, setShowGuides] = useState(false);

  const handlePropertyChange = (property: string, value: any) => {
    if (selectedObject) {
      onObjectUpdate({
        ...selectedObject,
        [property]: value
      });
    }
  };

  const handleTextAlign = (alignment: 'left' | 'center' | 'right' | 'justify') => {
    handlePropertyChange('textAlign', alignment);
  };

  const handleVerticalAlign = (alignment: 'top' | 'middle' | 'bottom') => {
    handlePropertyChange('verticalAlign', alignment);
  };

  const resetAlignment = () => {
    if (selectedObject) {
      onObjectUpdate({
        ...selectedObject,
        textAlign: 'left',
        verticalAlign: 'top',
        textBaseline: 'top',
        dominantBaseline: 'auto',
        alignmentBaseline: 'auto'
      });
    }
  };

  if (!selectedObject || selectedObject.type !== 'text') {
    return (
      <div className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
          <AlignLeft className="w-5 h-5" />
          Text Alignment
        </h3>
        <div className="text-center text-gray-500 py-8">
          <AlignLeft className="w-12 h-12 mx-auto mb-4 opacity-50" />
          <p>Select a text object to edit alignment</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
          <AlignLeft className="w-5 h-5" />
          Text Alignment
        </h3>
        <button
          onClick={resetAlignment}
          className="px-3 py-1 bg-gray-100 text-gray-600 rounded text-sm hover:bg-gray-200 transition-colors flex items-center gap-1"
          title="Reset alignment"
        >
          <RotateCw className="w-3 h-3" />
          Reset
        </button>
      </div>

      {/* Horizontal Alignment */}
      <div className="space-y-3">
        <label className="block text-sm font-medium text-gray-700">Horizontal Alignment</label>
        <div className="grid grid-cols-2 gap-2">
          <button
            onClick={() => handleTextAlign('left')}
            className={`p-3 rounded-lg border transition-colors flex flex-col items-center gap-2 ${
              selectedObject.textAlign === 'left'
                ? 'bg-blue-100 border-blue-300 text-blue-600'
                : 'bg-white border-gray-300 text-gray-600 hover:bg-gray-50'
            }`}
            title="Align Left"
          >
            <AlignLeft className="w-5 h-5" />
            <span className="text-xs">Left</span>
          </button>
          <button
            onClick={() => handleTextAlign('center')}
            className={`p-3 rounded-lg border transition-colors flex flex-col items-center gap-2 ${
              selectedObject.textAlign === 'center'
                ? 'bg-blue-100 border-blue-300 text-blue-600'
                : 'bg-white border-gray-300 text-gray-600 hover:bg-gray-50'
            }`}
            title="Align Center"
          >
            <AlignCenter className="w-5 h-5" />
            <span className="text-xs">Center</span>
          </button>
          <button
            onClick={() => handleTextAlign('right')}
            className={`p-3 rounded-lg border transition-colors flex flex-col items-center gap-2 ${
              selectedObject.textAlign === 'right'
                ? 'bg-blue-100 border-blue-300 text-blue-600'
                : 'bg-white border-gray-300 text-gray-600 hover:bg-gray-50'
            }`}
            title="Align Right"
          >
            <AlignRight className="w-5 h-5" />
            <span className="text-xs">Right</span>
          </button>
          <button
            onClick={() => handleTextAlign('justify')}
            className={`p-3 rounded-lg border transition-colors flex flex-col items-center gap-2 ${
              selectedObject.textAlign === 'justify'
                ? 'bg-blue-100 border-blue-300 text-blue-600'
                : 'bg-white border-gray-300 text-gray-600 hover:bg-gray-50'
            }`}
            title="Justify"
          >
            <AlignJustify className="w-5 h-5" />
            <span className="text-xs">Justify</span>
          </button>
        </div>
      </div>

      {/* Vertical Alignment */}
      <div className="space-y-3">
        <label className="block text-sm font-medium text-gray-700">Vertical Alignment</label>
        <div className="grid grid-cols-3 gap-2">
          <button
            onClick={() => handleVerticalAlign('top')}
            className={`p-3 rounded-lg border transition-colors flex flex-col items-center gap-2 ${
              selectedObject.verticalAlign === 'top'
                ? 'bg-blue-100 border-blue-300 text-blue-600'
                : 'bg-white border-gray-300 text-gray-600 hover:bg-gray-50'
            }`}
            title="Align Top"
          >
            <AlignVerticalJustifyStart className="w-5 h-5" />
            <span className="text-xs">Top</span>
          </button>
          <button
            onClick={() => handleVerticalAlign('middle')}
            className={`p-3 rounded-lg border transition-colors flex flex-col items-center gap-2 ${
              selectedObject.verticalAlign === 'center'
                ? 'bg-blue-100 border-blue-300 text-blue-600'
                : 'bg-white border-gray-300 text-gray-600 hover:bg-gray-50'
            }`}
            title="Align Middle"
          >
            <AlignVerticalJustifyCenter className="w-5 h-5" />
            <span className="text-xs">Middle</span>
          </button>
          <button
            onClick={() => handleVerticalAlign('bottom')}
            className={`p-3 rounded-lg border transition-colors flex flex-col items-center gap-2 ${
              selectedObject.verticalAlign === 'bottom'
                ? 'bg-blue-100 border-blue-300 text-blue-600'
                : 'bg-white border-gray-300 text-gray-600 hover:bg-gray-50'
            }`}
            title="Align Bottom"
          >
            <AlignVerticalJustifyEnd className="w-5 h-5" />
            <span className="text-xs">Bottom</span>
          </button>
        </div>
      </div>

      {/* Text Baseline Options */}
      <div className="space-y-3">
        <label className="block text-sm font-medium text-gray-700">Text Baseline</label>
        <select
          value={selectedObject.textBaseline || 'top'}
          onChange={(e) => handlePropertyChange('textBaseline', e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
        >
          <option value="top">Top</option>
          <option value="middle">Middle</option>
          <option value="bottom">Bottom</option>
          <option value="alphabetic">Alphabetic</option>
          <option value="hanging">Hanging</option>
          <option value="ideographic">Ideographic</option>
        </select>
      </div>

      {/* Advanced Alignment Options */}
      <div className="space-y-4 pt-4 border-t border-gray-200">
        <h4 className="text-sm font-medium text-gray-700 flex items-center gap-2">
          <Settings className="w-4 h-4" />
          Advanced Options
        </h4>

        {/* Dominant Baseline */}
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700">Dominant Baseline</label>
          <select
            value={selectedObject.dominantBaseline || 'auto'}
            onChange={(e) => handlePropertyChange('dominantBaseline', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
          >
            <option value="auto">Auto</option>
            <option value="text-bottom">Text Bottom</option>
            <option value="alphabetic">Alphabetic</option>
            <option value="ideographic">Ideographic</option>
            <option value="middle">Middle</option>
            <option value="central">Central</option>
            <option value="mathematical">Mathematical</option>
            <option value="hanging">Hanging</option>
            <option value="text-top">Text Top</option>
          </select>
        </div>

        {/* Alignment Baseline */}
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700">Alignment Baseline</label>
          <select
            value={selectedObject.alignmentBaseline || 'auto'}
            onChange={(e) => handlePropertyChange('alignmentBaseline', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
          >
            <option value="auto">Auto</option>
            <option value="baseline">Baseline</option>
            <option value="text-before-edge">Text Before Edge</option>
            <option value="text-after-edge">Text After Edge</option>
            <option value="before-edge">Before Edge</option>
            <option value="after-edge">After Edge</option>
            <option value="central">Central</option>
            <option value="middle">Middle</option>
            <option value="ideographic">Ideographic</option>
            <option value="alphabetic">Alphabetic</option>
            <option value="hanging">Hanging</option>
            <option value="mathematical">Mathematical</option>
          </select>
        </div>

        {/* Text Anchor */}
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700">Text Anchor</label>
          <select
            value={selectedObject.textAnchor || 'start'}
            onChange={(e) => handlePropertyChange('textAnchor', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
          >
            <option value="start">Start</option>
            <option value="middle">Middle</option>
            <option value="end">End</option>
          </select>
        </div>
      </div>

      {/* Layout Grid Controls */}
      <div className="space-y-4 pt-4 border-t border-gray-200">
        <h4 className="text-sm font-medium text-gray-700 flex items-center gap-2">
          <Grid3X3 className="w-4 h-4" />
          Layout Grid
        </h4>

        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <label className="text-sm text-gray-600">Show Grid</label>
            <button
              onClick={() => setShowGrid(!showGrid)}
              className={`w-8 h-4 rounded-full transition-colors ${
                showGrid ? 'bg-blue-500' : 'bg-gray-300'
              }`}
            >
              <div className={`w-3 h-3 bg-white rounded-full transition-transform ${
                showGrid ? 'translate-x-4' : 'translate-x-0.5'
              }`} />
            </button>
          </div>

          <div className="flex items-center justify-between">
            <label className="text-sm text-gray-600">Snap to Grid</label>
            <button
              onClick={() => setSnapToGrid(!snapToGrid)}
              className={`w-8 h-4 rounded-full transition-colors ${
                snapToGrid ? 'bg-blue-500' : 'bg-gray-300'
              }`}
            >
              <div className={`w-3 h-3 bg-white rounded-full transition-transform ${
                snapToGrid ? 'translate-x-4' : 'translate-x-0.5'
              }`} />
            </button>
          </div>

          <div className="flex items-center justify-between">
            <label className="text-sm text-gray-600">Show Rulers</label>
            <button
              onClick={() => setShowRulers(!showRulers)}
              className={`w-8 h-4 rounded-full transition-colors ${
                showRulers ? 'bg-blue-500' : 'bg-gray-300'
              }`}
            >
              <div className={`w-3 h-3 bg-white rounded-full transition-transform ${
                showRulers ? 'translate-x-4' : 'translate-x-0.5'
              }`} />
            </button>
          </div>

          <div className="flex items-center justify-between">
            <label className="text-sm text-gray-600">Show Guides</label>
            <button
              onClick={() => setShowGuides(!showGuides)}
              className={`w-8 h-4 rounded-full transition-colors ${
                showGuides ? 'bg-blue-500' : 'bg-gray-300'
              }`}
            >
              <div className={`w-3 h-3 bg-white rounded-full transition-transform ${
                showGuides ? 'translate-x-4' : 'translate-x-0.5'
              }`} />
            </button>
          </div>
        </div>
      </div>

      {/* Preview */}
      <div className="mt-6 p-4 border border-gray-200 rounded-lg bg-gray-50">
        <h4 className="text-sm font-medium text-gray-700 mb-2">Alignment Preview</h4>
        <div className="space-y-2">
          {/* Horizontal alignment preview */}
          <div className="text-center">
            <div className="text-xs text-gray-500 mb-1">Horizontal:</div>
            <div className="flex gap-2 justify-center">
              {[
                { align: 'left', label: 'Left' },
                { align: 'center', label: 'Center' },
                { align: 'right', label: 'Right' },
                { align: 'justify', label: 'Justify' }
              ].map((item) => (
                <div
                  key={item.align}
                  className={`w-16 h-8 border rounded flex items-center justify-center text-xs ${
                    selectedObject.textAlign === item.align
                      ? 'bg-blue-100 border-blue-300'
                      : 'bg-white border-gray-300'
                  }`}
                >
                  {item.label}
                </div>
              ))}
            </div>
          </div>

          {/* Vertical alignment preview */}
          <div className="text-center">
            <div className="text-xs text-gray-500 mb-1">Vertical:</div>
            <div className="flex gap-2 justify-center">
              {[
                { align: 'top', label: 'Top' },
                { align: 'center', label: 'Center' },
                { align: 'bottom', label: 'Bottom' }
              ].map((item) => (
                <div
                  key={item.align}
                  className={`w-16 h-12 border rounded flex items-center justify-center text-xs ${
                    selectedObject.verticalAlign === item.align
                      ? 'bg-blue-100 border-blue-300'
                      : 'bg-white border-gray-300'
                  }`}
                  style={{
                    alignItems: item.align === 'top' ? 'flex-start' :
                              item.align === 'middle' ? 'center' : 'flex-end'
                  }}
                >
                  <div>Text</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}