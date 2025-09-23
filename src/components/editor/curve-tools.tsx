"use client";

import { useState, useRef, useCallback } from "react";
import {
  MousePointer2,
  Move3D,
  Anchor,
  Edit3,
  RotateCcw,
  Copy,
  Trash2,
  Plus,
  Minus
} from "lucide-react";
import { Layer } from "@/types/editor";

interface CurveToolsProps {
  selectedObject: Layer | null;
  onObjectUpdate: (object: Layer) => void;
}

interface CurvePoint {
  x: number;
  y: number;
  type: 'corner' | 'smooth' | 'symmetric';
  handle1?: { x: number; y: number };
  handle2?: { x: number; y: number };
}

interface CurvePath {
  points: CurvePoint[];
  isClosed: boolean;
  strokeWidth: number;
  strokeColor: string;
  fillColor?: string;
}

export function CurveTools({ selectedObject, onObjectUpdate }: CurveToolsProps) {
  const [selectedPointIndex, setSelectedPointIndex] = useState<number | null>(null);
  const [tool, setTool] = useState<'select' | 'add' | 'edit'>('select');
  const [showHandles, setShowHandles] = useState(true);
  const svgRef = useRef<SVGSVGElement>(null);

  const handlePathChange = useCallback((path: CurvePath) => {
    if (selectedObject) {
      onObjectUpdate({
        ...selectedObject,
        curvePath: path
      });
    }
  }, [selectedObject, onObjectUpdate]);

  const addPoint = useCallback((x: number, y: number) => {
    if (!selectedObject?.curvePath) return;

    const newPoint: CurvePoint = {
      x,
      y,
      type: 'corner'
    };

    const updatedPath = {
      ...selectedObject.curvePath,
      points: [...selectedObject.curvePath.points, newPoint]
    };

    handlePathChange(updatedPath);
  }, [selectedObject, handlePathChange]);

  const updatePoint = useCallback((index: number, updates: Partial<CurvePoint>) => {
    if (!selectedObject?.curvePath) return;

    const updatedPoints = selectedObject.curvePath.points.map((point, i) =>
      i === index ? { ...point, ...updates } : point
    );

    const updatedPath = {
      ...selectedObject.curvePath,
      points: updatedPoints
    };

    handlePathChange(updatedPath);
  }, [selectedObject, handlePathChange]);

  const deletePoint = useCallback((index: number) => {
    if (!selectedObject?.curvePath || selectedObject.curvePath.points.length <= 2) return;

    const updatedPoints = selectedObject.curvePath.points.filter((_, i) => i !== index);

    const updatedPath = {
      ...selectedObject.curvePath,
      points: updatedPoints
    };

    handlePathChange(updatedPath);
    setSelectedPointIndex(null);
  }, [selectedObject, handlePathChange]);

  const toggleClosed = useCallback(() => {
    if (!selectedObject?.curvePath) return;

    const updatedPath = {
      ...selectedObject.curvePath,
      isClosed: !selectedObject.curvePath.isClosed
    };

    handlePathChange(updatedPath);
  }, [selectedObject, handlePathChange]);

  const generatePathData = (path: CurvePath): string => {
    if (path.points.length === 0) return '';

    let d = `M ${path.points[0].x} ${path.points[0].y}`;

    for (let i = 1; i < path.points.length; i++) {
      const prevPoint = path.points[i - 1];
      const currentPoint = path.points[i];

      if (currentPoint.type === 'corner') {
        d += ` L ${currentPoint.x} ${currentPoint.y}`;
      } else {
        // Calculate control points for smooth curves
        const prevHandle = prevPoint.handle2 || prevPoint;
        const nextHandle = currentPoint.handle1 || currentPoint;

        d += ` C ${prevHandle.x} ${prevHandle.y} ${nextHandle.x} ${nextHandle.y} ${currentPoint.x} ${currentPoint.y}`;
      }
    }

    if (path.isClosed) {
      d += ' Z';
    }

    return d;
  };

  const renderControlHandles = () => {
    if (!selectedObject?.curvePath || !showHandles) return null;

    return selectedObject.curvePath.points.map((point, index) => (
      <g key={`point-${index}`}>
        {/* Main point */}
        <circle
          cx={point.x}
          cy={point.y}
          r="4"
          fill={selectedPointIndex === index ? "#3b82f6" : "#ef4444"}
          stroke="white"
          strokeWidth="2"
          className="cursor-pointer"
          onClick={() => setSelectedPointIndex(index)}
        />

        {/* Handle 1 */}
        {point.handle1 && (
          <>
            <line
              x1={point.x}
              y1={point.y}
              x2={point.handle1.x}
              y2={point.handle1.y}
              stroke="#3b82f6"
              strokeWidth="1"
              strokeDasharray="2,2"
            />
            <circle
              cx={point.handle1.x}
              cy={point.handle1.y}
              r="3"
              fill="#3b82f6"
              className="cursor-pointer"
            />
          </>
        )}

        {/* Handle 2 */}
        {point.handle2 && (
          <>
            <line
              x1={point.x}
              y1={point.y}
              x2={point.handle2.x}
              y2={point.handle2.y}
              stroke="#3b82f6"
              strokeWidth="1"
              strokeDasharray="2,2"
            />
            <circle
              cx={point.handle2.x}
              cy={point.handle2.y}
              r="3"
              fill="#3b82f6"
              className="cursor-pointer"
            />
          </>
        )}
      </g>
    ));
  };

  if (!selectedObject?.curvePath) {
    return (
      <div className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Curve Tools</h3>
        <div className="text-center text-gray-500 py-8">
          <Anchor className="w-12 h-12 mx-auto mb-4 opacity-50" />
          <p>Select a curve object to edit</p>
        </div>
      </div>
    );
  }

  const path = selectedObject.curvePath;

  return (
    <div className="h-full flex flex-col">
      {/* Toolbar */}
      <div className="flex-shrink-0 border-b border-gray-200 p-4">
        <div className="flex items-center gap-2 mb-4">
          <button
            onClick={() => setTool('select')}
            className={`p-2 rounded-lg transition-colors ${
              tool === 'select'
                ? 'bg-blue-100 text-blue-600'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            <MousePointer2 className="w-4 h-4" />
          </button>
          <button
            onClick={() => setTool('add')}
            className={`p-2 rounded-lg transition-colors ${
              tool === 'add'
                ? 'bg-blue-100 text-blue-600'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            <Plus className="w-4 h-4" />
          </button>
          <button
            onClick={() => setTool('edit')}
            className={`p-2 rounded-lg transition-colors ${
              tool === 'edit'
                ? 'bg-blue-100 text-blue-600'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            <Edit3 className="w-4 h-4" />
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowHandles(!showHandles)}
            className={`px-3 py-1 text-sm rounded-lg transition-colors ${
              showHandles
                ? 'bg-blue-100 text-blue-600'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            Handles
          </button>
          <button
            onClick={toggleClosed}
            className={`px-3 py-1 text-sm rounded-lg transition-colors ${
              path.isClosed
                ? 'bg-green-100 text-green-600'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            {path.isClosed ? 'Closed' : 'Open'}
          </button>
        </div>
      </div>

      {/* Curve Editor */}
      <div className="flex-1 p-4">
        <div className="bg-white border border-gray-200 rounded-lg h-full overflow-hidden">
          <svg
            ref={svgRef}
            width="100%"
            height="100%"
            className="w-full h-full"
            onClick={(e) => {
              if (tool === 'add') {
                const rect = svgRef.current?.getBoundingClientRect();
                if (rect) {
                  const x = e.clientX - rect.left;
                  const y = e.clientY - rect.top;
                  addPoint(x, y);
                }
              }
            }}
          >
            {/* Grid */}
            <defs>
              <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#f1f5f9" strokeWidth="1"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />

            {/* Curve Path */}
            <path
              d={generatePathData(path)}
              fill={path.fillColor || 'none'}
              stroke={path.strokeColor}
              strokeWidth={path.strokeWidth}
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Control Points and Handles */}
            {renderControlHandles()}

            {/* Point Labels */}
            {path.points.map((point, index) => (
              <text
                key={`label-${index}`}
                x={point.x + 8}
                y={point.y - 8}
                className="text-xs fill-gray-500 pointer-events-none"
              >
                {index}
              </text>
            ))}
          </svg>
        </div>
      </div>

      {/* Point Properties */}
      {selectedPointIndex !== null && (
        <div className="flex-shrink-0 border-t border-gray-200 p-4">
          <h4 className="font-medium text-gray-900 mb-3">
            Point {selectedPointIndex} Properties
          </h4>

          <div className="grid grid-cols-2 gap-3 mb-3">
            <div>
              <label className="block text-xs text-gray-500 mb-1">X</label>
              <input
                type="number"
                value={Math.round(path.points[selectedPointIndex].x)}
                onChange={(e) => updatePoint(selectedPointIndex, {
                  x: parseInt(e.target.value)
                })}
                className="w-full px-2 py-1 text-sm border border-gray-300 rounded"
              />
            </div>
            <div>
              <label className="block text-xs text-gray-500 mb-1">Y</label>
              <input
                type="number"
                value={Math.round(path.points[selectedPointIndex].y)}
                onChange={(e) => updatePoint(selectedPointIndex, {
                  y: parseInt(e.target.value)
                })}
                className="w-full px-2 py-1 text-sm border border-gray-300 rounded"
              />
            </div>
          </div>

          <div className="flex items-center gap-2">
            <select
              value={path.points[selectedPointIndex].type}
              onChange={(e) => updatePoint(selectedPointIndex, {
                type: e.target.value as 'corner' | 'smooth' | 'symmetric'
              })}
              className="flex-1 px-2 py-1 text-sm border border-gray-300 rounded"
            >
              <option value="corner">Corner</option>
              <option value="smooth">Smooth</option>
              <option value="symmetric">Symmetric</option>
            </select>

            <button
              onClick={() => deletePoint(selectedPointIndex)}
              className="p-2 text-red-600 hover:bg-red-50 rounded"
              title="Delete Point"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Path Properties */}
      <div className="flex-shrink-0 border-t border-gray-200 p-4">
        <h4 className="font-medium text-gray-900 mb-3">Path Properties</h4>

        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs text-gray-500 mb-1">Stroke Width</label>
              <input
                type="range"
                min="1"
                max="20"
                value={path.strokeWidth}
                onChange={(e) => handlePathChange({
                  ...path,
                  strokeWidth: parseInt(e.target.value)
                })}
                className="w-full"
              />
              <div className="text-xs text-gray-500">{path.strokeWidth}px</div>
            </div>
          </div>

          <div>
            <label className="block text-xs text-gray-500 mb-1">Stroke Color</label>
            <div className="flex items-center gap-2">
              <input
                type="color"
                value={path.strokeColor}
                onChange={(e) => handlePathChange({
                  ...path,
                  strokeColor: e.target.value
                })}
                className="w-8 h-8 border border-gray-300 rounded cursor-pointer"
              />
              <input
                type="text"
                value={path.strokeColor}
                onChange={(e) => handlePathChange({
                  ...path,
                  strokeColor: e.target.value
                })}
                className="flex-1 px-2 py-1 text-sm border border-gray-300 rounded"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs text-gray-500 mb-1">Fill Color</label>
            <div className="flex items-center gap-2">
              <input
                type="color"
                value={path.fillColor || '#ffffff'}
                onChange={(e) => handlePathChange({
                  ...path,
                  fillColor: e.target.value
                })}
                className="w-8 h-8 border border-gray-300 rounded cursor-pointer"
              />
              <input
                type="text"
                value={path.fillColor || ''}
                onChange={(e) => handlePathChange({
                  ...path,
                  fillColor: e.target.value || undefined
                })}
                className="flex-1 px-2 py-1 text-sm border border-gray-300 rounded"
                placeholder="No fill"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}