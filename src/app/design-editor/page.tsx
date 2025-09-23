"use client";

import { useEffect, useState } from "react";
import { EditorLayout } from "@/components/editor/editor-layout";
import { Sparkles, Palette, Zap } from "lucide-react";
import { MarketplaceTemplate } from "@/types/editor";

export default function DesignEditorPage() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [selectedTemplate, setSelectedTemplate] = useState<MarketplaceTemplate | null>(null);

  useEffect(() => {
    setIsLoaded(true);

    // Check if there's a selected template from the marketplace
    const templateData = sessionStorage.getItem('selectedTemplate');
    if (templateData) {
      try {
        const template = JSON.parse(templateData) as MarketplaceTemplate;
        setSelectedTemplate(template);
        // Clear the session storage after loading
        sessionStorage.removeItem('selectedTemplate');
      } catch (error) {
        console.error('Error parsing selected template:', error);
      }
    }
  }, []);

  return (
    <div className={`h-screen bg-gradient-to-br from-background via-background to-muted/20 ${isLoaded ? 'opacity-100' : 'opacity-0'} transition-opacity duration-500`}>
      {/* Loading Overlay */}
      {!isLoaded && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-background">
          <div className="text-center space-y-4">
            <div className="relative">
              <div className="animate-spin rounded-full h-16 w-16 border-4 border-primary/20 border-t-primary mx-auto"></div>
              <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-primary/40 animate-spin mx-auto" style={{ animationDirection: 'reverse', animationDuration: '1.5s' }}></div>
            </div>
            <div className="space-y-2">
              <h3 className="text-lg font-semibold text-foreground">Loading Design Editor</h3>
              <p className="text-sm text-muted-foreground">Preparing your creative workspace...</p>
            </div>
          </div>
        </div>
      )}

      {/* Welcome Banner */}
      <div className="absolute top-4 left-1/2 transform -translate-x-1/2 z-40 animate-slide-in-bottom">
        <div className="bg-card/90 backdrop-blur-xl border border-border rounded-2xl px-6 py-3 shadow-lg">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-gradient-to-br from-primary to-primary/80 rounded-xl">
              <Palette className="w-5 h-5 text-primary-foreground" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-foreground">Design Editor</h3>
              <p className="text-xs text-muted-foreground">AI-powered design tools</p>
            </div>
            <div className="flex items-center gap-2 ml-4">
              <div className="flex items-center gap-1 px-2 py-1 bg-success/10 rounded-full">
                <Sparkles className="w-3 h-3 text-success" />
                <span className="text-xs font-medium text-success">AI Ready</span>
              </div>
              <div className="flex items-center gap-1 px-2 py-1 bg-blue-500/10 rounded-full">
                <Zap className="w-3 h-3 text-blue-500" />
                <span className="text-xs font-medium text-primary">Live</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Editor */}
      <div className="h-full">
        <EditorLayout template={selectedTemplate} selectedSize={null} />
      </div>
    </div>
  );
}