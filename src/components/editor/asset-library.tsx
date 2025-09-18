"use client";

import { useState, useCallback, useRef, useEffect } from "react";
import {
  Type,
  Square,
  Star,
  Home,
  Search,
  Bookmark,
  BookmarkCheck,
  ArrowRight,
  MessageSquare,
  Zap,
  Sparkles,
  Frame,
  Menu,
  X,
  Upload,
  Trash2,
  FileImage,
  FileText,
  Loader2
} from "lucide-react";
import { AssetItem, AssetLibraryProps } from "@/types/editor";
import { supabase } from "@/lib/supabase";
import { useAuth } from "@/components/providers/AuthProvider";

const assetCategories = [
  {
    id: 'text',
    name: 'Text',
    icon: Type,
    items: [
      {
        id: 'heading',
        name: 'Heading',
        type: 'text' as const,
        content: 'Property Heading',
        fontSize: 24,
        fontFamily: 'Arial',
        color: '#000000'
      },
      {
        id: 'subheading',
        name: 'Subheading',
        type: 'text' as const,
        content: 'Property Subheading',
        fontSize: 18,
        fontFamily: 'Arial',
        color: '#666666'
      },
      {
        id: 'body-text',
        name: 'Body Text',
        type: 'text' as const,
        content: 'Property description text',
        fontSize: 14,
        fontFamily: 'Arial',
        color: '#333333'
      },
      {
        id: 'price-text',
        name: 'Price Text',
        type: 'text' as const,
        content: 'R 2,500,000',
        fontSize: 20,
        fontFamily: 'Arial',
        color: '#2563eb'
      }
    ]
  },
  {
    id: 'shapes',
    name: 'Geometric Shapes',
    icon: Square,
    items: [
      {
        id: 'rectangle',
        name: 'Rectangle',
        type: 'shape' as const,
        shape: 'rectangle',
        width: 100,
        height: 60,
        fill: '#e5e7eb',
        stroke: '#000000'
      },
      {
        id: 'rounded-rectangle',
        name: 'Rounded Rectangle',
        type: 'shape' as const,
        shape: 'rectangle',
        width: 100,
        height: 60,
        fill: '#e5e7eb',
        stroke: '#000000',
        borderRadius: 8
      },
      {
        id: 'circle',
        name: 'Circle',
        type: 'shape' as const,
        shape: 'circle',
        width: 80,
        height: 80,
        fill: '#e5e7eb',
        stroke: '#000000'
      },
      {
        id: 'triangle',
        name: 'Triangle',
        type: 'shape' as const,
        shape: 'triangle',
        width: 80,
        height: 80,
        fill: '#e5e7eb',
        stroke: '#000000'
      },
      {
        id: 'square',
        name: 'Square',
        type: 'shape' as const,
        shape: 'rectangle',
        width: 80,
        height: 80,
        fill: '#e5e7eb',
        stroke: '#000000'
      },
      {
        id: 'hexagon',
        name: 'Hexagon',
        type: 'shape' as const,
        shape: 'hexagon',
        width: 90,
        height: 90,
        fill: '#e5e7eb',
        stroke: '#000000'
      },
      {
        id: 'pentagon',
        name: 'Pentagon',
        type: 'shape' as const,
        shape: 'pentagon',
        width: 85,
        height: 85,
        fill: '#e5e7eb',
        stroke: '#000000'
      },
      {
        id: 'octagon',
        name: 'Octagon',
        type: 'shape' as const,
        shape: 'octagon',
        width: 90,
        height: 90,
        fill: '#e5e7eb',
        stroke: '#000000'
      },
      {
        id: 'diamond',
        name: 'Diamond',
        type: 'shape' as const,
        shape: 'diamond',
        width: 80,
        height: 80,
        fill: '#e5e7eb',
        stroke: '#000000'
      },
      {
        id: 'star',
        name: 'Star',
        type: 'shape' as const,
        shape: 'star',
        width: 80,
        height: 80,
        fill: '#e5e7eb',
        stroke: '#000000'
      },
      {
        id: 'heart',
        name: 'Heart',
        type: 'shape' as const,
        shape: 'heart',
        width: 80,
        height: 80,
        fill: '#e5e7eb',
        stroke: '#000000'
      },
      {
        id: 'oval',
        name: 'Oval',
        type: 'shape' as const,
        shape: 'oval',
        width: 100,
        height: 60,
        fill: '#e5e7eb',
        stroke: '#000000'
      }
    ]
  },
  {
    id: 'arrows',
    name: 'Arrows',
    icon: ArrowRight,
    items: [
      {
        id: 'arrow-right',
        name: 'Arrow Right',
        type: 'icon' as const,
        icon: '→',
        width: 60,
        height: 40,
        color: '#000000'
      },
      {
        id: 'arrow-left',
        name: 'Arrow Left',
        type: 'icon' as const,
        icon: '←',
        width: 60,
        height: 40,
        color: '#000000'
      },
      {
        id: 'arrow-up',
        name: 'Arrow Up',
        type: 'icon' as const,
        icon: '↑',
        width: 40,
        height: 60,
        color: '#000000'
      },
      {
        id: 'arrow-down',
        name: 'Arrow Down',
        type: 'icon' as const,
        icon: '↓',
        width: 40,
        height: 60,
        color: '#000000'
      },
      {
        id: 'arrow-up-right',
        name: 'Arrow Up Right',
        type: 'icon' as const,
        icon: '↗',
        width: 50,
        height: 50,
        color: '#000000'
      },
      {
        id: 'arrow-up-left',
        name: 'Arrow Up Left',
        type: 'icon' as const,
        icon: '↖',
        width: 50,
        height: 50,
        color: '#000000'
      },
      {
        id: 'arrow-down-right',
        name: 'Arrow Down Right',
        type: 'icon' as const,
        icon: '↘',
        width: 50,
        height: 50,
        color: '#000000'
      },
      {
        id: 'arrow-down-left',
        name: 'Arrow Down Left',
        type: 'icon' as const,
        icon: '↙',
        width: 50,
        height: 50,
        color: '#000000'
      },
      {
        id: 'double-arrow-right',
        name: 'Double Arrow Right',
        type: 'icon' as const,
        icon: '⇒',
        width: 60,
        height: 40,
        color: '#000000'
      },
      {
        id: 'double-arrow-left',
        name: 'Double Arrow Left',
        type: 'icon' as const,
        icon: '⇐',
        width: 60,
        height: 40,
        color: '#000000'
      },
      {
        id: 'curved-arrow',
        name: 'Curved Arrow',
        type: 'icon' as const,
        icon: '↪',
        width: 50,
        height: 50,
        color: '#000000'
      },
      {
        id: 'circular-arrow',
        name: 'Circular Arrow',
        type: 'icon' as const,
        icon: '↻',
        width: 40,
        height: 40,
        color: '#000000'
      }
    ]
  },
  {
    id: 'callouts',
    name: 'Callouts',
    icon: MessageSquare,
    items: [
      {
        id: 'speech-bubble',
        name: 'Speech Bubble',
        type: 'shape' as const,
        shape: 'speech-bubble',
        width: 120,
        height: 80,
        fill: '#ffffff',
        stroke: '#000000',
        borderRadius: 8
      },
      {
        id: 'thought-bubble',
        name: 'Thought Bubble',
        type: 'shape' as const,
        shape: 'thought-bubble',
        width: 120,
        height: 80,
        fill: '#ffffff',
        stroke: '#000000',
        borderRadius: 20
      },
      {
        id: 'exclamation-callout',
        name: 'Exclamation',
        type: 'icon' as const,
        icon: '!',
        width: 30,
        height: 50,
        color: '#ef4444'
      },
      {
        id: 'question-callout',
        name: 'Question',
        type: 'icon' as const,
        icon: '?',
        width: 30,
        height: 50,
        color: '#3b82f6'
      },
      {
        id: 'star-callout',
        name: 'Star Callout',
        type: 'icon' as const,
        icon: '⭐',
        width: 40,
        height: 40,
        color: '#fbbf24'
      },
      {
        id: 'heart-callout',
        name: 'Heart Callout',
        type: 'icon' as const,
        icon: '❤️',
        width: 40,
        height: 40,
        color: '#ef4444'
      },
      {
        id: 'check-callout',
        name: 'Check Mark',
        type: 'icon' as const,
        icon: '✓',
        width: 30,
        height: 30,
        color: '#22c55e'
      },
      {
        id: 'cross-callout',
        name: 'Cross Mark',
        type: 'icon' as const,
        icon: '✗',
        width: 30,
        height: 30,
        color: '#ef4444'
      }
    ]
  },
  {
    id: 'photo-frames',
    name: 'Photo Frames',
    icon: Frame,
    items: [
      {
        id: 'simple-frame',
        name: 'Simple Frame',
        type: 'shape' as const,
        shape: 'frame',
        width: 150,
        height: 120,
        fill: '#ffffff',
        stroke: '#000000',
        borderRadius: 4
      },
      {
        id: 'rounded-frame',
        name: 'Rounded Frame',
        type: 'shape' as const,
        shape: 'frame',
        width: 150,
        height: 120,
        fill: '#ffffff',
        stroke: '#000000',
        borderRadius: 12
      },
      {
        id: 'polaroid-frame',
        name: 'Polaroid Frame',
        type: 'shape' as const,
        shape: 'frame',
        width: 140,
        height: 160,
        fill: '#ffffff',
        stroke: '#000000',
        borderRadius: 8
      },
      {
        id: 'circle-frame',
        name: 'Circle Frame',
        type: 'shape' as const,
        shape: 'circle-frame',
        width: 120,
        height: 120,
        fill: '#ffffff',
        stroke: '#000000'
      },
      {
        id: 'hexagon-frame',
        name: 'Hexagon Frame',
        type: 'shape' as const,
        shape: 'hexagon-frame',
        width: 130,
        height: 130,
        fill: '#ffffff',
        stroke: '#000000'
      },
      {
        id: 'star-frame',
        name: 'Star Frame',
        type: 'shape' as const,
        shape: 'star-frame',
        width: 130,
        height: 130,
        fill: '#ffffff',
        stroke: '#000000'
      },
      {
        id: 'ornate-frame',
        name: 'Ornate Frame',
        type: 'shape' as const,
        shape: 'ornate-frame',
        width: 160,
        height: 130,
        fill: '#ffffff',
        stroke: '#d4af37',
        borderRadius: 6
      },
      {
        id: 'vintage-frame',
        name: 'Vintage Frame',
        type: 'shape' as const,
        shape: 'vintage-frame',
        width: 150,
        height: 125,
        fill: '#f5f5dc',
        stroke: '#8b4513',
        borderRadius: 4
      }
    ]
  },
  {
    id: 'real-estate-icons',
    name: 'Real Estate Icons',
    icon: Home,
    items: [
      {
        id: 'home-icon',
        name: 'Home',
        type: 'icon' as const,
        icon: '🏠',
        width: 50,
        height: 50,
        color: '#000000'
      },
      {
        id: 'house-icon',
        name: 'House',
        type: 'icon' as const,
        icon: '🏘️',
        width: 50,
        height: 50,
        color: '#000000'
      },
      {
        id: 'apartment-icon',
        name: 'Apartment',
        type: 'icon' as const,
        icon: '🏢',
        width: 50,
        height: 50,
        color: '#000000'
      },
      {
        id: 'office-icon',
        name: 'Office Building',
        type: 'icon' as const,
        icon: '🏢',
        width: 50,
        height: 50,
        color: '#000000'
      },
      {
        id: 'bed-icon',
        name: 'Bedroom',
        type: 'icon' as const,
        icon: '🛏️',
        width: 50,
        height: 50,
        color: '#000000'
      },
      {
        id: 'bath-icon',
        name: 'Bathroom',
        type: 'icon' as const,
        icon: '🛁',
        width: 50,
        height: 50,
        color: '#000000'
      },
      {
        id: 'kitchen-icon',
        name: 'Kitchen',
        type: 'icon' as const,
        icon: '🍳',
        width: 50,
        height: 50,
        color: '#000000'
      },
      {
        id: 'car-icon',
        name: 'Garage',
        type: 'icon' as const,
        icon: '🚗',
        width: 50,
        height: 50,
        color: '#000000'
      },
      {
        id: 'parking-icon',
        name: 'Parking',
        type: 'icon' as const,
        icon: '🅿️',
        width: 50,
        height: 50,
        color: '#000000'
      },
      {
        id: 'pool-icon',
        name: 'Swimming Pool',
        type: 'icon' as const,
        icon: '🏊',
        width: 50,
        height: 50,
        color: '#000000'
      },
      {
        id: 'garden-icon',
        name: 'Garden',
        type: 'icon' as const,
        icon: '🌳',
        width: 50,
        height: 50,
        color: '#000000'
      },
      {
        id: 'security-icon',
        name: 'Security',
        type: 'icon' as const,
        icon: '🔒',
        width: 50,
        height: 50,
        color: '#000000'
      },
      {
        id: 'elevator-icon',
        name: 'Elevator',
        type: 'icon' as const,
        icon: '🛗',
        width: 50,
        height: 50,
        color: '#000000'
      },
      {
        id: 'wifi-icon',
        name: 'WiFi',
        type: 'icon' as const,
        icon: '📶',
        width: 50,
        height: 50,
        color: '#000000'
      },
      {
        id: 'phone-icon',
        name: 'Phone',
        type: 'icon' as const,
        icon: '📞',
        width: 50,
        height: 50,
        color: '#000000'
      },
      {
        id: 'email-icon',
        name: 'Email',
        type: 'icon' as const,
        icon: '✉️',
        width: 50,
        height: 50,
        color: '#000000'
      },
      {
        id: 'location-icon',
        name: 'Location',
        type: 'icon' as const,
        icon: '📍',
        width: 50,
        height: 50,
        color: '#000000'
      },
      {
        id: 'map-icon',
        name: 'Map',
        type: 'icon' as const,
        icon: '🗺️',
        width: 50,
        height: 50,
        color: '#000000'
      },
      {
        id: 'compass-icon',
        name: 'Compass',
        type: 'icon' as const,
        icon: '🧭',
        width: 50,
        height: 50,
        color: '#000000'
      },
      {
        id: 'heart-icon',
        name: 'Heart',
        type: 'icon' as const,
        icon: '❤️',
        width: 50,
        height: 50,
        color: '#000000'
      },
      {
        id: 'star-icon',
        name: 'Star',
        type: 'icon' as const,
        icon: '⭐',
        width: 50,
        height: 50,
        color: '#000000'
      },
      {
        id: 'thumbs-up-icon',
        name: 'Thumbs Up',
        type: 'icon' as const,
        icon: '👍',
        width: 50,
        height: 50,
        color: '#000000'
      },
      {
        id: 'check-icon',
        name: 'Check Mark',
        type: 'icon' as const,
        icon: '✅',
        width: 50,
        height: 50,
        color: '#000000'
      },
      {
        id: 'dollar-icon',
        name: 'Dollar Sign',
        type: 'icon' as const,
        icon: '💲',
        width: 50,
        height: 50,
        color: '#000000'
      }
    ]
  },
  {
    id: 'creative-elements',
    name: 'Creative Elements',
    icon: Sparkles,
    items: [
      {
        id: 'sparkles',
        name: 'Sparkles',
        type: 'icon' as const,
        icon: '✨',
        width: 50,
        height: 50,
        color: '#fbbf24'
      },
      {
        id: 'fireworks',
        name: 'Fireworks',
        type: 'icon' as const,
        icon: '🎆',
        width: 60,
        height: 60,
        color: '#000000'
      },
      {
        id: 'confetti',
        name: 'Confetti',
        type: 'icon' as const,
        icon: '🎉',
        width: 50,
        height: 50,
        color: '#000000'
      },
      {
        id: 'crown',
        name: 'Crown',
        type: 'icon' as const,
        icon: '👑',
        width: 50,
        height: 50,
        color: '#d4af37'
      },
      {
        id: 'trophy',
        name: 'Trophy',
        type: 'icon' as const,
        icon: '🏆',
        width: 50,
        height: 50,
        color: '#d4af37'
      },
      {
        id: 'medal',
        name: 'Medal',
        type: 'icon' as const,
        icon: '🏅',
        width: 50,
        height: 50,
        color: '#d4af37'
      },
      {
        id: 'ribbon',
        name: 'Ribbon',
        type: 'icon' as const,
        icon: '🎗️',
        width: 50,
        height: 50,
        color: '#e11d48'
      },
      {
        id: 'gem',
        name: 'Gem',
        type: 'icon' as const,
        icon: '💎',
        width: 50,
        height: 50,
        color: '#06b6d4'
      },
      {
        id: 'diamond',
        name: 'Diamond',
        type: 'icon' as const,
        icon: '💍',
        width: 50,
        height: 50,
        color: '#06b6d4'
      },
      {
        id: 'palette',
        name: 'Palette',
        type: 'icon' as const,
        icon: '🎨',
        width: 50,
        height: 50,
        color: '#000000'
      },
      {
        id: 'paintbrush',
        name: 'Paintbrush',
        type: 'icon' as const,
        icon: '🖌️',
        width: 50,
        height: 50,
        color: '#000000'
      },
      {
        id: 'scissors',
        name: 'Scissors',
        type: 'icon' as const,
        icon: '✂️',
        width: 50,
        height: 50,
        color: '#000000'
      },
      {
        id: 'lightbulb',
        name: 'Lightbulb',
        type: 'icon' as const,
        icon: '💡',
        width: 50,
        height: 50,
        color: '#fbbf24'
      },
      {
        id: 'bulb',
        name: 'Bulb',
        type: 'icon' as const,
        icon: '🔦',
        width: 50,
        height: 50,
        color: '#fbbf24'
      },
      {
        id: 'sun',
        name: 'Sun',
        type: 'icon' as const,
        icon: '☀️',
        width: 50,
        height: 50,
        color: '#fbbf24'
      },
      {
        id: 'moon',
        name: 'Moon',
        type: 'icon' as const,
        icon: '🌙',
        width: 50,
        height: 50,
        color: '#fbbf24'
      },
      {
        id: 'cloud',
        name: 'Cloud',
        type: 'icon' as const,
        icon: '☁️',
        width: 50,
        height: 50,
        color: '#ffffff'
      },
      {
        id: 'rain-cloud',
        name: 'Rain Cloud',
        type: 'icon' as const,
        icon: '🌧️',
        width: 50,
        height: 50,
        color: '#6b7280'
      },
      {
        id: 'snow-cloud',
        name: 'Snow Cloud',
        type: 'icon' as const,
        icon: '🌨️',
        width: 50,
        height: 50,
        color: '#ffffff'
      },
      {
        id: 'rainbow',
        name: 'Rainbow',
        type: 'icon' as const,
        icon: '🌈',
        width: 60,
        height: 40,
        color: '#000000'
      },
      {
        id: 'flower',
        name: 'Flower',
        type: 'icon' as const,
        icon: '🌸',
        width: 50,
        height: 50,
        color: '#ec4899'
      },
      {
        id: 'tree',
        name: 'Tree',
        type: 'icon' as const,
        icon: '🌳',
        width: 50,
        height: 60,
        color: '#16a34a'
      },
      {
        id: 'mountain',
        name: 'Mountain',
        type: 'icon' as const,
        icon: '🏔️',
        width: 60,
        height: 50,
        color: '#6b7280'
      },
      {
        id: 'wave',
        name: 'Wave',
        type: 'icon' as const,
        icon: '🌊',
        width: 60,
        height: 40,
        color: '#06b6d4'
      }
    ]
  },
  {
    id: 'property-assets',
    name: 'Property Assets',
    icon: Home,
    items: [
      {
        id: 'property-card',
        name: 'Property Card',
        type: 'shape' as const,
        shape: 'rectangle',
        width: 300,
        height: 200,
        fill: '#ffffff',
        stroke: '#e5e7eb',
        borderRadius: 8
      },
      {
        id: 'agent-card',
        name: 'Agent Card',
        type: 'shape' as const,
        shape: 'rectangle',
        width: 250,
        height: 100,
        fill: '#f8fafc',
        stroke: '#e2e8f0',
        borderRadius: 6
      },
      {
        id: 'price-banner',
        name: 'Price Banner',
        type: 'shape' as const,
        shape: 'rectangle',
        width: 150,
        height: 40,
        fill: '#2563eb',
        stroke: '#1d4ed8',
        borderRadius: 20
      },
      {
        id: 'feature-list',
        name: 'Feature List',
        type: 'text' as const,
        content: '• Feature 1\n• Feature 2\n• Feature 3',
        fontSize: 14,
        fontFamily: 'Arial',
        color: '#333333'
      }
    ]
  },
  {
    id: 'upload',
    name: 'My Assets',
    icon: Upload,
    items: [] // Will be populated dynamically from user's uploaded assets
  }
];

export function AssetLibrary({ onAssetSelect }: AssetLibraryProps) {
  const [activeCategory, setActiveCategory] = useState('text');
  const [searchTerm, setSearchTerm] = useState('');
  const [favorites, setFavorites] = useState<Set<string>>(new Set());
  const [sidebarOpen, setSidebarOpen] = useState(true);

  // Upload functionality state
  const [uploadedAssets, setUploadedAssets] = useState<AssetItem[]>([]);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [isDragOver, setIsDragOver] = useState(false);
  const [isLoadingAssets, setIsLoadingAssets] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const { user } = useAuth();

  const handleDragStart = (e: React.DragEvent, asset: AssetItem) => {
    e.dataTransfer.setData('application/json', JSON.stringify(asset));
    e.dataTransfer.effectAllowed = 'copy';
  };

  const handleAssetClick = (asset: AssetItem) => {
    if (onAssetSelect) {
      onAssetSelect(asset);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent, categoryId: string) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      setActiveCategory(categoryId);
      if (window.innerWidth < 1024) {
        setSidebarOpen(false);
      }
    }
  };

  const toggleFavorite = (assetId: string) => {
    const newFavorites = new Set(favorites);
    if (newFavorites.has(assetId)) {
      newFavorites.delete(assetId);
    } else {
      newFavorites.add(assetId);
    }
    setFavorites(newFavorites);
  };

  // Load user's uploaded assets
  const loadUserAssets = useCallback(async () => {
    if (!user) return;

    setIsLoadingAssets(true);
    try {
      const { data: session } = await supabase.auth.getSession();
      if (!session.session?.access_token) return;

      const response = await fetch('/api/upload', {
        headers: {
          'Authorization': `Bearer ${session.session.access_token}`
        }
      });

      if (response.ok) {
        const data = await response.json();
        const assets: AssetItem[] = data.assets.map((asset: any) => ({
          id: asset.id,
          name: asset.name,
          type: 'uploaded' as const,
          file_url: asset.url,
          file_path: asset.path,
          file_size: asset.size,
          uploaded_at: asset.uploaded_at,
          width: asset.type === 'image' ? 100 : undefined,
          height: asset.type === 'image' ? 100 : undefined
        }));
        setUploadedAssets(assets);
      }
    } catch (error) {
      console.error('Failed to load user assets:', error);
    } finally {
      setIsLoadingAssets(false);
    }
  }, [user]);

  // Upload file function
  const uploadFile = useCallback(async (file: File) => {
    if (!user) return;

    setIsUploading(true);
    setUploadProgress(0);
    setUploadError(null);

    try {
      const { data: session } = await supabase.auth.getSession();
      if (!session.session?.access_token) {
        throw new Error('No authentication token');
      }

      const formData = new FormData();
      formData.append('file', file);

      const response = await fetch('/api/upload', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${session.session.access_token}`
        },
        body: formData
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Upload failed');
      }

      const result = await response.json();

      // Add the new asset to the list
      const newAsset: AssetItem = {
        id: result.file.id,
        name: result.file.name,
        type: 'uploaded',
        file_url: result.file.url,
        file_path: result.file.path,
        file_size: result.file.size,
        uploaded_at: new Date().toISOString(),
        width: result.file.type === 'image' ? 100 : undefined,
        height: result.file.type === 'image' ? 100 : undefined
      };

      setUploadedAssets(prev => [newAsset, ...prev]);
      setUploadProgress(100);

    } catch (error) {
      console.error('Upload error:', error);
      setUploadError(error instanceof Error ? error.message : 'Upload failed');
    } finally {
      setIsUploading(false);
      setTimeout(() => setUploadProgress(0), 1000);
    }
  }, [user]);

  // Delete uploaded asset
  const deleteAsset = useCallback(async (assetId: string, filePath: string) => {
    if (!user) return;

    try {
      const { data: session } = await supabase.auth.getSession();
      if (!session.session?.access_token) return;

      const response = await fetch(`/api/upload?path=${encodeURIComponent(filePath)}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${session.session.access_token}`
        }
      });

      if (response.ok) {
        setUploadedAssets(prev => prev.filter(asset => asset.id !== assetId));
      } else {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Delete failed');
      }
    } catch (error) {
      console.error('Delete error:', error);
      setUploadError(error instanceof Error ? error.message : 'Delete failed');
    }
  }, [user]);

  // Drag and drop handlers
  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);

    const files = Array.from(e.dataTransfer.files);
    if (files.length > 0) {
      files.forEach(file => uploadFile(file));
    }
  }, [uploadFile]);

  const handleFileSelect = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    files.forEach(file => uploadFile(file));
    // Reset input
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  }, [uploadFile]);

  // Load assets when component mounts or user changes
  useEffect(() => {
    if (user) {
      loadUserAssets();
    }
  }, [user, loadUserAssets]);

  const filteredCategories = assetCategories.map(category => {
    if (category.id === 'upload') {
      // For upload category, use uploaded assets
      return {
        ...category,
        items: uploadedAssets.filter(item =>
          item.name.toLowerCase().includes(searchTerm.toLowerCase())
        )
      };
    }
    return {
      ...category,
      items: category.items.filter(item =>
        item.name.toLowerCase().includes(searchTerm.toLowerCase())
      )
    };
  }).filter(category => category.items.length > 0 || category.id === 'upload');

  const activeCategoryData = assetCategories.find(cat => cat.id === activeCategory);

  return (
    <div className="h-full flex bg-white">
      {/* Skip Link for Accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-teal-600 focus:text-white focus:rounded-lg focus:shadow-lg"
      >
        Skip to main content
      </a>

      {/* Mobile Sidebar Toggle */}
      <div className="lg:hidden fixed top-4 left-4 z-50">
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="p-2 bg-teal-600 text-white rounded-lg shadow-lg hover:bg-teal-700 transition-colors focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2"
          aria-label={sidebarOpen ? 'Close sidebar' : 'Open sidebar'}
          aria-expanded={sidebarOpen}
          aria-controls="sidebar-navigation"
        >
          {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Sidebar Navigation */}
      <div
        id="sidebar-navigation"
        className={`${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        } lg:translate-x-0 fixed lg:relative z-40 w-64 h-full border-r border-gray-200 flex flex-col bg-gray-50 transition-transform duration-300 ease-in-out lg:transition-none`}
        role="navigation"
        aria-label="Asset library categories"
      >
        {/* Sidebar Header */}
        <div className="p-4 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Asset Library</h3>
          <p className="text-xs text-gray-500 mt-1">{assetCategories.length} categories</p>
        </div>

        {/* Category Navigation */}
        <div className="flex-1 overflow-y-auto">
          <nav className="p-2" role="navigation" aria-label="Asset categories">
            {assetCategories.map((category) => {
              const IconComponent = category.icon;
              const isActive = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  onClick={() => {
                    setActiveCategory(category.id);
                    // Close sidebar on mobile after selection
                    if (window.innerWidth < 1024) {
                      setSidebarOpen(false);
                    }
                  }}
                  onKeyDown={(e) => handleKeyDown(e, category.id)}
                  className={`w-full flex items-center gap-3 px-3 py-3 rounded-lg text-sm font-medium transition-all duration-200 group focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2 ${
                    isActive
                      ? 'bg-teal-100 text-teal-700 border border-teal-200 shadow-sm'
                      : 'text-gray-700 hover:bg-white hover:shadow-sm border border-transparent'
                  }`}
                  aria-current={isActive ? 'page' : undefined}
                  aria-label={`Select ${category.name} category with ${category.items.length} items`}
                  role="tab"
                  tabIndex={0}
                >
                  <IconComponent
                    className={`w-5 h-5 flex-shrink-0 ${
                      isActive ? 'text-teal-600' : 'text-gray-500 group-hover:text-teal-500'
                    }`}
                  />
                  <span className="text-left leading-tight">{category.name}</span>
                  <span className="ml-auto text-xs text-gray-400 bg-gray-200 px-2 py-0.5 rounded-full">
                    {category.items.length}
                  </span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Sidebar Footer */}
        <div className="p-4 border-t border-gray-200">
          <div className="text-xs text-gray-500 text-center">
            {activeCategoryData?.items.length || 0} items in {activeCategoryData?.name}
          </div>
        </div>
      </div>

      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-30"
          onClick={() => setSidebarOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Main Content Area */}
      <div id="main-content" className="flex-1 flex flex-col lg:ml-0" role="main" aria-label="Asset library content">
        {/* Header with Search */}
        <div className="p-1 border-b border-gray-200">
          <div className="flex items-center justify-between mb-3">
            <h4 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
              {activeCategoryData && <activeCategoryData.icon className="w-5 h-5 text-teal-600" />}
              {activeCategoryData?.name || 'Assets'}
            </h4>
          </div>

          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search assets..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none"
              aria-label="Search assets"
            />
          </div>
        </div>

      {/* Asset Grid */}
      <div className="flex-1 overflow-y-auto p-1">
        {activeCategoryData && (
          <div className="mb-12">
            {/* Upload UI for upload category */}
            {activeCategoryData.id === 'upload' && (
              <div className="mb-6">
                <div
                  className={`relative border-2 border-dashed rounded-lg p-8 text-center transition-all duration-300 ${
                    isDragOver
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-300 hover:border-gray-400'
                  }`}
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                >
                  <input
                    ref={fileInputRef}
                    type="file"
                    multiple
                    accept="image/*,.pdf,.svg"
                    onChange={handleFileSelect}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    disabled={isUploading}
                  />

                  <div className="space-y-4">
                    {isUploading ? (
                      <div className="space-y-3">
                        <Loader2 className="w-12 h-12 text-blue-500 mx-auto animate-spin" />
                        <div className="space-y-2">
                          <p className="text-sm font-medium text-gray-700">Uploading...</p>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div
                              className="bg-blue-500 h-2 rounded-full transition-all duration-300"
                              style={{ width: `${uploadProgress}%` }}
                            />
                          </div>
                        </div>
                      </div>
                    ) : (
                      <>
                        <Upload className="w-12 h-12 text-gray-400 mx-auto" />
                        <div className="space-y-2">
                          <p className="text-sm font-medium text-gray-700">
                            Drag & drop files here, or click to browse
                          </p>
                          <p className="text-xs text-gray-500">
                            Supports images (JPG, PNG, GIF, WebP), SVGs, and PDFs up to 10MB
                          </p>
                        </div>
                      </>
                    )}
                  </div>

                  {uploadError && (
                    <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg">
                      <p className="text-sm text-red-600">{uploadError}</p>
                    </div>
                  )}
                </div>

                {/* Upload instructions */}
                <div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                  <h4 className="text-sm font-medium text-blue-900 mb-2">Upload Instructions</h4>
                  <ul className="text-xs text-blue-800 space-y-1">
                    <li>• Drag files directly onto the upload area</li>
                    <li>• Click the area to open file browser</li>
                    <li>• Files are stored securely in your personal folder</li>
                    <li>• Maximum file size: 10MB</li>
                    <li>• Supported formats: Images, SVGs, PDFs</li>
                  </ul>
                </div>
              </div>
            )}

            <div className="grid grid-cols-2 gap-3" role="grid" aria-label={`${activeCategoryData.name} assets`}>
              {activeCategoryData.items
                .filter(item => item.name.toLowerCase().includes(searchTerm.toLowerCase()))
                .map((asset) => (
                  <div
                    key={asset.id}
                    draggable
                    onDragStart={(e) => handleDragStart(e, asset)}
                    onClick={() => handleAssetClick(asset)}
                    className="group relative bg-white border border-gray-300 rounded-lg p-3 hover:border-teal-500 hover:shadow-lg transition-all cursor-move focus:outline-none focus:ring-2 focus:ring-teal-500 min-h-[80px] flex flex-col"
                    role="button"
                    tabIndex={0}
                    aria-label={`Add ${asset.name} to canvas`}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        handleAssetClick(asset);
                      }
                    }}
                  >
                    {/* Asset Preview */}
                    <div className="flex-1 bg-gray-50 rounded border border-gray-200 flex items-center justify-center mb-2 overflow-hidden min-h-[55px]">
                      {(asset as any).type === 'uploaded' && (asset as any).file_url ? (
                        <div className="w-full h-full flex items-center justify-center p-2">
                          {(asset as any).file_url.toLowerCase().endsWith('.pdf') ? (
                            <FileText className="w-8 h-8 text-red-500" />
                          ) : (asset as any).file_url.toLowerCase().endsWith('.svg') ? (
                            <div className="w-8 h-8 flex items-center justify-center">
                              <svg className="w-6 h-6 text-purple-500" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
                              </svg>
                            </div>
                          ) : (
                            <img
                              src={(asset as any).file_url}
                              alt={(asset as any).name}
                              className="max-w-full max-h-full object-contain rounded"
                              onError={(e) => {
                                e.currentTarget.style.display = 'none';
                                e.currentTarget.nextElementSibling?.classList.remove('hidden');
                              }}
                            />
                          )}
                          <FileImage className="w-8 h-8 text-gray-400 hidden" />
                        </div>
                      ) : null}

                      {asset.type === 'text' && (
                        <div
                          className="text-lg text-center px-4 leading-relaxed font-medium"
                          style={{
                            fontSize: Math.min(asset.fontSize || 20, 20),
                            color: asset.color || '#000',
                            fontFamily: asset.fontFamily || 'Arial'
                          }}
                        >
                          {asset.content?.split('\n')[0] || asset.name}
                        </div>
                      )}

                      {asset.type === 'shape' && (
                        <div className="w-full h-full flex items-center justify-center p-6">
                          {asset.shape === 'circle' && (
                            <div
                              className="rounded-full border-2 shadow"
                              style={{
                                width: '45px',
                                height: '45px',
                                backgroundColor: asset.fill || '#e5e7eb',
                                borderColor: asset.stroke || '#000'
                              }}
                            />
                          )}
                          {asset.shape === 'rectangle' && (
                            <div
                              className="border-2 shadow"
                              style={{
                                width: '50px',
                                height: '35px',
                                backgroundColor: asset.fill || '#e5e7eb',
                                borderColor: asset.stroke || '#000',
                                borderRadius: asset.borderRadius || 0
                              }}
                            />
                          )}
                          {asset.shape === 'triangle' && (
                            <div
                              className="w-0 h-0 border-l-4 border-r-4 border-b-7 border-transparent shadow"
                              style={{
                                borderBottomColor: asset.fill || '#e5e7eb'
                              }}
                            />
                          )}
                          {asset.shape === 'square' && (
                            <div
                              className="border-2 shadow"
                              style={{
                                width: '42px',
                                height: '42px',
                                backgroundColor: asset.fill || '#e5e7eb',
                                borderColor: asset.stroke || '#000'
                              }}
                            />
                          )}
                          {asset.shape === 'hexagon' && (
                            <div className="relative" style={{ width: '48px', height: '42px' }}>
                              <div
                                className="absolute inset-0 shadow"
                                style={{
                                  clipPath: 'polygon(50% 0%, 93.3% 25%, 93.3% 75%, 50% 100%, 6.7% 75%, 6.7% 25%)',
                                  backgroundColor: asset.fill || '#e5e7eb',
                                  border: `2px solid ${asset.stroke || '#000'}`
                                }}
                              />
                            </div>
                          )}
                          {asset.shape === 'pentagon' && (
                            <div className="relative" style={{ width: '45px', height: '38px' }}>
                              <div
                                className="absolute inset-0 shadow"
                                style={{
                                  clipPath: 'polygon(50% 0%, 100% 38%, 82% 100%, 18% 100%, 0% 38%)',
                                  backgroundColor: asset.fill || '#e5e7eb',
                                  border: `2px solid ${asset.stroke || '#000'}`
                                }}
                              />
                            </div>
                          )}
                          {asset.shape === 'octagon' && (
                            <div className="relative" style={{ width: '45px', height: '45px' }}>
                              <div
                                className="absolute inset-0 shadow"
                                style={{
                                  clipPath: 'polygon(30% 0%, 70% 0%, 100% 30%, 100% 70%, 70% 100%, 30% 100%, 0% 70%, 0% 30%)',
                                  backgroundColor: asset.fill || '#e5e7eb',
                                  border: `2px solid ${asset.stroke || '#000'}`
                                }}
                              />
                            </div>
                          )}
                          {asset.shape === 'diamond' && (
                            <div className="relative" style={{ width: '42px', height: '42px', transform: 'rotate(45deg)' }}>
                              <div
                                className="w-full h-full shadow"
                                style={{
                                  backgroundColor: asset.fill || '#e5e7eb',
                                  border: `2px solid ${asset.stroke || '#000'}`
                                }}
                              />
                            </div>
                          )}
                          {asset.shape === 'star' && (
                            <div className="relative" style={{ width: '45px', height: '45px' }}>
                              <div
                                className="absolute inset-0 shadow"
                                style={{
                                  clipPath: 'polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)',
                                  backgroundColor: asset.fill || '#e5e7eb',
                                  border: `2px solid ${asset.stroke || '#000'}`
                                }}
                              />
                            </div>
                          )}
                          {asset.shape === 'heart' && (
                            <div className="relative" style={{ width: '38px', height: '35px' }}>
                              <div
                                className="absolute inset-0 shadow"
                                style={{
                                  clipPath: 'polygon(50% 20%, 60% 0%, 70% 10%, 80% 0%, 90% 10%, 100% 30%, 90% 50%, 80% 70%, 60% 90%, 40% 90%, 20% 70%, 10% 50%, 0% 30%, 10% 10%, 20% 0%, 30% 10%, 40% 0%)',
                                  backgroundColor: asset.fill || '#e5e7eb',
                                  border: `2px solid ${asset.stroke || '#000'}`
                                }}
                              />
                            </div>
                          )}
                          {asset.shape === 'oval' && (
                            <div
                              className="border-2 rounded-full shadow"
                              style={{
                                width: '50px',
                                height: '35px',
                                backgroundColor: asset.fill || '#e5e7eb',
                                borderColor: asset.stroke || '#000'
                              }}
                            />
                          )}
                          {(asset.shape === 'speech-bubble' || asset.shape === 'thought-bubble') && (
                            <div className="relative" style={{ width: '50px', height: '38px' }}>
                              <div
                                className="w-full h-full border-2 rounded shadow"
                                style={{
                                  backgroundColor: asset.fill || '#ffffff',
                                  borderColor: asset.stroke || '#000',
                                  borderRadius: asset.borderRadius || 4
                                }}
                              >
                                <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-2.5 h-2.5 bg-white border-l-2 border-b-2"
                                  style={{ borderColor: asset.stroke || '#000' }}
                                />
                              </div>
                            </div>
                          )}
                          {(asset.shape?.includes('frame') || asset.shape?.includes('ornate') || asset.shape?.includes('vintage')) && (
                            <div
                              className="relative shadow"
                              style={{
                                width: '52px',
                                height: '43px',
                                borderWidth: '4px',
                                borderRadius: '4px',
                                backgroundColor: asset.fill || '#ffffff',
                                borderColor: asset.stroke || '#000'
                              }}
                            >
                              <div
                                className="absolute inset-1.5 border-2 border-gray-400 rounded"
                                style={{
                                  backgroundColor: '#f5f5f5'
                                }}
                              />
                            </div>
                          )}
                        </div>
                      )}

                      {asset.type === 'icon' && (
                        <div className="text-5xl drop-shadow">
                          {asset.icon}
                        </div>
                      )}
                    </div>

                    {/* Asset Name */}
                    <div className="text-[10px] font-medium text-gray-700 text-center leading-tight">
                      {asset.name}
                    </div>

                    {/* Action Buttons */}
                    <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-all duration-300 flex gap-1">
                      {/* Delete button for uploaded assets */}
                      {(asset as any).type === 'uploaded' && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            const uploadedAsset = asset as any;
                            if (confirm(`Are you sure you want to delete "${uploadedAsset.name}"?`)) {
                              deleteAsset(uploadedAsset.id, uploadedAsset.file_path || '');
                            }
                          }}
                          className="p-2 rounded-full bg-red-500 hover:bg-red-600 text-white shadow-lg hover:shadow-xl transition-all duration-200"
                          aria-label={`Delete ${(asset as any).name}`}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}

                      {/* Favorite Button */}
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleFavorite(asset.id);
                        }}
                        className="p-2 rounded-full bg-white shadow-xl hover:shadow-2xl border-2 border-gray-200"
                        aria-label={`Toggle favorite for ${asset.name}`}
                      >
                        {favorites.has(asset.id) ? (
                          <BookmarkCheck className="w-4 h-4 text-yellow-500" />
                        ) : (
                          <Bookmark className="w-4 h-4 text-gray-400 hover:text-yellow-500" />
                        )}
                      </button>
                    </div>

                    {/* Drag Indicator */}
                    <div className="absolute inset-0 bg-gradient-to-br from-teal-500/25 to-teal-600/25 rounded-2xl opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none flex items-center justify-center border-4 border-teal-500 border-dashed">
                      <div className="bg-white px-6 py-3 rounded-full shadow-2xl border-2 border-teal-200">
                        <div className="text-teal-800 text-lg font-bold flex items-center gap-3">
                          <span className="text-2xl">✋</span>
                          <span>Drag to canvas</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        )}

        {/* Search Results */}
        {searchTerm && filteredCategories.length > 0 && (
          <div>
            <h4 className="text-sm font-medium text-gray-700 mb-3">Search Results</h4>
            <div className="space-y-3">
              {filteredCategories.map((category) => (
                <div key={category.id}>
                  <h5 className="text-xs font-medium text-gray-500 mb-2 flex items-center gap-2">
                    <category.icon className="w-3 h-3" />
                    {category.name}
                  </h5>
                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                    {category.items.map((asset) => (
                      <div
                        key={asset.id}
                        draggable
                        onDragStart={(e) => handleDragStart(e, asset)}
                        onClick={() => handleAssetClick(asset)}
                        className="bg-gray-50 border border-gray-200 rounded p-2 hover:border-teal-300 hover:bg-teal-50 transition-all cursor-move text-xs text-center"
                      >
                        {asset.name}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Empty State */}
        {searchTerm && filteredCategories.length === 0 && (
          <div className="text-center text-gray-500 py-8">
            <Search className="w-12 h-12 mx-auto mb-4 opacity-50" />
            <p>No assets found</p>
            <p className="text-sm">Try a different search term</p>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="p-1 border-t border-gray-200">
        <div className="text-xs text-gray-500 text-center">
          Drag assets to the canvas to add them to your design
        </div>
      </div>
      </div>
    </div>
  );
}