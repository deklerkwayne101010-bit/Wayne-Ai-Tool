"use client";

import { useRef, useEffect, useState } from "react";
import { CanvasAreaProps, Layer } from "@/types/editor";

// Simple test component to verify drag threshold functionality
export function CanvasAreaTest() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [layers, setLayers] = useState<Layer[]>([
    {
      id: '1',
      type: 'text',
      x: 100,
      y: 100,
      width: 200,
      height: 50,
      content: 'Test Text Element',
      fontSize: 16,
      fontFamily: 'Arial',
      color: '#000000',
      visible: true,
      locked: false
    }
  ]);

  const [selectedObject, setSelectedObject] = useState<Layer | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });

  // Drag threshold state for text elements
  const [dragStartPos, setDragStartPos] = useState({ x: 0, y: 0 });
  const [isTextDrag, setIsTextDrag] = useState(false);
  const [pendingTextEdit, setPendingTextEdit] = useState<Layer | null>(null);
  const dragThreshold = 5; // pixels

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size
    canvas.width = 800;
    canvas.height = 600;

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw background
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw layers
    layers.forEach((layer) => {
      drawLayer(ctx, layer, selectedObject?.id === layer.id);
    });
  }, [layers, selectedObject]);

  const drawLayer = (ctx: CanvasRenderingContext2D, layer: Layer, isSelected: boolean = false) => {
    ctx.save();

    // Apply transformations
    const layerX = layer.x || 0;
    const layerY = layer.y || 0;
    const width = layer.width || 100;
    const height = layer.height || 100;

    ctx.translate(layerX, layerY);

    // Draw based on type
    if (layer.type === 'text') {
      const displayText = layer.content || layer.name || 'Text';

      // Main text
      ctx.font = `${layer.fontSize || 16}px ${layer.fontFamily || 'Arial'}`;
      ctx.fillStyle = layer.color || '#000000';
      ctx.textBaseline = 'top';
      ctx.fillText(displayText, 0, 0);
    }

    // Draw selection handles
    if (isSelected) {
      ctx.strokeStyle = '#3b82f6';
      ctx.lineWidth = 1;
      ctx.setLineDash([]);
      ctx.strokeRect(-2, -2, width + 4, height + 4);
      ctx.setLineDash([]);

      // Corner handles
      const handles = [
        [0, 0], [width, 0], [width, height], [0, height]
      ];

      handles.forEach(([x, y]) => {
        ctx.beginPath();
        ctx.rect(x - 4, y - 4, 8, 8);
        ctx.fillStyle = '#ffffff';
        ctx.fill();
        ctx.stroke();
      });
    }

    ctx.restore();
  };

  const getMousePos = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };

    const rect = canvas.getBoundingClientRect();
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    };
  };

  const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const mousePos = getMousePos(e);

    // Check if clicking on any layer
    const clickedLayer = layers.find(layer => {
      const layerX = layer.x || 0;
      const layerY = layer.y || 0;
      const width = layer.width || 100;
      const height = layer.height || 100;

      return mousePos.x >= layerX && mousePos.x <= layerX + width &&
             mousePos.y >= layerY && mousePos.y <= layerY + height;
    });

    if (clickedLayer) {
      // Handle text layers with drag threshold detection
      if (clickedLayer.type === 'text' && !clickedLayer.locked) {
        // Store drag start position and pending text edit
        setDragStartPos(mousePos);
        setPendingTextEdit(clickedLayer);
        setIsTextDrag(false);
        return;
      }

      // Handle non-text layers normally
      setSelectedObject(clickedLayer);
      setIsDragging(true);
      setDragOffset({
        x: mousePos.x - (clickedLayer.x || 0),
        y: mousePos.y - (clickedLayer.y || 0)
      });
    } else {
      setSelectedObject(null);
      // Clear any pending text edit state
      setPendingTextEdit(null);
      setIsTextDrag(false);
    }
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const mousePos = getMousePos(e);

    if (isDragging && selectedObject) {
      const newX = mousePos.x - dragOffset.x;
      const newY = mousePos.y - dragOffset.y;

      const updatedLayers = layers.map(layer => {
        if (layer.id === selectedObject.id) {
          return {
            ...layer,
            x: newX,
            y: newY
          };
        }
        return layer;
      });

      setLayers(updatedLayers);
    } else if (pendingTextEdit && !isTextDrag) {
      // Check if mouse has moved beyond drag threshold for text elements
      const deltaX = Math.abs(mousePos.x - dragStartPos.x);
      const deltaY = Math.abs(mousePos.y - dragStartPos.y);
      const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);

      if (distance > dragThreshold) {
        // Mouse has moved beyond threshold - start dragging
        setIsTextDrag(true);
        setSelectedObject(pendingTextEdit);
        setIsDragging(true);
        setDragOffset({
          x: mousePos.x - (pendingTextEdit.x || 0),
          y: mousePos.y - (pendingTextEdit.y || 0)
        });
      }
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
    setIsTextDrag(false);
    setPendingTextEdit(null);
  };

  const handleClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const mousePos = getMousePos(e);

    // Handle pending text edit with drag threshold check
    if (pendingTextEdit && !isTextDrag) {
      // Check if mouse has moved beyond drag threshold
      const deltaX = Math.abs(mousePos.x - dragStartPos.x);
      const deltaY = Math.abs(mousePos.y - dragStartPos.y);
      const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);

      if (distance <= dragThreshold) {
        // Mouse hasn't moved beyond threshold - this is a click for editing
        setSelectedObject(pendingTextEdit);
        alert('Text editing would start here! (Click detected)');
      }

      // Clear pending state
      setPendingTextEdit(null);
      setIsTextDrag(false);
      return;
    }

    // Clear any remaining pending state
    setPendingTextEdit(null);
    setIsTextDrag(false);

    // Handle normal selection for non-text elements
    const clickedLayer = layers.find(layer => {
      const layerX = layer.x || 0;
      const layerY = layer.y || 0;
      const width = layer.width || 100;
      const height = layer.height || 100;

      return mousePos.x >= layerX && mousePos.x <= layerX + width &&
             mousePos.y >= layerY && mousePos.y <= layerY + height;
    });

    if (clickedLayer) {
      setSelectedObject(clickedLayer);
    } else {
      setSelectedObject(null);
    }
  };

  return (
    <div className="flex-1 bg-gray-100 flex items-center justify-center p-8">
      <div className="bg-white shadow-lg rounded-lg overflow-hidden">
        <div className="bg-gray-50 border-b border-gray-200 px-4 py-2">
          <h3 className="text-sm font-medium text-gray-700">Drag Threshold Test</h3>
          <p className="text-xs text-gray-500 mt-1">
            Click text to edit, drag text to move. Threshold: {dragThreshold}px
          </p>
        </div>

        <canvas
          ref={canvasRef}
          className={`block ${isDragging ? 'cursor-move' : 'cursor-crosshair'}`}
          style={{ width: '800px', height: '600px' }}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          onClick={handleClick}
        />
      </div>

      <div className="ml-4 p-4 bg-white rounded-lg shadow">
        <h4 className="text-sm font-medium mb-2">Test Instructions:</h4>
        <ul className="text-xs text-gray-600 space-y-1">
          <li>• Click on the text element to trigger edit mode</li>
          <li>• Drag the text element to move it around</li>
          <li>• Small movements ({'<'} {dragThreshold}px) should trigger edit</li>
          <li>• Larger movements ({'>'} {dragThreshold}px) should trigger drag</li>
        </ul>

        <div className="mt-4 p-2 bg-gray-50 rounded text-xs">
          <strong>Current State:</strong><br/>
          Selected: {selectedObject ? 'Yes' : 'No'}<br/>
          Dragging: {isDragging ? 'Yes' : 'No'}<br/>
          Text Drag: {isTextDrag ? 'Yes' : 'No'}<br/>
          Pending Edit: {pendingTextEdit ? 'Yes' : 'No'}
        </div>
      </div>
    </div>
  );
}