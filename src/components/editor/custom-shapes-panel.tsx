"use client";

import { useState } from "react";
import {
  Pentagon,
  Hexagon,
  Star,
  ArrowRight,
  Triangle,
  Square,
  Circle,
  Minus,
  Plus,
  RotateCcw,
  Copy,
  Trash2,
  Settings
} from "lucide-react";
import { Layer } from "@/types/editor";

interface CustomShapesPanelProps {
  selectedObject: Layer | null;
  onObjectUpdate: (object: Layer) => void;
}

interface ShapePreset {
  name: string;
  icon: React.ComponentType<any>;
  sides?: number;
  innerRadius?: number;
  outerRadius?: number;
  shape?: string;
}

export function CustomShapesPanel({ selectedObject, onObjectUpdate }: CustomShapesPanelProps) {
  const [selectedShape, setSelectedShape] = useState<string>('rectangle');
  const [sides, setSides] = useState<number>(5);
  const [innerRadius, setInnerRadius] = useState<number>(0.5);
  const [outerRadius, setOuterRadius] = useState<number>(1);
  const [starPoints, setStarPoints] = useState<number>(5);
  const [arrowStyle, setArrowStyle] = useState<'simple' | 'filled' | 'double'>('simple');

  const shapePresets: ShapePreset[] = [
    { name: 'Rectangle', icon: Square, shape: 'rectangle' },
    { name: 'Circle', icon: Circle, shape: 'circle' },
    { name: 'Triangle', icon: Triangle, shape: 'triangle' },
    { name: 'Pentagon', icon: Pentagon, sides: 5 },
    { name: 'Hexagon', icon: Hexagon, sides: 6 },
    { name: 'Star', icon: Star, sides: 5, innerRadius: 0.4, outerRadius: 1 },
    { name: 'Arrow', icon: ArrowRight, shape: 'arrow' }
  ];

  const handleShapeSelect = (preset: ShapePreset) => {
    if (!selectedObject) return;

    const updates: Partial<Layer> = {
      shape: (preset.shape as 'rectangle' | 'circle' | 'triangle' | 'diamond' | 'hexagon' | 'star' | 'heart' | 'arrow' | 'polygon') || 'polygon',
      sides: preset.sides || sides,
      innerRadius: preset.innerRadius || innerRadius,
      outerRadius: preset.outerRadius || outerRadius
    };

    onObjectUpdate({
      ...selectedObject,
      ...updates
    });

    setSelectedShape(preset.shape || 'polygon');
  };

  const handleSidesChange = (newSides: number) => {
    setSides(newSides);
    if (selectedObject) {
      onObjectUpdate({
        ...selectedObject,
        sides: newSides,
        shape: 'polygon'
      });
    }
  };

  const handleStarPointsChange = (points: number) => {
    setStarPoints(points);
    if (selectedObject) {
      onObjectUpdate({
        ...selectedObject,
        sides: points,
        innerRadius: innerRadius,
        outerRadius: outerRadius,
        shape: 'star'
      });
    }
  };

  const handleArrowStyleChange = (style: 'simple' | 'filled' | 'double') => {
    setArrowStyle(style);
    if (selectedObject) {
      onObjectUpdate({
        ...selectedObject,
        shape: 'arrow',
        customProperties: {
          ...selectedObject.customProperties,
          arrowStyle: style
        }
      });
    }
  };

  const generatePolygonPath = (cx: number, cy: number, r: number, sides: number): string => {
    const points = [];
    for (let i = 0; i < sides; i++) {
      const angle = (i * 2 * Math.PI) / sides - Math.PI / 2;
      const x = cx + r * Math.cos(angle);
      const y = cy + r * Math.sin(angle);
      points.push(`${x},${y}`);
    }
    return `M ${points.join(' L ')} Z`;
  };

  const generateStarPath = (cx: number, cy: number, outerRadius: number, innerRadius: number, points: number): string => {
    const starPoints = [];
    for (let i = 0; i < points * 2; i++) {
      const angle = (i * Math.PI) / points - Math.PI / 2;
      const radius = i % 2 === 0 ? outerRadius : innerRadius;
      const x = cx + radius * Math.cos(angle);
      const y = cy + radius * Math.sin(angle);
      starPoints.push(`${x},${y}`);
    }
    return `M ${starPoints.join(' L ')} Z`;
  };

  const generateArrowPath = (x: number, y: number, width: number, height: number, style: string): string => {
    const shaftWidth = width * 0.6;
    const headWidth = width * 0.4;
    const headHeight = height * 0.5;

    switch (style) {
      case 'simple':
        return `M ${x} ${y + height/2} L ${x + shaftWidth} ${y + height/2} L ${x + shaftWidth} ${y} L ${x + width} ${y + height/2} L ${x + shaftWidth} ${y + height} L ${x + shaftWidth} ${y + height/2} L ${x} ${y + height/2} Z`;

      case 'filled':
        return `M ${x} ${y + height/2} L ${x + shaftWidth} ${y} L ${x + width} ${y + height/2} L ${x + shaftWidth} ${y + height} L ${x} ${y + height/2} Z`;

      case 'double':
        const midShaft = shaftWidth * 0.5;
        return `M ${x} ${y + height/2} L ${x + midShaft} ${y + height/2} L ${x + midShaft} ${y} L ${x + width} ${y + height/2} L ${x + midShaft} ${y + height} L ${x + midShaft} ${y + height/2} L ${x} ${y + height/2} Z`;

      default:
        return generateArrowPath(x, y, width, height, 'simple');
    }
  };

  const renderShapePreview = (preset: ShapePreset, index: number) => {
    const size = 60;
    const centerX = size / 2;
    const centerY = size / 2;
    const radius = size * 0.35;

    let path = '';

    if (preset.shape === 'rectangle') {
      path = `M 10 10 L ${size-10} 10 L ${size-10} ${size-10} L 10 ${size-10} Z`;
    } else if (preset.shape === 'circle') {
      path = `M ${centerX} ${centerY} m -${radius} 0 a ${radius} ${radius} 0 1 0 ${radius*2} 0 a ${radius} ${radius} 0 1 0 -${radius*2} 0`;
    } else if (preset.shape === 'triangle') {
      path = `M ${centerX} 10 L ${size-10} ${size-10} L 10 ${size-10} Z`;
    } else if (preset.shape === 'arrow') {
      path = generateArrowPath(10, 10, size-20, size-20, arrowStyle);
    } else if (preset.sides) {
      if (preset.innerRadius && preset.outerRadius) {
        path = generateStarPath(centerX, centerY, radius * preset.outerRadius, radius * preset.innerRadius, preset.sides);
      } else {
        path = generatePolygonPath(centerX, centerY, radius, preset.sides);
      }
    }

    return (
      <div
        key={index}
        onClick={() => handleShapeSelect(preset)}
        className={`p-3 border-2 rounded-lg cursor-pointer transition-all ${
          selectedShape === (preset.shape || 'polygon') && (preset.sides || sides) === (selectedObject?.sides || sides)
            ? 'border-blue-500 bg-blue-50'
            : 'border-gray-200 hover:border-gray-300'
        }`}
      >
        <svg width={size} height={size} className="mx-auto mb-2">
          <path
            d={path}
            fill={selectedShape === (preset.shape || 'polygon') ? '#3b82f6' : '#6b7280'}
            stroke="#374151"
            strokeWidth="1"
          />
        </svg>
        <div className="text-xs text-center font-medium">{preset.name}</div>
      </div>
    );
  };

  if (!selectedObject) {
    return (
      <div className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Custom Shapes</h3>
        <div className="text-center text-gray-500 py-8">
          <Square className="w-12 h-12 mx-auto mb-4 opacity-50" />
          <p>Select a shape object to customize</p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="flex-shrink-0 border-b border-gray-200 p-4">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Custom Shapes</h3>

        {/* Shape Presets */}
        <div className="grid grid-cols-3 gap-3 mb-4">
          {shapePresets.map((preset, index) => renderShapePreview(preset, index))}
        </div>
      </div>

      {/* Shape Parameters */}
      <div className="flex-1 p-4 space-y-6 overflow-y-auto">
        {/* Polygon Settings */}
        {(selectedShape === 'polygon' || selectedObject.shape === 'polygon') && (
          <div className="space-y-4">
            <h4 className="font-medium text-gray-900">Polygon Settings</h4>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Number of Sides: {sides}
              </label>
              <input
                type="range"
                min="3"
                max="12"
                value={sides}
                onChange={(e) => handleSidesChange(parseInt(e.target.value))}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>3</span>
                <span>12</span>
              </div>
            </div>
          </div>
        )}

        {/* Star Settings */}
        {(selectedShape === 'star' || selectedObject.shape === 'star') && (
          <div className="space-y-4">
            <h4 className="font-medium text-gray-900">Star Settings</h4>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Number of Points: {starPoints}
              </label>
              <input
                type="range"
                min="3"
                max="10"
                value={starPoints}
                onChange={(e) => handleStarPointsChange(parseInt(e.target.value))}
                className="w-full"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Inner Radius: {innerRadius.toFixed(2)}
              </label>
              <input
                type="range"
                min="0.1"
                max="0.9"
                step="0.1"
                value={innerRadius}
                onChange={(e) => {
                  const newRadius = parseFloat(e.target.value);
                  setInnerRadius(newRadius);
                  if (selectedObject) {
                    onObjectUpdate({
                      ...selectedObject,
                      innerRadius: newRadius,
                      shape: 'star'
                    });
                  }
                }}
                className="w-full"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Outer Radius: {outerRadius.toFixed(2)}
              </label>
              <input
                type="range"
                min="0.5"
                max="1.5"
                step="0.1"
                value={outerRadius}
                onChange={(e) => {
                  const newRadius = parseFloat(e.target.value);
                  setOuterRadius(newRadius);
                  if (selectedObject) {
                    onObjectUpdate({
                      ...selectedObject,
                      outerRadius: newRadius,
                      shape: 'star'
                    });
                  }
                }}
                className="w-full"
              />
            </div>
          </div>
        )}

        {/* Arrow Settings */}
        {(selectedShape === 'arrow' || selectedObject.shape === 'arrow') && (
          <div className="space-y-4">
            <h4 className="font-medium text-gray-900">Arrow Settings</h4>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Arrow Style
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { style: 'simple' as const, label: 'Simple' },
                  { style: 'filled' as const, label: 'Filled' },
                  { style: 'double' as const, label: 'Double' }
                ].map((option) => (
                  <button
                    key={option.style}
                    onClick={() => handleArrowStyleChange(option.style)}
                    className={`p-2 text-sm border rounded-lg transition-colors ${
                      arrowStyle === option.style
                        ? 'border-blue-500 bg-blue-50 text-blue-700'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Common Shape Properties */}
        <div className="space-y-4">
          <h4 className="font-medium text-gray-900">Shape Properties</h4>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Fill Color
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={selectedObject.fill || '#e5e7eb'}
                  onChange={(e) => onObjectUpdate({
                    ...selectedObject,
                    fill: e.target.value
                  })}
                  className="w-8 h-8 border border-gray-300 rounded cursor-pointer"
                />
                <input
                  type="text"
                  value={selectedObject.fill || '#e5e7eb'}
                  onChange={(e) => onObjectUpdate({
                    ...selectedObject,
                    fill: e.target.value
                  })}
                  className="flex-1 px-2 py-1 text-sm border border-gray-300 rounded"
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
                  onChange={(e) => onObjectUpdate({
                    ...selectedObject,
                    stroke: e.target.value
                  })}
                  className="w-8 h-8 border border-gray-300 rounded cursor-pointer"
                />
                <input
                  type="text"
                  value={selectedObject.stroke || '#000000'}
                  onChange={(e) => onObjectUpdate({
                    ...selectedObject,
                    stroke: e.target.value
                  })}
                  className="flex-1 px-2 py-1 text-sm border border-gray-300 rounded"
                />
              </div>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Stroke Width: {selectedObject.strokeWidth || 1}px
            </label>
            <input
              type="range"
              min="0"
              max="10"
              value={selectedObject.strokeWidth || 1}
              onChange={(e) => onObjectUpdate({
                ...selectedObject,
                strokeWidth: parseInt(e.target.value)
              })}
              className="w-full"
            />
          </div>

          {/* Border Radius for rectangles */}
          {selectedObject.shape === 'rectangle' && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Border Radius: {selectedObject.borderRadius || 0}px
              </label>
              <input
                type="range"
                min="0"
                max="50"
                value={selectedObject.borderRadius || 0}
                onChange={(e) => onObjectUpdate({
                  ...selectedObject,
                  borderRadius: parseInt(e.target.value)
                })}
                className="w-full"
              />
            </div>
          )}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="flex-shrink-0 border-t border-gray-200 p-4">
        <div className="flex gap-2">
          <button
            onClick={() => {
              if (selectedObject) {
                const newObject = {
                  ...selectedObject,
                  id: `shape-${Date.now()}`,
                  x: selectedObject.x + 20,
                  y: selectedObject.y + 20
                };
                // This would typically be handled by a parent component
                console.log('Duplicate shape:', newObject);
              }
            }}
            className="flex-1 flex items-center justify-center gap-2 py-2 px-4 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors"
          >
            <Copy className="w-4 h-4" />
            Duplicate
          </button>
          <button
            onClick={() => {
              if (selectedObject) {
                onObjectUpdate({
                  ...selectedObject,
                  rotation: (selectedObject.rotation || 0) + 45
                });
              }
            }}
            className="flex-1 flex items-center justify-center gap-2 py-2 px-4 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
            Rotate 45°
          </button>
        </div>
      </div>
    </div>
  );
}