"use client";

import { useState } from "react";
import { Layer } from "@/types/editor";
import {
  Sparkles,
  Eye,
  EyeOff,
  Plus,
  Trash2,
  Copy,
  Palette,
  Move
} from "lucide-react";

interface TextEffectsPanelProps {
  selectedObject: Layer | null;
  onObjectUpdate: (object: Layer) => void;
}

export function TextEffectsPanel({ selectedObject, onObjectUpdate }: TextEffectsPanelProps) {
  const [activeTab, setActiveTab] = useState<'shadow' | 'glow' | 'outline' | 'gradient'>('shadow');
  const [previewMode, setPreviewMode] = useState(true);

  const handlePropertyChange = (property: string, value: any) => {
    if (selectedObject) {
      onObjectUpdate({
        ...selectedObject,
        [property]: value
      });
    }
  };

  const handleShadowChange = (index: number, property: string, value: any) => {
    if (!selectedObject) return;

    const currentShadows = selectedObject.textShadow || [];
    if (!currentShadows[index]) {
      currentShadows[index] = {
        color: '#000000',
        blur: 0,
        offsetX: 0,
        offsetY: 0
      };
    }

    currentShadows[index] = {
      ...currentShadows[index],
      [property]: value
    };

    handlePropertyChange('textShadow', currentShadows);
  };

  const addShadow = () => {
    if (!selectedObject) return;

    const currentShadows = selectedObject.textShadow || [];
    const newShadow = {
      color: '#000000',
      blur: 2,
      offsetX: 1,
      offsetY: 1
    };

    handlePropertyChange('textShadow', [...currentShadows, newShadow]);
  };

  const removeShadow = (index: number) => {
    if (!selectedObject) return;

    const currentShadows = selectedObject.textShadow || [];
    const newShadows = currentShadows.filter((_, i) => i !== index);

    handlePropertyChange('textShadow', newShadows);
  };

  const duplicateShadow = (index: number) => {
    if (!selectedObject) return;

    const currentShadows = selectedObject.textShadow || [];
    const shadowToDuplicate = currentShadows[index];

    if (shadowToDuplicate) {
      const newShadows = [...currentShadows, { ...shadowToDuplicate }];
      handlePropertyChange('textShadow', newShadows);
    }
  };

  const handleGlowChange = (property: string, value: any) => {
    if (!selectedObject) return;

    const currentGlow = selectedObject.glow || {
      color: '#ffffff',
      blur: 0,
      strength: 1
    };

    handlePropertyChange('glow', {
      ...currentGlow,
      [property]: value
    });
  };

  const handleOutlineChange = (property: string, value: any) => {
    if (!selectedObject) return;

    const currentOutline = selectedObject.outline || {
      color: '#000000',
      width: 1,
      style: 'solid'
    };

    handlePropertyChange('outline', {
      ...currentOutline,
      [property]: value
    });
  };

  const handleGradientChange = (property: string, value: any) => {
    if (!selectedObject) return;

    const currentGradient = selectedObject.gradient || {
      type: 'linear',
      stops: [
        { color: '#000000', position: 0 },
        { color: '#ffffff', position: 100 }
      ],
      angle: 0
    };

    if (property.startsWith('stops.')) {
      const [_, index, stopProperty] = property.split('.');
      const stopIndex = parseInt(index);
      const newStops = [...currentGradient.stops];

      if (stopProperty === 'delete') {
        newStops.splice(stopIndex, 1);
      } else {
        newStops[stopIndex] = {
          ...newStops[stopIndex],
          [stopProperty]: value
        };
      }

      handlePropertyChange('gradient', {
        ...currentGradient,
        stops: newStops
      });
    } else {
      handlePropertyChange('gradient', {
        ...currentGradient,
        [property]: value
      });
    }
  };

  const addGradientStop = () => {
    if (!selectedObject) return;

    const currentGradient = selectedObject.gradient || {
      type: 'linear',
      stops: [
        { color: '#000000', position: 0 },
        { color: '#ffffff', position: 100 }
      ],
      angle: 0
    };

    const newStop = {
      color: '#808080',
      position: 50
    };

    const newStops = [...currentGradient.stops, newStop].sort((a, b) => a.position - b.position);

    handlePropertyChange('gradient', {
      ...currentGradient,
      stops: newStops
    });
  };

  const removeGradientStop = (index: number) => {
    handleGradientChange(`stops.${index}.delete`, null);
  };

  if (!selectedObject || selectedObject.type !== 'text') {
    return (
      <div className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
          <Sparkles className="w-5 h-5" />
          Text Effects
        </h3>
        <div className="text-center text-gray-500 py-8">
          <Sparkles className="w-12 h-12 mx-auto mb-4 opacity-50" />
          <p>Select a text object to add effects</p>
        </div>
      </div>
    );
  }

  const tabs = [
    { id: 'shadow', label: 'Shadow', icon: Eye },
    { id: 'glow', label: 'Glow', icon: Sparkles },
    { id: 'outline', label: 'Outline', icon: Move },
    { id: 'gradient', label: 'Gradient', icon: Palette }
  ];

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
          <Sparkles className="w-5 h-5" />
          Text Effects
        </h3>
        <button
          onClick={() => setPreviewMode(!previewMode)}
          className={`p-2 rounded-lg transition-colors ${previewMode ? 'bg-green-100 text-green-600' : 'hover:bg-gray-100 text-gray-600'}`}
          title="Toggle Preview Mode"
        >
          {previewMode ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
        </button>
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
      <div className="min-h-[300px]">
        {activeTab === 'shadow' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-medium text-gray-700">Text Shadows</h4>
              <button
                onClick={addShadow}
                className="px-3 py-1 bg-blue-100 text-blue-600 rounded text-sm hover:bg-blue-200 transition-colors flex items-center gap-1"
              >
                <Plus className="w-3 h-3" />
                Add Shadow
              </button>
            </div>

            <div className="space-y-3">
              {(selectedObject.textShadow || []).map((shadow, index) => (
                <div key={index} className="p-3 border border-gray-200 rounded-lg space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-700">Shadow {index + 1}</span>
                    <div className="flex gap-1">
                      <button
                        onClick={() => duplicateShadow(index)}
                        className="p-1 hover:bg-gray-100 rounded"
                        title="Duplicate Shadow"
                      >
                        <Copy className="w-3 h-3" />
                      </button>
                      <button
                        onClick={() => removeShadow(index)}
                        className="p-1 hover:bg-red-100 text-red-600 rounded"
                        title="Remove Shadow"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs text-gray-500 mb-1">Color</label>
                      <input
                        type="color"
                        value={shadow.color}
                        onChange={(e) => handleShadowChange(index, 'color', e.target.value)}
                        className="w-full h-8 border border-gray-300 rounded cursor-pointer"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-gray-500 mb-1">Blur</label>
                      <input
                        type="range"
                        min="0"
                        max="20"
                        value={shadow.blur}
                        onChange={(e) => handleShadowChange(index, 'blur', parseInt(e.target.value))}
                        className="w-full"
                      />
                      <div className="text-xs text-gray-500 mt-1">{shadow.blur}px</div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs text-gray-500 mb-1">Offset X</label>
                      <input
                        type="range"
                        min="-10"
                        max="10"
                        value={shadow.offsetX}
                        onChange={(e) => handleShadowChange(index, 'offsetX', parseInt(e.target.value))}
                        className="w-full"
                      />
                      <div className="text-xs text-gray-500 mt-1">{shadow.offsetX}px</div>
                    </div>
                    <div>
                      <label className="block text-xs text-gray-500 mb-1">Offset Y</label>
                      <input
                        type="range"
                        min="-10"
                        max="10"
                        value={shadow.offsetY}
                        onChange={(e) => handleShadowChange(index, 'offsetY', parseInt(e.target.value))}
                        className="w-full"
                      />
                      <div className="text-xs text-gray-500 mt-1">{shadow.offsetY}px</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'glow' && (
          <div className="space-y-4">
            <h4 className="text-sm font-medium text-gray-700">Text Glow</h4>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Glow Color</label>
                <div className="flex items-center gap-2">
                  <input
                    type="color"
                    value={(selectedObject.glow?.color) || '#ffffff'}
                    onChange={(e) => handleGlowChange('color', e.target.value)}
                    className="w-10 h-10 border border-gray-300 rounded cursor-pointer"
                  />
                  <input
                    type="text"
                    value={(selectedObject.glow?.color) || '#ffffff'}
                    onChange={(e) => handleGlowChange('color', e.target.value)}
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-md text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Blur Radius</label>
                <div className="flex items-center gap-2">
                  <input
                    type="range"
                    min="0"
                    max="50"
                    value={(selectedObject.glow?.blur) || 0}
                    onChange={(e) => handleGlowChange('blur', parseInt(e.target.value))}
                    className="flex-1"
                  />
                  <input
                    type="number"
                    min="0"
                    max="50"
                    value={(selectedObject.glow?.blur) || 0}
                    onChange={(e) => handleGlowChange('blur', parseInt(e.target.value))}
                    className="w-20 px-2 py-1 border border-gray-300 rounded text-sm"
                  />
                  <span className="text-sm text-gray-500">px</span>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Strength</label>
                <div className="flex items-center gap-2">
                  <input
                    type="range"
                    min="0"
                    max="5"
                    step="0.1"
                    value={(selectedObject.glow?.strength) || 1}
                    onChange={(e) => handleGlowChange('strength', parseFloat(e.target.value))}
                    className="flex-1"
                  />
                  <input
                    type="number"
                    min="0"
                    max="5"
                    step="0.1"
                    value={(selectedObject.glow?.strength) || 1}
                    onChange={(e) => handleGlowChange('strength', parseFloat(e.target.value))}
                    className="w-20 px-2 py-1 border border-gray-300 rounded text-sm"
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'outline' && (
          <div className="space-y-4">
            <h4 className="text-sm font-medium text-gray-700">Text Outline</h4>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Outline Color</label>
                <div className="flex items-center gap-2">
                  <input
                    type="color"
                    value={(selectedObject.outline?.color) || '#000000'}
                    onChange={(e) => handleOutlineChange('color', e.target.value)}
                    className="w-10 h-10 border border-gray-300 rounded cursor-pointer"
                  />
                  <input
                    type="text"
                    value={(selectedObject.outline?.color) || '#000000'}
                    onChange={(e) => handleOutlineChange('color', e.target.value)}
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-md text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Outline Width</label>
                <div className="flex items-center gap-2">
                  <input
                    type="range"
                    min="1"
                    max="10"
                    value={(selectedObject.outline?.width) || 1}
                    onChange={(e) => handleOutlineChange('width', parseInt(e.target.value))}
                    className="flex-1"
                  />
                  <input
                    type="number"
                    min="1"
                    max="10"
                    value={(selectedObject.outline?.width) || 1}
                    onChange={(e) => handleOutlineChange('width', parseInt(e.target.value))}
                    className="w-20 px-2 py-1 border border-gray-300 rounded text-sm"
                  />
                  <span className="text-sm text-gray-500">px</span>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Outline Style</label>
                <select
                  value={(selectedObject.outline?.style) || 'solid'}
                  onChange={(e) => handleOutlineChange('style', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
                >
                  <option value="solid">Solid</option>
                  <option value="dashed">Dashed</option>
                  <option value="dotted">Dotted</option>
                  <option value="double">Double</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'gradient' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-medium text-gray-700">Text Gradient</h4>
              <button
                onClick={addGradientStop}
                className="px-3 py-1 bg-blue-100 text-blue-600 rounded text-sm hover:bg-blue-200 transition-colors flex items-center gap-1"
              >
                <Plus className="w-3 h-3" />
                Add Stop
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Gradient Type</label>
                <select
                  value={(selectedObject.gradient?.type) || 'linear'}
                  onChange={(e) => handleGradientChange('type', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
                >
                  <option value="linear">Linear</option>
                  <option value="radial">Radial</option>
                  <option value="conic">Conic</option>
                </select>
              </div>

              {(selectedObject.gradient?.type === 'linear' || !selectedObject.gradient?.type) && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Angle</label>
                  <div className="flex items-center gap-2">
                    <input
                      type="range"
                      min="0"
                      max="360"
                      value={(selectedObject.gradient?.angle) || 0}
                      onChange={(e) => handleGradientChange('angle', parseInt(e.target.value))}
                      className="flex-1"
                    />
                    <input
                      type="number"
                      min="0"
                      max="360"
                      value={(selectedObject.gradient?.angle) || 0}
                      onChange={(e) => handleGradientChange('angle', parseInt(e.target.value))}
                      className="w-20 px-2 py-1 border border-gray-300 rounded text-sm"
                    />
                    <span className="text-sm text-gray-500">°</span>
                  </div>
                </div>
              )}

              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">Color Stops</label>
                {(selectedObject.gradient?.stops || []).map((stop, index) => (
                  <div key={index} className="flex items-center gap-2 p-2 border border-gray-200 rounded">
                    <input
                      type="color"
                      value={stop.color}
                      onChange={(e) => handleGradientChange(`stops.${index}.color`, e.target.value)}
                      className="w-8 h-8 border border-gray-300 rounded cursor-pointer"
                    />
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={stop.position}
                      onChange={(e) => handleGradientChange(`stops.${index}.position`, parseInt(e.target.value))}
                      className="flex-1"
                    />
                    <input
                      type="number"
                      min="0"
                      max="100"
                      value={stop.position}
                      onChange={(e) => handleGradientChange(`stops.${index}.position`, parseInt(e.target.value))}
                      className="w-12 px-2 py-1 border border-gray-300 rounded text-sm"
                    />
                    <span className="text-sm text-gray-500">%</span>
                    <button
                      onClick={() => removeGradientStop(index)}
                      className="p-1 hover:bg-red-100 text-red-600 rounded"
                      title="Remove Stop"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Preview */}
      {previewMode && (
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
              {selectedObject.content || 'Sample Text'}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}