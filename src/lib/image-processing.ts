// Image Processing Utilities for Smart Snapping
// Handles image resizing, cropping, and positioning within shapes

export interface ImageDimensions {
  width: number;
  height: number;
}

export interface ImagePosition {
  x: number;
  y: number;
}

export interface ImageTransform {
  scale: number;
  offset: ImagePosition;
  crop: {
    x: number;
    y: number;
    width: number;
    height: number;
  };
}

export type AspectRatioMode = 'fit' | 'fill' | 'stretch' | 'original';

/**
 * Calculate the optimal image transformation for fitting an image into a shape
 */
export function calculateImageTransform(
  imageDimensions: ImageDimensions,
  shapeDimensions: ImageDimensions,
  aspectRatio: AspectRatioMode,
  position: ImagePosition = { x: 0.5, y: 0.5 },
  offset: ImagePosition = { x: 0, y: 0 }
): ImageTransform {
  const { width: imgWidth, height: imgHeight } = imageDimensions;
  const { width: shapeWidth, height: shapeHeight } = shapeDimensions;

  let scale = 1;
  let cropX = 0;
  let cropY = 0;
  let cropWidth = imgWidth;
  let cropHeight = imgHeight;

  switch (aspectRatio) {
    case 'fit':
      // Scale image to fit entirely within shape while maintaining aspect ratio
      const scaleX = shapeWidth / imgWidth;
      const scaleY = shapeHeight / imgHeight;
      scale = Math.min(scaleX, scaleY);
      break;

    case 'fill':
      // Scale image to fill entire shape while maintaining aspect ratio
      const fillScaleX = shapeWidth / imgWidth;
      const fillScaleY = shapeHeight / imgHeight;
      scale = Math.max(fillScaleX, fillScaleY);

      // Calculate cropping to center the image
      const scaledWidth = imgWidth * scale;
      const scaledHeight = imgHeight * scale;

      if (scaledWidth > shapeWidth) {
        cropWidth = shapeWidth / scale;
        cropX = (imgWidth - cropWidth) * position.x;
      }

      if (scaledHeight > shapeHeight) {
        cropHeight = shapeHeight / scale;
        cropY = (imgHeight - cropHeight) * position.y;
      }
      break;

    case 'stretch':
      // Stretch image to exactly match shape dimensions
      scale = Math.min(shapeWidth / imgWidth, shapeHeight / imgHeight);
      break;

    case 'original':
      // Use original image size, center it within shape
      scale = 1;
      break;
  }

  return {
    scale,
    offset,
    crop: {
      x: Math.max(0, Math.min(cropX, imgWidth - cropWidth)),
      y: Math.max(0, Math.min(cropY, imgHeight - cropHeight)),
      width: cropWidth,
      height: cropHeight
    }
  };
}

/**
 * Load an image from URL and return its dimensions
 */
export function loadImageDimensions(url: string): Promise<ImageDimensions> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      resolve({
        width: img.naturalWidth,
        height: img.naturalHeight
      });
    };
    img.onerror = reject;
    img.src = url;
  });
}

/**
 * Draw an image within a shape on a canvas context
 */
export function drawImageInShape(
  ctx: CanvasRenderingContext2D,
  image: HTMLImageElement,
  shapeBounds: { x: number; y: number; width: number; height: number },
  transform: ImageTransform,
  shapeType: string = 'rectangle'
) {
  ctx.save();

  // Clip to shape bounds
  ctx.beginPath();
  clipToShape(ctx, shapeBounds, shapeType);
  ctx.clip();

  // Apply transformations
  const centerX = shapeBounds.x + shapeBounds.width / 2;
  const centerY = shapeBounds.y + shapeBounds.height / 2;

  ctx.translate(centerX, centerY);
  ctx.translate(transform.offset.x, transform.offset.y);

  // Draw the image with cropping and scaling
  const { crop, scale } = transform;
  const scaledWidth = crop.width * scale;
  const scaledHeight = crop.height * scale;

  ctx.drawImage(
    image,
    crop.x, crop.y, crop.width, crop.height, // Source rectangle
    -scaledWidth / 2, -scaledHeight / 2, scaledWidth, scaledHeight // Destination rectangle
  );

  ctx.restore();
}

/**
 * Create a clipping path for different shape types
 */
function clipToShape(
  ctx: CanvasRenderingContext2D,
  bounds: { x: number; y: number; width: number; height: number },
  shapeType: string
) {
  const { x, y, width, height } = bounds;
  const centerX = x + width / 2;
  const centerY = y + height / 2;

  switch (shapeType) {
    case 'circle':
      ctx.arc(centerX, centerY, Math.min(width, height) / 2, 0, 2 * Math.PI);
      break;

    case 'triangle':
      ctx.moveTo(centerX, y);
      ctx.lineTo(x + width, y + height);
      ctx.lineTo(x, y + height);
      ctx.closePath();
      break;

    case 'hexagon':
      const hexRadius = Math.min(width, height) / 2;
      for (let i = 0; i < 6; i++) {
        const angle = (i * Math.PI) / 3;
        const hx = centerX + hexRadius * Math.cos(angle);
        const hy = centerY + hexRadius * Math.sin(angle);
        if (i === 0) ctx.moveTo(hx, hy);
        else ctx.lineTo(hx, hy);
      }
      ctx.closePath();
      break;

    case 'pentagon':
      const pentRadius = Math.min(width, height) / 2;
      for (let i = 0; i < 5; i++) {
        const angle = (i * 2 * Math.PI) / 5 - Math.PI / 2;
        const px = centerX + pentRadius * Math.cos(angle);
        const py = centerY + pentRadius * Math.sin(angle);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      break;

    case 'octagon':
      const octSize = Math.min(width, height) / 3;
      ctx.moveTo(centerX + octSize, centerY);
      ctx.lineTo(centerX + octSize, centerY + octSize);
      ctx.lineTo(centerX, centerY + 2 * octSize);
      ctx.lineTo(centerX - octSize, centerY + octSize);
      ctx.lineTo(centerX - 2 * octSize, centerY);
      ctx.lineTo(centerX - octSize, centerY - octSize);
      ctx.lineTo(centerX, centerY - 2 * octSize);
      ctx.lineTo(centerX + octSize, centerY - octSize);
      ctx.closePath();
      break;

    case 'diamond':
      ctx.moveTo(centerX, y);
      ctx.lineTo(x + width, centerY);
      ctx.lineTo(centerX, y + height);
      ctx.lineTo(x, centerY);
      ctx.closePath();
      break;

    case 'star':
      const starRadius = Math.min(width, height) / 2;
      for (let i = 0; i < 10; i++) {
        const angle = (i * Math.PI) / 5;
        const radius = i % 2 === 0 ? starRadius : starRadius * 0.5;
        const sx = centerX + radius * Math.cos(angle);
        const sy = centerY + radius * Math.sin(angle);
        if (i === 0) ctx.moveTo(sx, sy);
        else ctx.lineTo(sx, sy);
      }
      ctx.closePath();
      break;

    case 'heart':
      const heartWidth = width * 0.8;
      const heartHeight = height * 0.8;
      const heartX = x + (width - heartWidth) / 2;
      const heartY = y + (height - heartHeight) / 2;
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
      ctx.ellipse(centerX, centerY, width / 2, height / 2, 0, 0, 2 * Math.PI);
      break;

    case 'speech-bubble':
      const bubbleRadius = 8;
      ctx.moveTo(x + bubbleRadius, y);
      ctx.lineTo(x + width - bubbleRadius, y);
      ctx.quadraticCurveTo(x + width, y, x + width, y + bubbleRadius);
      ctx.lineTo(x + width, y + height - bubbleRadius - 10);
      ctx.quadraticCurveTo(x + width, y + height - 10, x + width - bubbleRadius, y + height - 10);
      ctx.lineTo(x + width / 3 + 10, y + height - 10);
      ctx.lineTo(x + width / 3, y + height);
      ctx.lineTo(x + width / 3 - 10, y + height - 10);
      ctx.lineTo(x + bubbleRadius, y + height - 10);
      ctx.quadraticCurveTo(x, y + height - 10, x, y + height - bubbleRadius - 10);
      ctx.lineTo(x, y + bubbleRadius);
      ctx.quadraticCurveTo(x, y, x + bubbleRadius, y);
      ctx.closePath();
      break;

    case 'thought-bubble':
      ctx.ellipse(centerX, centerY, width / 2, height / 2, 0, 0, 2 * Math.PI);
      // Add thought bubbles
      ctx.moveTo(centerX * 1.2, centerY * 0.8);
      ctx.arc(centerX * 1.2, centerY * 0.8, 8, 0, 2 * Math.PI);
      ctx.moveTo(centerX * 1.3, centerY * 0.7);
      ctx.arc(centerX * 1.3, centerY * 0.7, 6, 0, 2 * Math.PI);
      ctx.moveTo(centerX * 1.35, centerY * 0.65);
      ctx.arc(centerX * 1.35, centerY * 0.65, 4, 0, 2 * Math.PI);
      break;

    default: // rectangle or frame
      ctx.rect(x, y, width, height);
      break;
  }
}

/**
 * Check if a point is inside a shape
 */
export function isPointInShape(
  point: ImagePosition,
  shapeBounds: { x: number; y: number; width: number; height: number },
  shapeType: string
): boolean {
  const { x, y, width, height } = shapeBounds;

  // Simple bounding box check first
  if (point.x < x || point.x > x + width || point.y < y || point.y > y + height) {
    return false;
  }

  // For complex shapes, we'd need more sophisticated hit testing
  // For now, return true if within bounding box
  return true;
}

/**
 * Create a preview image for drag feedback
 */
export function createImagePreview(imageUrl: string, maxSize: number = 100): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      // Create a canvas to resize the image
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');

      if (!ctx) {
        reject(new Error('Could not get canvas context'));
        return;
      }

      // Calculate dimensions maintaining aspect ratio
      const aspectRatio = img.width / img.height;
      let newWidth = maxSize;
      let newHeight = maxSize;

      if (aspectRatio > 1) {
        newHeight = maxSize / aspectRatio;
      } else {
        newWidth = maxSize * aspectRatio;
      }

      canvas.width = newWidth;
      canvas.height = newHeight;

      // Draw resized image
      ctx.drawImage(img, 0, 0, newWidth, newHeight);

      // Create new image from canvas
      const previewImg = new Image();
      previewImg.onload = () => resolve(previewImg);
      previewImg.src = canvas.toDataURL();
    };
    img.onerror = reject;
    img.src = imageUrl;
  });
}