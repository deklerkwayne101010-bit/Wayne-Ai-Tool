"use client";

import { useState, useEffect } from "react";
import {
  Undo,
  Redo,
  Save,
  Download,
  Share2,
  Layers,
  Settings,
  ZoomIn,
  ZoomOut,
  Home,
  ArrowLeft,
  Link as LinkIcon,
  Monitor,
  Tag,
  Palette,
  Sparkles,
  Type,
  Smartphone,
  Users,
  MessageSquare,
  RotateCcw
} from "lucide-react";
import Link from "next/link";
import { TopToolbarProps } from "@/types/editor";

export function TopToolbar({
  onToggleLayers,
  showLayers,
  onTogglePropertyPanel,
  showPropertyPanel,
  onUndo,
  onRedo,
  canUndo,
  canRedo,
  onExport,
  onSave,
  onReset,
  onProperty24Import,
  onEnhancedProperty24Import,
  onTemplateSizeSelect,
  onToggleVariableSystem,
  showVariableSystem,
  selectedTemplateSize,
  hasUnsavedChanges = false,
  // AI Features
  onToggleAIDesignAssistant,
  showAIDesignAssistant,
  onToggleAdvancedTextFormatting,
  showAdvancedTextFormatting,
  onToggleMobileCanvas,
  showMobileCanvas,
  onToggleCollaborationPanel,
  showCollaborationPanel
}: TopToolbarProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6">
      {/* Left Section - Back Button & Undo/Redo */}
      <div className="flex items-center gap-2">
        <Link href="/dashboard">
          <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors flex items-center gap-2 text-gray-600 hover:text-gray-900" title="Back to Dashboard">
            <ArrowLeft className="w-5 h-5" />
            <span className="text-sm font-medium">Back</span>
          </button>
        </Link>
        <div className="w-px h-6 bg-gray-300 mx-2" />
        <button
          onClick={onUndo}
          disabled={!canUndo}
          className={`p-2 rounded-lg transition-colors ${
            canUndo
              ? 'hover:bg-gray-100 text-gray-600'
              : 'text-gray-300 cursor-not-allowed'
          }`}
          title="Undo (Ctrl+Z)"
        >
          <Undo className="w-5 h-5" />
        </button>
        <button
          onClick={onRedo}
          disabled={!canRedo}
          className={`p-2 rounded-lg transition-colors ${
            canRedo
              ? 'hover:bg-gray-100 text-gray-600'
              : 'text-gray-300 cursor-not-allowed'
          }`}
          title="Redo (Ctrl+Y)"
        >
          <Redo className="w-5 h-5" />
        </button>
        <div className="w-px h-6 bg-gray-300 mx-2" />
        {onReset && (
          <button
            onClick={onReset}
            className="p-2 hover:bg-red-100 text-red-600 rounded-lg transition-colors hover:shadow-sm"
            title="Reset Canvas (Clear All)"
          >
            <RotateCcw className="w-5 h-5" />
          </button>
        )}
        <div className="w-px h-6 bg-gray-300 mx-2" />
        <button
          onClick={onSave}
          className={`p-2 rounded-lg transition-colors relative ${
            mounted && hasUnsavedChanges
              ? 'hover:bg-orange-100 text-orange-600'
              : 'hover:bg-gray-100 text-gray-600'
          }`}
          title={mounted && hasUnsavedChanges ? "Save changes (Ctrl+S)" : "No unsaved changes"}
        >
          <Save className="w-5 h-5" />
          {mounted && hasUnsavedChanges && (
            <div className="absolute -top-1 -right-1 w-2 h-2 bg-orange-500 rounded-full"></div>
          )}
        </button>
      </div>

      {/* Center Section - Project Title */}
      <div className="flex-1 text-center">
        <h1 className="text-lg font-semibold text-gray-900">
          Design Editor
        </h1>
        <p className={`text-sm ${mounted && hasUnsavedChanges ? 'text-orange-600' : 'text-green-600'}`}>
          {mounted && hasUnsavedChanges ? 'Unsaved changes' : 'All changes saved'}
        </p>
      </div>

      {/* Right Section - Actions */}
      <div className="flex items-center gap-2">
        <div className="flex items-center gap-1 mr-4">
          <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
            <ZoomOut className="w-5 h-5 text-gray-600" />
          </button>
          <span className="text-sm text-gray-600 min-w-[60px] text-center">100%</span>
          <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
            <ZoomIn className="w-5 h-5 text-gray-600" />
          </button>
        </div>

        {/* AI Features */}
        {onToggleAIDesignAssistant && (
          <button
            onClick={onToggleAIDesignAssistant}
            className={`p-2 rounded-lg transition-colors ${
              showAIDesignAssistant ? 'bg-purple-100 text-purple-600' : 'hover:bg-gray-100 text-gray-600'
            }`}
            title="AI Design Assistant"
          >
            <Sparkles className="w-5 h-5" />
          </button>
        )}

        {onToggleAdvancedTextFormatting && (
          <button
            onClick={onToggleAdvancedTextFormatting}
            className={`p-2 rounded-lg transition-colors ${
              showAdvancedTextFormatting ? 'bg-indigo-100 text-indigo-600' : 'hover:bg-gray-100 text-gray-600'
            }`}
            title="Advanced Text Formatting"
          >
            <Type className="w-5 h-5" />
          </button>
        )}

        {onToggleMobileCanvas && (
          <button
            onClick={onToggleMobileCanvas}
            className={`p-2 rounded-lg transition-colors ${
              showMobileCanvas ? 'bg-green-100 text-green-600' : 'hover:bg-gray-100 text-gray-600'
            }`}
            title="Mobile Preview"
          >
            <Smartphone className="w-5 h-5" />
          </button>
        )}

        {onToggleCollaborationPanel && (
          <button
            onClick={onToggleCollaborationPanel}
            className={`p-2 rounded-lg transition-colors ${
              showCollaborationPanel ? 'bg-orange-100 text-orange-600' : 'hover:bg-gray-100 text-gray-600'
            }`}
            title="Collaboration Panel"
          >
            <MessageSquare className="w-5 h-5" />
          </button>
        )}

        <div className="w-px h-6 bg-gray-300 mx-2" />

        <button
          onClick={onToggleLayers}
          className={`p-2 rounded-lg transition-colors ${
            showLayers ? 'bg-blue-100 text-blue-600' : 'hover:bg-gray-100 text-gray-600'
          }`}
          title="Toggle Layers Panel"
        >
          <Layers className="w-5 h-5" />
        </button>

        <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
          <Settings className="w-5 h-5 text-gray-600" />
        </button>

        <button
          onClick={onTogglePropertyPanel}
          className={`p-2 rounded-lg transition-colors ${
            showPropertyPanel ? 'bg-blue-100 text-blue-600' : 'hover:bg-gray-100 text-gray-600'
          }`}
          title="Property Data"
        >
          <Home className="w-5 h-5" />
        </button>

        {onProperty24Import && (
          <button
            onClick={onProperty24Import}
            className="p-2 hover:bg-orange-100 rounded-lg transition-colors text-gray-600 hover:text-orange-600"
            title="Import from Property24"
          >
            <LinkIcon className="w-5 h-5" />
          </button>
        )}

        {onEnhancedProperty24Import && (
          <button
            onClick={onEnhancedProperty24Import}
            className="p-2 hover:bg-orange-100 rounded-lg transition-colors text-gray-600 hover:text-orange-600"
            title="Enhanced Property24 Import"
          >
            <LinkIcon className="w-5 h-5" />
          </button>
        )}

        {onTemplateSizeSelect && (
          <button
            onClick={onTemplateSizeSelect}
            className={`p-2 rounded-lg transition-colors ${
              selectedTemplateSize ? 'bg-purple-100 text-purple-600' : 'hover:bg-gray-100 text-gray-600'
            }`}
            title="Select Template Size"
          >
            <Monitor className="w-5 h-5" />
          </button>
        )}

        {onToggleVariableSystem && (
          <button
            onClick={onToggleVariableSystem}
            className={`p-2 rounded-lg transition-colors ${
              showVariableSystem ? 'bg-green-100 text-green-600' : 'hover:bg-gray-100 text-gray-600'
            }`}
            title="Template Variables"
          >
            <Tag className="w-5 h-5" />
          </button>
        )}

        <div className="w-px h-6 bg-gray-300 mx-2" />

        <button className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors flex items-center gap-2">
          <Share2 className="w-4 h-4" />
          Share
        </button>

        <button className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors flex items-center gap-2 mr-2">
          <Save className="w-4 h-4" />
          Save Template
        </button>

        <button
          onClick={onExport}
          className="px-4 py-2 bg-gradient-to-r from-teal-500 to-blue-600 hover:from-teal-600 hover:to-blue-700 text-white rounded-lg transition-colors flex items-center gap-2"
        >
          <Download className="w-4 h-4" />
          Export
        </button>
      </div>
    </div>
  );
}