"use client";

import { useState, useEffect, useCallback } from "react";
import { CanvasArea } from "./canvas-area";
import { LayerPanel } from "./layer-panel";
import { PropertiesPanel } from "./properties-panel";
import { TemplateLibrary } from "./template-library";
import { AITemplateGenerator } from "./ai-template-generator";
import { Template, Layer, PropertyData, TemplateEditorState } from "@/types/editor";
import { SAMPLE_TEMPLATES, createEmptyTemplate } from "@/lib/templates";
import {
  Save,
  Download,
  Upload,
  Undo,
  Redo,
  Eye,
  EyeOff,
  Copy,
  Trash2,
  Settings,
  Sparkles,
  Library,
  Plus
} from "lucide-react";

interface TemplateEditorProps {
  initialTemplate?: Template;
  onTemplateSave?: (template: Template) => void;
  onTemplateChange?: (template: Template) => void;
  propertyData: PropertyData;
  canvasRef: React.RefObject<HTMLCanvasElement>;
}

export function TemplateEditor({
  initialTemplate,
  onTemplateSave,
  onTemplateChange,
  propertyData,
  canvasRef
}: TemplateEditorProps) {
  const [editorState, setEditorState] = useState<TemplateEditorState>({
    currentTemplate: initialTemplate || null,
    layers: initialTemplate?.layers || [],
    selectedLayer: null,
    canvasSize: initialTemplate?.canvasSize || { width: 1080, height: 1080, name: 'Instagram Post', aspectRatio: 1.0 },
    propertyData: initialTemplate?.propertyData || propertyData,
    history: [],
    historyIndex: -1,
    isDirty: false,
    isSaving: false,
    lastSaved: null
  });

  const [showLibrary, setShowLibrary] = useState(false);
  const [showAIGenerator, setShowAIGenerator] = useState(false);
  const [showProperties, setShowProperties] = useState(true);
  const [showLayers, setShowLayers] = useState(true);

  // Initialize with sample template if none provided
  useEffect(() => {
    if (!editorState.currentTemplate && SAMPLE_TEMPLATES.length > 0) {
      const defaultTemplate = SAMPLE_TEMPLATES[0];
      setEditorState(prev => ({
        ...prev,
        currentTemplate: defaultTemplate,
        layers: defaultTemplate.layers,
        canvasSize: defaultTemplate.canvasSize,
        propertyData: defaultTemplate.propertyData
      }));
    }
  }, []);

  // Save state to history for undo/redo
  const saveToHistory = useCallback((layers: Layer[], canvasSize: any, propertyData: PropertyData) => {
    setEditorState(prev => {
      const newHistory = prev.history.slice(0, prev.historyIndex + 1);
      newHistory.push({
        layers: JSON.parse(JSON.stringify(layers)),
        canvasSize: { ...canvasSize },
        propertyData: { ...propertyData },
        timestamp: Date.now(),
        action: 'State change'
      });

      return {
        ...prev,
        history: newHistory,
        historyIndex: newHistory.length - 1,
        isDirty: true
      };
    });
  }, []);

  // Handle layer changes
  const handleLayersChange = useCallback((layers: Layer[]) => {
    setEditorState(prev => {
      saveToHistory(layers, prev.canvasSize, prev.propertyData);
      return {
        ...prev,
        layers
      };
    });
  }, [saveToHistory]);

  // Handle layer selection
  const handleLayerSelect = useCallback((layer: Layer | null) => {
    setEditorState(prev => ({
      ...prev,
      selectedLayer: layer
    }));
  }, []);

  // Handle layer updates
  const handleLayerUpdate = useCallback((updatedLayer: Layer) => {
    setEditorState(prev => {
      const updatedLayers = prev.layers.map(layer =>
        layer.id === updatedLayer.id ? updatedLayer : layer
      );
      saveToHistory(updatedLayers, prev.canvasSize, prev.propertyData);
      return {
        ...prev,
        layers: updatedLayers
      };
    });
  }, [saveToHistory]);

  // Handle template selection from library
  const handleTemplateSelect = useCallback((template: Template) => {
    setEditorState(prev => ({
      ...prev,
      currentTemplate: template,
      layers: template.layers,
      canvasSize: template.canvasSize,
      propertyData: template.propertyData,
      selectedLayer: null,
      isDirty: false
    }));
    setShowLibrary(false);
    onTemplateChange?.(template);
  }, [onTemplateChange]);

  // Handle template application (use as starting point)
  const handleTemplateApply = useCallback((template: Template) => {
    setEditorState(prev => ({
      ...prev,
      layers: template.layers,
      canvasSize: template.canvasSize,
      propertyData: template.propertyData,
      selectedLayer: null,
      isDirty: true
    }));
    setShowLibrary(false);
  }, []);

  // Handle AI template generation
  const handleTemplateGenerated = useCallback((template: Template) => {
    setEditorState(prev => ({
      ...prev,
      currentTemplate: template,
      layers: template.layers,
      canvasSize: template.canvasSize,
      propertyData: template.propertyData,
      selectedLayer: null,
      isDirty: true
    }));
    setShowAIGenerator(false);
    onTemplateChange?.(template);
  }, [onTemplateChange]);

  // Create new template
  const handleCreateNew = useCallback(() => {
    const newTemplate = createEmptyTemplate(
      'New Template',
      { width: 1080, height: 1080, name: 'Instagram Post', aspectRatio: 1.0 },
      'current-user', // This would come from auth
      'Current User'
    );
    setEditorState(prev => ({
      ...prev,
      currentTemplate: newTemplate,
      layers: [],
      canvasSize: newTemplate.canvasSize,
      propertyData: propertyData,
      selectedLayer: null,
      isDirty: true
    }));
    onTemplateChange?.(newTemplate);
  }, [propertyData, onTemplateChange]);

  // Save template
  const handleSave = useCallback(async () => {
    if (!editorState.currentTemplate) return;

    setEditorState(prev => ({ ...prev, isSaving: true }));

    try {
      const updatedTemplate: Template = {
        ...editorState.currentTemplate,
        layers: editorState.layers,
        canvasSize: editorState.canvasSize,
        propertyData: editorState.propertyData,
        updatedAt: new Date().toISOString()
      };

      // Here you would save to database
      await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate API call

      setEditorState(prev => ({
        ...prev,
        currentTemplate: updatedTemplate,
        isSaving: false,
        isDirty: false,
        lastSaved: new Date().toISOString()
      }));

      onTemplateSave?.(updatedTemplate);
    } catch (error) {
      console.error('Failed to save template:', error);
      setEditorState(prev => ({ ...prev, isSaving: false }));
    }
  }, [editorState, onTemplateSave]);

  // Undo/Redo
  const handleUndo = useCallback(() => {
    setEditorState(prev => {
      if (prev.historyIndex > 0) {
        const historyState = prev.history[prev.historyIndex - 1];
        return {
          ...prev,
          layers: historyState.layers,
          canvasSize: historyState.canvasSize,
          propertyData: historyState.propertyData,
          historyIndex: prev.historyIndex - 1
        };
      }
      return prev;
    });
  }, []);

  const handleRedo = useCallback(() => {
    setEditorState(prev => {
      if (prev.historyIndex < prev.history.length - 1) {
        const historyState = prev.history[prev.historyIndex + 1];
        return {
          ...prev,
          layers: historyState.layers,
          canvasSize: historyState.canvasSize,
          propertyData: historyState.propertyData,
          historyIndex: prev.historyIndex + 1
        };
      }
      return prev;
    });
  }, []);

  // Export template
  const handleExport = useCallback(() => {
    if (!editorState.currentTemplate) return;

    const exportData = {
      template: editorState.currentTemplate,
      layers: editorState.layers,
      canvasSize: editorState.canvasSize,
      propertyData: editorState.propertyData,
      exportedAt: new Date().toISOString()
    };

    const blob = new Blob([JSON.stringify(exportData, null, 2)], {
      type: 'application/json'
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${editorState.currentTemplate.name.replace(/\s+/g, '_')}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }, [editorState]);

  return (
    <div className="h-full flex flex-col bg-gray-50">
      {/* Top Toolbar */}
      <div className="bg-white border-b border-gray-200 px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            {/* Template Info */}
            <div>
              <h2 className="text-lg font-semibold text-gray-900">
                {editorState.currentTemplate?.name || 'Untitled Template'}
              </h2>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <span>{editorState.canvasSize.name}</span>
                <span>•</span>
                <span>{editorState.layers.length} layers</span>
                {editorState.isDirty && (
                  <>
                    <span>•</span>
                    <span className="text-orange-600">Unsaved changes</span>
                  </>
                )}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Undo/Redo */}
            <button
              onClick={handleUndo}
              disabled={editorState.historyIndex <= 0}
              className="p-2 hover:bg-gray-100 rounded disabled:opacity-50"
              title="Undo"
            >
              <Undo className="w-4 h-4" />
            </button>
            <button
              onClick={handleRedo}
              disabled={editorState.historyIndex >= editorState.history.length - 1}
              className="p-2 hover:bg-gray-100 rounded disabled:opacity-50"
              title="Redo"
            >
              <Redo className="w-4 h-4" />
            </button>

            <div className="w-px h-6 bg-gray-300" />

            {/* Template Actions */}
            <button
              onClick={() => setShowLibrary(true)}
              className="p-2 hover:bg-gray-100 rounded"
              title="Template Library"
            >
              <Library className="w-4 h-4" />
            </button>
            <button
              onClick={() => setShowAIGenerator(true)}
              className="p-2 hover:bg-gray-100 rounded"
              title="AI Template Generator"
            >
              <Sparkles className="w-4 h-4" />
            </button>
            <button
              onClick={handleCreateNew}
              className="p-2 hover:bg-gray-100 rounded"
              title="New Template"
            >
              <Plus className="w-4 h-4" />
            </button>

            <div className="w-px h-6 bg-gray-300" />

            {/* Panel Toggles */}
            <button
              onClick={() => setShowLayers(!showLayers)}
              className={`p-2 rounded ${showLayers ? 'bg-blue-100 text-blue-700' : 'hover:bg-gray-100'}`}
              title="Toggle Layers Panel"
            >
              <Eye className="w-4 h-4" />
            </button>
            <button
              onClick={() => setShowProperties(!showProperties)}
              className={`p-2 rounded ${showProperties ? 'bg-blue-100 text-blue-700' : 'hover:bg-gray-100'}`}
              title="Toggle Properties Panel"
            >
              <Settings className="w-4 h-4" />
            </button>

            <div className="w-px h-6 bg-gray-300" />

            {/* Export/Save */}
            <button
              onClick={handleExport}
              className="p-2 hover:bg-gray-100 rounded"
              title="Export Template"
            >
              <Download className="w-4 h-4" />
            </button>
            <button
              onClick={handleSave}
              disabled={!editorState.isDirty || editorState.isSaving}
              className="bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white px-4 py-2 rounded font-medium flex items-center gap-2"
            >
              {editorState.isSaving ? (
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <Save className="w-4 h-4" />
              )}
              {editorState.isSaving ? 'Saving...' : 'Save'}
            </button>
          </div>
        </div>
      </div>

      {/* Main Editor Area */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Sidebar - Layers */}
        {showLayers && (
          <div className="w-80 bg-white border-r border-gray-200 flex flex-col">
            <LayerPanel
              layers={editorState.layers}
              onLayersChange={handleLayersChange}
              selectedObject={editorState.selectedLayer}
            />
          </div>
        )}

        {/* Center - Canvas */}
        <div className="flex-1 flex flex-col">
          <CanvasArea
            selectedObject={editorState.selectedLayer}
            onObjectSelect={handleLayerSelect}
            layers={editorState.layers}
            onLayersChange={handleLayersChange}
            propertyData={editorState.propertyData}
            canvasRef={canvasRef}
          />
        </div>

        {/* Right Sidebar - Properties */}
        {showProperties && (
          <div className="w-80 bg-white border-l border-gray-200 flex flex-col">
            <PropertiesPanel
              selectedObject={editorState.selectedLayer}
              onObjectUpdate={handleLayerUpdate}
            />
          </div>
        )}
      </div>

      {/* Modals */}
      {showLibrary && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl w-4/5 h-4/5 max-w-6xl flex">
            <div className="flex-1">
              <TemplateLibrary
                onTemplateSelect={handleTemplateSelect}
                onTemplateApply={handleTemplateApply}
                onTemplateCreate={handleCreateNew}
              />
            </div>
            <button
              onClick={() => setShowLibrary(false)}
              className="absolute top-4 right-4 p-2 hover:bg-gray-100 rounded"
            >
              ✕
            </button>
          </div>
        </div>
      )}

      {showAIGenerator && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl w-4/5 h-4/5 max-w-4xl flex">
            <div className="flex-1">
              <AITemplateGenerator
                propertyData={editorState.propertyData}
                onTemplateGenerated={handleTemplateGenerated}
                onSuggestionApplied={() => {}} // Implement if needed
              />
            </div>
            <button
              onClick={() => setShowAIGenerator(false)}
              className="absolute top-4 right-4 p-2 hover:bg-gray-100 rounded"
            >
              ✕
            </button>
          </div>
        </div>
      )}
    </div>
  );
}