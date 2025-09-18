"use client";

import { useState, useCallback, useEffect, useRef, useMemo } from "react";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";
import { CanvasArea } from "./canvas-area";
import { PropertiesPanel } from "./properties-panel";
import { TopToolbar } from "./top-toolbar";
import { LayerPanel } from "./layer-panel";
import { AssetLibrary } from "./asset-library";
import { TemplateLibrary } from "./template-library";
import { Property24ImportModal } from "./property24-import-modal";
import { ExportModal } from "./export-modal";
import { AIDesignAssistant } from "./ai-design-assistant";
import { AdvancedTextFormatting } from "./advanced-text-formatting";
import { MobileCanvas } from "./mobile-canvas";
import { CollaborationPanel } from "./collaboration-panel";
import { useCanvasHistory } from "@/hooks/use-canvas-history";
import { useAutoSave, useAutoSaveNotifications } from "@/hooks/use-auto-save";
import {
  EditorLayoutProps,
  Layer,
  PropertyData,
  LayoutSuggestion,
  ColorPalette,
  ContentSuggestion,
  TemplateRecommendation,
  CollaborationComment,
  CollaborationSession
} from "@/types/editor";

export function EditorLayout({ template, selectedSize }: EditorLayoutProps) {
  const [selectedObject, setSelectedObject] = useState<Layer | null>(null);
  const [layers, setLayers] = useState<Layer[]>([]);
  const [showLayers, setShowLayers] = useState(false);
  const [showPropertyModal, setShowPropertyModal] = useState(false);
  const [propertyData, setPropertyData] = useState<PropertyData>({
    price: "",
    address: "",
    bedrooms: "",
    bathrooms: "",
    garages: "",
    features: "",
    agentName: "",
    agentPhone: "",
    agentEmail: "",
    description: "",
    propertyType: "",
    priceRange: "",
    neighborhoodHighlights: "",
    targetMarket: "",
    uniqueSellingPoints: ""
  });
  const [showPropertyPanel, setShowPropertyPanel] = useState(false);
  const [showVariableSystem, setShowVariableSystem] = useState(false);
  const [showExportModal, setShowExportModal] = useState(false);
  const [showProperty24Modal, setShowProperty24Modal] = useState(false);
  const [leftSidebarTab, setLeftSidebarTab] = useState<'assets' | 'templates'>('assets');
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // AI Features State
  const [showAIDesignAssistant, setShowAIDesignAssistant] = useState(false);
  const [showAdvancedTextFormatting, setShowAdvancedTextFormatting] = useState(false);
  const [showMobileCanvas, setShowMobileCanvas] = useState(false);
  const [showCollaborationPanel, setShowCollaborationPanel] = useState(false);
  const [isMobileView, setIsMobileView] = useState(false);

  // Collaboration State
  const [collaborationComments, setCollaborationComments] = useState<CollaborationComment[]>([]);
  const [collaborationSession, setCollaborationSession] = useState<CollaborationSession | null>(null);

  // Create stable initial state for history
  const initialState = useMemo(() => ({
    layers: [],
    selectedObject: null,
    propertyData: {
      price: "",
      address: "",
      bedrooms: "",
      bathrooms: "",
      garages: "",
      features: "",
      agentName: "",
      agentPhone: "",
      agentEmail: "",
      description: "",
      propertyType: "",
      priceRange: "",
      neighborhoodHighlights: "",
      targetMarket: "",
      uniqueSellingPoints: ""
    }
  }), []);

  // Initialize history with stable initial state
  const {
    saveState,
    undo,
    redo,
    canUndo,
    canRedo,
    getCurrentState
  } = useCanvasHistory(initialState);

  // Create stable editor state for auto-save
  const editorState = useMemo(() => ({
    layers,
    selectedObject,
    propertyData
  }), [layers, selectedObject, propertyData]);

  // Auto-save functionality
  const {
    saveVersion: manualSave,
    getSavedVersions,
    getCurrentSaved,
    clearSavedData,
    hasUnsavedChanges
  } = useAutoSave(editorState, {
    key: `property-editor-${template?.id || 'new'}`,
    delay: 30000, // Auto-save every 30 seconds
    maxVersions: 10
  });

  // Load template from database onto canvas
  useEffect(() => {
    if (template) {
      // Convert database template to canvas layers
      const templateLayer: Layer = {
        id: `template-${template.id}`,
        type: 'template',
        x: 50,
        y: 50,
        name: template.name,
        width: 400,
        height: 300,
        fill: '#f8fafc',
        stroke: '#e2e8f0',
        thumbnail: template.thumbnail,
        file_url: template.file_url
      };

      setLayers([templateLayer]);
      setShowPropertyModal(false);
    }
  }, [template]);

  const { notifyAutoSave, notifyManualSave, notifyRecoveryAvailable } = useAutoSaveNotifications();

  // Check for saved versions on mount
  useEffect(() => {
    const savedVersions = getSavedVersions();
    if (savedVersions.length > 0) {
      setLayers(savedVersions[0].data.layers || []);
      setSelectedObject(savedVersions[0].data.selectedObject || null);
      setPropertyData(savedVersions[0].data.propertyData || initialState.propertyData);
      notifyRecoveryAvailable();
    }
  }, [getSavedVersions, notifyRecoveryAvailable, initialState.propertyData]);

  // Save state whenever layers, selectedObject, or propertyData changes
  const handleLayersChange = useCallback((newLayers: Layer[]) => {
    setLayers(newLayers);
    saveState({ layers: newLayers, selectedObject, propertyData });
  }, [selectedObject, propertyData, saveState]);

  const handleObjectSelect = useCallback((object: Layer | null) => {
    setSelectedObject(object);
  }, []);

  const handlePropertyDataChange = useCallback((newPropertyData: PropertyData) => {
    setPropertyData(newPropertyData);
    saveState({ layers, selectedObject, propertyData: newPropertyData });
  }, [layers, selectedObject, saveState]);

  const handleObjectUpdate = useCallback((updatedObject: Layer) => {
    const updatedLayers = layers.map(layer =>
      layer.id === updatedObject.id ? updatedObject : layer
    );
    setLayers(updatedLayers);
    setSelectedObject(updatedObject);
    saveState({ layers: updatedLayers, selectedObject: updatedObject, propertyData });
  }, [layers, propertyData, saveState]);

  const handleUndo = useCallback(() => {
    const previousState = undo();
    if (previousState) {
      setLayers(previousState.layers);
      setSelectedObject(previousState.selectedObject);
      setPropertyData(previousState.propertyData);
    }
  }, [undo]);

  const handleRedo = useCallback(() => {
    const nextState = redo();
    if (nextState) {
      setLayers(nextState.layers);
      setSelectedObject(nextState.selectedObject);
      setPropertyData(nextState.propertyData);
    }
  }, [redo]);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey) {
        if (e.key === 'z' && !e.shiftKey) {
          e.preventDefault();
          if (canUndo) handleUndo();
        } else if ((e.key === 'y') || (e.key === 'z' && e.shiftKey)) {
          e.preventDefault();
          if (canRedo) handleRedo();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [canUndo, canRedo, handleUndo, handleRedo]);

  const handleExport = useCallback((format?: 'png' | 'pdf', options?: any) => {
    if (format && options) {
      // Perform actual export
      performExport(format, options);
    } else {
      // Open export modal
      setShowExportModal(true);
    }
  }, []);

  const performExport = useCallback(async (format: 'png' | 'pdf', options: any) => {
    if (!canvasRef.current) return;

    const canvas = canvasRef.current;
    const link = document.createElement('a');

    try {
      if (format === 'png') {
        // Export as PNG with options
        const scale = options.scale || 1;
        const quality = (options.quality || 90) / 100;

        // Create scaled canvas if needed
        let exportCanvas = canvas;
        if (scale !== 1) {
          const scaledCanvas = document.createElement('canvas');
          scaledCanvas.width = canvas.width * scale;
          scaledCanvas.height = canvas.height * scale;
          const ctx = scaledCanvas.getContext('2d');

          if (ctx) {
            ctx.scale(scale, scale);
            ctx.drawImage(canvas, 0, 0);
            exportCanvas = scaledCanvas;
          }
        }

        exportCanvas.toBlob((blob) => {
          if (blob) {
            const url = URL.createObjectURL(blob);
            link.href = url;
            link.download = `property-design-${Date.now()}.png`;
            link.click();
            URL.revokeObjectURL(url);
          }
        }, 'image/png', quality);
      } else {
        // For PDF, create high-quality PNG for now
        // In a real implementation, you'd use a PDF library like jsPDF
        const scale = options.scale || 2; // Higher scale for PDF
        const scaledCanvas = document.createElement('canvas');
        scaledCanvas.width = canvas.width * scale;
        scaledCanvas.height = canvas.height * scale;
        const ctx = scaledCanvas.getContext('2d');

        if (ctx) {
          ctx.scale(scale, scale);
          ctx.drawImage(canvas, 0, 0);

          scaledCanvas.toBlob((blob) => {
            if (blob) {
              const url = URL.createObjectURL(blob);
              link.href = url;
              link.download = `property-design-${Date.now()}.pdf`;
              link.click();
              URL.revokeObjectURL(url);
            }
          }, 'image/png', 1.0);
        }
      }

      setShowExportModal(false);
    } catch (error) {
      console.error('Export failed:', error);
    }
  }, []);

  const handleSave = useCallback(() => {
    manualSave();
    notifyManualSave();
  }, [manualSave, notifyManualSave]);

  // AI Features Handlers
  const handleLayoutSuggestionApply = useCallback((suggestion: LayoutSuggestion) => {
    setLayers(suggestion.layers);
    saveState({ layers: suggestion.layers, selectedObject, propertyData });
  }, [selectedObject, propertyData, saveState]);

  const handleContentSuggestionApply = useCallback((suggestion: ContentSuggestion) => {
    if (selectedObject && selectedObject.type === 'text') {
      const updatedObject = {
        ...selectedObject,
        content: suggestion.content
      };
      handleObjectUpdate(updatedObject);
    }
  }, [selectedObject, handleObjectUpdate]);

  const handleColorPaletteApply = useCallback((palette: ColorPalette) => {
    // Apply primary color to selected text or shape
    if (selectedObject) {
      const updatedObject = {
        ...selectedObject,
        color: palette.primary,
        fill: palette.primary
      };
      handleObjectUpdate(updatedObject);
    }
  }, [selectedObject, handleObjectUpdate]);

  const handleTemplateRecommendationApply = useCallback((template: TemplateRecommendation) => {
    setLayers(template.layers);
    saveState({ layers: template.layers, selectedObject, propertyData });
  }, [selectedObject, propertyData, saveState]);

  // Collaboration Handlers
  const handleAddComment = useCallback((comment: Omit<CollaborationComment, 'id' | 'timestamp'>) => {
    const newComment: CollaborationComment = {
      ...comment,
      id: `comment-${Date.now()}`,
      timestamp: Date.now()
    };
    setCollaborationComments(prev => [...prev, newComment]);
  }, []);

  const handleResolveComment = useCallback((commentId: string) => {
    setCollaborationComments(prev =>
      prev.map(comment =>
        comment.id === commentId ? { ...comment, resolved: true } : comment
      )
    );
  }, []);

  const handleStartSession = useCallback(() => {
    const session: CollaborationSession = {
      id: `session-${Date.now()}`,
      name: `Design Session ${new Date().toLocaleDateString()}`,
      participants: ['user-1'], // Mock current user
      isActive: true,
      lastActivity: Date.now()
    };
    setCollaborationSession(session);
  }, []);

  const handleEndSession = useCallback(() => {
    setCollaborationSession(null);
  }, []);

  const handleMobileOptimization = useCallback(() => {
    // Mobile optimization logic would go here
    console.log('Mobile optimization applied');
  }, []);

  return (
    <div className="h-screen flex flex-col bg-gradient-to-br from-background via-background to-muted/20">
      {/* Top Toolbar */}
      <div className="animate-slide-in-bottom">
        <TopToolbar
          onToggleLayers={() => setShowLayers(!showLayers)}
          showLayers={showLayers}
          onTogglePropertyPanel={() => setShowPropertyPanel(!showPropertyPanel)}
          showPropertyPanel={showPropertyPanel}
          onUndo={handleUndo}
          onRedo={handleRedo}
          canUndo={canUndo}
          canRedo={canRedo}
          onExport={handleExport}
          onSave={handleSave}
          onToggleVariableSystem={() => setShowVariableSystem(!showVariableSystem)}
          showVariableSystem={showVariableSystem}
          selectedTemplateSize={selectedSize}
          hasUnsavedChanges={hasUnsavedChanges()}
          onProperty24Import={() => setShowProperty24Modal(true)}
          // AI Features
          onToggleAIDesignAssistant={() => setShowAIDesignAssistant(!showAIDesignAssistant)}
          showAIDesignAssistant={showAIDesignAssistant}
          onToggleAdvancedTextFormatting={() => setShowAdvancedTextFormatting(!showAdvancedTextFormatting)}
          showAdvancedTextFormatting={showAdvancedTextFormatting}
          onToggleMobileCanvas={() => setShowMobileCanvas(!showMobileCanvas)}
          showMobileCanvas={showMobileCanvas}
          onToggleCollaborationPanel={() => setShowCollaborationPanel(!showCollaborationPanel)}
          showCollaborationPanel={showCollaborationPanel}
        />
      </div>

      {/* Main Editor Area */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Sidebar - Asset Library & Templates */}
        <div className="w-[28rem] min-w-[28rem] max-w-[28rem] bg-card/95 backdrop-blur-xl border-r border-border shadow-2xl flex flex-col animate-slide-in-left">
          {/* Tab Navigation */}
          <div className="flex border-b border-border/50 bg-muted/30">
            <button
              onClick={() => setLeftSidebarTab('assets')}
              className={cn(
                'flex-1 py-4 px-4 text-sm font-semibold transition-all duration-300 relative overflow-hidden',
                leftSidebarTab === 'assets'
                  ? 'text-blue-500 bg-blue-500/10 border-b-2 border-blue-500 shadow-sm'
                  : 'text-muted-foreground hover:text-foreground hover:bg-accent/50'
              )}
            >
              <div className="relative z-10 flex items-center justify-center gap-2">
                <span>Assets</span>
                {leftSidebarTab === 'assets' && (
                  <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
                )}
              </div>
              {leftSidebarTab === 'assets' && (
                <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-primary/10 animate-pulse"></div>
              )}
            </button>
            <button
              onClick={() => setLeftSidebarTab('templates')}
              className={cn(
                'flex-1 py-4 px-4 text-sm font-semibold transition-all duration-300 relative overflow-hidden',
                leftSidebarTab === 'templates'
                  ? 'text-blue-500 bg-blue-500/10 border-b-2 border-blue-500 shadow-sm'
                  : 'text-muted-foreground hover:text-foreground hover:bg-accent/50'
              )}
            >
              <div className="relative z-10 flex items-center justify-center gap-2">
                <span>Templates</span>
                {leftSidebarTab === 'templates' && (
                  <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
                )}
              </div>
              {leftSidebarTab === 'templates' && (
                <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-primary/10 animate-pulse"></div>
              )}
            </button>
          </div>

          {/* Tab Content */}
          <div className="flex-1 overflow-hidden">
            <div className="animate-fade-in h-full">
              {leftSidebarTab === 'assets' ? (
                <AssetLibrary onAssetSelect={(asset) => {
                  // Handle asset selection for double-click or click-to-add
                  console.log('Asset selected:', asset);
                }} />
              ) : (
                <TemplateLibrary
                  onTemplateSelect={(template) => {
                    console.log('Template selected:', template);
                  }}
                  onTemplateApply={(template) => {
                    // Apply template to canvas
                    console.log('Applying template:', template);
                    // In a real implementation, this would load the template layers
                  }}
                />
              )}
            </div>
          </div>
        </div>

        {/* Center - Canvas Area */}
        <div className="flex-1 flex flex-col relative">
          {/* Canvas Background Pattern */}
          <div className="absolute inset-0 opacity-5">
            <div className="absolute inset-0" style={{
              backgroundImage: `radial-gradient(circle at 1px 1px, rgb(59 130 246 / 0.3) 1px, transparent 0)`,
              backgroundSize: '20px 20px'
            }}></div>
          </div>

          <div className="relative z-10 flex-1 animate-fade-in">
            {showMobileCanvas ? (
              <MobileCanvas
                selectedObject={selectedObject}
                onObjectSelect={handleObjectSelect}
                layers={layers}
                onLayersChange={handleLayersChange}
                propertyData={propertyData}
                canvasRef={canvasRef}
                isMobile={true}
                onMobileOptimization={handleMobileOptimization}
              />
            ) : (
              <CanvasArea
                selectedObject={selectedObject}
                onObjectSelect={handleObjectSelect}
                layers={layers}
                onLayersChange={handleLayersChange}
                propertyData={propertyData}
                canvasRef={canvasRef}
              />
            )}
          </div>
        </div>

        {/* Right Sidebar - Properties/Layers/AI Panels */}
        <div className="flex animate-slide-in-right">
          {/* Main Right Sidebar */}
          <div className="w-[28rem] min-w-[28rem] max-w-[28rem] bg-card/95 backdrop-blur-xl border-l border-border shadow-2xl flex flex-col">
            <div className="animate-fade-in h-full">
              {showLayers ? (
                <LayerPanel
                  layers={layers}
                  onLayersChange={setLayers}
                  selectedObject={selectedObject}
                />
              ) : showPropertyPanel ? (
                <div className="p-6 space-y-6">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-blue-500/10 rounded-xl">
                      <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                      </svg>
                    </div>
                    <h3 className="text-lg font-bold text-foreground">Property Data</h3>
                  </div>

                  <div className="space-y-5">
                    <div className="space-y-2">
                      <label className="block text-sm font-semibold text-foreground">
                        Property Price (R)
                      </label>
                      <input
                        type="text"
                        value={propertyData.price}
                        onChange={(e) => setPropertyData({ ...propertyData, price: e.target.value })}
                        className="input w-full"
                        placeholder="2,500,000"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="block text-sm font-semibold text-foreground">
                        Property Address
                      </label>
                      <input
                        type="text"
                        value={propertyData.address}
                        onChange={(e) => setPropertyData({ ...propertyData, address: e.target.value })}
                        className="input w-full"
                        placeholder="123 Main Street, Suburb"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="block text-sm font-semibold text-foreground">
                          Bedrooms
                        </label>
                        <input
                          type="text"
                          value={propertyData.bedrooms}
                          onChange={(e) => setPropertyData({ ...propertyData, bedrooms: e.target.value })}
                          className="input w-full"
                          placeholder="3"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="block text-sm font-semibold text-foreground">
                          Bathrooms
                        </label>
                        <input
                          type="text"
                          value={propertyData.bathrooms}
                          onChange={(e) => setPropertyData({ ...propertyData, bathrooms: e.target.value })}
                          className="input w-full"
                          placeholder="2"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="block text-sm font-semibold text-foreground">
                        Agent Name
                      </label>
                      <input
                        type="text"
                        value={propertyData.agentName}
                        onChange={(e) => setPropertyData({ ...propertyData, agentName: e.target.value })}
                        className="input w-full"
                        placeholder="John Smith"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="block text-sm font-semibold text-foreground">
                        Agent Phone
                      </label>
                      <input
                        type="text"
                        value={propertyData.agentPhone}
                        onChange={(e) => setPropertyData({ ...propertyData, agentPhone: e.target.value })}
                        className="input w-full"
                        placeholder="021 123 4567"
                      />
                    </div>
                  </div>
                </div>
              ) : (
                <PropertiesPanel
                  selectedObject={selectedObject}
                  onObjectUpdate={handleObjectUpdate}
                />
              )}
            </div>
          </div>

          {/* AI Design Assistant Panel */}
          {showAIDesignAssistant && (
            <div className="animate-slide-in-right">
              <AIDesignAssistant
                propertyData={propertyData}
                currentLayers={layers}
                onLayoutSuggestionApply={handleLayoutSuggestionApply}
                onContentSuggestionApply={handleContentSuggestionApply}
                onColorPaletteApply={handleColorPaletteApply}
                onTemplateRecommendationApply={handleTemplateRecommendationApply}
              />
            </div>
          )}

          {/* Advanced Text Formatting Panel */}
          {showAdvancedTextFormatting && (
            <div className="animate-slide-in-right">
              <AdvancedTextFormatting
                selectedObject={selectedObject}
                onObjectUpdate={handleObjectUpdate}
                propertyData={propertyData}
              />
            </div>
          )}

          {/* Collaboration Panel */}
          {showCollaborationPanel && (
            <div className="animate-slide-in-right">
              <CollaborationPanel
                comments={collaborationComments}
                session={collaborationSession}
                onAddComment={handleAddComment}
                onResolveComment={handleResolveComment}
                onStartSession={handleStartSession}
                onEndSession={handleEndSession}
              />
            </div>
          )}
        </div>
      </div>

      {/* Property Data Input Modal */}
      {showPropertyModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-6 w-full max-w-md mx-4">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900">Enter Property Details</h2>
              <button
                onClick={() => setShowPropertyModal(false)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>

            <div className="space-y-4 max-h-96 overflow-y-auto">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Property Price (R)
                </label>
                <input
                  type="text"
                  value={propertyData.price}
                  onChange={(e) => setPropertyData({ ...propertyData, price: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none"
                  placeholder="2,500,000"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Property Address
                </label>
                <input
                  type="text"
                  value={propertyData.address}
                  onChange={(e) => setPropertyData({ ...propertyData, address: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none"
                  placeholder="123 Main Street, Suburb"
                />
              </div>
            </div>

            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setShowPropertyModal(false)}
                className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 py-2 px-4 rounded-lg transition-colors font-medium"
              >
                Skip for Now
              </button>
              <button
                onClick={() => setShowPropertyModal(false)}
                className="flex-1 bg-gradient-to-r from-teal-500 to-blue-600 hover:from-teal-600 hover:to-blue-700 text-white py-2 px-4 rounded-lg hover:shadow-lg hover:shadow-teal-500/25 transition-all duration-300 font-medium"
              >
                Start Editing
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Export Modal */}
      <ExportModal
        isOpen={showExportModal}
        onClose={() => setShowExportModal(false)}
        onExport={performExport}
        canvasRef={canvasRef}
      />

      {/* Property24 Import Modal */}
      <Property24ImportModal
        isOpen={showProperty24Modal}
        onClose={() => setShowProperty24Modal(false)}
        onImport={(propertyData) => {
          // Update property data with imported information
          setPropertyData(prevData => ({
            ...prevData,
            ...propertyData
          }));
          setShowProperty24Modal(false);
        }}
      />
    </div>
  );
}