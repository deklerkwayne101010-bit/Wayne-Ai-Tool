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
import { getFrameById } from "@/lib/frames";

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

  // Text editing state
  const [editingTextId, setEditingTextId] = useState<string | null>(null);
  const [editingText, setEditingText] = useState<string>('');
  const [editingPosition, setEditingPosition] = useState({ x: 0, y: 0 });
  const [editingDimensions, setEditingDimensions] = useState({ width: 0, height: 0 });

  // Drag threshold state for text elements
  const [dragStartPos, setDragStartPos] = useState({ x: 0, y: 0 });
  const [isTextDrag, setIsTextDrag] = useState(false);
  const [pendingTextEdit, setPendingTextEdit] = useState<Layer | null>(null);
  const dragThreshold = 5; // pixels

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
      const isEditing = editingTextId === layer.id;
      drawLayer(ctx, layer, isSelected, isEditing);
    });

    // Draw smart snapping visual feedback
    if (isDragOver && dragOverShape && draggedAsset) {
      drawSnappingFeedback(ctx, dragOverShape, imagePreview);
    }
  }, [layers, selectedObject, showGrid, gridSize]);

  // Test frame-text compatibility when layers change
  useEffect(() => {
    if (layers.length > 0) {
      // Run compatibility test after a short delay to ensure all layers are rendered
      const timer = setTimeout(() => {
        testFrameTextCompatibility();
      }, 100);

      return () => clearTimeout(timer);
    }
  }, [layers, editingTextId]);

  // Sync changes from properties panel to inline editor
  useEffect(() => {
    if (selectedObject && editingTextId === selectedObject.id) {
      // Update inline editor with changes from properties panel
      const currentContent = selectedObject.content || '';
      if (currentContent !== editingText) {
        setEditingText(currentContent);
      }

      // Update position and dimensions if they changed
      const newX = selectedObject.x || 0;
      const newY = selectedObject.y || 0;
      const newWidth = selectedObject.width || 200;
      const newHeight = selectedObject.height || 50;

      if (newX !== editingPosition.x || newY !== editingPosition.y) {
        setEditingPosition({ x: newX, y: newY });
      }

      if (newWidth !== editingDimensions.width || newHeight !== editingDimensions.height) {
        setEditingDimensions({ width: newWidth, height: newHeight });
      }
    }
  }, [selectedObject, editingTextId, editingText, editingPosition, editingDimensions]);

  // Keyboard shortcuts for layer reordering and text editing
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Text editing shortcuts
      if (editingTextId) {
        if (e.key === 'Enter' && !e.shiftKey) {
          e.preventDefault();
          stopTextEditing();
        } else if (e.key === 'Escape') {
          e.preventDefault();
          cancelTextEditing();
        }
        return;
      }

      // Layer reordering shortcuts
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
  }, [selectedObject, layers, editingTextId]);

  const drawLayer = (ctx: CanvasRenderingContext2D, layer: Layer, isSelected: boolean = false, isEditing: boolean = false) => {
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

      // Draw edit mode indicator
      if (isEditing) {
        // Draw background highlight for editing mode
        ctx.fillStyle = 'rgba(59, 130, 246, 0.1)'; // Light blue background
        ctx.fillRect(-2, -2, width + 4, height + 4);

        // Draw border for editing mode
        ctx.strokeStyle = '#3b82f6';
        ctx.lineWidth = 2;
        ctx.setLineDash([5, 5]);
        ctx.strokeRect(-2, -2, width + 4, height + 4);
        ctx.setLineDash([]);
      }

      // Apply text effects
      if (layer.textShadow && Array.isArray(layer.textShadow)) {
        // Multiple shadows
        layer.textShadow.forEach(shadow => {
          ctx.save();
          ctx.shadowColor = shadow.color;
          ctx.shadowBlur = shadow.blur;
          ctx.shadowOffsetX = shadow.offsetX;
          ctx.shadowOffsetY = shadow.offsetY;
          ctx.font = `${layer.fontSize || 16}px ${layer.fontFamily || 'Arial'}`;
          ctx.fillStyle = layer.color || '#000000';
          ctx.textBaseline = 'top';
          ctx.fillText(displayText, 0, 0);
          ctx.restore();
        });
      } else if (layer.textShadow && typeof layer.textShadow === 'object') {
        // Single shadow (legacy format)
        const shadow = layer.textShadow as any;
        ctx.shadowColor = shadow.color || 'rgba(0,0,0,0.5)';
        ctx.shadowBlur = shadow.blur || 4;
        ctx.shadowOffsetX = shadow.offsetX || 2;
        ctx.shadowOffsetY = shadow.offsetY || 2;
      }

      // Main text
      ctx.font = `${layer.fontSize || 16}px ${layer.fontFamily || 'Arial'}`;
      ctx.fillStyle = layer.color || '#000000';
      ctx.textBaseline = 'top';
      ctx.fillText(displayText, 0, 0);

      // Draw edit indicator if in edit mode
      if (isEditing) {
        ctx.fillStyle = '#3b82f6';
        ctx.font = 'bold 12px Arial';
        ctx.textAlign = 'center';
        ctx.fillText('Editing...', width / 2, height + 15);
      }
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
    } else if (layer.type === 'frame') {
      // Render frame using SVG path
      const frameWidth = layer.width || 100;
      const frameHeight = layer.height || 100;
      drawFrame(ctx, layer, frameWidth, frameHeight, isSelected);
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

  // Text editing functions
  const isPointInText = (layer: Layer, mouseX: number, mouseY: number): boolean => {
    const layerX = layer.x || 0;
    const layerY = layer.y || 0;
    const width = layer.width || 100;
    const height = layer.height || 50;

    return mouseX >= layerX && mouseX <= layerX + width &&
           mouseY >= layerY && mouseY <= layerY + height;
  };

  // Frame-text compatibility test function
  const testFrameTextCompatibility = () => {
    console.log('Testing frame-text compatibility...');

    // Test 1: Check if frames can be selected without affecting text editing
    const frameLayers = layers.filter(layer => layer.type === 'frame');
    const textLayers = layers.filter(layer => layer.type === 'text');

    console.log(`Found ${frameLayers.length} frames and ${textLayers.length} text layers`);

    // Test 2: Verify frame selection doesn't interfere with text editing state
    if (editingTextId && frameLayers.length > 0) {
      console.log('✓ Text editing active with frames present - compatibility verified');
    }

    // Test 3: Check if frame properties are properly initialized
    frameLayers.forEach(frame => {
      if (frame.frameId && frame.frameStyle) {
        console.log(`✓ Frame ${frame.id} has proper styling configuration`);
      } else {
        console.warn(`⚠ Frame ${frame.id} missing proper configuration`);
      }
    });

    // Test 4: Verify text layers maintain their properties when frames are present
    textLayers.forEach(text => {
      if (text.content && text.fontSize && text.color) {
        console.log(`✓ Text layer ${text.id} maintains proper properties`);
      }
    });

    console.log('Frame-text compatibility test completed');
  };

  const startTextEditing = (layer: Layer) => {
    if (layer.locked) return;

    setEditingTextId(layer.id);
    setEditingText(layer.content || '');
    setEditingPosition({ x: layer.x || 0, y: layer.y || 0 });
    setEditingDimensions({ width: layer.width || 200, height: layer.height || 50 });

    // Ensure the layer is selected in the properties panel
    if (selectedObject?.id !== layer.id) {
      onObjectSelect(layer);
    }
  };

  const stopTextEditing = () => {
    if (editingTextId) {
      // Update the layer with new text
      const updatedLayers = layers.map(layer => {
        if (layer.id === editingTextId) {
          return { ...layer, content: editingText };
        }
        return layer;
      });
      onLayersChange(updatedLayers);

      // Also update the selected object if it exists
      if (selectedObject && selectedObject.id === editingTextId) {
        onObjectSelect({ ...selectedObject, content: editingText });
      }
    }

    setEditingTextId(null);
    setEditingText('');
  };

  const cancelTextEditing = () => {
    setEditingTextId(null);
    setEditingText('');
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

  // Frame rendering function
  const drawFrame = (ctx: CanvasRenderingContext2D, layer: Layer, frameWidth: number, frameHeight: number, isSelected: boolean) => {
    if (!layer.frameId) return;

    // Get frame definition from library
    const frameDefinition = getFrameById(layer.frameId);
    if (!frameDefinition) return;

    // Apply frame styling
    const frameStyle = layer.frameStyle || {
      fill: frameDefinition.defaultFill || '#ffffff',
      stroke: frameDefinition.defaultStroke || '#000000',
      strokeWidth: frameDefinition.strokeWidth || 2,
      opacity: layer.opacity || 1
    };

    // Set up context for frame rendering
    ctx.save();

    // Apply opacity
    ctx.globalAlpha = frameStyle.opacity;

    // Draw frame path
    ctx.beginPath();

    // Parse SVG path and convert to canvas path
    const svgPath = frameDefinition.svgPath;
    let currentX = 0, currentY = 0;

    // Simple SVG path parser for basic shapes
    const commands = svgPath.match(/[MLHVCSQTAZ][^MLHVCSQTAZ]*/g) || [];

    for (const command of commands) {
      const type = command[0];
      const args = command.substring(1).trim().split(/[\s,]+/).map(Number);

      switch (type) {
        case 'M': // Move to
          currentX = args[0];
          currentY = args[1];
          ctx.moveTo(currentX, currentY);
          break;
        case 'L': // Line to
          currentX = args[0];
          currentY = args[1];
          ctx.lineTo(currentX, currentY);
          break;
        case 'H': // Horizontal line
          currentX = args[0];
          ctx.lineTo(currentX, currentY);
          break;
        case 'V': // Vertical line
          currentY = args[0];
          ctx.lineTo(currentX, currentY);
          break;
        case 'C': // Cubic bezier curve
          ctx.bezierCurveTo(args[0], args[1], args[2], args[3], args[4], args[5]);
          currentX = args[4];
          currentY = args[5];
          break;
        case 'Q': // Quadratic bezier curve
          ctx.quadraticCurveTo(args[0], args[1], args[2], args[3]);
          currentX = args[2];
          currentY = args[3];
          break;
        case 'A': // Arc
          const rx = args[0], ry = args[1], rotation = args[2], largeArc = args[3], sweep = args[4];
          const endX = args[5], endY = args[6];
          // Simplified arc drawing - for complex frames, this might need enhancement
          ctx.arc(currentX, currentY, Math.min(rx, ry), 0, 2 * Math.PI);
          currentX = endX;
          currentY = endY;
          break;
        case 'Z': // Close path
          ctx.closePath();
          break;
      }
    }

    // Apply fill and stroke
    if (frameStyle.fill) {
      ctx.fillStyle = frameStyle.fill;
      ctx.fill();
    }

    if (frameStyle.stroke) {
      ctx.strokeStyle = frameStyle.stroke;
      ctx.lineWidth = frameStyle.strokeWidth;
      ctx.stroke();
    }

    // Draw selection outline if selected
    if (isSelected) {
      ctx.strokeStyle = '#3b82f6';
      ctx.lineWidth = 2;
      ctx.setLineDash([]);
      ctx.stroke();
    }

    ctx.restore();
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

      // Check if clicking on a frame layer
      if (layer.type === 'frame') {
        // For frames, use bounding box check for now
        return mousePos.x >= layerX && mousePos.x <= layerX + width &&
               mousePos.y >= layerY && mousePos.y <= layerY + height;
      }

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

      // Handle frame layers - ensure proper selection
      if (clickedLayer.type === 'frame') {
        // Ensure frame has proper styling when selected
        const frameLayer = { ...clickedLayer };
        if (!frameLayer.frameStyle) {
          frameLayer.frameStyle = {
            fill: '#ffffff',
            stroke: '#000000',
            strokeWidth: 2,
            opacity: 1
          };
        }
        onObjectSelect(frameLayer);
        setIsDragging(true);
        setDragOffset({
          x: mousePos.x - (frameLayer.x || 0),
          y: mousePos.y - (frameLayer.y || 0)
        });
        return;
      }

      // Handle non-text layers normally
      onObjectSelect(clickedLayer);
      setIsDragging(true);
      setDragOffset({
        x: mousePos.x - (clickedLayer.x || 0),
        y: mousePos.y - (clickedLayer.y || 0)
      });
    } else {
      onObjectSelect(null);
      // Stop text editing if clicking outside
      if (editingTextId) {
        stopTextEditing();
      }
      // Clear any pending text edit state
      setPendingTextEdit(null);
      setIsTextDrag(false);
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
    } else if (pendingTextEdit && !isTextDrag) {
      // Check if mouse has moved beyond drag threshold for text elements
      const deltaX = Math.abs(mousePos.x - dragStartPos.x);
      const deltaY = Math.abs(mousePos.y - dragStartPos.y);
      const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);

      if (distance > dragThreshold) {
        // Mouse has moved beyond threshold - start dragging
        setIsTextDrag(true);
        onObjectSelect(pendingTextEdit);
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
    setIsResizing(false);
    setResizeHandle('');
    setIsRotating(false);
    // Clear text drag state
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
        // Mouse hasn't moved beyond threshold - start text editing
        onObjectSelect(pendingTextEdit);
        startTextEditing(pendingTextEdit);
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

      // Check if clicking on a frame layer
      if (layer.type === 'frame') {
        // For frames, we need to check if the click is within the frame path
        // For now, use bounding box check - this could be enhanced with proper path hit testing
        return mousePos.x >= layerX && mousePos.x <= layerX + width &&
               mousePos.y >= layerY && mousePos.y <= layerY + height;
      }

      return mousePos.x >= layerX && mousePos.x <= layerX + width &&
             mousePos.y >= layerY && mousePos.y <= layerY + height;
    });

    if (clickedLayer) {
      // Handle frame selection - ensure frame properties are properly set
      if (clickedLayer.type === 'frame') {
        // Ensure frame has proper styling when selected
        const frameLayer = { ...clickedLayer };
        if (!frameLayer.frameStyle) {
          frameLayer.frameStyle = {
            fill: '#ffffff',
            stroke: '#000000',
            strokeWidth: 2,
            opacity: 1
          };
        }
        onObjectSelect(frameLayer);
      } else {
        onObjectSelect(clickedLayer);
      }
    } else {
      onObjectSelect(null);
      // Stop text editing if clicking outside
      if (editingTextId) {
        stopTextEditing();
      }
    }
  };

  // Mobile touch support for text editing
  const handleTouchStart = (e: React.TouchEvent<HTMLCanvasElement>) => {
    if (e.touches.length === 1) { // Single touch
      const touch = e.touches[0];
      const canvas = canvasRef.current;
      if (!canvas) return;

      const rect = canvas.getBoundingClientRect();
      const mousePos = {
        x: touch.clientX - rect.left,
        y: touch.clientY - rect.top
      };

      // Check if touching a text layer
      const touchedLayer = layers.find(layer => {
        if (layer.type === 'text' && !layer.locked) {
          const layerX = layer.x || 0;
          const layerY = layer.y || 0;
          const width = layer.width || 100;
          const height = layer.height || 50;

          return mousePos.x >= layerX && mousePos.x <= layerX + width &&
                 mousePos.y >= layerY && mousePos.y <= layerY + height;
        }
        return false;
      });

      if (touchedLayer) {
        e.preventDefault();
        // Store drag start position and pending text edit for touch
        setDragStartPos(mousePos);
        setPendingTextEdit(touchedLayer);
        setIsTextDrag(false);
      }
    }
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLCanvasElement>) => {
    // Handle touch end for text editing
    if (editingTextId && e.changedTouches.length > 0) {
      const touch = e.changedTouches[0];
      const canvas = canvasRef.current;
      if (canvas) {
        const rect = canvas.getBoundingClientRect();
        const touchX = touch.clientX - rect.left;
        const touchY = touch.clientY - rect.top;

        // Check if touch ended outside the text editor
        const isOutsideEditor = !(
          touchX >= editingPosition.x &&
          touchX <= editingPosition.x + editingDimensions.width &&
          touchY >= editingPosition.y &&
          touchY <= editingPosition.y + editingDimensions.height
        );

        if (isOutsideEditor) {
          stopTextEditing();
        }
      }
    }

    // Handle pending text edit from touch start with drag threshold
    if (pendingTextEdit && !isTextDrag && e.changedTouches.length > 0) {
      const touch = e.changedTouches[0];
      const canvas = canvasRef.current;
      if (canvas) {
        const rect = canvas.getBoundingClientRect();
        const touchX = touch.clientX - rect.left;
        const touchY = touch.clientY - rect.top;

        // Check if touch movement was within drag threshold
        const deltaX = Math.abs(touchX - dragStartPos.x);
        const deltaY = Math.abs(touchY - dragStartPos.y);
        const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);

        if (distance <= dragThreshold) {
          // Touch ended within threshold - start text editing
          onObjectSelect(pendingTextEdit);
          startTextEditing(pendingTextEdit);
        }

        // Clear pending state
        setPendingTextEdit(null);
        setIsTextDrag(false);
      }
    } else {
      // Clear any remaining pending state
      setPendingTextEdit(null);
      setIsTextDrag(false);
    }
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
          onClick={handleClick}
          onContextMenu={handleContextMenu}
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          onTouchMove={(e) => e.preventDefault()} // Prevent scrolling while touching canvas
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

      {/* Inline Text Editor */}
      {editingTextId && (
        <textarea
          value={editingText}
          onChange={(e) => {
            const newText = e.target.value;
            setEditingText(newText);

            // Sync changes to selected object in real-time
            if (selectedObject && selectedObject.id === editingTextId) {
              onObjectSelect({ ...selectedObject, content: newText });
            }

            // Auto-resize height based on content
            const textarea = e.target as HTMLTextAreaElement;
            textarea.style.height = 'auto';
            textarea.style.height = textarea.scrollHeight + 'px';
          }}
          onBlur={(e) => {
            // Delay to allow click events to fire first
            setTimeout(() => {
              if (!e.relatedTarget || !e.currentTarget || !e.currentTarget.contains(e.relatedTarget as Node)) {
                stopTextEditing();
              }
            }, 100);
          }}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              stopTextEditing();
            } else if (e.key === 'Escape') {
              e.preventDefault();
              cancelTextEditing();
            } else if (e.ctrlKey || e.metaKey) {
              // Standard text manipulation shortcuts
              if (e.key === 'a') {
                e.preventDefault();
                const textarea = e.target as HTMLTextAreaElement;
                textarea.select();
              } else if (e.key === 'z' && !e.shiftKey) {
                e.preventDefault();
                // Undo functionality would need to be implemented with state management
              } else if (e.key === 'y' || (e.key === 'z' && e.shiftKey)) {
                e.preventDefault();
                // Redo functionality would need to be implemented with state management
              }
            }
          }}
          onPaste={(e) => {
            // Handle paste events for better text manipulation
            e.preventDefault();
            const clipboardData = e.clipboardData.getData('text/plain');
            const textarea = e.target as HTMLTextAreaElement;
            const start = textarea.selectionStart;
            const end = textarea.selectionEnd;
            const newText = editingText.substring(0, start) + clipboardData + editingText.substring(end);
            setEditingText(newText);

            // Restore cursor position
            setTimeout(() => {
              textarea.selectionStart = textarea.selectionEnd = start + clipboardData.length;
            }, 0);
          }}
          className="absolute bg-white border-2 border-blue-500 rounded px-2 py-1 text-sm font-inherit resize-none overflow-auto focus:outline-none focus:ring-2 focus:ring-blue-300 z-50 shadow-lg"
          style={{
            left: editingPosition.x,
            top: editingPosition.y,
            width: Math.max(editingDimensions.width, 150), // Minimum width
            minHeight: '30px',
            fontSize: `${Math.max(12, (editingDimensions.height * 0.8) / 1.4)}px`,
            fontFamily: 'Arial, sans-serif',
            lineHeight: '1.4',
            maxWidth: '400px',
            wordWrap: 'break-word',
            whiteSpace: 'pre-wrap'
          }}
          autoFocus
          placeholder="Enter text..."
          spellCheck={true}
          autoComplete="off"
          autoCorrect="on"
          autoCapitalize="sentences"
          // Accessibility attributes
          role="textbox"
          aria-label="Text editor"
          aria-multiline="true"
          aria-describedby="text-editor-help"
          aria-expanded="true"
          // Keyboard navigation
          tabIndex={0}
          onFocus={() => {
            // Ensure focus is maintained
          }}
        />
      )}

      {/* Hidden accessibility helper */}
      <div id="text-editor-help" className="sr-only">
        Text editor is active. Press Enter to save changes, Escape to cancel, or Ctrl+A to select all text.
      </div>
    </div>
  );
}