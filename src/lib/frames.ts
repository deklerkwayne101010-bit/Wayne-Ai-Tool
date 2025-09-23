/**
 * Comprehensive Frame Library for Wayne's AI Enhancer
 * Contains SVG definitions for various frame categories and shapes
 */

export interface FrameDefinition {
  id: string;
  name: string;
  category: FrameCategory;
  svgPath: string;
  viewBox: string;
  width: number;
  height: number;
  description?: string;
  tags?: string[];
  customizable?: boolean;
  defaultFill?: string;
  defaultStroke?: string;
  strokeWidth?: number;
}

export type FrameCategory =
  | 'geometric'
  | 'decorative'
  | 'themed'
  | 'professional'
  | 'creative'
  | 'vintage'
  | 'modern'
  | 'nature'
  | 'seasonal'
  | 'sports'
  | 'food'
  | 'tech'
  | 'artistic';

export const FRAME_CATEGORIES: Record<FrameCategory, string> = {
  geometric: 'Geometric Shapes',
  decorative: 'Decorative Frames',
  themed: 'Themed Frames',
  professional: 'Professional Frames',
  creative: 'Creative & Fun',
  vintage: 'Vintage & Classic',
  modern: 'Modern & Minimalist',
  nature: 'Nature & Organic',
  seasonal: 'Seasonal & Holiday',
  sports: 'Sports & Activities',
  food: 'Food & Culinary',
  tech: 'Technology & Digital',
  artistic: 'Artistic & Abstract'
};

// Comprehensive frame library with SVG definitions
export const FRAME_LIBRARY: FrameDefinition[] = [
  // === GEOMETRIC SHAPES ===
  {
    id: 'circle',
    name: 'Circle',
    category: 'geometric',
    svgPath: 'M 50 10 A 40 40 0 1 0 50 90 A 40 40 0 1 0 50 10',
    viewBox: '0 0 100 100',
    width: 100,
    height: 100,
    description: 'Perfect circle frame',
    tags: ['basic', 'round', 'simple'],
    customizable: true,
    defaultFill: '#f8fafc',
    defaultStroke: '#64748b',
    strokeWidth: 2
  },
  {
    id: 'oval-horizontal',
    name: 'Horizontal Oval',
    category: 'geometric',
    svgPath: 'M 50 20 A 40 20 0 1 0 50 80 A 40 20 0 1 0 50 20',
    viewBox: '0 0 100 100',
    width: 100,
    height: 100,
    description: 'Horizontal oval frame',
    tags: ['oval', 'horizontal', 'ellipse'],
    customizable: true,
    defaultFill: '#f1f5f9',
    defaultStroke: '#475569',
    strokeWidth: 2
  },
  {
    id: 'oval-vertical',
    name: 'Vertical Oval',
    category: 'geometric',
    svgPath: 'M 60 50 A 20 40 0 1 0 40 50 A 20 40 0 1 0 60 50',
    viewBox: '0 0 100 100',
    width: 100,
    height: 100,
    description: 'Vertical oval frame',
    tags: ['oval', 'vertical', 'ellipse'],
    customizable: true,
    defaultFill: '#f1f5f9',
    defaultStroke: '#475569',
    strokeWidth: 2
  },
  {
    id: 'equilateral-triangle',
    name: 'Equilateral Triangle',
    category: 'geometric',
    svgPath: 'M 50 10 L 90 80 L 10 80 Z',
    viewBox: '0 0 100 100',
    width: 100,
    height: 100,
    description: 'Perfect equilateral triangle',
    tags: ['triangle', 'three-sided', 'equilateral'],
    customizable: true,
    defaultFill: '#fef7ff',
    defaultStroke: '#7c3aed',
    strokeWidth: 2
  },
  {
    id: 'right-triangle',
    name: 'Right Triangle',
    category: 'geometric',
    svgPath: 'M 20 20 L 80 20 L 20 80 Z',
    viewBox: '0 0 100 100',
    width: 100,
    height: 100,
    description: 'Right-angled triangle',
    tags: ['triangle', 'right-angled', 'corner'],
    customizable: true,
    defaultFill: '#fef7ff',
    defaultStroke: '#7c3aed',
    strokeWidth: 2
  },
  {
    id: 'isosceles-triangle',
    name: 'Isosceles Triangle',
    category: 'geometric',
    svgPath: 'M 50 15 L 85 75 L 15 75 Z',
    viewBox: '0 0 100 100',
    width: 100,
    height: 100,
    description: 'Isosceles triangle with equal sides',
    tags: ['triangle', 'isosceles', 'symmetric'],
    customizable: true,
    defaultFill: '#fef7ff',
    defaultStroke: '#7c3aed',
    strokeWidth: 2
  },
  {
    id: 'hexagon',
    name: 'Hexagon',
    category: 'geometric',
    svgPath: 'M 50 10 L 80 25 L 80 55 L 50 70 L 20 55 L 20 25 Z',
    viewBox: '0 0 100 100',
    width: 100,
    height: 100,
    description: 'Regular hexagon',
    tags: ['six-sided', 'honeycomb', 'regular'],
    customizable: true,
    defaultFill: '#f0fdf4',
    defaultStroke: '#16a34a',
    strokeWidth: 2
  },
  {
    id: 'octagon',
    name: 'Octagon',
    category: 'geometric',
    svgPath: 'M 30 10 L 70 10 L 85 30 L 85 70 L 70 90 L 30 90 L 15 70 L 15 30 Z',
    viewBox: '0 0 100 100',
    width: 100,
    height: 100,
    description: 'Regular octagon',
    tags: ['eight-sided', 'stop-sign', 'regular'],
    customizable: true,
    defaultFill: '#fef2f2',
    defaultStroke: '#dc2626',
    strokeWidth: 2
  },
  {
    id: 'diamond',
    name: 'Diamond',
    category: 'geometric',
    svgPath: 'M 50 10 L 80 50 L 50 90 L 20 50 Z',
    viewBox: '0 0 100 100',
    width: 100,
    height: 100,
    description: 'Diamond shape',
    tags: ['rhombus', 'diamond', 'four-sided'],
    customizable: true,
    defaultFill: '#fdf4ff',
    defaultStroke: '#a855f7',
    strokeWidth: 2
  },
  {
    id: 'pentagon',
    name: 'Pentagon',
    category: 'geometric',
    svgPath: 'M 50 10 L 75 30 L 65 60 L 35 60 L 25 30 Z',
    viewBox: '0 0 100 100',
    width: 100,
    height: 100,
    description: 'Regular pentagon',
    tags: ['five-sided', 'pentagon', 'regular'],
    customizable: true,
    defaultFill: '#fffbeb',
    defaultStroke: '#d97706',
    strokeWidth: 2
  },
  {
    id: 'star-5point',
    name: '5-Point Star',
    category: 'geometric',
    svgPath: 'M 50 10 L 55 35 L 80 35 L 60 50 L 70 75 L 50 65 L 30 75 L 40 50 L 20 35 L 45 35 Z',
    viewBox: '0 0 100 100',
    width: 100,
    height: 100,
    description: 'Classic 5-point star',
    tags: ['star', 'five-point', 'classic'],
    customizable: true,
    defaultFill: '#fef3c7',
    defaultStroke: '#f59e0b',
    strokeWidth: 2
  },
  {
    id: 'star-6point',
    name: '6-Point Star',
    category: 'geometric',
    svgPath: 'M 50 10 L 60 30 L 85 30 L 65 45 L 75 65 L 50 55 L 25 65 L 35 45 L 15 30 L 40 30 Z',
    viewBox: '0 0 100 100',
    width: 100,
    height: 100,
    description: 'Star of David / 6-point star',
    tags: ['star', 'six-point', 'david'],
    customizable: true,
    defaultFill: '#dbeafe',
    defaultStroke: '#2563eb',
    strokeWidth: 2
  },
  {
    id: 'star-8point',
    name: '8-Point Star',
    category: 'geometric',
    svgPath: 'M 50 5 L 55 25 L 75 25 L 60 40 L 70 60 L 50 50 L 30 60 L 40 40 L 25 25 L 45 25 Z',
    viewBox: '0 0 100 100',
    width: 100,
    height: 100,
    description: '8-point compass star',
    tags: ['star', 'eight-point', 'compass'],
    customizable: true,
    defaultFill: '#f0f9ff',
    defaultStroke: '#0891b2',
    strokeWidth: 2
  },
  {
    id: 'heart',
    name: 'Heart',
    category: 'geometric',
    svgPath: 'M 50 20 C 40 10, 20 10, 20 30 C 20 45, 35 60, 50 80 C 65 60, 80 45, 80 30 C 80 10, 60 10, 50 20 Z',
    viewBox: '0 0 100 100',
    width: 100,
    height: 100,
    description: 'Classic heart shape',
    tags: ['heart', 'love', 'romantic'],
    customizable: true,
    defaultFill: '#fef2f2',
    defaultStroke: '#ef4444',
    strokeWidth: 2
  },

  // === DECORATIVE FRAMES ===
  {
    id: 'ornate-vintage',
    name: 'Ornate Vintage',
    category: 'decorative',
    svgPath: 'M 10 10 L 15 15 L 15 25 Q 15 30 20 30 L 80 30 Q 85 30 85 25 L 85 15 L 90 10 L 90 90 L 85 85 L 85 75 Q 85 70 80 70 L 20 70 Q 15 70 15 75 L 15 85 L 10 90 Z',
    viewBox: '0 0 100 100',
    width: 100,
    height: 100,
    description: 'Ornate vintage frame with decorative corners',
    tags: ['vintage', 'ornate', 'decorative', 'classic'],
    customizable: true,
    defaultFill: '#fafaf9',
    defaultStroke: '#92400e',
    strokeWidth: 3
  },
  {
    id: 'modern-minimalist',
    name: 'Modern Minimalist',
    category: 'decorative',
    svgPath: 'M 20 10 L 80 10 L 85 15 L 85 85 L 80 90 L 20 90 L 15 85 L 15 15 Z',
    viewBox: '0 0 100 100',
    width: 100,
    height: 100,
    description: 'Clean modern frame with subtle corners',
    tags: ['modern', 'minimal', 'clean', 'simple'],
    customizable: true,
    defaultFill: '#ffffff',
    defaultStroke: '#374151',
    strokeWidth: 2
  },
  {
    id: 'art-deco',
    name: 'Art Deco',
    category: 'decorative',
    svgPath: 'M 10 10 L 20 20 L 20 30 L 30 20 L 70 20 L 80 30 L 80 20 L 90 10 L 90 90 L 80 80 L 80 70 L 70 80 L 30 80 L 20 70 L 20 80 L 10 90 Z',
    viewBox: '0 0 100 100',
    width: 100,
    height: 100,
    description: 'Art Deco style frame with geometric patterns',
    tags: ['art-deco', 'geometric', 'pattern', 'stylish'],
    customizable: true,
    defaultFill: '#f8fafc',
    defaultStroke: '#1e40af',
    strokeWidth: 3
  },
  {
    id: 'victorian-ornamental',
    name: 'Victorian Ornamental',
    category: 'decorative',
    svgPath: 'M 5 5 Q 15 5 15 15 L 15 25 Q 15 35 25 35 L 75 35 Q 85 35 85 25 L 85 15 Q 85 5 95 5 L 95 95 Q 85 95 85 85 L 85 75 Q 85 65 75 65 L 25 65 Q 15 65 15 75 L 15 85 Q 15 95 5 95 Z',
    viewBox: '0 0 100 100',
    width: 100,
    height: 100,
    description: 'Elaborate Victorian ornamental frame',
    tags: ['victorian', 'ornamental', 'elaborate', 'classic'],
    customizable: true,
    defaultFill: '#fdf4ff',
    defaultStroke: '#7c2d12',
    strokeWidth: 4
  },
  {
    id: 'rustic-wooden',
    name: 'Rustic Wooden',
    category: 'decorative',
    svgPath: 'M 8 8 L 18 12 L 18 88 L 8 92 L 92 92 L 82 88 L 82 12 L 92 8 Z',
    viewBox: '0 0 100 100',
    width: 100,
    height: 100,
    description: 'Rustic wooden frame with natural edges',
    tags: ['rustic', 'wooden', 'natural', 'organic'],
    customizable: true,
    defaultFill: '#fef3c7',
    defaultStroke: '#92400e',
    strokeWidth: 3
  },
  {
    id: 'metallic-industrial',
    name: 'Metallic Industrial',
    category: 'decorative',
    svgPath: 'M 10 10 L 20 15 L 20 85 L 10 90 L 90 90 L 80 85 L 80 15 L 90 10 Z',
    viewBox: '0 0 100 100',
    width: 100,
    height: 100,
    description: 'Industrial metallic frame with rivet details',
    tags: ['metallic', 'industrial', 'modern', 'rivets'],
    customizable: true,
    defaultFill: '#f1f5f9',
    defaultStroke: '#475569',
    strokeWidth: 3
  },

  // === THEMED FRAMES ===
  {
    id: 'christmas-wreath',
    name: 'Christmas Wreath',
    category: 'themed',
    svgPath: 'M 50 15 A 35 35 0 1 1 49 15 A 25 25 0 1 0 50 85 A 25 25 0 1 0 50 15',
    viewBox: '0 0 100 100',
    width: 100,
    height: 100,
    description: 'Christmas wreath frame',
    tags: ['christmas', 'holiday', 'wreath', 'seasonal'],
    customizable: true,
    defaultFill: '#f0fdf4',
    defaultStroke: '#16a34a',
    strokeWidth: 4
  },
  {
    id: 'halloween-pumpkin',
    name: 'Halloween Pumpkin',
    category: 'themed',
    svgPath: 'M 50 20 Q 30 20 20 40 Q 20 60 30 80 Q 50 90 70 80 Q 80 60 80 40 Q 70 20 50 20 Z',
    viewBox: '0 0 100 100',
    width: 100,
    height: 100,
    description: 'Jack-o-lantern pumpkin frame',
    tags: ['halloween', 'pumpkin', 'spooky', 'autumn'],
    customizable: true,
    defaultFill: '#fef3c7',
    defaultStroke: '#ea580c',
    strokeWidth: 3
  },
  {
    id: 'easter-egg',
    name: 'Easter Egg',
    category: 'themed',
    svgPath: 'M 50 15 Q 35 15 25 25 Q 15 35 15 50 Q 15 65 25 75 Q 35 85 50 85 Q 65 85 75 75 Q 85 65 85 50 Q 85 35 75 25 Q 65 15 50 15 Z',
    viewBox: '0 0 100 100',
    width: 100,
    height: 100,
    description: 'Decorated Easter egg frame',
    tags: ['easter', 'egg', 'spring', 'holiday'],
    customizable: true,
    defaultFill: '#fdf2f8',
    defaultStroke: '#ec4899',
    strokeWidth: 3
  },
  {
    id: 'leaf-border',
    name: 'Leaf Border',
    category: 'nature',
    svgPath: 'M 50 10 Q 40 15 35 25 Q 30 35 35 45 Q 40 55 50 60 Q 60 55 65 45 Q 70 35 65 25 Q 60 15 50 10 Z',
    viewBox: '0 0 100 100',
    width: 100,
    height: 100,
    description: 'Natural leaf border frame',
    tags: ['nature', 'leaf', 'organic', 'natural'],
    customizable: true,
    defaultFill: '#f0fdf4',
    defaultStroke: '#16a34a',
    strokeWidth: 2
  },
  {
    id: 'flower-petal',
    name: 'Flower Petal',
    category: 'nature',
    svgPath: 'M 50 20 Q 40 15 35 20 Q 30 30 35 40 Q 40 50 50 55 Q 60 50 65 40 Q 70 30 65 20 Q 60 15 50 20 Z',
    viewBox: '0 0 100 100',
    width: 100,
    height: 100,
    description: 'Flower petal frame',
    tags: ['flower', 'petal', 'nature', 'floral'],
    customizable: true,
    defaultFill: '#fdf2f8',
    defaultStroke: '#f472b6',
    strokeWidth: 2
  },
  {
    id: 'cloud-shape',
    name: 'Cloud Shape',
    category: 'nature',
    svgPath: 'M 20 50 Q 15 40 20 35 Q 30 30 40 35 Q 50 30 60 35 Q 70 30 80 35 Q 85 40 80 50 Q 85 60 80 65 Q 70 70 60 65 Q 50 70 40 65 Q 30 70 20 65 Q 15 60 20 50 Z',
    viewBox: '0 0 100 100',
    width: 100,
    height: 100,
    description: 'Fluffy cloud frame',
    tags: ['cloud', 'sky', 'weather', 'soft'],
    customizable: true,
    defaultFill: '#eff6ff',
    defaultStroke: '#3b82f6',
    strokeWidth: 2
  },
  {
    id: 'sports-ball',
    name: 'Sports Ball',
    category: 'sports',
    svgPath: 'M 50 10 A 40 40 0 1 0 50 90 A 40 40 0 1 0 50 10',
    viewBox: '0 0 100 100',
    width: 100,
    height: 100,
    description: 'Classic sports ball frame',
    tags: ['sports', 'ball', 'athletic', 'round'],
    customizable: true,
    defaultFill: '#fef2f2',
    defaultStroke: '#dc2626',
    strokeWidth: 3
  },
  {
    id: 'trophy-cup',
    name: 'Trophy Cup',
    category: 'sports',
    svgPath: 'M 40 20 L 60 20 L 65 30 L 65 70 Q 65 75 60 75 L 40 75 Q 35 75 35 70 L 35 30 Z',
    viewBox: '0 0 100 100',
    width: 100,
    height: 100,
    description: 'Trophy cup frame for achievements',
    tags: ['trophy', 'award', 'achievement', 'winner'],
    customizable: true,
    defaultFill: '#fffbeb',
    defaultStroke: '#d97706',
    strokeWidth: 3
  },
  {
    id: 'medal-badge',
    name: 'Medal Badge',
    category: 'sports',
    svgPath: 'M 50 15 A 35 35 0 1 1 49 15 A 25 25 0 1 0 50 85 A 25 25 0 1 0 50 15',
    viewBox: '0 0 100 100',
    width: 100,
    height: 100,
    description: 'Medal badge frame',
    tags: ['medal', 'badge', 'award', 'honor'],
    customizable: true,
    defaultFill: '#f0fdf4',
    defaultStroke: '#16a34a',
    strokeWidth: 3
  },
  {
    id: 'plate-round',
    name: 'Round Plate',
    category: 'food',
    svgPath: 'M 50 15 A 35 35 0 1 1 49 15 A 25 25 0 1 0 50 85 A 25 25 0 1 0 50 15',
    viewBox: '0 0 100 100',
    width: 100,
    height: 100,
    description: 'Round dinner plate frame',
    tags: ['plate', 'dinner', 'food', 'round'],
    customizable: true,
    defaultFill: '#ffffff',
    defaultStroke: '#374151',
    strokeWidth: 2
  },
  {
    id: 'utensil-border',
    name: 'Utensil Border',
    category: 'food',
    svgPath: 'M 20 20 L 80 20 L 85 25 L 85 75 L 80 80 L 20 80 L 15 75 L 15 25 Z',
    viewBox: '0 0 100 100',
    width: 100,
    height: 100,
    description: 'Frame with utensil border design',
    tags: ['utensils', 'kitchen', 'dining', 'food'],
    customizable: true,
    defaultFill: '#fef7ff',
    defaultStroke: '#7c3aed',
    strokeWidth: 2
  },
  {
    id: 'gear-tech',
    name: 'Gear Tech',
    category: 'tech',
    svgPath: 'M 50 10 L 60 20 L 70 20 L 60 30 L 70 40 L 60 40 L 50 50 L 40 40 L 30 40 L 40 30 L 30 20 L 40 20 Z',
    viewBox: '0 0 100 100',
    width: 100,
    height: 100,
    description: 'Mechanical gear frame',
    tags: ['gear', 'mechanical', 'tech', 'engineering'],
    customizable: true,
    defaultFill: '#f1f5f9',
    defaultStroke: '#475569',
    strokeWidth: 3
  },
  {
    id: 'circuit-border',
    name: 'Circuit Border',
    category: 'tech',
    svgPath: 'M 10 10 L 20 10 L 20 20 L 30 20 L 30 30 L 40 30 L 40 20 L 50 20 L 50 30 L 60 30 L 60 20 L 70 20 L 70 30 L 80 30 L 80 20 L 90 20 L 90 80 L 80 80 L 80 70 L 70 70 L 70 60 L 60 60 L 60 70 L 50 70 L 50 60 L 40 60 L 40 70 L 30 70 L 30 60 L 20 60 L 20 70 L 10 70 Z',
    viewBox: '0 0 100 100',
    width: 100,
    height: 100,
    description: 'Circuit board pattern border',
    tags: ['circuit', 'board', 'electronic', 'tech'],
    customizable: true,
    defaultFill: '#ecfdf5',
    defaultStroke: '#10b981',
    strokeWidth: 2
  },
  {
    id: 'screen-display',
    name: 'Screen Display',
    category: 'tech',
    svgPath: 'M 15 10 L 85 10 L 90 15 L 90 85 L 85 90 L 15 90 L 10 85 L 10 15 Z',
    viewBox: '0 0 100 100',
    width: 100,
    height: 100,
    description: 'Digital screen frame',
    tags: ['screen', 'display', 'digital', 'monitor'],
    customizable: true,
    defaultFill: '#0f172a',
    defaultStroke: '#1e293b',
    strokeWidth: 3
  },

  // === PROFESSIONAL FRAMES ===
  {
    id: 'certificate-classic',
    name: 'Classic Certificate',
    category: 'professional',
    svgPath: 'M 10 10 L 20 15 L 20 85 L 10 90 L 90 90 L 80 85 L 80 15 L 90 10 Z',
    viewBox: '0 0 100 100',
    width: 100,
    height: 100,
    description: 'Classic certificate frame',
    tags: ['certificate', 'diploma', 'official', 'formal'],
    customizable: true,
    defaultFill: '#fafaf9',
    defaultStroke: '#92400e',
    strokeWidth: 4
  },
  {
    id: 'award-plaque',
    name: 'Award Plaque',
    category: 'professional',
    svgPath: 'M 15 10 L 85 10 L 90 15 L 90 85 L 85 90 L 15 90 L 10 85 L 10 15 Z',
    viewBox: '0 0 100 100',
    width: 100,
    height: 100,
    description: 'Professional award plaque frame',
    tags: ['award', 'plaque', 'professional', 'achievement'],
    customizable: true,
    defaultFill: '#1f2937',
    defaultStroke: '#374151',
    strokeWidth: 3
  },
  {
    id: 'business-card',
    name: 'Business Card',
    category: 'professional',
    svgPath: 'M 20 15 L 80 15 L 85 20 L 85 80 L 80 85 L 20 85 L 15 80 L 15 20 Z',
    viewBox: '0 0 100 100',
    width: 100,
    height: 100,
    description: 'Professional business card frame',
    tags: ['business', 'card', 'professional', 'contact'],
    customizable: true,
    defaultFill: '#ffffff',
    defaultStroke: '#6b7280',
    strokeWidth: 2
  },
  {
    id: 'id-badge',
    name: 'ID Badge',
    category: 'professional',
    svgPath: 'M 25 10 L 75 10 L 80 15 L 80 85 L 75 90 L 25 90 L 20 85 L 20 15 Z',
    viewBox: '0 0 100 100',
    width: 100,
    height: 100,
    description: 'Professional ID badge frame',
    tags: ['id', 'badge', 'identification', 'security'],
    customizable: true,
    defaultFill: '#f9fafb',
    defaultStroke: '#4b5563',
    strokeWidth: 2
  },
  {
    id: 'document-letter',
    name: 'Document Letter',
    category: 'professional',
    svgPath: 'M 15 10 L 85 10 L 90 15 L 90 85 L 85 90 L 15 90 L 10 85 L 10 15 Z',
    viewBox: '0 0 100 100',
    width: 100,
    height: 100,
    description: 'Professional document/letter frame',
    tags: ['document', 'letter', 'official', 'paper'],
    customizable: true,
    defaultFill: '#ffffff',
    defaultStroke: '#374151',
    strokeWidth: 2
  },
  {
    id: 'contract-seal',
    name: 'Contract Seal',
    category: 'professional',
    svgPath: 'M 50 20 A 30 30 0 1 1 49 20 A 20 20 0 1 0 50 80 A 20 20 0 1 0 50 20',
    viewBox: '0 0 100 100',
    width: 100,
    height: 100,
    description: 'Official contract seal frame',
    tags: ['contract', 'seal', 'official', 'legal'],
    customizable: true,
    defaultFill: '#fef2f2',
    defaultStroke: '#dc2626',
    strokeWidth: 3
  },

  // === CREATIVE & FUN FRAMES ===
  {
    id: 'speech-bubble',
    name: 'Speech Bubble',
    category: 'creative',
    svgPath: 'M 20 20 L 60 20 L 70 10 L 80 20 L 80 60 Q 80 70 70 70 L 20 70 Q 10 70 10 60 Z',
    viewBox: '0 0 100 100',
    width: 100,
    height: 100,
    description: 'Comic book speech bubble',
    tags: ['speech', 'bubble', 'comic', 'dialogue'],
    customizable: true,
    defaultFill: '#ffffff',
    defaultStroke: '#000000',
    strokeWidth: 2
  },
  {
    id: 'thought-bubble',
    name: 'Thought Bubble',
    category: 'creative',
    svgPath: 'M 30 30 Q 25 25 20 30 Q 15 35 20 40 Q 25 45 30 40 Q 35 35 40 40 Q 45 45 40 50 Q 35 55 30 50 Q 25 55 20 50 Q 15 45 20 40 Q 25 35 30 40 Q 35 35 40 30 Q 45 25 50 30 Q 55 35 50 40 Q 45 45 40 40 Q 35 35 30 40 Z',
    viewBox: '0 0 100 100',
    width: 100,
    height: 100,
    description: 'Thought bubble with cloud circles',
    tags: ['thought', 'bubble', 'thinking', 'idea'],
    customizable: true,
    defaultFill: '#f3f4f6',
    defaultStroke: '#6b7280',
    strokeWidth: 2
  },
  {
    id: 'comic-panel',
    name: 'Comic Panel',
    category: 'creative',
    svgPath: 'M 10 10 L 90 10 L 90 90 L 10 90 Z',
    viewBox: '0 0 100 100',
    width: 100,
    height: 100,
    description: 'Comic book panel frame',
    tags: ['comic', 'panel', 'book', 'graphic-novel'],
    customizable: true,
    defaultFill: '#ffffff',
    defaultStroke: '#000000',
    strokeWidth: 3
  },
  {
    id: 'movie-poster',
    name: 'Movie Poster',
    category: 'creative',
    svgPath: 'M 15 10 L 85 10 L 90 15 L 90 85 L 85 90 L 15 90 L 10 85 L 10 15 Z',
    viewBox: '0 0 100 100',
    width: 100,
    height: 100,
    description: 'Classic movie poster frame',
    tags: ['movie', 'poster', 'film', 'cinema'],
    customizable: true,
    defaultFill: '#000000',
    defaultStroke: '#1f2937',
    strokeWidth: 4
  },
  {
    id: 'polaroid-photo',
    name: 'Polaroid Photo',
    category: 'creative',
    svgPath: 'M 20 15 L 80 15 L 85 20 L 85 80 L 80 85 L 20 85 L 15 80 L 15 20 Z',
    viewBox: '0 0 100 100',
    width: 100,
    height: 100,
    description: 'Classic Polaroid instant photo frame',
    tags: ['polaroid', 'photo', 'instant', 'retro'],
    customizable: true,
    defaultFill: '#ffffff',
    defaultStroke: '#d1d5db',
    strokeWidth: 2
  },
  {
    id: 'puzzle-piece',
    name: 'Puzzle Piece',
    category: 'creative',
    svgPath: 'M 20 20 L 40 20 L 40 30 L 50 30 L 50 40 L 60 40 L 60 30 L 80 30 L 80 50 L 70 50 L 70 60 L 60 60 L 60 50 L 50 50 L 50 40 L 40 40 L 40 50 L 20 50 Z',
    viewBox: '0 0 100 100',
    width: 100,
    height: 100,
    description: 'Jigsaw puzzle piece frame',
    tags: ['puzzle', 'piece', 'jigsaw', 'game'],
    customizable: true,
    defaultFill: '#fef3c7',
    defaultStroke: '#d97706',
    strokeWidth: 2
  },
  {
    id: 'jigsaw-border',
    name: 'Jigsaw Border',
    category: 'creative',
    svgPath: 'M 10 10 L 30 10 L 30 20 L 40 20 L 40 30 L 50 30 L 50 20 L 70 20 L 70 30 L 80 30 L 80 20 L 90 20 L 90 80 L 80 80 L 80 70 L 70 70 L 70 60 L 50 60 L 50 70 L 40 70 L 40 60 L 30 60 L 30 70 L 10 70 Z',
    viewBox: '0 0 100 100',
    width: 100,
    height: 100,
    description: 'Jigsaw puzzle border frame',
    tags: ['jigsaw', 'border', 'puzzle', 'interlocking'],
    customizable: true,
    defaultFill: '#dbeafe',
    defaultStroke: '#2563eb',
    strokeWidth: 2
  }
];

// Helper functions
export const getFramesByCategory = (category: FrameCategory): FrameDefinition[] => {
  return FRAME_LIBRARY.filter(frame => frame.category === category);
};

export const getFrameById = (id: string): FrameDefinition | undefined => {
  return FRAME_LIBRARY.find(frame => frame.id === id);
};

export const searchFrames = (query: string): FrameDefinition[] => {
  const lowercaseQuery = query.toLowerCase();
  return FRAME_LIBRARY.filter(frame =>
    frame.name.toLowerCase().includes(lowercaseQuery) ||
    frame.description?.toLowerCase().includes(lowercaseQuery) ||
    frame.tags?.some(tag => tag.toLowerCase().includes(lowercaseQuery))
  );
};

export const getAllCategories = (): FrameCategory[] => {
  return Object.keys(FRAME_CATEGORIES) as FrameCategory[];
};

export const getCategoryDisplayName = (category: FrameCategory): string => {
  return FRAME_CATEGORIES[category];
};

// Frame customization utilities
export interface FrameStyle {
  fill: string;
  stroke: string;
  strokeWidth: number;
  opacity: number;
  shadow?: {
    color: string;
    blur: number;
    offsetX: number;
    offsetY: number;
  };
}

export const createFrameSVG = (
  frame: FrameDefinition,
  style: Partial<FrameStyle> = {}
): string => {
  const finalStyle: FrameStyle = {
    fill: style.fill || frame.defaultFill || '#ffffff',
    stroke: style.stroke || frame.defaultStroke || '#000000',
    strokeWidth: style.strokeWidth || frame.strokeWidth || 2,
    opacity: style.opacity || 1,
    shadow: style.shadow
  };

  let svgContent = `<svg viewBox="${frame.viewBox}" width="${frame.width}" height="${frame.height}" xmlns="http://www.w3.org/2000/svg">`;

  if (finalStyle.shadow) {
    svgContent += `<defs>
      <filter id="shadow-${frame.id}">
        <feDropShadow dx="${finalStyle.shadow.offsetX}" dy="${finalStyle.shadow.offsetY}"
                      stdDeviation="${finalStyle.shadow.blur}" flood-color="${finalStyle.shadow.color}"/>
      </filter>
    </defs>`;
  }

  const pathStyle = `fill="${finalStyle.fill}" stroke="${finalStyle.stroke}" stroke-width="${finalStyle.strokeWidth}" opacity="${finalStyle.opacity}"${finalStyle.shadow ? ` filter="url(#shadow-${frame.id})"` : ''}`;

  svgContent += `<path d="${frame.svgPath}" ${pathStyle} />`;
  svgContent += `</svg>`;

  return svgContent;
};

export const getFramePreview = (
  frame: FrameDefinition,
  size: number = 60,
  style?: Partial<FrameStyle>
): string => {
  const svg = createFrameSVG(frame, style);
  return `data:image/svg+xml;base64,${btoa(svg)}`;
};