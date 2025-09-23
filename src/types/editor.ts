// Editor Types for Wayne's AI Enhancer Design Editor

export interface PropertyData {
  price: string;
  address: string;
  bedrooms: string;
  bathrooms: string;
  garages: string;
  features: string;
  agentName: string;
  agentPhone: string;
  agentEmail: string;
  description: string;
  propertyType?: string;
  priceRange?: string;
  neighborhoodHighlights?: string;
  targetMarket?: string;
  uniqueSellingPoints?: string;
}

export interface Layer {
  id: string;
  type: 'text' | 'shape' | 'icon' | 'image' | 'template' | 'uploaded' | 'group' | 'svg' | 'video' | 'audio' | 'frame';
  x: number;
  y: number;
  width: number;
  height: number;
  rotation?: number;
  opacity?: number;
  visible?: boolean;
  locked?: boolean;

  // Layer organization
  name?: string;
  description?: string;
  groupId?: string;
  layerOrder?: number;
  parentLayer?: string;

  // Text properties
  content?: string;
  fontSize?: number;
  fontFamily?: string;
  fontWeight?: string;
  color?: string;
  textAlign?: 'left' | 'center' | 'right' | 'justify';
  textBaseline?: 'top' | 'middle' | 'bottom' | 'alphabetic';
  lineHeight?: number;
  letterSpacing?: number;
  textShadow?: {
    color: string;
    blur: number;
    offsetX: number;
    offsetY: number;
  }[];
  textTransform?: 'none' | 'uppercase' | 'lowercase' | 'capitalize';
  textDecoration?: 'none' | 'underline' | 'overline' | 'line-through';
  verticalAlign?: 'top' | 'center' | 'bottom';

  // Shape properties
  shape?: 'rectangle' | 'circle' | 'triangle' | 'diamond' | 'hexagon' | 'star' | 'heart' | 'arrow' | 'polygon' |
          // Geometric shapes
          'circle' | 'oval-horizontal' | 'oval-vertical' | 'equilateral-triangle' | 'right-triangle' | 'isosceles-triangle' |
          'hexagon' | 'octagon' | 'diamond' | 'pentagon' | 'star-5point' | 'star-6point' | 'star-8point' | 'heart' |
          // Decorative frames
          'ornate-vintage' | 'modern-minimalist' | 'art-deco' | 'victorian-ornamental' | 'rustic-wooden' | 'metallic-industrial' |
          // Themed frames
          'christmas-wreath' | 'halloween-pumpkin' | 'easter-egg' | 'leaf-border' | 'flower-petal' | 'cloud-shape' |
          'sports-ball' | 'trophy-cup' | 'medal-badge' | 'plate-round' | 'utensil-border' | 'gear-tech' | 'circuit-border' | 'screen-display' |
          // Professional frames
          'certificate-classic' | 'award-plaque' | 'business-card' | 'id-badge' | 'document-letter' | 'contract-seal' |
          // Creative & fun frames
          'speech-bubble' | 'thought-bubble' | 'comic-panel' | 'movie-poster' | 'polaroid-photo' | 'puzzle-piece' | 'jigsaw-border';
  fill?: string;
  stroke?: string;
  strokeWidth?: number;
  strokeCap?: 'butt' | 'round' | 'square';
  strokeJoin?: 'miter' | 'round' | 'bevel';
  borderRadius?: number;
  cornerRadius?: { tl: number; tr: number; br: number; bl: number };

  // Advanced shape properties
  sides?: number; // for polygons
  innerRadius?: number; // for stars, rings
  outerRadius?: number;
  startAngle?: number;
  endAngle?: number;

  // Frame-specific properties
  frameId?: string; // Reference to frame library
  frameCategory?: string;
  frameStyle?: {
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
  };

  // Image fill properties (for smart snapping)
  imageFill?: {
    imageUrl: string;
    aspectRatio: 'fit' | 'fill' | 'stretch' | 'original';
    position: { x: number; y: number }; // 0-1 normalized position within shape
    scale: number; // scale factor for the image
    offset: { x: number; y: number }; // pixel offset for fine-tuning
  };

  // Icon properties
  icon?: string;
  iconSize?: number;
  iconColor?: string;

  // Image properties
  emoji?: string;
  imageUrl?: string;
  imageAlt?: string;
  imageTitle?: string;
  placeholderIcon?: string;

  // SVG properties
  svgContent?: string;
  svgViewBox?: string;

  // Video properties
  videoUrl?: string;
  videoPoster?: string;
  videoControls?: boolean;
  videoAutoplay?: boolean;
  videoLoop?: boolean;
  videoMuted?: boolean;

  // Audio properties
  audioUrl?: string;
  audioControls?: boolean;
  audioAutoplay?: boolean;
  audioLoop?: boolean;

  // Template properties
  templateId?: string;
  templateName?: string;
  templateThumbnail?: string;
  templateFileUrl?: string;

  // Uploaded asset properties
  file_path?: string;
  file_size?: number;
  file_type?: string;
  uploaded_at?: string;
  originalName?: string;

  // Advanced visual effects
  shadow?: {
    color: string;
    blur: number;
    offsetX: number;
    offsetY: number;
  };
  glow?: {
    color: string;
    blur: number;
    strength: number;
  };
  blur?: {
    type: 'none' | 'blur' | 'motion' | 'radial';
    amount: number;
    direction?: number;
  };
  gradient?: {
    type: 'linear' | 'radial' | 'conic';
    stops: { color: string; position: number }[];
    angle?: number;
    center?: { x: number; y: number };
  };

  // Animation properties
  animation?: {
    type: 'none' | 'fade' | 'slide' | 'bounce' | 'rotate' | 'scale' | 'pulse';
    duration: number;
    delay: number;
    easing: string;
    iterations: number;
    direction: 'normal' | 'reverse' | 'alternate';
  };

  // Interactive properties
  interactive?: {
    type: 'none' | 'button' | 'link' | 'hover' | 'click';
    action?: string;
    url?: string;
    target?: '_blank' | '_self' | '_parent' | '_top';
    onClick?: string;
    onHover?: string;
    onMouseEnter?: string;
    onMouseLeave?: string;
  };

  // Responsive properties
  responsive?: {
    hideOnMobile?: boolean;
    hideOnTablet?: boolean;
    hideOnDesktop?: boolean;
    mobileWidth?: number;
    mobileHeight?: number;
    tabletWidth?: number;
    tabletHeight?: number;
  };

  // Accessibility properties
  accessibility?: {
    altText?: string;
    ariaLabel?: string;
    role?: string;
    tabIndex?: number;
    describedBy?: string;
  };

  // Data binding properties
  dataBinding?: {
    field: string;
    type: 'text' | 'image' | 'number' | 'date' | 'currency';
    format?: string;
    fallback?: string;
  };

  // Layer metadata
  metadata?: {
    created: string;
    modified: string;
    author: string;
    version: string;
    tags: string[];
    notes?: string;
  };

  // Curve path properties for advanced shapes
  curvePath?: {
    points: {
      x: number;
      y: number;
      type: 'corner' | 'smooth' | 'symmetric';
      handle1?: { x: number; y: number };
      handle2?: { x: number; y: number };
    }[];
    isClosed: boolean;
    strokeWidth: number;
    strokeColor: string;
    fillColor?: string;
  };

  // Custom properties for extensibility
  customProperties?: Record<string, any>;

  // Additional properties for future extensions
  [key: string]: any;
}

export interface EditorState {
  layers: Layer[];
  selectedObject: Layer | null;
  propertyData: PropertyData;
}

export interface AssetItem {
  id: string;
  name: string;
  type: 'text' | 'shape' | 'icon' | 'image' | 'template' | 'uploaded' | 'frame';
  category?: string;
  icon?: string;
  emoji?: string;
  content?: string;
  width?: number;
  height?: number;
  fill?: string;
  stroke?: string;
  color?: string;
  fontSize?: number;
  fontFamily?: string;
  shape?: string;
  borderRadius?: number;
  // Frame-specific properties
  frameId?: string;
  frameCategory?: string;
  svgPath?: string;
  viewBox?: string;
  // Uploaded asset properties
  file_url?: string;
  file_path?: string;
  file_size?: number;
  uploaded_at?: string;
  [key: string]: any;
}

export interface TemplateLayer extends Layer {
  type: 'template';
  layers?: Layer[];
}

export interface HistoryState {
  layers: Layer[];
  selectedObject: Layer | null;
  propertyData: PropertyData;
}

export interface AutoSaveOptions {
  key: string;
  delay?: number;
  maxVersions?: number;
}

export interface SavedState {
  data: any;
  timestamp: number;
  version: number;
}

export interface CanvasAreaProps {
  selectedObject: Layer | null;
  onObjectSelect: (object: Layer | null) => void;
  layers: Layer[];
  onLayersChange: (layers: Layer[]) => void;
  propertyData: PropertyData;
  canvasRef: React.RefObject<HTMLCanvasElement | null>;
}

export interface PropertiesPanelProps {
  selectedObject: Layer | null;
  onObjectUpdate: (object: Layer) => void;
}

export interface LayerPanelProps {
  layers: Layer[];
  onLayersChange: (layers: Layer[]) => void;
  selectedObject: Layer | null;
}

export interface TopToolbarProps {
  onToggleLayers: () => void;
  showLayers: boolean;
  onTogglePropertyPanel: () => void;
  showPropertyPanel: boolean;
  onUndo: () => void;
  onRedo: () => void;
  canUndo: boolean;
  canRedo: boolean;
  onExport: () => void;
  onSave?: () => void;
  onReset?: () => void;
  onProperty24Import?: () => void;
  onEnhancedProperty24Import?: () => void;
  onTemplateSizeSelect?: () => void;
  onToggleVariableSystem?: () => void;
  showVariableSystem?: boolean;
  selectedTemplateSize?: any;
  hasUnsavedChanges?: boolean;
  // AI Features
  onToggleAIDesignAssistant?: () => void;
  showAIDesignAssistant?: boolean;
  onToggleAdvancedTextFormatting?: () => void;
  showAdvancedTextFormatting?: boolean;
  onToggleMobileCanvas?: () => void;
  showMobileCanvas?: boolean;
  onToggleCollaborationPanel?: () => void;
  showCollaborationPanel?: boolean;
}

export interface EditorLayoutProps {
  template?: any;
  selectedSize?: any;
}

export interface AssetLibraryProps {
  onAssetSelect?: (asset: AssetItem) => void;
}

// AI Features Types
export interface LayoutSuggestion {
  id: string;
  name: string;
  description: string;
  thumbnail?: string;
  layers: Layer[];
  score: number;
  tags: string[];
}

export interface ColorPalette {
  id: string;
  name: string;
  colors: string[];
  primary: string;
  secondary: string;
  accent: string;
  neutral: string;
  tags: string[];
}

export interface ContentSuggestion {
  id: string;
  type: 'headline' | 'description' | 'call-to-action' | 'features';
  content: string;
  confidence: number;
  tags: string[];
}

export interface TemplateRecommendation {
  id: string;
  name: string;
  description: string;
  thumbnail: string;
  category: string;
  score: number;
  tags: string[];
  layers: Layer[];
}

export interface AIDesignAssistantProps {
  propertyData: PropertyData;
  currentLayers: Layer[];
  onLayoutSuggestionApply: (suggestion: LayoutSuggestion) => void;
  onContentSuggestionApply: (suggestion: ContentSuggestion) => void;
  onColorPaletteApply: (palette: ColorPalette) => void;
  onTemplateRecommendationApply: (template: TemplateRecommendation) => void;
}

export interface CollaborationComment {
  id: string;
  userId: string;
  userName: string;
  content: string;
  timestamp: number;
  layerId?: string;
  position?: { x: number; y: number };
  resolved: boolean;
}

export interface CollaborationSession {
  id: string;
  name: string;
  participants: string[];
  isActive: boolean;
  lastActivity: number;
}

export interface CollaborationPanelProps {
  comments: CollaborationComment[];
  session: CollaborationSession | null;
  onAddComment: (comment: Omit<CollaborationComment, 'id' | 'timestamp'>) => void;
  onResolveComment: (commentId: string) => void;
  onStartSession: () => void;
  onEndSession: () => void;
}

export interface MobileCanvasProps extends CanvasAreaProps {
  isMobile: boolean;
  onMobileOptimization: () => void;
}

export interface AdvancedTextFormattingProps {
  selectedObject: Layer | null;
  onObjectUpdate: (object: Layer) => void;
  propertyData: PropertyData;
}

// Template System Types
export interface Template {
  id: string;
  name: string;
  description: string;
  category: TemplateCategory;
  tags: string[];
  thumbnail?: string;
  preview?: string;
  layers: Layer[];
  canvasSize: CanvasSize;
  propertyData: PropertyData;
  isPublic: boolean;
  isPremium: boolean;
  authorId: string;
  authorName: string;
  downloads: number;
  rating: number;
  totalRatings: number;
  version: string;
  createdAt: string;
  updatedAt: string;
  metadata: TemplateMetadata;
}

export interface TemplateCategory {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
}

export interface CanvasSize {
  width: number;
  height: number;
  name: string; // e.g., "A4", "Instagram Post", "Facebook Cover"
  aspectRatio: number;
}

export interface TemplateMetadata {
  targetAudience?: string[];
  propertyTypes?: string[];
  regions?: string[];
  languages?: string[];
  estimatedCompletionTime?: number; // in minutes
  difficulty?: 'beginner' | 'intermediate' | 'advanced';
  aiGenerated?: boolean;
  customizationLevel?: 'low' | 'medium' | 'high';
  // Enhanced metadata for professional templates
  designStyle?: 'modern' | 'classic' | 'minimalist' | 'bold' | 'elegant' | 'vintage' | 'contemporary';
  colorScheme?: 'warm' | 'cool' | 'neutral' | 'vibrant' | 'monochromatic' | 'complementary';
  layoutType?: 'single-column' | 'multi-column' | 'grid' | 'hero' | 'magazine' | 'brochure';
  responsiveDesign?: boolean;
  mobileOptimized?: boolean;
  socialMediaOptimized?: boolean;
  printOptimized?: boolean;
  animationSupport?: boolean;
  interactiveElements?: boolean;
  compatibility?: {
    platforms: string[];
    software: string[];
    browsers: string[];
  };
  performance?: {
    loadTime: 'fast' | 'medium' | 'slow';
    fileSize: 'small' | 'medium' | 'large';
    complexity: 'low' | 'medium' | 'high';
  };
  seoOptimized?: boolean;
  accessibilityCompliant?: boolean;
  brandGuidelines?: string[];
  industryStandards?: string[];
  lastValidated?: string;
  validationScore?: number; // 0-100
  templateVersion?: string;
  changelog?: string[];
  dependencies?: string[];
  recommendedAddons?: string[];
  supportLevel?: 'basic' | 'premium' | 'enterprise';
  licenseType?: 'free' | 'premium' | 'commercial' | 'enterprise';
  usageRestrictions?: string[];
  tags?: string[];
  keywords?: string[];
  description?: string;
  features?: string[];
  benefits?: string[];
  useCases?: string[];
  similarTemplates?: string[];
  relatedCategories?: string[];
  rating?: {
    overall: number;
    design: number;
    usability: number;
    performance: number;
    accessibility: number;
  };
  reviews?: {
    count: number;
    average: number;
    distribution: { [key: number]: number };
  };
  analytics?: {
    views: number;
    downloads: number;
    conversions: number;
    bounceRate: number;
  };
  pricing?: {
    basePrice: number;
    currency: string;
    discount?: number;
    validUntil?: string;
  };
}

export interface TemplateVersion {
  id: string;
  templateId: string;
  version: string;
  changes: string;
  layers: Layer[];
  canvasSize: CanvasSize;
  propertyData: PropertyData;
  createdAt: string;
  createdBy: string;
}

export interface TemplateRating {
  id: string;
  templateId: string;
  userId: string;
  rating: number;
  review?: string;
  createdAt: string;
}

export interface TemplateCollection {
  id: string;
  name: string;
  description: string;
  templates: string[]; // template IDs
  authorId: string;
  isPublic: boolean;
  tags: string[];
  createdAt: string;
  updatedAt: string;
}

export interface TemplateSearchFilters {
  category?: string;
  tags?: string[];
  isPremium?: boolean;
  minRating?: number;
  author?: string;
  sortBy?: 'popular' | 'rating' | 'newest' | 'downloads';
  searchTerm?: string;
}

export interface TemplateMarketplaceStats {
  totalTemplates: number;
  totalDownloads: number;
  totalAuthors: number;
  averageRating: number;
  categoriesBreakdown: Record<string, number>;
}

// Template Editor Types
export interface TemplateEditorState {
  currentTemplate: Template | null;
  layers: Layer[];
  selectedLayer: Layer | null;
  canvasSize: CanvasSize;
  propertyData: PropertyData;
  history: TemplateHistoryState[];
  historyIndex: number;
  isDirty: boolean;
  isSaving: boolean;
  lastSaved: string | null;
}

export interface TemplateHistoryState {
  layers: Layer[];
  canvasSize: CanvasSize;
  propertyData: PropertyData;
  timestamp: number;
  action: string;
}

export interface TemplateGenerationRequest {
  category: string;
  propertyType: string;
  targetAudience: string;
  style: string;
  canvasSize: CanvasSize;
  includeElements: string[];
  propertyData: Partial<PropertyData>;
}

export interface TemplateGenerationResponse {
  template: Template;
  suggestions: LayoutSuggestion[];
  estimatedCredits: number;
}

// Template Library Types
export interface TemplateLibraryProps {
  onTemplateSelect: (template: Template) => void;
  onTemplateApply: (template: Template) => void;
  onTemplateCreate: () => void;
  filters?: TemplateSearchFilters;
  showUserTemplates?: boolean;
  showMarketplace?: boolean;
}

export interface TemplateCardProps {
  template: Template;
  onSelect: (template: Template) => void;
  onApply: (template: Template) => void;
  onEdit?: (template: Template) => void;
  onDelete?: (template: Template) => void;
  showActions: boolean;
  isOwned: boolean;
}

// Template Marketplace Types
export interface MarketplaceTemplate extends Template {
  price?: number;
  currency?: string;
  license: 'free' | 'premium' | 'subscription';
  featured: boolean;
  trending: boolean;
}

export interface TemplatePurchase {
  id: string;
  templateId: string;
  buyerId: string;
  sellerId: string;
  amount: number;
  currency: string;
  status: 'pending' | 'completed' | 'refunded';
  purchasedAt: string;
}

// AI Template Generation Types
export interface AITemplateGeneratorProps {
  propertyData: PropertyData;
  onTemplateGenerated: (template: Template) => void;
  onSuggestionApplied: (suggestion: LayoutSuggestion) => void;
}

export interface TemplateGenerationOptions {
  style: 'modern' | 'classic' | 'minimal' | 'bold' | 'elegant';
  colorScheme: 'warm' | 'cool' | 'neutral' | 'vibrant';
  layout: 'single-column' | 'multi-column' | 'grid' | 'hero';
  elements: string[];
  targetPlatform?: string;
}

// Frame System Types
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

export interface FrameLibrary {
  categories: Record<FrameCategory, string>;
  frames: FrameDefinition[];
  getFramesByCategory: (category: FrameCategory) => FrameDefinition[];
  getFrameById: (id: string) => FrameDefinition | undefined;
  searchFrames: (query: string) => FrameDefinition[];
  getAllCategories: () => FrameCategory[];
  getCategoryDisplayName: (category: FrameCategory) => string;
  createFrameSVG: (frame: FrameDefinition, style?: Partial<FrameStyle>) => string;
  getFramePreview: (frame: FrameDefinition, size?: number, style?: Partial<FrameStyle>) => string;
}

export interface FrameSelectionProps {
  onFrameSelect: (frame: FrameDefinition) => void;
  selectedCategory?: FrameCategory;
  onCategoryChange?: (category: FrameCategory) => void;
  searchQuery?: string;
  onSearchChange?: (query: string) => void;
}

export interface FramePanelProps {
  selectedFrame: FrameDefinition | null;
  onFrameUpdate: (frame: FrameDefinition) => void;
  onStyleUpdate: (style: FrameStyle) => void;
  currentStyle: FrameStyle;
}