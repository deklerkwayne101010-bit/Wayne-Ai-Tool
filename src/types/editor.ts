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
  type: 'text' | 'shape' | 'icon' | 'image' | 'template' | 'uploaded';
  x: number;
  y: number;
  width: number;
  height: number;
  rotation?: number;
  opacity?: number;
  visible?: boolean;
  locked?: boolean;

  // Text properties
  content?: string;
  fontSize?: number;
  fontFamily?: string;
  fontWeight?: string;
  color?: string;

  // Shape properties
  shape?: string;
  fill?: string;
  stroke?: string;
  borderRadius?: number;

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

  // Image properties
  emoji?: string;

  // Template properties
  name?: string;
  thumbnail?: string;
  file_url?: string;

  // Uploaded asset properties
  file_path?: string;
  file_size?: number;
  uploaded_at?: string;

  // Additional properties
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
  type: 'text' | 'shape' | 'icon' | 'image' | 'template' | 'uploaded';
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