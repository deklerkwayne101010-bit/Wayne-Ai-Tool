"use client";

import { useRef, useEffect, useState } from "react";
import { CanvasAreaProps, Layer } from "@/types/editor";
import { ContextMenu } from "./context-menu";
import {
  calculateImageTransform,
  loadImageDimensions,
  drawImageInShape,
  createImagePreview,
  isPointInShape
} from "@/lib/image-processing";

export function CanvasArea({
  selectedObject,
  onObjectSelect,
  layers,
  onLayersChange,
  propertyData,
  canvasRef
}: CanvasAreaProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [isResizing, setIsResizing] = useState(false);
  const [resizeHandle, setResizeHandle] = useState<string>('');
  const [isRotating, setIsRotating] = useState(false);
  const [lastMousePos, setLastMousePos] = useState({ x: 0, y: 0 });
  const [showGrid, setShowGrid] = useState(true);
  const [snapToGrid, setSnapToGrid] = useState(true);
  const [gridSize, setGridSize] = useState(20);

  // Context menu state
  const [contextMenu, setContextMenu] = useState<{
    x: number;
    y: number;
    layer: Layer | null;
  } | null>(null);

  // Smart snapping state
  const [isDragOver, setIsDragOver] = useState(false);
  const [dragOverShape, setDragOverShape] = useState<Layer | null>(null);
  const [draggedAsset, setDraggedAsset] = useState<any>(null);
  const [imagePreview, setImagePreview] = useState<HTMLImageElement | null>(null);
  const [snappingEnabled, setSnappingEnabled] = useState(true);

  const replacePlaceholders = (text: string) => {
    return text
      .replace(/\{price\}/g, propertyData.price || '[Price]')
      .replace(/\{address\}/g, propertyData.address || '[Address]')
      .replace(/\{bedrooms\}/g, propertyData.bedrooms || '[Bedrooms]')
      .replace(/\{bathrooms\}/g, propertyData.bathrooms || '[Bathrooms]')
      .replace(/\{garages\}/g, propertyData.garages || '[Garages]')
      .replace(/\{features\}/g, propertyData.features || '[Features]')
      .replace(/\{agent_name\}/g, propertyData.agentName || '[Agent Name]')
      .replace(/\{agent_phone\}/g, propertyData.agentPhone || '[Agent Phone]')
      .replace(/\{agent_email\}/g, propertyData.agentEmail || '[Agent Email]')
      .replace(/\{description\}/g, propertyData.description || '[Description]');
  };

  // Grid and alignment functions
  const drawGrid = (ctx: CanvasRenderingContext2D, width: number, height: number) => {
    if (!showGrid) return;

    ctx.save();
    ctx.strokeStyle = '#e5e7eb';
    ctx.lineWidth = 0.5;
    ctx.setLineDash([1, 1]);

    // Draw vertical grid lines
    for (let x = 0; x <= width; x += gridSize) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
      ctx.stroke();
    }

    // Draw horizontal grid lines
    for (let y = 0; y <= height; y += gridSize) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }

    ctx.restore();
  };

  const drawCenterLines = (ctx: CanvasRenderingContext2D, width: number, height: number) => {
    if (!showGrid) return;

    ctx.save();
    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = 1;
    ctx.setLineDash([5, 5]);

    // Vertical center line
    ctx.beginPath();
    ctx.moveTo(width / 2, 0);
    ctx.lineTo(width / 2, height);
    ctx.stroke();

    // Horizontal center line
    ctx.beginPath();
    ctx.moveTo(0, height / 2);
    ctx.lineTo(width, height / 2);
    ctx.stroke();

    ctx.restore();
  };

  const snapToGridValue = (value: number) => {
    if (!snapToGrid) return value;
    return Math.round(value / gridSize) * gridSize;
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw background
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw grid and center lines
    drawGrid(ctx, canvas.width, canvas.height);
    drawCenterLines(ctx, canvas.width, canvas.height);

    // Draw border
    ctx.strokeStyle = '#e5e7eb';
    ctx.lineWidth = 1;
    ctx.strokeRect(0, 0, canvas.width, canvas.height);

    // Draw layers
    layers.forEach((layer, index) => {
      const isSelected = selectedObject?.id === layer.id;
      drawLayer(ctx, layer, isSelected);
    });

    // Draw smart snapping visual feedback
    if (isDragOver && dragOverShape && draggedAsset) {
      drawSnappingFeedback(ctx, dragOverShape, imagePreview);
    }
  }, [layers, selectedObject, showGrid, gridSize]);

  // Keyboard shortcuts for layer reordering
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!selectedObject) return;

      if (e.ctrlKey || e.metaKey) {
        if (e.key === 'ArrowUp') {
          e.preventDefault();
          handleBringToFront();
        } else if (e.key === 'ArrowDown') {
          e.preventDefault();
          handleSendToBack();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [selectedObject, layers]);

  const drawLayer = (ctx: CanvasRenderingContext2D, layer: Layer, isSelected: boolean = false) => {
    ctx.save();

    // Apply transformations
    const layerX = layer.x || 0;
    const layerY = layer.y || 0;
    const width = layer.width || 100;
    const height = layer.height || 100;

    ctx.translate(layerX, layerY);

    if (layer.rotation) {
      ctx.translate(width / 2, height / 2);
      ctx.rotate((layer.rotation * Math.PI) / 180);
      ctx.translate(-width / 2, -height / 2);
    }

    // Draw based on type
    if (layer.type === 'text') {
      const displayText = replacePlaceholders(layer.content || layer.name || 'Text');
      ctx.font = `${layer.fontSize || 16}px ${layer.fontFamily || 'Arial'}`;
      ctx.fillStyle = layer.color || '#000000';
      ctx.textBaseline = 'top';
      ctx.fillText(displayText, 0, 0);
    } else if (layer.type === 'shape') {
      const shapeWidth = layer.width || 100;
      const shapeHeight = layer.height || 100;

      // Handle image fill
      if (layer.imageFill) {
        // Create image element if not already cached
        if (!layer._imageCache) {
          const img = new Image();
          img.onload = () => {
            layer._imageCache = img;
            // Trigger re-render
            const canvas = canvasRef.current;
            if (canvas) {
              const ctx = canvas.getContext('2d');
              if (ctx) {
                // Force re-render of this layer
                drawLayer(ctx, layer, isSelected);
              }
            }
          };
          img.src = layer.imageFill.imageUrl;
        }

        // Draw shape with image fill
        if (layer._imageCache && layer._imageCache.complete) {
          drawShapeWithImageFill(ctx, layer, shapeWidth, shapeHeight, isSelected);
        } else {
          // Fallback: draw shape with solid color while image loads
          ctx.fillStyle = layer.fill || '#e5e7eb';
          ctx.strokeStyle = layer.stroke || '#000000';
          ctx.lineWidth = 2;
          drawShapePath(ctx, layer, shapeWidth, shapeHeight);
          ctx.fill();
          ctx.stroke();
        }
      } else {
        // Draw shape with solid color
        ctx.fillStyle = layer.fill || '#e5e7eb';
        ctx.strokeStyle = layer.stroke || '#000000';
        ctx.lineWidth = 2;
        drawShapePath(ctx, layer, shapeWidth, shapeHeight);
        ctx.fill();
        ctx.stroke();
      }
    } else if (layer.type === 'icon') {
      ctx.font = `${Math.min(layer.width || 100, layer.height || 100) * 0.8}px Arial`;
      ctx.fillStyle = layer.color || '#000000';
      ctx.textBaseline = 'middle';
      ctx.textAlign = 'center';
      ctx.fillText(layer.icon || layer.name || '📍', (layer.width || 100) / 2, (layer.height || 100) / 2);
    } else if (layer.type === 'image') {
      ctx.fillStyle = layer.fill || '#f0f9ff';
      ctx.strokeStyle = layer.stroke || '#0ea5e9';
      ctx.lineWidth = 2;
      ctx.fillRect(0, 0, layer.width || 200, layer.height || 150);
      ctx.strokeRect(0, 0, layer.width || 200, layer.height || 150);

      ctx.font = '48px Arial';
      ctx.fillStyle = '#0ea5e9';
      ctx.textBaseline = 'middle';
      ctx.textAlign = 'center';
      ctx.fillText('🖼️', (layer.width || 200) / 2, (layer.height || 150) / 2);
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

      // Rotation handle
      ctx.beginPath();
      ctx.arc(width / 2, -20, 12, 0, 2 * Math.PI);
      ctx.fillStyle = '#ffffff';
      ctx.fill();
      ctx.strokeStyle = '#3b82f6';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Rotation line
      ctx.beginPath();
      ctx.moveTo(width / 2, 0);
      ctx.lineTo(width / 2, -20);
      ctx.strokeStyle = '#3b82f6';
      ctx.lineWidth = 1;
      ctx.stroke();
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

  const getResizeHandle = (layer: Layer, mouseX: number, mouseY: number) => {
    const layerX = layer.x || 0;
    const layerY = layer.y || 0;
    const width = layer.width || 100;
    const height = layer.height || 100;

    const handles = [
      { name: 'nw', x: layerX, y: layerY },
      { name: 'ne', x: layerX + width, y: layerY },
      { name: 'sw', x: layerX, y: layerY + height },
      { name: 'se', x: layerX + width, y: layerY + height }
    ];

    for (const handle of handles) {
      if (Math.abs(mouseX - handle.x) < 10 && Math.abs(mouseY - handle.y) < 10) {
        return handle.name;
      }
    }
    return null;
  };

  // Smart snapping functions
  const detectShapeAtPoint = (mouseX: number, mouseY: number): Layer | null => {
    // Check shapes in reverse order (top to bottom)
    for (let i = layers.length - 1; i >= 0; i--) {
      const layer = layers[i];
      if (layer.type === 'shape' && layer.visible !== false) {
        const layerX = layer.x || 0;
        const layerY = layer.y || 0;
        const width = layer.width || 100;
        const height = layer.height || 100;

        // Simple bounding box check for now
        if (mouseX >= layerX && mouseX <= layerX + width &&
            mouseY >= layerY && mouseY <= layerY + height) {
          return layer;
        }
      }
    }
    return null;
  };

  const isImageAsset = (asset: any): boolean => {
    return asset && (
      asset.type === 'image' ||
      asset.type === 'uploaded' ||
      (asset.file_url && (
        asset.file_url.toLowerCase().endsWith('.jpg') ||
        asset.file_url.toLowerCase().endsWith('.jpeg') ||
        asset.file_url.toLowerCase().endsWith('.png') ||
        asset.file_url.toLowerCase().endsWith('.gif') ||
        asset.file_url.toLowerCase().endsWith('.webp') ||
        asset.file_url.toLowerCase().endsWith('.svg')
      ))
    );
  };

  const getImageUrl = (asset: any): string | null => {
    if (asset.file_url) return asset.file_url;
    if (asset.emoji) return null; // Skip emoji assets
    return null;
  };

  // Helper functions for drawing shapes with image fills
  const drawShapePath = (ctx: CanvasRenderingContext2D, layer: Layer, shapeWidth: number, shapeHeight: number) => {
    switch (layer.shape) {
      case 'rectangle':
        if (layer.borderRadius) {
          const radius = layer.borderRadius;
          ctx.beginPath();
          ctx.moveTo(radius, 0);
          ctx.lineTo(shapeWidth - radius, 0);
          ctx.quadraticCurveTo(shapeWidth, 0, shapeWidth, radius);
          ctx.lineTo(shapeWidth, shapeHeight - radius);
          ctx.quadraticCurveTo(shapeWidth, shapeHeight, shapeWidth - radius, shapeHeight);
          ctx.lineTo(radius, shapeHeight);
          ctx.quadraticCurveTo(0, shapeHeight, 0, shapeHeight - radius);
          ctx.lineTo(0, radius);
          ctx.quadraticCurveTo(0, 0, radius, 0);
          ctx.closePath();
        } else {
          ctx.beginPath();
          ctx.rect(0, 0, shapeWidth, shapeHeight);
        }
        break;

      case 'circle':
        ctx.beginPath();
        ctx.arc(shapeWidth / 2, shapeHeight / 2, Math.min(shapeWidth, shapeHeight) / 2, 0, 2 * Math.PI);
        break;

      case 'triangle':
        ctx.beginPath();
        ctx.moveTo(shapeWidth / 2, 0);
        ctx.lineTo(shapeWidth, shapeHeight);
        ctx.lineTo(0, shapeHeight);
        ctx.closePath();
        break;

      case 'square':
        ctx.beginPath();
        ctx.rect(0, 0, Math.min(shapeWidth, shapeHeight), Math.min(shapeWidth, shapeHeight));
        break;

      case 'hexagon':
        ctx.beginPath();
        const hexRadius = Math.min(shapeWidth, shapeHeight) / 2;
        const hexCenterX = shapeWidth / 2;
        const hexCenterY = shapeHeight / 2;
        for (let i = 0; i < 6; i++) {
          const angle = (i * Math.PI) / 3;
          const x = hexCenterX + hexRadius * Math.cos(angle);
          const y = hexCenterY + hexRadius * Math.sin(angle);
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.closePath();
        break;

      case 'pentagon':
        ctx.beginPath();
        const pentRadius = Math.min(shapeWidth, shapeHeight) / 2;
        const pentCenterX = shapeWidth / 2;
        const pentCenterY = shapeHeight / 2;
        for (let i = 0; i < 5; i++) {
          const angle = (i * 2 * Math.PI) / 5 - Math.PI / 2;
          const x = pentCenterX + pentRadius * Math.cos(angle);
          const y = pentCenterY + pentRadius * Math.sin(angle);
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.closePath();
        break;

      case 'octagon':
        ctx.beginPath();
        const octSize = Math.min(shapeWidth, shapeHeight) / 3;
        const octCenterX = shapeWidth / 2;
        const octCenterY = shapeHeight / 2;
        ctx.moveTo(octCenterX + octSize, octCenterY);
        ctx.lineTo(octCenterX + octSize, octCenterY + octSize);
        ctx.lineTo(octCenterX, octCenterY + 2 * octSize);
        ctx.lineTo(octCenterX - octSize, octCenterY + octSize);
        ctx.lineTo(octCenterX - 2 * octSize, octCenterY);
        ctx.lineTo(octCenterX - octSize, octCenterY - octSize);
        ctx.lineTo(octCenterX, octCenterY - 2 * octSize);
        ctx.lineTo(octCenterX + octSize, octCenterY - octSize);
        ctx.closePath();
        break;

      case 'diamond':
        ctx.beginPath();
        ctx.moveTo(shapeWidth / 2, 0);
        ctx.lineTo(shapeWidth, shapeHeight / 2);
        ctx.lineTo(shapeWidth / 2, shapeHeight);
        ctx.lineTo(0, shapeHeight / 2);
        ctx.closePath();
        break;

      case 'star':
        ctx.beginPath();
        const starRadius = Math.min(shapeWidth, shapeHeight) / 2;
        const starCenterX = shapeWidth / 2;
        const starCenterY = shapeHeight / 2;
        for (let i = 0; i < 10; i++) {
          const angle = (i * Math.PI) / 5;
          const radius = i % 2 === 0 ? starRadius : starRadius * 0.5;
          const x = starCenterX + radius * Math.cos(angle);
          const y = starCenterY + radius * Math.sin(angle);
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.closePath();
        break;

      case 'heart':
        ctx.beginPath();
        const heartWidth = shapeWidth * 0.8;
        const heartHeight = shapeHeight * 0.8;
        const heartX = (shapeWidth - heartWidth) / 2;
        const heartY = (shapeHeight - heartHeight) / 2;
        ctx.moveTo(heartX + heartWidth / 2, heartY + heartHeight / 4);
        ctx.bezierCurveTo(
          heartX + heartWidth, heartY,
          heartX + heartWidth, heartY + heartHeight / 2,
          heartX + heartWidth / 2, heartY + heartHeight
        );
        ctx.bezierCurveTo(
          heartX, heartY + heartHeight / 2,
          heartX, heartY,
          heartX + heartWidth / 2, heartY + heartHeight / 4
        );
        ctx.closePath();
        break;

      case 'oval':
        ctx.beginPath();
        ctx.ellipse(shapeWidth / 2, shapeHeight / 2, shapeWidth / 2, shapeHeight / 2, 0, 0, 2 * Math.PI);
        break;

      case 'speech-bubble':
        ctx.beginPath();
        const bubbleRadius = 8;
        ctx.moveTo(bubbleRadius, 0);
        ctx.lineTo(shapeWidth - bubbleRadius, 0);
        ctx.quadraticCurveTo(shapeWidth, 0, shapeWidth, bubbleRadius);
        ctx.lineTo(shapeWidth, shapeHeight - bubbleRadius - 10);
        ctx.quadraticCurveTo(shapeWidth, shapeHeight - 10, shapeWidth - bubbleRadius, shapeHeight - 10);
        ctx.lineTo(shapeWidth / 3 + 10, shapeHeight - 10);
        ctx.lineTo(shapeWidth / 3, shapeHeight);
        ctx.lineTo(shapeWidth / 3 - 10, shapeHeight - 10);
        ctx.lineTo(bubbleRadius, shapeHeight - 10);
        ctx.quadraticCurveTo(0, shapeHeight - 10, 0, shapeHeight - bubbleRadius - 10);
        ctx.lineTo(0, bubbleRadius);
        ctx.quadraticCurveTo(0, 0, bubbleRadius, 0);
        ctx.closePath();
        break;

      case 'thought-bubble':
        ctx.beginPath();
        ctx.ellipse(shapeWidth / 2, shapeHeight / 2, shapeWidth / 2, shapeHeight / 2, 0, 0, 2 * Math.PI);
        // Add thought bubbles
        ctx.moveTo(shapeWidth * 0.7, shapeHeight * 0.3);
        ctx.arc(shapeWidth * 0.7, shapeHeight * 0.3, 8, 0, 2 * Math.PI);
        ctx.moveTo(shapeWidth * 0.8, shapeHeight * 0.2);
        ctx.arc(shapeWidth * 0.8, shapeHeight * 0.2, 6, 0, 2 * Math.PI);
        ctx.moveTo(shapeWidth * 0.85, shapeHeight * 0.15);
        ctx.arc(shapeWidth * 0.85, shapeHeight * 0.15, 4, 0, 2 * Math.PI);
        break;

      default:
        ctx.beginPath();
        ctx.rect(0, 0, shapeWidth, shapeHeight);
        break;
    }
  };

  const drawShapeWithImageFill = (ctx: CanvasRenderingContext2D, layer: Layer, shapeWidth: number, shapeHeight: number, isSelected: boolean) => {
    if (!layer.imageFill || !layer._imageCache) return;

    const image = layer._imageCache as HTMLImageElement;
    const { imageFill } = layer;

    // Create clipping path for the shape
    ctx.save();
    drawShapePath(ctx, layer, shapeWidth, shapeHeight);
    ctx.clip();

    // Calculate image transformation
    const imageDimensions = { width: image.naturalWidth, height: image.naturalHeight };
    const shapeDimensions = { width: shapeWidth, height: shapeHeight };

    const transform = calculateImageTransform(
      imageDimensions,
      shapeDimensions,
      imageFill.aspectRatio,
      imageFill.position,
      imageFill.offset
    );

    // Draw the image
    const { crop, scale } = transform;
    const scaledWidth = crop.width * scale;
    const scaledHeight = crop.height * scale;

    ctx.drawImage(
      image,
      crop.x, crop.y, crop.width, crop.height, // Source rectangle
      -scaledWidth / 2 + imageFill.offset.x, -scaledHeight / 2 + imageFill.offset.y, scaledWidth, scaledHeight // Destination rectangle
    );

    ctx.restore();

    // Draw shape outline if selected
    if (isSelected) {
      ctx.strokeStyle = '#3b82f6';
      ctx.lineWidth = 2;
      ctx.setLineDash([]);
      drawShapePath(ctx, layer, shapeWidth, shapeHeight);
      ctx.stroke();
    }
  };

  // Smart snapping visual feedback
  const drawSnappingFeedback = (ctx: CanvasRenderingContext2D, shape: Layer, previewImage: HTMLImageElement | null) => {
    const shapeX = shape.x || 0;
    const shapeY = shape.y || 0;
    const shapeWidth = shape.width || 100;
    const shapeHeight = shape.height || 100;

    ctx.save();

    // Draw highlight border around the shape
    ctx.strokeStyle = '#10b981'; // Green highlight
    ctx.lineWidth = 3;
    ctx.setLineDash([8, 4]);
    ctx.strokeRect(shapeX - 2, shapeY - 2, shapeWidth + 4, shapeHeight + 4);

    // Draw shape outline with glow effect
    ctx.shadowColor = '#10b981';
    ctx.shadowBlur = 10;
    ctx.strokeStyle = '#10b981';
    ctx.lineWidth = 2;
    ctx.setLineDash([]);
    drawShapePath(ctx, shape, shapeWidth, shapeHeight);
    ctx.stroke();

    // Draw preview of the image if available
    if (previewImage && previewImage.complete) {
      ctx.save();
      // Position preview in top-right corner of shape
      const previewSize = 60;
      const previewX = shapeX + shapeWidth - previewSize - 10;
      const previewY = shapeY + 10;

      // Draw preview background
      ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
      ctx.fillRect(previewX - 5, previewY - 5, previewSize + 10, previewSize + 10);
      ctx.strokeStyle = '#10b981';
      ctx.lineWidth = 2;
      ctx.strokeRect(previewX - 5, previewY - 5, previewSize + 10, previewSize + 10);

      // Draw preview image
      ctx.drawImage(previewImage, previewX, previewY, previewSize, previewSize);
      ctx.restore();
    }

    // Draw instruction text
    ctx.fillStyle = '#10b981';
    ctx.font = 'bold 14px Arial';
    ctx.textAlign = 'center';
    const textX = shapeX + shapeWidth / 2;
    const textY = shapeY + shapeHeight + 25;
    ctx.fillText('Drop to apply image', textX, textY);

    ctx.restore();
  };

  // Context menu handlers
  const handleContextMenu = (e: React.MouseEvent<HTMLCanvasElement>) => {
    e.preventDefault();
    const mousePos = getMousePos(e);

    // Find the layer under the cursor
    const clickedLayer = layers.find(layer => {
      const layerX = layer.x || 0;
      const layerY = layer.y || 0;
      const width = layer.width || 100;
      const height = layer.height || 100;

      return mousePos.x >= layerX && mousePos.x <= layerX + width &&
             mousePos.y >= layerY && mousePos.y <= layerY + height;
    });

    if (clickedLayer) {
      onObjectSelect(clickedLayer);
      setContextMenu({
        x: e.clientX,
        y: e.clientY,
        layer: clickedLayer
      });
    } else {
      // Right-click on empty canvas
      setContextMenu({
        x: e.clientX,
        y: e.clientY,
        layer: null
      });
    }
  };

  const closeContextMenu = () => {
    setContextMenu(null);
  };

  const handleDelete = () => {
    if (contextMenu?.layer) {
      const updatedLayers = layers.filter(layer => layer.id !== contextMenu.layer!.id);
      onLayersChange(updatedLayers);
      onObjectSelect(null);
    }
  };

  const handleDuplicate = () => {
    if (contextMenu?.layer) {
      const duplicatedLayer: Layer = {
        ...contextMenu.layer,
        id: Date.now().toString(),
        x: (contextMenu.layer.x || 0) + 20,
        y: (contextMenu.layer.y || 0) + 20
      };
      onLayersChange([...layers, duplicatedLayer]);
      onObjectSelect(duplicatedLayer);
    }
  };

  const handleBringToFront = () => {
    if (contextMenu?.layer) {
      const updatedLayers = layers.filter(layer => layer.id !== contextMenu.layer!.id);
      updatedLayers.push(contextMenu.layer);
      onLayersChange(updatedLayers);
    }
  };

  const handleSendToBack = () => {
    if (contextMenu?.layer) {
      const updatedLayers = layers.filter(layer => layer.id !== contextMenu.layer!.id);
      updatedLayers.unshift(contextMenu.layer);
      onLayersChange(updatedLayers);
    }
  };

  const handleToggleVisibility = () => {
    if (contextMenu?.layer) {
      const updatedLayers = layers.map(layer =>
        layer.id === contextMenu.layer!.id
          ? { ...layer, visible: layer.visible !== false ? false : true }
          : layer
      );
      onLayersChange(updatedLayers);
    }
  };

  const handleToggleLock = () => {
    if (contextMenu?.layer) {
      const updatedLayers = layers.map(layer =>
        layer.id === contextMenu.layer!.id
          ? { ...layer, locked: !layer.locked }
          : layer
      );
      onLayersChange(updatedLayers);
    }
  };

  const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const mousePos = getMousePos(e);

    // Check if clicking on rotation handle first
    if (selectedObject) {
      const centerX = (selectedObject.x || 0) + (selectedObject.width || 100) / 2;
      const centerY = (selectedObject.y || 0) - 20;

      if (Math.abs(mousePos.x - centerX) < 20 && Math.abs(mousePos.y - centerY) < 20) {
        setIsRotating(true);
        setLastMousePos(mousePos);
        return;
      }
    }

    // Check if clicking on a resize handle
    if (selectedObject) {
      const handle = getResizeHandle(selectedObject, mousePos.x, mousePos.y);
      if (handle) {
        setIsResizing(true);
        setResizeHandle(handle);
        setLastMousePos(mousePos);
        return;
      }
    }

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
      onObjectSelect(clickedLayer);
      setIsDragging(true);
      setDragOffset({
        x: mousePos.x - (clickedLayer.x || 0),
        y: mousePos.y - (clickedLayer.y || 0)
      });
    } else {
      onObjectSelect(null);
    }
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const mousePos = getMousePos(e);

    if (isRotating && selectedObject) {
      // Calculate rotation angle
      const centerX = (selectedObject.x || 0) + (selectedObject.width || 100) / 2;
      const centerY = (selectedObject.y || 0) + (selectedObject.height || 100) / 2;

      const deltaX = mousePos.x - centerX;
      const deltaY = mousePos.y - centerY;

      // Calculate angle in degrees (0-360)
      let angle = Math.atan2(deltaY, deltaX) * (180 / Math.PI) + 90; // +90 to make 0° point upward
      if (angle < 0) angle += 360;
      if (angle > 360) angle -= 360;

      const updatedLayers = layers.map(layer => {
        if (layer.id === selectedObject.id) {
          return {
            ...layer,
            rotation: Math.round(angle)
          };
        }
        return layer;
      });

      onLayersChange(updatedLayers);
    } else if (isResizing && selectedObject) {
      const deltaX = mousePos.x - lastMousePos.x;
      const deltaY = mousePos.y - lastMousePos.y;

      const updatedLayers = layers.map(layer => {
        if (layer.id === selectedObject.id) {
          let newWidth = layer.width || 100;
          let newHeight = layer.height || 100;
          let newX = layer.x || 0;
          let newY = layer.y || 0;

          if (resizeHandle.includes('e')) newWidth += deltaX;
          if (resizeHandle.includes('s')) newHeight += deltaY;
          if (resizeHandle.includes('w')) {
            newWidth -= deltaX;
            newX += deltaX;
          }
          if (resizeHandle.includes('n')) {
            newHeight -= deltaY;
            newY += deltaY;
          }

          return {
            ...layer,
            x: Math.max(0, newX),
            y: Math.max(0, newY),
            width: Math.max(20, newWidth),
            height: Math.max(20, newHeight)
          };
        }
        return layer;
      });

      onLayersChange(updatedLayers);
      setLastMousePos(mousePos);
    } else if (isDragging && selectedObject) {
      const newX = snapToGridValue(mousePos.x - dragOffset.x);
      const newY = snapToGridValue(mousePos.y - dragOffset.y);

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

      onLayersChange(updatedLayers);
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
    setIsResizing(false);
    setResizeHandle('');
    setIsRotating(false);
  };

  const handleDrop = async (e: React.DragEvent<HTMLCanvasElement>) => {
    e.preventDefault();

    // Reset drag state
    setIsDragOver(false);
    setDragOverShape(null);
    setDraggedAsset(null);
    setImagePreview(null);

    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const baseX = e.clientX - rect.left;
    const baseY = e.clientY - rect.top;

    // Check if drag data exists
    const dragData = e.dataTransfer.getData('application/json');
    if (!dragData || dragData.trim() === '') {
      console.warn('No drag data found');
      return;
    }

    try {
      const data = JSON.parse(dragData);

      // Validate data structure
      if (!data || typeof data !== 'object') {
        console.error('Invalid drag data: not an object');
        return;
      }

      if (!data.type || typeof data.type !== 'string') {
        console.error('Invalid drag data: missing or invalid type');
        return;
      }

      // Check for smart snapping: image dropped on shape
      if (snappingEnabled && isImageAsset(data)) {
        const shape = detectShapeAtPoint(baseX, baseY);
        if (shape && shape.type === 'shape') {
          // Apply image as fill to the shape
          await applyImageToShape(data, shape);
          return;
        }
      }

      // Ensure coordinates are within canvas bounds
      const canvasWidth = canvas.width;
      const canvasHeight = canvas.height;
      const clampedX = Math.max(0, Math.min(baseX, canvasWidth - 50));
      const clampedY = Math.max(0, Math.min(baseY, canvasHeight - 50));

      if (data.type === 'text') {
        const newLayer: Layer = {
          id: Date.now().toString(),
          type: 'text',
          x: clampedX,
          y: clampedY,
          content: data.content || data.name || 'Click to edit text',
          fontSize: data.fontSize || 16,
          fontFamily: data.fontFamily || 'Arial',
          color: data.color || '#000000',
          width: data.width || 200,
          height: data.height || 50,
          visible: true,
          locked: false
        };
        onLayersChange([...layers, newLayer]);
      } else if (data.type === 'shape') {
        const newLayer: Layer = {
          id: Date.now().toString(),
          type: 'shape',
          x: clampedX,
          y: clampedY,
          shape: data.shape || 'rectangle',
          name: data.name || 'Shape',
          width: data.width || 100,
          height: data.height || 100,
          fill: data.fill || '#e5e7eb',
          stroke: data.stroke || '#000000',
          borderRadius: data.borderRadius || 0,
          visible: true,
          locked: false
        };
        onLayersChange([...layers, newLayer]);
      } else if (data.type === 'icon') {
        const newLayer: Layer = {
          id: Date.now().toString(),
          type: 'icon',
          x: clampedX,
          y: clampedY,
          icon: data.icon || data.name || '📍',
          name: data.name || 'Icon',
          width: data.width || 50,
          height: data.height || 50,
          color: data.color || '#000000',
          visible: true,
          locked: false
        };
        onLayersChange([...layers, newLayer]);
      } else if (data.type === 'image') {
        const newLayer: Layer = {
          id: Date.now().toString(),
          type: 'image',
          x: clampedX,
          y: clampedY,
          name: data.name || 'Image',
          width: data.width || 200,
          height: data.height || 150,
          emoji: data.emoji || '🖼️',
          visible: true,
          locked: false
        };
        onLayersChange([...layers, newLayer]);
      } else if (data.type === 'template') {
        const newLayer: Layer = {
          id: Date.now().toString(),
          type: 'template',
          x: clampedX,
          y: clampedY,
          name: data.name || 'Template',
          width: data.width || 300,
          height: data.height || 200,
          file_url: data.file_url,
          thumbnail: data.thumbnail,
          visible: true,
          locked: false
        };
        onLayersChange([...layers, newLayer]);
      } else {
        console.warn(`Unsupported drag data type: ${data.type}`);
      }
    } catch (error) {
      console.error('Error parsing dropped data:', error);

      // Try to handle plain text drag data as fallback
      try {
        const textData = e.dataTransfer.getData('text/plain');
        if (textData && textData.trim()) {
          const newLayer: Layer = {
            id: Date.now().toString(),
            type: 'text',
            x: baseX,
            y: baseY,
            content: textData,
            fontSize: 16,
            fontFamily: 'Arial',
            color: '#000000',
            width: 200,
            height: 50,
            visible: true,
            locked: false
          };
          onLayersChange([...layers, newLayer]);
          console.log('Successfully created text layer from plain text drag data');
          return;
        }
      } catch (fallbackError) {
        console.error('Fallback text parsing also failed:', fallbackError);
      }

      // Show user-friendly error message (you could integrate with a toast notification system)
      alert('Unable to process the dropped item. Please try dragging a supported asset from the library.');
    }
  };

  // Smart snapping function
  const applyImageToShape = async (imageAsset: any, targetShape: Layer) => {
    try {
      const imageUrl = getImageUrl(imageAsset);
      if (!imageUrl) {
        console.error('No image URL found in asset');
        return;
      }

      // Load image dimensions
      const imageDimensions = await loadImageDimensions(imageUrl);
      const shapeDimensions = {
        width: targetShape.width || 100,
        height: targetShape.height || 100
      };

      // Calculate optimal transform
      const transform = calculateImageTransform(
        imageDimensions,
        shapeDimensions,
        'fit', // Default to fit mode
        { x: 0.5, y: 0.5 }, // Center the image
        { x: 0, y: 0 } // No offset initially
      );

      // Update the shape with image fill
      const updatedLayers = layers.map(layer => {
        if (layer.id === targetShape.id) {
          return {
            ...layer,
            imageFill: {
              imageUrl,
              aspectRatio: 'fit' as const,
              position: { x: 0.5, y: 0.5 },
              scale: transform.scale,
              offset: { x: 0, y: 0 }
            }
          };
        }
        return layer;
      });

      onLayersChange(updatedLayers);
      console.log('Successfully applied image to shape');
    } catch (error) {
      console.error('Error applying image to shape:', error);
      alert('Failed to apply image to shape. Please try again.');
    }
  };

  const handleDragOver = (e: React.DragEvent<HTMLCanvasElement>) => {
    e.preventDefault();

    if (!snappingEnabled) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    // Try to get dragged asset data
    let draggedAssetData = null;
    try {
      const dragData = e.dataTransfer.getData('application/json');
      if (dragData) {
        draggedAssetData = JSON.parse(dragData);
      }
    } catch (error) {
      // Ignore parsing errors
    }

    if (draggedAssetData && isImageAsset(draggedAssetData)) {
      const shape = detectShapeAtPoint(mouseX, mouseY);
      setDragOverShape(shape);
      setDraggedAsset(draggedAssetData);
      setIsDragOver(true);

      // Create image preview for visual feedback
      const imageUrl = getImageUrl(draggedAssetData);
      if (imageUrl && !imagePreview) {
        createImagePreview(imageUrl, 50).then(setImagePreview).catch(console.error);
      }
    } else {
      setDragOverShape(null);
      setDraggedAsset(null);
      setIsDragOver(false);
    }
  };

  return (
    <div className="flex-1 bg-gray-100 flex items-center justify-center p-8">
      <div className="bg-white shadow-lg rounded-lg overflow-hidden">
        {/* Grid Controls */}
        <div className="bg-gray-50 border-b border-gray-200 px-4 py-2 flex items-center gap-4">
          <button
            onClick={() => setShowGrid(!showGrid)}
            className={`px-3 py-1 text-xs rounded ${showGrid ? 'bg-blue-100 text-blue-700' : 'bg-gray-200 text-gray-600'}`}
          >
            {showGrid ? 'Hide Grid' : 'Show Grid'}
          </button>
          <button
            onClick={() => setSnapToGrid(!snapToGrid)}
            className={`px-3 py-1 text-xs rounded ${snapToGrid ? 'bg-blue-100 text-blue-700' : 'bg-gray-200 text-gray-600'}`}
          >
            {snapToGrid ? 'Snap: ON' : 'Snap: OFF'}
          </button>
          <button
            onClick={() => setSnappingEnabled(!snappingEnabled)}
            className={`px-3 py-1 text-xs rounded ${snappingEnabled ? 'bg-green-100 text-green-700' : 'bg-gray-200 text-gray-600'}`}
            title="Smart snapping for images to shapes"
          >
            {snappingEnabled ? 'Smart Snap: ON' : 'Smart Snap: OFF'}
          </button>
          <div className="flex items-center gap-2">
            <span className="text-xs text-gray-600">Grid Size:</span>
            <select
              value={gridSize}
              onChange={(e) => setGridSize(Number(e.target.value))}
              className="text-xs border border-gray-300 rounded px-2 py-1"
            >
              <option value={10}>10px</option>
              <option value={20}>20px</option>
              <option value={25}>25px</option>
              <option value={50}>50px</option>
            </select>
          </div>
        </div>

        <canvas
          ref={canvasRef}
          className={`block ${isDragging || isResizing ? 'cursor-move' : isRotating ? 'cursor-grab' : 'cursor-crosshair'}`}
          style={{ width: '800px', height: '600px' }}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          onContextMenu={handleContextMenu}
          onDrop={handleDrop}
          onDragOver={handleDragOver}
        />
      </div>

      {/* Context Menu */}
      {contextMenu && (
        <ContextMenu
          x={contextMenu.x}
          y={contextMenu.y}
          layer={contextMenu.layer}
          onClose={closeContextMenu}
          onDelete={handleDelete}
          onDuplicate={handleDuplicate}
          onBringToFront={handleBringToFront}
          onSendToBack={handleSendToBack}
          onToggleVisibility={handleToggleVisibility}
          onToggleLock={handleToggleLock}
        />
      )}
    </div>
  );
}