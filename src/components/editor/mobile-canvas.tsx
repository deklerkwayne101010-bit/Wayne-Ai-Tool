"use client";

import { useState, useEffect, useRef } from "react";
import { Smartphone, Tablet, Monitor, ZoomIn, ZoomOut, RotateCcw } from "lucide-react";
import { Layer, MobileCanvasProps } from "@/types/editor";

export function MobileCanvas({
  selectedObject,
  onObjectSelect,
  layers,
  onLayersChange,
  propertyData,
  canvasRef,
  isMobile,
  onMobileOptimization
}: MobileCanvasProps) {
  const [deviceType, setDeviceType] = useState<'mobile' | 'tablet' | 'desktop'>('desktop');
  const [zoom, setZoom] = useState(100);
  const [orientation, setOrientation] = useState<'portrait' | 'landscape'>('portrait');
  const containerRef = useRef<HTMLDivElement>(null);

  // Device dimensions
  const deviceDimensions = {
    mobile: {
      portrait: { width: 375, height: 667 },
      landscape: { width: 667, height: 375 }
    },
    tablet: {
      portrait: { width: 768, height: 1024 },
      landscape: { width: 1024, height: 768 }
    },
    desktop: {
      portrait: { width: 1920, height: 1080 },
      landscape: { width: 1920, height: 1080 }
    }
  };

  const currentDimensions = deviceDimensions[deviceType][orientation];

  // Handle zoom controls
  const handleZoom = (direction: 'in' | 'out' | 'reset') => {
    switch (direction) {
      case 'in':
        setZoom(prev => Math.min(prev + 25, 200));
        break;
      case 'out':
        setZoom(prev => Math.max(prev - 25, 25));
        break;
      case 'reset':
        setZoom(100);
        break;
    }
  };

  // Auto-optimize layout for mobile
  const optimizeForMobile = () => {
    if (!layers.length) return;

    const optimizedLayers = layers.map(layer => {
      const optimized = { ...layer };

      // Adjust text sizes for mobile
      if (layer.type === 'text' && layer.fontSize) {
        if (deviceType === 'mobile') {
          optimized.fontSize = Math.max(layer.fontSize * 0.8, 14);
        } else if (deviceType === 'tablet') {
          optimized.fontSize = Math.max(layer.fontSize * 0.9, 16);
        }
      }

      // Adjust positioning for smaller screens
      if (deviceType === 'mobile' || deviceType === 'tablet') {
        // Center content more aggressively on smaller screens
        if (layer.x > currentDimensions.width * 0.8) {
          optimized.x = currentDimensions.width * 0.1;
        }
        if (layer.y > currentDimensions.height * 0.8) {
          optimized.y = currentDimensions.height * 0.1;
        }

        // Scale down large elements
        if (layer.width > currentDimensions.width * 0.8) {
          optimized.width = currentDimensions.width * 0.8;
        }
        if (layer.height > currentDimensions.height * 0.8) {
          optimized.height = currentDimensions.height * 0.8;
        }
      }

      return optimized;
    });

    onLayersChange(optimizedLayers);
    onMobileOptimization();
  };

  // Responsive breakpoints
  const getResponsiveClass = () => {
    if (deviceType === 'mobile') return 'mobile-view';
    if (deviceType === 'tablet') return 'tablet-view';
    return 'desktop-view';
  };

  return (
    <div className="flex flex-col h-full bg-gray-100">
      {/* Device Controls */}
      <div className="p-4 bg-white border-b border-gray-200">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            {/* Device Type Selector */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => setDeviceType('mobile')}
                className={`p-2 rounded-lg border transition-colors ${
                  deviceType === 'mobile'
                    ? 'bg-purple-100 border-purple-300 text-purple-700'
                    : 'border-gray-300 hover:bg-gray-50'
                }`}
                title="Mobile View"
              >
                <Smartphone className="w-4 h-4" />
              </button>
              <button
                onClick={() => setDeviceType('tablet')}
                className={`p-2 rounded-lg border transition-colors ${
                  deviceType === 'tablet'
                    ? 'bg-purple-100 border-purple-300 text-purple-700'
                    : 'border-gray-300 hover:bg-gray-50'
                }`}
                title="Tablet View"
              >
                <Tablet className="w-4 h-4" />
              </button>
              <button
                onClick={() => setDeviceType('desktop')}
                className={`p-2 rounded-lg border transition-colors ${
                  deviceType === 'desktop'
                    ? 'bg-purple-100 border-purple-300 text-purple-700'
                    : 'border-gray-300 hover:bg-gray-50'
                }`}
                title="Desktop View"
              >
                <Monitor className="w-4 h-4" />
              </button>
            </div>

            {/* Orientation Toggle (for mobile/tablet) */}
            {(deviceType === 'mobile' || deviceType === 'tablet') && (
              <button
                onClick={() => setOrientation(prev => prev === 'portrait' ? 'landscape' : 'portrait')}
                className="p-2 rounded-lg border border-gray-300 hover:bg-gray-50 transition-colors"
                title={`Switch to ${orientation === 'portrait' ? 'Landscape' : 'Portrait'}`}
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            )}

            {/* Zoom Controls */}
            <div className="flex items-center gap-2 ml-4">
              <button
                onClick={() => handleZoom('out')}
                className="p-2 rounded-lg border border-gray-300 hover:bg-gray-50 transition-colors"
                title="Zoom Out"
              >
                <ZoomOut className="w-4 h-4" />
              </button>
              <span className="text-sm font-medium min-w-[60px] text-center">{zoom}%</span>
              <button
                onClick={() => handleZoom('in')}
                className="p-2 rounded-lg border border-gray-300 hover:bg-gray-50 transition-colors"
                title="Zoom In"
              >
                <ZoomIn className="w-4 h-4" />
              </button>
              <button
                onClick={() => handleZoom('reset')}
                className="p-2 rounded-lg border border-gray-300 hover:bg-gray-50 transition-colors ml-2"
                title="Reset Zoom"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Optimize Button */}
          <button
            onClick={optimizeForMobile}
            className="px-4 py-2 bg-purple-500 hover:bg-purple-600 text-white rounded-lg transition-colors font-medium"
          >
            Optimize for {deviceType === 'mobile' ? 'Mobile' : deviceType === 'tablet' ? 'Tablet' : 'Desktop'}
          </button>
        </div>

        {/* Device Info */}
        <div className="mt-3 text-sm text-gray-600">
          <span className="font-medium capitalize">{deviceType}</span>
          {deviceType !== 'desktop' && (
            <span className="ml-2">• {orientation} • {currentDimensions.width} × {currentDimensions.height}px</span>
          )}
        </div>
      </div>

      {/* Canvas Container */}
      <div className="flex-1 overflow-auto p-8">
        <div className="flex justify-center items-center min-h-full">
          <div
            ref={containerRef}
            className={`relative bg-white border-2 border-gray-300 shadow-lg ${getResponsiveClass()}`}
            style={{
              width: `${(currentDimensions.width * zoom) / 100}px`,
              height: `${(currentDimensions.height * zoom) / 100}px`,
              transform: `scale(${zoom / 100})`,
              transformOrigin: 'top left',
              transition: 'all 0.3s ease'
            }}
          >
            {/* Device Frame Indicators */}
            {deviceType === 'mobile' && (
              <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-20 h-6 bg-gray-800 rounded-b-lg"></div>
                <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 w-16 h-1 bg-gray-600 rounded-full"></div>
              </div>
            )}

            {/* Canvas Content */}
            <div
              className="relative w-full h-full overflow-hidden"
              style={{
                transform: `scale(${100 / zoom})`,
                transformOrigin: 'top left'
              }}
            >
              {/* Render layers here - simplified for now */}
              {layers.map((layer) => (
                <div
                  key={layer.id}
                  className={`absolute border-2 border-dashed ${
                    selectedObject?.id === layer.id ? 'border-purple-500' : 'border-transparent'
                  }`}
                  style={{
                    left: `${layer.x}px`,
                    top: `${layer.y}px`,
                    width: `${layer.width}px`,
                    height: `${layer.height}px`,
                    fontSize: layer.fontSize ? `${layer.fontSize}px` : undefined,
                    fontFamily: layer.fontFamily,
                    fontWeight: layer.fontWeight,
                    color: layer.color,
                    backgroundColor: layer.fill,
                    borderRadius: layer.borderRadius ? `${layer.borderRadius}px` : undefined,
                    opacity: layer.opacity,
                    textAlign: layer.textAlign as any,
                    transform: layer.rotation ? `rotate(${layer.rotation}deg)` : undefined
                  }}
                  onClick={() => onObjectSelect(layer)}
                >
                  {layer.type === 'text' && layer.content && (
                    <div className="w-full h-full flex items-center justify-center p-2">
                      {layer.content}
                    </div>
                  )}
                  {layer.type === 'shape' && (
                    <div className="w-full h-full" style={{ backgroundColor: layer.fill }} />
                  )}
                  {layer.type === 'image' && layer.emoji && (
                    <div className="w-full h-full flex items-center justify-center text-4xl">
                      {layer.emoji}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile-Specific Tips */}
      {deviceType === 'mobile' && (
        <div className="p-4 bg-blue-50 border-t border-blue-200">
          <h4 className="text-sm font-semibold text-blue-900 mb-2">Mobile Optimization Tips:</h4>
          <ul className="text-xs text-blue-800 space-y-1">
            <li>• Keep text size above 14px for readability</li>
            <li>• Use touch-friendly button sizes (44px minimum)</li>
            <li>• Avoid horizontal scrolling</li>
            <li>• Test on actual devices when possible</li>
          </ul>
        </div>
      )}
    </div>
  );
}