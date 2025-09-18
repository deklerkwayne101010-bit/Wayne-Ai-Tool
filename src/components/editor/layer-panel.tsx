"use client";

import {
  Eye,
  EyeOff,
  Lock,
  Unlock,
  Trash2,
  Copy,
  MoveUp,
  MoveDown
} from "lucide-react";
import { LayerPanelProps, Layer } from "@/types/editor";

export function LayerPanel({ layers, onLayersChange, selectedObject }: LayerPanelProps) {
  const handleLayerVisibility = (layerId: string) => {
    const updatedLayers = layers.map(layer =>
      layer.id === layerId
        ? { ...layer, visible: !layer.visible }
        : layer
    );
    onLayersChange(updatedLayers);
  };

  const handleLayerLock = (layerId: string) => {
    const updatedLayers = layers.map(layer =>
      layer.id === layerId
        ? { ...layer, locked: !layer.locked }
        : layer
    );
    onLayersChange(updatedLayers);
  };

  const handleLayerDelete = (layerId: string) => {
    const updatedLayers = layers.filter(layer => layer.id !== layerId);
    onLayersChange(updatedLayers);
  };

  const handleLayerDuplicate = (layerId: string) => {
    const layerToDuplicate = layers.find(layer => layer.id === layerId);
    if (layerToDuplicate) {
      const duplicatedLayer: Layer = {
        ...layerToDuplicate,
        id: Date.now().toString(),
        x: (layerToDuplicate.x || 0) + 20,
        y: (layerToDuplicate.y || 0) + 20
      };
      onLayersChange([...layers, duplicatedLayer]);
    }
  };

  const handleLayerMove = (layerId: string, direction: 'up' | 'down') => {
    const currentIndex = layers.findIndex(layer => layer.id === layerId);
    if (currentIndex === -1) return;

    const newIndex = direction === 'up' ? currentIndex - 1 : currentIndex + 1;
    if (newIndex < 0 || newIndex >= layers.length) return;

    const updatedLayers = [...layers];
    [updatedLayers[currentIndex], updatedLayers[newIndex]] =
      [updatedLayers[newIndex], updatedLayers[currentIndex]];

    onLayersChange(updatedLayers);
  };

  return (
    <div className="p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Layers</h3>

      {layers.length === 0 ? (
        <div className="text-center text-gray-500 py-8">
          <p>No layers yet</p>
          <p className="text-sm">Drag items from the left panel to get started</p>
        </div>
      ) : (
        <div className="space-y-2">
          {layers.slice().reverse().map((layer) => (
            <div
              key={layer.id}
              className={`p-3 rounded-lg border transition-colors cursor-pointer ${
                selectedObject?.id === layer.id
                  ? 'bg-blue-50 border-blue-300'
                  : 'bg-white border-gray-200 hover:bg-gray-50'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3 flex-1">
                  {/* Layer Type Icon */}
                  <div className="w-8 h-8 bg-gray-100 rounded flex items-center justify-center">
                    {layer.type === 'text' && <span className="text-xs">T</span>}
                    {layer.type === 'shape' && <span className="text-xs">⬜</span>}
                    {layer.type === 'icon' && <span className="text-lg">{layer.icon}</span>}
                    {layer.type === 'image' && <span className="text-xs">🖼️</span>}
                  </div>

                  {/* Layer Info */}
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 truncate">
                      {layer.name || layer.content || `${layer.type} ${layer.id.slice(-4)}`}
                    </p>
                    <p className="text-xs text-gray-500">
                      {layer.type} • {layer.x || 0}, {layer.y || 0}
                    </p>
                  </div>
                </div>

                {/* Layer Actions */}
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => handleLayerVisibility(layer.id)}
                    className="p-1 hover:bg-gray-200 rounded"
                    title={layer.visible !== false ? 'Hide layer' : 'Show layer'}
                  >
                    {layer.visible !== false ? (
                      <Eye className="w-4 h-4 text-gray-600" />
                    ) : (
                      <EyeOff className="w-4 h-4 text-gray-400" />
                    )}
                  </button>

                  <button
                    onClick={() => handleLayerLock(layer.id)}
                    className="p-1 hover:bg-gray-200 rounded"
                    title={layer.locked ? 'Unlock layer' : 'Lock layer'}
                  >
                    {layer.locked ? (
                      <Lock className="w-4 h-4 text-gray-600" />
                    ) : (
                      <Unlock className="w-4 h-4 text-gray-400" />
                    )}
                  </button>

                  <button
                    onClick={() => handleLayerDuplicate(layer.id)}
                    className="p-1 hover:bg-gray-200 rounded"
                    title="Duplicate layer"
                  >
                    <Copy className="w-4 h-4 text-gray-600" />
                  </button>

                  <div className="flex flex-col gap-0">
                    <button
                      onClick={() => handleLayerMove(layer.id, 'up')}
                      className="p-0.5 hover:bg-gray-200 rounded"
                      disabled={layers.indexOf(layer) === layers.length - 1}
                      title="Move up"
                    >
                      <MoveUp className="w-3 h-3 text-gray-600" />
                    </button>
                    <button
                      onClick={() => handleLayerMove(layer.id, 'down')}
                      className="p-0.5 hover:bg-gray-200 rounded"
                      disabled={layers.indexOf(layer) === 0}
                      title="Move down"
                    >
                      <MoveDown className="w-3 h-3 text-gray-600" />
                    </button>
                  </div>

                  <button
                    onClick={() => handleLayerDelete(layer.id)}
                    className="p-1 hover:bg-red-100 rounded"
                    title="Delete layer"
                  >
                    <Trash2 className="w-4 h-4 text-red-600" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Layer Statistics */}
      {layers.length > 0 && (
        <div className="mt-6 pt-4 border-t border-gray-200">
          <div className="text-xs text-gray-500">
            {layers.length} layer{layers.length !== 1 ? 's' : ''} •
            {layers.filter(l => l.visible !== false).length} visible •
            {layers.filter(l => l.locked).length} locked
          </div>
        </div>
      )}
    </div>
  );
}