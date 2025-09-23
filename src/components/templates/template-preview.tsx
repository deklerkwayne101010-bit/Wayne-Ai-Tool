"use client";

import React, { useRef, useEffect, useState, useCallback, useMemo } from 'react';
import { Template, Layer } from '@/types/editor';

// Performance optimization: Template cache
const templateCache = new Map<string, { canvas: HTMLCanvasElement; timestamp: number }>();
const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes

// Performance optimization: Intersection Observer for lazy loading
const useIntersectionObserver = (ref: React.RefObject<Element>, options?: IntersectionObserverInit) => {
  const [isIntersecting, setIsIntersecting] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => setIsIntersecting(entry.isIntersecting),
      options
    );

    observer.observe(element);

    return () => {
      observer.unobserve(element);
    };
  }, [ref, options]);

  return isIntersecting;
};

// Performance optimization: Debounced rendering
const useDebounce = (value: any, delay: number) => {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
};

interface TemplatePreviewProps {
  template: Template;
  width?: number;
  height?: number;
  className?: string;
  showCategory?: boolean;
  quality?: 'low' | 'medium' | 'high';
  enableAnimations?: boolean;
}

export function TemplatePreview({
  template,
  width = 400,
  height = 300,
  className = '',
  showCategory = true,
  quality = 'medium',
  enableAnimations = false
}: TemplatePreviewProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const isLoadedRef = useRef(false);
  const [isRendering, setIsRendering] = useState(false);
  const [renderError, setRenderError] = useState<string | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  // Performance optimizations
  const isVisible = useIntersectionObserver(containerRef as React.RefObject<Element>, { threshold: 0.1 });
  const debouncedTemplate = useDebounce(template, 100);

  // Memoized cache key for template
  const cacheKey = useMemo(() => {
    return `${template.id}-${width}-${height}-${quality}`;
  }, [template.id, width, height, quality]);

  // Check cache for existing rendered template
  const getCachedTemplate = useCallback(() => {
    const cached = templateCache.get(cacheKey);
    if (cached && Date.now() - cached.timestamp < CACHE_DURATION) {
      return cached.canvas;
    }
    return null;
  }, [cacheKey]);

  // Cache rendered template
  const cacheTemplate = useCallback((canvas: HTMLCanvasElement) => {
    const clonedCanvas = document.createElement('canvas');
    clonedCanvas.width = canvas.width;
    clonedCanvas.height = canvas.height;

    const ctx = clonedCanvas.getContext('2d');
    if (ctx) {
      ctx.drawImage(canvas, 0, 0);
    }

    templateCache.set(cacheKey, {
      canvas: clonedCanvas,
      timestamp: Date.now()
    });

    // Clean up old cache entries
    if (templateCache.size > 50) {
      const oldestKey = Array.from(templateCache.keys())[0];
      templateCache.delete(oldestKey);
    }
  }, [cacheKey]);

  // Enhanced gradient parsing
  const parseGradient = useCallback((gradientString: string): CanvasGradient | string => {
    if (!gradientString.includes('gradient')) return gradientString;

    const canvas = canvasRef.current;
    if (!canvas) return gradientString;

    const ctx = canvas.getContext('2d');
    if (!ctx) return gradientString;

    try {
      // Parse linear gradient
      const linearMatch = gradientString.match(/linear-gradient\(([^,]+),?\s*(.+)\)/);
      if (linearMatch) {
        const angle = linearMatch[1] || '180deg';
        const stops = linearMatch[2].split(',').map((stop: string) => stop.trim());

        // Convert angle to radians
        let angleRad = 0;
        if (angle.includes('deg')) {
          angleRad = (parseInt(angle) * Math.PI) / 180;
        } else if (angle.includes('rad')) {
          angleRad = parseFloat(angle);
        }

        // Calculate gradient coordinates
        const x1 = Math.round(Math.cos(angleRad + Math.PI) * template.canvasSize.width / 2 + template.canvasSize.width / 2);
        const y1 = Math.round(Math.sin(angleRad + Math.PI) * template.canvasSize.height / 2 + template.canvasSize.height / 2);
        const x2 = Math.round(Math.cos(angleRad) * template.canvasSize.width / 2 + template.canvasSize.width / 2);
        const y2 = Math.round(Math.sin(angleRad) * template.canvasSize.height / 2 + template.canvasSize.height / 2);

        const gradient = ctx.createLinearGradient(x1, y1, x2, y2);

        stops.forEach((stop, index) => {
          const colorMatch = stop.match(/(.+?)(?:\s+(\d+)%?)?$/);
          if (colorMatch) {
            const color = colorMatch[1];
            const position = colorMatch[2] ? parseInt(colorMatch[2]) / 100 : index / (stops.length - 1);
            gradient.addColorStop(position, color);
          }
        });

        return gradient;
      }

      // Parse radial gradient
      const radialMatch = gradientString.match(/radial-gradient\((?:circle\s+)?(?:at\s+([^,]+))?,?\s*(.+)\)/);
      if (radialMatch) {
        const position = radialMatch[1] || 'center';
        const stops = radialMatch[2].split(',').map((stop: string) => stop.trim());

        const gradient = ctx.createRadialGradient(
          template.canvasSize.width / 2, template.canvasSize.height / 2, 0,
          template.canvasSize.width / 2, template.canvasSize.height / 2, Math.min(template.canvasSize.width, template.canvasSize.height) / 2
        );

        stops.forEach((stop, index) => {
          const colorMatch = stop.match(/(.+?)(?:\s+(\d+)%?)?$/);
          if (colorMatch) {
            const color = colorMatch[1];
            const position = colorMatch[2] ? parseInt(colorMatch[2]) / 100 : index / (stops.length - 1);
            gradient.addColorStop(position, color);
          }
        });

        return gradient;
      }
    } catch (error) {
      console.warn('Failed to parse gradient:', gradientString, error);
    }

    return gradientString;
  }, [template.canvasSize]);

  // Enhanced shadow rendering
  const applyShadow = useCallback((ctx: CanvasRenderingContext2D, layer: Layer) => {
    if (layer.shadow) {
      ctx.shadowColor = layer.shadow.color || 'rgba(0,0,0,0.5)';
      ctx.shadowBlur = layer.shadow.blur || 10;
      ctx.shadowOffsetX = layer.shadow.offsetX || 5;
      ctx.shadowOffsetY = layer.shadow.offsetY || 5;
    }
  }, []);

  // Enhanced shape rendering
  const renderShape = useCallback((ctx: CanvasRenderingContext2D, layer: Layer) => {
    if (!layer.shape || !layer.fill) return;

    ctx.save();

    // Apply shadow
    applyShadow(ctx, layer);

    // Parse and apply fill
    const fill = parseGradient(layer.fill);
    ctx.fillStyle = fill;

    // Apply stroke
    if (layer.stroke) {
      ctx.strokeStyle = layer.stroke;
      ctx.lineWidth = layer.strokeWidth || 2;
      ctx.lineCap = layer.strokeCap || 'butt';
      ctx.lineJoin = layer.strokeJoin || 'miter';
    }

    const x = layer.x;
    const y = layer.y;
    const width = layer.width;
    const height = layer.height;
    const borderRadius = layer.borderRadius || 0;

    if (layer.shape === 'rectangle') {
      if (borderRadius > 0) {
        // Draw rounded rectangle with proper border radius
        const radius = Math.min(borderRadius, width / 2, height / 2);
        ctx.beginPath();
        ctx.moveTo(x + radius, y);
        ctx.lineTo(x + width - radius, y);
        ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
        ctx.lineTo(x + width, y + height - radius);
        ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
        ctx.lineTo(x + radius, y + height);
        ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
        ctx.lineTo(x, y + radius);
        ctx.quadraticCurveTo(x, y, x + radius, y);
        ctx.closePath();
        ctx.fill();
        if (layer.stroke) ctx.stroke();
      } else {
        ctx.fillRect(x, y, width, height);
        if (layer.stroke) ctx.strokeRect(x, y, width, height);
      }
    } else if (layer.shape === 'circle') {
      ctx.beginPath();
      ctx.arc(x + width / 2, y + height / 2, Math.min(width, height) / 2, 0, 2 * Math.PI);
      ctx.fill();
      if (layer.stroke) ctx.stroke();
    } else if (layer.shape === 'triangle') {
      ctx.beginPath();
      ctx.moveTo(x + width / 2, y);
      ctx.lineTo(x + width, y + height);
      ctx.lineTo(x, y + height);
      ctx.closePath();
      ctx.fill();
      if (layer.stroke) ctx.stroke();
    } else if (layer.shape === 'diamond') {
      ctx.beginPath();
      ctx.moveTo(x + width / 2, y);
      ctx.lineTo(x + width, y + height / 2);
      ctx.lineTo(x + width / 2, y + height);
      ctx.lineTo(x, y + height / 2);
      ctx.closePath();
      ctx.fill();
      if (layer.stroke) ctx.stroke();
    }

    ctx.restore();
  }, [parseGradient, applyShadow]);

  // Enhanced text rendering with better typography
  const renderText = useCallback((ctx: CanvasRenderingContext2D, layer: Layer) => {
    if (!layer.content) return;

    ctx.save();

    // Apply shadow
    applyShadow(ctx, layer);

    // Enhanced text styling
    ctx.fillStyle = layer.color || '#000000';
    ctx.textAlign = (layer.textAlign as CanvasTextAlign) || 'left';
    ctx.textBaseline = (layer.textBaseline as CanvasTextBaseline) || 'top';

    // Font weight mapping
    const fontWeightMap: Record<string, string> = {
      'thin': '100',
      'light': '300',
      'normal': '400',
      'medium': '500',
      'semibold': '600',
      'bold': '700',
      'extrabold': '800',
      'black': '900'
    };

    const fontWeight = fontWeightMap[layer.fontWeight || 'normal'] || '400';
    const fontSize = layer.fontSize || 16;
    const fontFamily = layer.fontFamily || 'Arial';

    // Enhanced font string with better fallbacks
    const fontString = `${fontWeight} ${fontSize}px "${fontFamily}", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`;
    ctx.font = fontString;

    // Text effects - handle both array and single shadow formats
    if (layer.textShadow) {
      if (Array.isArray(layer.textShadow)) {
        // Multiple shadows - apply the first one for preview
        const firstShadow = layer.textShadow[0];
        if (firstShadow) {
          ctx.shadowColor = firstShadow.color || 'rgba(0,0,0,0.5)';
          ctx.shadowBlur = firstShadow.blur || 4;
          ctx.shadowOffsetX = firstShadow.offsetX || 2;
          ctx.shadowOffsetY = firstShadow.offsetY || 2;
        }
      } else {
        // Single shadow (legacy format)
        const shadow = layer.textShadow as any;
        ctx.shadowColor = shadow.color || 'rgba(0,0,0,0.5)';
        ctx.shadowBlur = shadow.blur || 4;
        ctx.shadowOffsetX = shadow.offsetX || 2;
        ctx.shadowOffsetY = shadow.offsetY || 2;
      }
    }

    // Letter spacing
    if (layer.letterSpacing) {
      ctx.letterSpacing = layer.letterSpacing + 'px';
    }

    // Line height
    const lineHeight = layer.lineHeight || 1.2;

    // Advanced text wrapping
    const words = layer.content.split(' ');
    const lines: string[] = [];
    let currentLine = '';
    const maxWidth = layer.width || ctx.canvas.width;

    words.forEach(word => {
      const testLine = currentLine + (currentLine ? ' ' : '') + word;
      const metrics = ctx.measureText(testLine);

      if (metrics.width > maxWidth && currentLine) {
        lines.push(currentLine);
        currentLine = word;
      } else {
        currentLine = testLine;
      }
    });
    if (currentLine) lines.push(currentLine);

    // Draw each line with proper spacing
    const totalTextHeight = lines.length * fontSize * lineHeight;
    let startY = layer.y;

    // Vertical alignment
    if (layer.verticalAlign === 'center') {
      startY = layer.y + (layer.height - totalTextHeight) / 2;
    } else if (layer.verticalAlign === 'bottom') {
      startY = layer.y + layer.height - totalTextHeight;
    }

    lines.forEach((line, index) => {
      const y = startY + index * fontSize * lineHeight;
      if (y + fontSize <= layer.y + layer.height) {
        ctx.fillText(line, layer.x, y);
      }
    });

    ctx.restore();
  }, [applyShadow]);

  // Enhanced image placeholder with better visuals
  const renderImagePlaceholder = useCallback((ctx: CanvasRenderingContext2D, layer: Layer) => {
    ctx.save();

    // Apply shadow
    applyShadow(ctx, layer);

    // Background gradient for placeholder
    const gradient = ctx.createLinearGradient(layer.x, layer.y, layer.x + layer.width, layer.y + layer.height);
    gradient.addColorStop(0, '#f3f4f6');
    gradient.addColorStop(1, '#e5e7eb');
    ctx.fillStyle = gradient;
    ctx.fillRect(layer.x, layer.y, layer.width, layer.height);

    // Border
    ctx.strokeStyle = '#d1d5db';
    ctx.lineWidth = 2;
    ctx.strokeRect(layer.x, layer.y, layer.width, layer.height);

    // Enhanced placeholder icon
    ctx.fillStyle = '#9ca3af';
    ctx.font = `${Math.min(layer.width, layer.height) * 0.4}px Arial`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    // Use different icons based on context
    const icon = layer.placeholderIcon || '🏠';
    ctx.fillText(icon, layer.x + layer.width / 2, layer.y + layer.height / 2);

    // Add subtle pattern overlay
    ctx.fillStyle = 'rgba(255,255,255,0.1)';
    for (let i = 0; i < layer.width; i += 20) {
      for (let j = 0; j < layer.height; j += 20) {
        if ((i + j) % 40 === 0) {
          ctx.fillRect(layer.x + i, layer.y + j, 10, 10);
        }
      }
    }

    ctx.restore();
  }, [applyShadow]);

  // Main rendering function with performance optimizations
  const renderTemplate = useCallback(async () => {
    // Only render if visible and not already loaded
    if (!isVisible || isLoadedRef.current) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Check cache first
    const cachedCanvas = getCachedTemplate();
    if (cachedCanvas) {
      canvas.width = cachedCanvas.width;
      canvas.height = cachedCanvas.height;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      const cachedCtx = canvas.getContext('2d');
      if (cachedCtx) {
        cachedCtx.drawImage(cachedCanvas, 0, 0);
        isLoadedRef.current = true;
        setIsLoaded(true);
        return;
      }
    }

    setIsRendering(true);
    setRenderError(null);

    try {
      // Performance optimization: Use requestAnimationFrame for smooth rendering
      await new Promise<void>((resolve) => {
        requestAnimationFrame(() => {
          try {
            // Set canvas size with device pixel ratio for crisp rendering
            const devicePixelRatio = quality === 'high' ? window.devicePixelRatio || 1 : 1;
            canvas.width = width * devicePixelRatio;
            canvas.height = height * devicePixelRatio;
            canvas.style.width = `${width}px`;
            canvas.style.height = `${height}px`;
            ctx.scale(devicePixelRatio, devicePixelRatio);

            // Performance optimization: Skip background patterns for low quality
            if (quality !== 'low') {
              // Clear canvas with background
              ctx.clearRect(0, 0, width, height);

              // Add subtle background pattern
              ctx.fillStyle = '#fafafa';
              ctx.fillRect(0, 0, width, height);

              // Add grid pattern only for medium and high quality
              if (quality === 'high') {
                ctx.strokeStyle = '#f0f0f0';
                ctx.lineWidth = 0.5;
                for (let x = 0; x < width; x += 20) {
                  ctx.beginPath();
                  ctx.moveTo(x, 0);
                  ctx.lineTo(x, height);
                  ctx.stroke();
                }
                for (let y = 0; y < height; y += 20) {
                  ctx.beginPath();
                  ctx.moveTo(0, y);
                  ctx.lineTo(width, y);
                  ctx.stroke();
                }
              }
            } else {
              // Simple background for low quality
              ctx.fillStyle = '#ffffff';
              ctx.fillRect(0, 0, width, height);
            }

            // Calculate scale and offset
            const scaleX = (width - 40) / template.canvasSize.width;
            const scaleY = (height - 40) / template.canvasSize.height;
            const scale = Math.min(scaleX, scaleY, 1);

            const offsetX = (width - template.canvasSize.width * scale) / 2;
            const offsetY = (height - template.canvasSize.height * scale) / 2;

            // Save context
            ctx.save();
            ctx.translate(offsetX, offsetY);
            ctx.scale(scale, scale);

            // Add template background
            ctx.fillStyle = '#ffffff';
            ctx.fillRect(0, 0, template.canvasSize.width, template.canvasSize.height);

            // Performance optimization: Batch layer rendering
            const visibleLayers = template.layers.filter((layer: Layer) => layer.visible);

            // Render layers in order with performance optimization
            visibleLayers.forEach((layer: Layer) => {
              if (!layer.visible) return;

              ctx.save();

              // Apply opacity
              if (layer.opacity !== undefined) {
                ctx.globalAlpha = layer.opacity;
              }

              // Apply rotation
              if (layer.rotation) {
                ctx.translate(layer.x + layer.width / 2, layer.y + layer.height / 2);
                ctx.rotate((layer.rotation * Math.PI) / 180);
                ctx.translate(-(layer.x + layer.width / 2), -(layer.y + layer.height / 2));
              }

              // Render based on layer type with performance optimization
              switch (layer.type) {
                case 'shape':
                  renderShape(ctx, layer);
                  break;
                case 'text':
                  renderText(ctx, layer);
                  break;
                case 'image':
                  renderImagePlaceholder(ctx, layer);
                  break;
              }

              ctx.restore();
            });

            // Add template border
            ctx.strokeStyle = '#e5e7eb';
            ctx.lineWidth = 2;
            ctx.strokeRect(0, 0, template.canvasSize.width, template.canvasSize.height);

            ctx.restore();

            // Cache the rendered template
            cacheTemplate(canvas);
            isLoadedRef.current = true;
            setIsLoaded(true);

            resolve();
          } catch (error) {
            console.error('Template rendering error:', error);
            setRenderError('Failed to render template preview');
            resolve();
          }
        });
      });

    } catch (error) {
      console.error('Template rendering error:', error);
      setRenderError('Failed to render template preview');
    } finally {
      setIsRendering(false);
    }
  }, [isVisible, template, width, height, quality, renderShape, renderText, renderImagePlaceholder, getCachedTemplate, cacheTemplate]);

  useEffect(() => {
    if (isVisible && !isLoadedRef.current) {
      renderTemplate();
    }
  }, [renderTemplate, isVisible]);

  // Performance optimization: Debounced template changes
  useEffect(() => {
    if (debouncedTemplate && isVisible) {
      isLoadedRef.current = false;
      setIsLoaded(false);
      renderTemplate();
    }
  }, [debouncedTemplate, isVisible, renderTemplate]);

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      <canvas
        ref={canvasRef}
        className={`border border-gray-200 rounded-lg shadow-sm transition-all duration-300 ${
          isRendering ? 'opacity-50' : 'opacity-100'
        }`}
        style={{ maxWidth: '100%', height: 'auto' }}
      />

      {renderError && (
        <div className="absolute inset-0 flex items-center justify-center bg-red-50 rounded-lg">
          <div className="text-center text-red-600">
            <div className="text-2xl mb-2">⚠️</div>
            <div className="text-sm">Preview Error</div>
          </div>
        </div>
      )}

      {isRendering && (
        <div className="absolute inset-0 flex items-center justify-center bg-white bg-opacity-75 rounded-lg">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        </div>
      )}

      {showCategory && (
        <div className="absolute top-2 right-2 bg-black bg-opacity-75 text-white text-xs px-2 py-1 rounded">
          {template.category.name}
        </div>
      )}

      {/* Performance indicator for development */}
      {process.env.NODE_ENV === 'development' && (
        <div className="absolute bottom-2 left-2 bg-black bg-opacity-50 text-white text-xs px-2 py-1 rounded">
          {quality} • {isVisible ? 'Visible' : 'Hidden'} • {isLoaded ? 'Cached' : 'Rendering'}
        </div>
      )}
    </div>
  );
}